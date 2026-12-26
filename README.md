# LXBranchTick 0.1.0

A local task outline for turning a project into checkable steps. See progress by branch and export an entire checklist, even when the view is filtered. No account, server or installation required.

## Start here

1. Save **LXBranchTick.html** in a folder you intend to keep. Double-click it to open it in your desktop browser. You can use the file offline.
2. Try checking a branch in the example and undoing it. Choose **New list** to start fresh, or **Import** to paste a checklist or choose one file.
3. Use **Export** to save Markdown for later editing or a CSV report for a spreadsheet. Look in your browser’s downloads. You do not need the source ZIP to use the app.

The first launch is in English. Choose **简体中文** or **English** in the toolbar or a dialog. The browser remembers your choice when storage is available. The example has translated labels. Edited or imported task text stays as entered.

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

## 简体中文

**多层任务拆解与进度**。将 **LXBranchTick.html** 保存到固定文件夹，双击即可离线使用。首次为英文，点右上角 **简体中文** 切换。无需解压源码、安装程序或登录账号。

1. 试着勾选示例分支，再点撤销。点“新建清单”从空白开始，或点“导入”粘贴任务、选择一个 UTF-8 文件。确认替换前先检查行数和进度。
2. 点任务名编辑，点三点菜单添加同级任务、子任务、升降级、移动或删除。降一级会移入前一个同级任务，升一级会移到原父任务之后。只统计末级任务。横线代表部分完成，勾选分支会同时改变隐藏的子任务。
3. 点“导出”选择 Markdown 或 CSV，再从浏览器下载列表查找。筛选不会缩小导出范围。Markdown 每层缩进两个空格，父任务状态自动汇总。CSV 包含所有任务、完整路径及层级编号。重新导入 CSV 时请用本程序导出的原件，避免表格软件改变编号或引号。

每次导入一份文件，最大 32 MiB、1,000 行、32 层，单行任务名最多 300 个 UTF-16 单元。每个非空行都应包含复选框。不要混入普通段落或标题。CSV 在疑似公式前加单引号，请按文本导入外部表格。Markdown 保留原始符号，未知来源请用纯文本查看。

任务标题获得焦点后，按空格勾选、回车编辑、Alt 加左右箭头升降级、Alt 加上下箭头移动。Ctrl 或 ⌘ 加 Z 撤销，加 Shift 重做。当前页面最多保留 40 步操作，刷新后撤销历史清空。

浏览器允许时在本机保存一份清单和当前草稿，不加密，不上传。请单窗口使用。移动网页、切换浏览器、清理数据或关闭隐私窗口后可能无法找回清单。请经常导出 Markdown 备份，遇到保存警告时先导出再关闭。恢复时导入备份即可。

[Testing](docs/testing.md) · [Rights](RIGHTS.md) · [MIT license](LICENSE)
