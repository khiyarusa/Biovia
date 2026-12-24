# Biovia troubleshooting (English)

- **3D body missing:** WebGL2 may be unavailable; a 2D fallback is shown. Lower Quality to Potato/Low in Settings, or update the browser/driver.
- **Progress or scenes disappeared:** local storage was cleared or private mode was used. Corrupt entries keep a `:backup` copy. Export Free Lab scenes as JSON before clearing browser data.
- **Offline reload fails:** load the web app online once so the service worker caches the shell; reconnect once if cache version changed.
- **Copy caption blocked:** use "Download caption" instead; clipboard permission may be denied.
- **Fonts or layout look wrong:** switch language/theme once; ensure zoom is not 200% with a narrow window (layout wraps; pinch zoom is CSS-driven).
- **Desktop installers missing:** this release ships the web bundle; Tauri desktop bundles require Rust toolchain build (see release notes).


## v2 troubleshooting

- **3D is slow or hot:** Settings → Quality: try Medium/Low/Potato; turn off Post-processing; use a lower density or larger-text option if needed. On battery, unplugged ≤20% automatically steps the tier down where the browser exposes Battery Status.
- **Scene looks blank:** if WebGL is unavailable Biovia shows a 2D body map with selectable parts instead of a blank canvas. Check that hardware acceleration is enabled; reload once.
- **A lab tab is covered by a guide on small screens:** the first-journey banner becomes an in-flow card on labs and a floating card only on the 3D body; dismiss it with × or finish the journey.
- **Data disappeared after clearing browser storage:** progress/settings/journey state are local-only (no account/server); clearing site data resets them.
