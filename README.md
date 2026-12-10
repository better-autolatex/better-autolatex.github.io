# BETTER AutoLaTeX

In my Intro to Proofs and Real Analysis class, we were required to write our take-home midterm and final exams on Google Docs instead of Overleaf. This was to allow the teacher to see each keystroke that was made and check the document for cheating. However this means that to render any LaTeX we had to use a relatively buggy and annoying extension called Auto-LaTeX. While it did serve its purpose, it left a lot of headaches for the class. I decided to try and make a much better version of this extension (hence the name) using Claude so that we could use LaTeX in piece.

My teacher actually liked my original prototype so much that she allowed a test run of this extension for the final.

**Website:** <a href="https://better-autolatex.github.io" target="_blank">https://better-autolatex.github.io</a>

<a href="https://better-autolatex.github.io/better-autolatex.zip" target="_blank" rel="noopener noreferrer">Download the extension ZIP</a>

## Features

- Compile the document with LuaLaTeX via <a href="https://texlive.net" target="_blank">texlive.net</a>, with no local TeX install needed
- Split-screen PDF preview inside the Docs tab like Overleaf
- Download the rendered PDF
- Converts Google Docs bold/italic/underline, tables, images, soft line breaks, and page breaks
- Built-in preambles for `article` and `exam`, plus a custom preamble per document and uploadable `.sty` files
- In-document LaTeX syntax highlighting and environment indentation with an optional auto-format mode


## How it works

1. The content script reads the document (via a copy of the editor contents, falling back to Docs' HTML/text export) and converts it to LaTeX source.
2. The background service worker wraps it in the chosen preamble and POSTs it, along with any images and `.sty` files, to texlive.net, which returns the compiled PDF.
3. Syntax highlighting is applied through a small Google Apps Script web app (<a href="AppsScript.gs" target="_blank">AppsScript.gs</a>), since extensions can't edit Docs formatting directly.

\* Note this project, unlike all of the other repositories I have, was coded almost entirely by an LLM. Still, I felt like this was a useful tool to share!
