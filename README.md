# Gemtext for Zed

Zed editor extension providing syntax highlighting, document outline, and code block language injections for **Gemtext** (Gemini hypertext format specification v0.24.1).

## Supported file formats

- `.gmi`
- `.raw_gmi`

## Features

All Gemtext v0.24.1 line types and both parser modes (normal and pre-formatted) are supported via the bundled `tree-sitter-gemtext` grammar (ABI 14):

- **Headings**: `#`, `##`, `###` (with outline navigation via `outline.scm`)
- **Links**: `=>` with optional whitespace, URI, and optional link label
- **List items**: `* ` (strictly asterisk followed by space)
- **Quotes**: `>`
- **Preformatted blocks**: ```` ``` ```` toggle lines with optional alt text on opening lines and ignored trailing text on closing lines
- **Language injections**: alt text on opening preformatted toggle lines (e.g., ```` ```rust ````) is passed to Zed as `@injection.language`
- **Line endings**: handles CRLF, LF, CR, and unclosed preformatted blocks / lines at EOF
- **Unicode**: full UTF-8 support

## Local installation in Zed

1. Open Zed and run **`zed: install dev extension`** from the command palette (or open **Extensions** → **Install Dev Extension**).
2. Select this repository directory (`/home/stanislav/Projects/gemtext-zed`).
3. Open any `.gmi` or `.raw_gmi` file.

> Note: Installing a dev extension with a Tree-sitter grammar requires Rust (`wasm32-wasip2` target) and WASI SDK (Zed downloads WASI SDK automatically if missing).

## Publishing

When pushing this repository to GitHub or Codeberg, update `extension.toml`:

- Replace `[grammars.gemtext].repository` with the public Git repository URL (instead of `file://...`).
- Optionally add a top-level `repository = "..."` field pointing to the remote repository.
- Update `rev` if the grammar commit changes.

## Grammar development & tests

The Tree-sitter grammar lives in `tree-sitter-gemtext/` (pre-generated parser files in `tree-sitter-gemtext/src/` are committed because Zed compiles them directly):

```bash
cd tree-sitter-gemtext
npm install
npm run generate   # tree-sitter generate --abi=14
npm test           # tree-sitter test
```
