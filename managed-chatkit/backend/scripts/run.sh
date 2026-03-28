#!/usr/bin/env bash

# Start the Managed ChatKit FastAPI backend.

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"

cd "$PROJECT_ROOT"

if [ ! -d ".venv" ]; then
  echo "Creating virtual env in $PROJECT_ROOT/.venv ..."
  python -m venv .venv
fi

source .venv/bin/activate

echo "Installing backend deps (editable) ..."
pip install -e . >/dev/null

# Load env vars from the repo's .env.local (if present) so OPENAI_API_KEY
# does not need to be exported manually.  Also fall back to the frontend/.env
# file when running in the development workspace, since many people keep their
# Vite variables there.
ENV_FILE_ROOT="$PROJECT_ROOT/../.env.local"
ENV_FILE_FRONTEND="$PROJECT_ROOT/../frontend/.env"

if [ -z "${OPENAI_API_KEY:-}" ] && [ -f "$ENV_FILE_ROOT" ]; then
  echo "Sourcing OPENAI_API_KEY from $ENV_FILE_ROOT"
  # shellcheck disable=SC1090
  set -a
  . "$ENV_FILE_ROOT"
  set +a
fi

# fall back to workspace frontend .env for convenience
if [ -z "${OPENAI_API_KEY:-}" ] && [ -f "$ENV_FILE_FRONTEND" ]; then
  echo "Sourcing OPENAI_API_KEY from $ENV_FILE_FRONTEND"
  # shellcheck disable=SC1090
  set -a
  . "$ENV_FILE_FRONTEND"
  set +a
fi

if [ -z "${OPENAI_API_KEY:-}" ]; then
  echo "Set OPENAI_API_KEY in your environment or in .env.local before running this script."
  exit 1
fi

export PYTHONPATH="$PROJECT_ROOT${PYTHONPATH:+:$PYTHONPATH}"

echo "Starting Managed ChatKit backend on http://127.0.0.1:8000 ..."
exec uvicorn app.main:app --reload --host 127.0.0.1 --port 8000

