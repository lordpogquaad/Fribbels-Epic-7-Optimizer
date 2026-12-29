# Architecture

<!-- Generated: 2026-12-29 | Files scanned: 14 | Token estimate: ~550 -->

## Processes

```text
Electron main ──window, IPC──> Renderer (jQuery)
                                 │  spawn + HTTP/JSON ──> Java backend (backend.jar)
                                 │  spawn + stdin/stdout ─> Python scanner (Scapy)
                                 └─ HTTPS ──> decode API, hero data, RTA sites
```

## How each starts

| Process  | Entry                                           | Started by                                 |
| -------- | ----------------------------------------------- | ------------------------------------------ |
| Main     | `1. App/5. Dev Only/main.dev.js`                | Electron (`main` in `1. App/package.json`) |
| Renderer | `1. App/2. Frontend/1. Source/1. HTML/app.html` | main: `createWindow`                       |
| Backend  | `com.fribbels.Main`                             | renderer: `Subprocess.initialize`          |
| Scanner  | `scanner.py`                                    | renderer: `launchScanner` in `scanner.js`  |

- Dev: `1. App/1. Master/1. BAT/start-dev.bat` → `yarn dev` → `webpack serve` (`webpack.config.renderer.dev.js`) → `start-main-dev` → `electron .`
- Java binary: `JAVA_HOME`, else `java` on PATH; jar folder from `Files.getJarPath`.
- Renderer bootstrap: `init.js` → `inputHandler.js`.

## Data flow

- Backend handshake: binds localhost from port 8130 (retries to 8139) → prints `BACKEND_PORT:<n>` → renderer sets `globalThis.backendPort`.
- Calls: UI → `Api` (`api.js`, axios POST) → handler → in-memory DB.
- Scan: `scanner.py` sniffs TCP 3333/5222 → hex on stdout → `scanner.js` → remote `/getItems` decode → export text → `importer.js` → `/items/*`.
- Close: main sends `app-close` → renderer kills scanner and Java → sends `closed` → main quits (not on macOS).

## Sources

- `1. App/2. Frontend/1. Source/4. JS/6. Shared/3. Services/subprocess.js`
- `1. App/2. Frontend/1. Source/4. JS/4. Importer Tab/1. Scanner/scanner.js`
- `1. App/2. Frontend/1. Source/7. PY/1. Scanner/1. Core/scanner.py`

See also: `backend.md`, `frontend.md`, `data.md`, `dependencies.md`.
