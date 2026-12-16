# Site Inspection screen sketches

These are layout sketches for the later screen PRs. Use `src/theme.ts` for colours, type sizes and spacing. Screen padding is 16, cards have a 1px border and 12px corners, and buttons are 48px tall.

## 1. Login
```text
+--------------------------------+
|          SiteCheck logo        |
|  Log in to start inspections   |
|  [Username                  ]  |
|  [Password              eye ]  |
|  [          Log in          ]  |
|  Practice user hint            |
+--------------------------------+
```
Field errors sit below their boxes. A wrong login or network error appears in a red alert above the fields. Loading disables both fields and shows a spinner in the button. This is the only logged-out screen.

## 2. Home tab
```text
+--------------------------------+
| Good morning.       [avatar]   |
| Emily                          |
| [In progress] [Submitted]      |
| [   Start new inspection   ]   |
| Recent                 See all  |
| [photo] Site / safety / time   |
| [photo] Site / safety / time   |
| [photo] Site / safety / time   |
| [photo] Site / safety / time   |
| Home  Inspections  Profile     |
+--------------------------------+
```
Counts and Recent come from the current user's inspections. Empty state shows zero counts and “No inspections yet”. Home refreshes on focus.

## 3. Inspection list tab
```text
+--------------------------------+
| Inspections                    |
| 2 in progress · 12 submitted   |
| IN PROGRESS                    |
| [photo] Site / safety [status] |
| SUBMITTED                      |
| [photo] Site / safety [status] |
|        [New inspection]        |
| Home  Inspections  Profile     |
+--------------------------------+
```
One FlashList holds headings and rows, newest first within each group. Pull to refresh reads MMKV again. Empty state offers “Start your first inspection”; unreadable storage shows a friendly error and Try again.

## 4. Checklist form
```text
+--------------------------------+
| Back   New/Continue/Edit        |
| [Site                       ]  |
| Is the site safe? [Yes] [No]    |
| Photos                         |
| [photo] [photo] [photo] ->     |
| [Take photo] [From gallery]    |
| [Save as draft] [Submit]        |
+--------------------------------+
```
New starts empty. Draft resumes saved values. Edit submitted shows Save changes only. Preview is read only and shows Edit only. Missing answers show a red summary plus field errors after Submit. Camera denial shows a settings dialog. Back with unsaved changes asks whether to save or discard. The tab bar is hidden here.

## 5. Profile tab
```text
+--------------------------------+
| Profile                        |
| [avatar] Name and email        |
| APP                            |
| Version                  1.0.0 |
| Log in with      dummyjson.com |
| [          Log out          ]  |
| Home  Inspections  Profile     |
+--------------------------------+
```
Profile reads the authenticated user. Log out opens a confirmation dialog, then clears the token and saved user while preserving inspections.
