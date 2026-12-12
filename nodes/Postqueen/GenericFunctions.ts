import type {
	IDataObject,
	IExecuteFunctions,
	ILoadOptionsFunctions,
	IHookFunctions,
	IHttpRequestMethods,
	IHttpRequestOptions,
	IWebhookFunctions,
	JsonObject,
} from 'n8n-workflow';
import { NodeApiError } from 'n8n-workflow';

export async function postqueenApiRequest(
	this: IExecuteFunctions | IWebhookFunctions | IHookFunctions | ILoadOptionsFunctions,
	method: IHttpRequestMethods,
	resource: string,

	body: any = {},
	query: IDataObject = {},
	option: IDataObject = {},
): Promise<any> {
	const credentials = await this.getCredentials('postqueenApi');
	// A Host ending in / made //public/v1. The credential test strips it the same way.
	const host = String(credentials.host).replace(/\/+$/, '');

	let options: IHttpRequestOptions = {
		baseURL: `${host}/public/v1`,
		method,
		body,
		qs: query,
		url: resource,
	};

	if (!Object.keys(query).length) {
		delete options.qs;
	}
	
	options = Object.assign({}, options, option);
	try {
		return await this.helpers.httpRequestWithAuthentication.call(this, 'postqueenApi', options);
	} catch (error) {
		throw new NodeApiError(this.getNode(), error as JsonObject);
	}
}

/**
 * The Idempotency-Key that Generate Video sends for an item.
 *
 * The API holds the request open while the video is made. If a proxy cuts it
 * and Retry On Fail runs the node again, a request without a key makes and
 * pays for a second video. With the same key, the API answers the retry with
 * the video the first try started.
 *
 * Retry On Fail runs the node again inside the same execution, with the same
 * run index and the same input items, so every part of the key stays the same
 * for the same item. Another item changes the item index, another pass of a
 * loop changes the run index, and another execution changes the execution id.
 * The instance id keeps two n8n instances apart that share a workspace and a
 * copied workflow, whose node ids and execution ids can match.
 *
 * Without an execution id there is no key: n8n has none while a trigger
 * answers a webhook, and some contexts report the placeholder __UNKNOWN__.
 * The request then goes without a key, as it did before 1.0.8. A key that is
 * not unique to one run is worse than none: the API would answer it with
 * another run's video, or refuse it as a reuse.
 */
export function videoIdempotencyKey(this: IExecuteFunctions, itemIndex: number): string | undefined {
	const executionId = this.getExecutionId();
	const nodeId = this.getNode().id;
	const runIndex = this.getWorkflowDataProxy(itemIndex).$runIndex;
	if (
		typeof executionId !== 'string' ||
		!executionId ||
		executionId === '__UNKNOWN__' ||
		!nodeId ||
		!Number.isInteger(runIndex)
	) {
		return undefined;
	}

	// getInstanceId arrived in n8n 1.x. Older versions build the key without it.
	const instanceId = typeof this.getInstanceId === 'function' ? this.getInstanceId() : '';
	const key = `n8n:${instanceId}:${executionId}:${nodeId}:${runIndex}:${itemIndex}`;

	// The API takes at most 255 printable ASCII characters.
	return key.length <= 255 && /^[\x20-\x7e]+$/.test(key) ? key : undefined;
}
