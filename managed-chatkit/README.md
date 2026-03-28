# Managed ChatKit starter

Vite + React UI that talks to a FastAPI session backend for creating ChatKit
workflow sessions.

## Quick start

```bash
npm install           # installs root deps (concurrently)
npm run dev           # runs FastAPI on :8000 and Vite on :3000
```

What happens:

- `npm run dev` runs the backend via `backend/scripts/run.sh` (FastAPI +
  uvicorn) and the frontend via `npm --prefix frontend run dev`.
- The backend exposes `/api/create-session`, exchanging your workflow id and
  `OPENAI_API_KEY` for a ChatKit client secret. The Vite dev server proxies
  `/api/*` to `127.0.0.1:8000`.

## Required environment

The frontend and backend both need access to the same key and workflow.  In
development you can keep them in a local file so you don’t have to export
environment variables every time you start the servers.

- `OPENAI_API_KEY` (backend only)
- `VITE_CHATKIT_WORKFLOW_ID` (frontend and backend)
- (optional) `CHATKIT_API_BASE` or `VITE_CHATKIT_API_BASE` (defaults to `https://api.openai.com`)
- (optional) `VITE_API_URL` (override the dev proxy target for `/api`)

### Recommendation

Create a file called `.env.local` in the workspace root (next to this README) and
put the values there.  The backend’s `backend/scripts/run.sh` will source
`.env.local` automatically, Vite is already configured to read from the root
env directory, and the Python application now loads both `../.env.local` and
`../frontend/.env` using `python-dotenv` when it starts.  That means you don’t
need to worry about how you launch the server – environment values are pulled
in either way.

Stay sure not to commit real keys to version control; the `.env.local` file is
ignored by default.

If you continue seeing 500s, examine the backend console output – it now logs
missing API keys, resolved workflow IDs, and the body of incoming requests,
which should make debugging much simpler.

If you already have a `.env` in `frontend/` it will still work, but the backend
won’t see it unless you copy the values or run the script from the frontend
folder.

Set the vars in the file or in your shell (or process manager) before running.
Use a workflow id from Agent Builder (starts with `wf_...`) and an API key from
the same project and organization.

## Customize

- UI: `frontend/src/components/ChatKitPanel.tsx`
- Session logic: `backend/app/main.py`
