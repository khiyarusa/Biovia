# Local setup

## Web app
- Node 20+ and npm 10+.
- `npm install`
- `npm run dev` for local development.
- `npm run test`, `npm run e2e`, `npm run lint`, `npm run typecheck`, `npm run build`.

## Tauri desktop shell
- Rust stable and the Tauri 2 CLI prerequisites.
- Linux (Ubuntu/Debian) system packages: `libwebkit2gtk-4.1-dev build-essential curl wget file libxdo-dev libssl-dev libayatana-appindicator3-dev librsvg2-dev`.
- Windows: WebView2 runtime and MSVC build tools.
- macOS: Xcode command line tools.
- Check config alignment: `npm run check:tauri`.
- Linux/Windows/macOS line endings are normalised by `.gitattributes` (`eol=lf`); Windows users can set `core.autocrlf input`.
