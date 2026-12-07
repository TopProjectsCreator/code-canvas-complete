# Architecture rules

- Project lists fetch only metadata and persisted folder summaries; fetch file contents by ID on opening a project, avoiding bulk file downloads.
- Share project-list queries by authenticated user and deployment platform, and render long pickers with virtualization to keep opening independent of list size.
- Redactor router execution and testing share owner-scoped step and provider-key loaders; database write policies also validate referenced owners to prevent cross-user credential use.
- Direct-message creation uses an authenticated database function with a workspace/participant advisory lock and exact-pair lookup so concurrent requests reuse one conversation without rewriting existing messages.