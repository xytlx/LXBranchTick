# Verifying LXBranchTick 0.1.0

The shipped HTML is the application. It needs no build step or dependencies. These checks are for contributors. Run them only on a trusted copy of the source and HTML. The model tests execute the script inside the HTML.

## Reproduce

Use Node.js 24 with Playwright 1.62.1 available to Node and local installations of Edge and Chrome. The checks open temporary browser profiles in offline mode. Run from the source directory.

~~~sh
node tests/core.cjs
node tests/browser.cjs LXBranchTick.html msedge
node tests/edges.cjs LXBranchTick.html msedge
node tests/browser.cjs LXBranchTick.html chrome
node tests/edges.cjs LXBranchTick.html chrome
~~~

The first argument after the script can point to a separate release HTML. A final optional argument for the browser scripts selects an existing screenshot folder. Tests generate fictional data in memory and read the bytes of actual downloads.

## Coverage

| Area | Checks |
| --- | --- |
| Data model | Eight cases including partial branches, repeated names, subtrees, indentation, 100 rows at five levels, malformed input, exact bounds, quoting and formula prefixes |
| Main workflow | Open from a local file, paste, import, check a branch, search, fold, filter, undo, redo, remove and restore, reload drafts, edit in two languages, reject invalid preferences and work with blocked storage |
| Interchange | UTF-8 Markdown and CSV download and reimport, Chinese headers, punctuation, long labels, tabs and literal markup |
| Recovery | Invalid UTF-8, disabled replacement, change language with a text selection, recover from a competing window and distinguish partial progress from 100% |
| Desktop layout | 1440×930, 1280×720, 1024×680 and reduced desktop viewports of 800×520 and 720×465, plus 150% CSS zoom. Keyboard focus and operation checked with Playwright |
| Network | Offline context, check page errors and outgoing requests. Edge’s internal downloads panel is separate from web traffic |

## Local verification environment

- Windows 11 Pro, build 22631, Microsoft Edge 159.0.4402.78 and Google Chrome 158.0.8127.108. Node.js 24.22.3 and Playwright 1.62.1.
- macOS and Safari were not tested. Viewport and CSS zoom checks do not exercise the browser’s zoom menu. No screen reader certification or user study is claimed.
- No hosted workflow is required. For a new version, rerun both browsers against the exact file being distributed and compare the archive contents and checksums.

## Manual check

Open the saved HTML while disconnected. Mark a branch complete, undo it and switch languages. Paste a list with two identically named steps in different branches. Check that both appear in the CSV with different outline numbers. Import a malformed list, correct the indicated row and try again. Export Markdown, reopen it in a new session and compare the ordering and leaf states.
