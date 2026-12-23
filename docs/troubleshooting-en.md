# Biovia troubleshooting (English)

- **3D body missing:** WebGL2 may be unavailable; a 2D fallback is shown. Lower Quality to Potato/Low in Settings, or update the browser/driver.
- **Progress or scenes disappeared:** local storage was cleared or private mode was used. Corrupt entries keep a `:backup` copy. Export Free Lab scenes as JSON before clearing browser data.
- **Offline reload fails:** load the web app online once so the service worker caches the shell; reconnect once if cache version changed.
- **Copy caption blocked:** use "Download caption" instead; clipboard permission may be denied.
- **Fonts or layout look wrong:** switch language/theme once; ensure zoom is not 200% with a narrow window (layout wraps; pinch zoom is CSS-driven).
- **Desktop installers missing:** this release ships the web bundle; Tauri desktop bundles require Rust toolchain build (see release notes).
