# Changelog

All notable changes to `n8n-nodes-postqueen` are listed here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.0.8] - 2026-12-12

### Fixed

- n8n loads the PostQueen node. n8n looks for a class named after the file, `Postqueen`, but the class was called `PostQueen`, so since 1.0.0 n8n skipped the node with "failed to load" and only the credential appeared. The node's type, `n8n-nodes-postqueen.postqueen`, does not change.
- Generate Video can no longer make and pay for the same video twice. The API holds the request open while the video is made, so a proxy could cut it, and Retry On Fail then started a second video. The node now sends an `Idempotency-Key` that a retry of the same item repeats, and the API answers the retry with the video the first try started. Another item, another pass of a loop or another execution sends a different key. When n8n gives no execution id, the node sends no key, as before.
- A Host ending in `/` works on every server. The node called `//public/v1`, which the API answers with 404 unless a proxy in front of it merges the slashes, as PostQueen Cloud's does. The node now drops trailing slashes from Host, and so does the credential test.

## [1.0.7] - 2026-12-08

### Changed

- The credential's API Key field says where the key is: in PostQueen, Connections > API key, which only workspace admins can see. The README and the npm page name the menu entry the same way. They said API Keys, which is the Settings tab's name.
- The documentation links of the node and the credential open the n8n guide, https://docs.postqueen.ai/public-api/n8n, instead of the public API overview. The README links the guide directly.
- The npm homepage is the n8n guide, and the keywords say what the package is: `n8n-community-node-package`, `n8n`, `n8n-node`, `postqueen`, `social-media`, `social-media-scheduler`, `scheduling`, `automation`, `ai-video` and `workflow`.
- The npm page drops the NEW pills on Grok Bot and Muse.

## [1.0.6] - 2026-10-19

### Changed

- The node and the credential show PostQueen's new logo, the crown speech bubble, as an SVG. It replaces the plain PQ tile.
- The README and npm page pictures draw the new logo.

## [1.0.5] - 2026-09-25

### Changed

- The npm page lists the AI agents in the homepage's order. No code changes.

## [1.0.4] - 2026-09-23

### Changed

- The npm page matches the GitHub README: the n8n node banner, colour badges, six workflow cards, the AI agents and networks card and the PostQueen Cloud trial. No code changes.

## [1.0.3] - 2026-09-23

### Fixed

- Video Function sends Additional Parameters under `params`, where the API reads them.
- Video Type names the real types: image-text-slides and seedance.
- The Custom Parameters example is valid (lowercase `id` and `path` for images); JSON values are sent parsed.
- The Posts hint says at least one post is required, drafts included.
