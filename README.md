# LXBranchTick

**0.1.1**  In the offline page, press **Alt + /** to find a button or field. Enter moves focus without activating it. Esc returns to your work. Keyboard focus is easier to see and the page respects reduced motion.


A local task outline for turning a project into checkable steps. See progress by branch and export an entire checklist, even when the view is filtered. No account, server or installation required.

[**Download LXBranchTick.html**](https://github.com/xytlx/LXBranchTick/releases/latest/download/LXBranchTick.html) · [All downloads](https://github.com/xytlx/LXBranchTick/releases/latest) · [Chinese guide](README.zh-CN.md)

![English workspace with the built-in example](docs/preview.png)

## Start here

1. Save **LXBranchTick.html** in a folder you intend to keep. Double-click it to open it in your desktop browser. You can use the file offline.
2. Try checking a branch in the example and undoing it. Choose **New list** to start fresh, or **Import** to paste a checklist or choose one file.
3. Use **Export** to save Markdown for later editing or a CSV report for a spreadsheet. Look in your browser’s downloads. You do not need the source ZIP to use the app.

The first launch is in English. Choose **Simplified Chinese** or **English** in the toolbar or a dialog. The browser remembers your choice when storage is available. The example has translated labels. Edited or imported task text stays as entered.

## Use the outline

- Click a title to edit it. Use the pencil for the list name. Add a top-level task with **Add task**. The three-dot menu adds a sibling or child, rearranges a subtree or removes it.
- Indenting moves a task under the preceding sibling. Outdenting places it after its parent and keeps subsequent siblings in their original branch.
- Only tasks without children count. A branch with a dash is partly complete. Checking a branch affects all its descendants, including hidden ones. The percentage reserves 100% for full completion.
- Choose a branch on the left. Status and text filters show matching steps with their ancestors. Matching a branch title includes its descendants. Filters temporarily reveal folded matches. Counts describe the selected branch before filtering. Overall progress always covers the whole list.
- With a task title focused, press Enter to edit, Space to check, ↑ or ↓ to navigate, Alt + ← or → to change level and Alt + ↑ or ↓ to move. Use Ctrl or ⌘ + Z to undo, add Shift to redo. Esc cancels a dialog.
- Undo can restore a deleted branch, a replaced list or an edit for up to 40 changes in the current page session. Reloading clears history.

## Files and limits

Paste or import a UTF-8 checkbox list. Each nonblank line must be a task. For example,

~~~md
- [ ] Plan the trip
  - [x] Choose a date
  - [ ] Pack
    - [x] Map
    - [ ] Water
~~~

- Markdown export uses two spaces per level and recalculates parent boxes. Import recognizes tabs as four spaces and accepts plain checkboxes, bullets and numbered checklists. Align dedents with an earlier level. Headings, paragraphs and multiline tasks are unsupported.
- CSV exports every task with an outline number, level, title, full path, completion flag and counts. Reimport the original UTF-8 CSV with quotes intact. Number and level define the hierarchy. The path and counts are derived. Spreadsheet reformatting can change the data.
- CSV adds a reversible apostrophe to formula-like fields and leading apostrophes. Import untrusted data as text in your spreadsheet. Markdown preserves literal titles, including markup. Use a text editor to inspect untrusted files.
- One file per import, up to 32 MiB, 1,000 rows, 32 levels and 300 UTF-16 units per title. Both formats preserve order, depth, titles and leaf states. View settings, list names and undo history are outside the file formats.

## Privacy and backup

One list and its current editing draft are saved in browser storage when permitted. Data is local and unencrypted. Use one window at a time. If saving is blocked or a second window changes the list, export your work before leaving. Moving or renaming the HTML file, using a different browser profile, clearing storage or closing a private session can make data unavailable. Keep regular Markdown backups. To restore, open the app and import a backup. The original input file stays unchanged.

[License](LICENSE) · [Rights and credits](RIGHTS.md)
