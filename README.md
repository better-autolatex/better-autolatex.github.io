# BETTER AutoLaTeX

A Chrome extension that renders a Google Doc as a LaTeX PDF. Write LaTeX directly in Google Docs, then preview the compiled PDF in a split-screen panel next to the document or in a new tab.

**Website:** <a href="https://better-autolatex.github.io" target="_blank">https://better-autolatex.github.io</a>

<a href="https://better-autolatex.github.io/better-autolatex.zip" target="_blank" rel="noopener noreferrer">Download the extension ZIP</a>

## Features

- Compile the document with LuaLaTeX via <a href="https://texlive.net" target="_blank">texlive.net</a>, with no local TeX install needed
- Split-screen PDF preview inside the Docs tab (resizable), or open the PDF in a new tab
- Download the rendered PDF
- Converts Google Docs bold/italic/underline, tables, images, soft line breaks, and page breaks
- Built-in preambles for `article` and `exam`, plus a custom preamble per document and uploadable `.sty` files
- In-document LaTeX syntax highlighting and environment indentation (`Ctrl+Shift+F`), with an optional auto-format mode

## Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| `Ctrl+Shift+Z` | Render PDF |
| `Ctrl+Shift+X` | Download PDF |
| `Ctrl+Shift+F` | Format the document (double-tap to toggle auto-format) |
| `Ctrl+Shift+L` | Open the extension popup |

On macOS, use `Command` instead of `Ctrl`. Shortcuts can be changed at `chrome://extensions/shortcuts`.

## How it works

1. The content script reads the document (via a copy of the editor contents, falling back to Docs' HTML/text export) and converts it to LaTeX source.
2. The background service worker wraps it in the chosen preamble and POSTs it, along with any images and `.sty` files, to texlive.net, which returns the compiled PDF.
3. Syntax highlighting is applied through a small Google Apps Script web app (<a href="AppsScript.gs" target="_blank">AppsScript.gs</a>), since extensions can't edit Docs formatting directly.
