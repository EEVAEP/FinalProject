# Site Inspection app plan

## Scope of this setup PR
- Create the week 4 style folder layout for future features.
- Carry the week 1 SiteCheck theme into `src/theme.ts` and add the required error colours.
- Define route names, storage keys, the Inspection model and form modes.
- Record the five screen sketches and key states in `screen-sketches.md`.
- Leave the starter screen and existing package changes alone.

## Planned feature PRs
1. Authentication: DummyJSON login, Keychain token, MMKV user, loading and error states, and logout.
2. Navigation: three tabs, an Inspections stack, typed route params, and tab bar visibility.
3. Inspection storage and list: one MMKV list per user, grouped FlashList, recent items, counts, refresh, and storage error state.
4. Checklist form: four modes, draft and submit flows, validation, unsaved-change prompts, and photo capture, selection and file lifecycle.
5. Integration and verification: Android emulator and phone checks, cross-user isolation, restart persistence, and visual review against the sketches.

## Data and navigation decisions
- Inspections use a key formed from `STORAGE_KEYS.INSPECTIONS_PREFIX` plus the logged-in user's numeric id.
- Tokens stay in Keychain. The logged-in user and inspections stay in MMKV. Photo files stay in the app's document folder.
- `ChecklistForm` receives `{ mode: 'new' }` or `{ mode, id }` for draft, edit and preview.
- Only Submit requires site, a Yes/No answer, and at least one photo. Draft and edit saves allow incomplete fields.
- Logging out removes the token and saved user only; user-specific inspections and photo files remain.

## Verification for this PR
- TypeScript accepts the new type and constants files.
- The committed diff contains only setup files and documentation.
- Sketches cover Login, Home, Inspection list, Checklist form and Profile, including their described states.
