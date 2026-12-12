import {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	Icon,
	INodeProperties,
} from 'n8n-workflow';

export class PostQueenApi implements ICredentialType {
	name = 'postqueenApi';
	displayName = 'PostQueen API';
	icon: Icon = 'file:../nodes/Postqueen/postqueen.svg';
	documentationUrl = 'https://docs.postqueen.ai/public-api/n8n';
	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			description:
				'In PostQueen, open Connections > API key to copy it. Only workspace admins can see the key.',
		},
		{
			displayName: 'Host',
			name: 'host',
			type: 'string',
			default: 'https://api.postqueen.ai',
		},
	];

	// This credential is currently not used by any node directly
	// but the HTTP Request node can use it to make requests.
	// The credential is also testable due to the `test` property below
	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '={{$credentials.apiKey}}',
			}
		},
	};

	test: ICredentialTestRequest = {
		request: {
			// Trailing slashes off Host, as the node does, so the test calls the address the operations call
			baseURL: '={{$credentials.host.replace(/\\/+$/, "")}}',
			url: '=/public/v1/is-connected',
		},
	};
}
