# Tasks

- [x] Fix slow My Projects loading: metadata-only paginated fetch, shared prefetch/cache, virtualized list, full files on selection. Demo-account click-to-list: 57ms, 62ms, 42ms after prefetch; saved project opened successfully.
- [x] Resolve the existing preview type error and run relevant tests: 15 tests passed, edited-file lint clean, preview build OK.

Audience-growth review paused at the user's request.

- [ ] Diagnose Lovable Cloud unavailability and verify recovery; blocked while backend reports starting/applying changes.
- [x] Remove the conflicting Web Serial declaration blocking the preview; edited-file lint passed and preview build OK.
- [x] Fix preview type errors: restored the missing direct-message function and aligned non-null team JSON types; 22 tests passed, live concurrent DM and team JSON checks passed, preview build OK.