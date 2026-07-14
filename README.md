# Synapse

Synapse is a small full-stack app for cloning a GitHub repository from a URL. It uses a FastAPI backend for the clone request and a React + Vite frontend for the UI.

## What it does

- Accepts a repository URL in the frontend.
- Sends the URL to the backend at `http://127.0.0.1:8000/clone`.
- Clones the repository into `backend/cloned_repo` on the backend machine.
- Returns a success or failure message to the UI.

## Project Structure

- `backend/` - FastAPI service and repository cloning logic.
- `backend/main.py` - API entry point with the `/clone` route.
- `backend/app/cloner.py` - Git clone implementation.
- `backend/app/parser.py` - Placeholder for parsing logic.
- `backend/app/metadata.py` - Placeholder for metadata extraction.
- `backend/pyproject.toml` - Backend dependencies and project metadata.
- `backend/uv.lock` - Locked dependency versions; commit changes to this file.
- `backend/.python-version` - Python version uv provisions for the backend.
- `synapse-frontend/` - React UI built with Vite.

## Tech Stack

- Backend: FastAPI, Pydantic, GitPython, Uvicorn
- Frontend: React 19, Vite
- Python tooling: [uv](https://docs.astral.sh/uv/) for dependency and environment management

## Prerequisites

- [uv](https://docs.astral.sh/uv/getting-started/installation/) installed
- Node.js 18+ recommended
- Git installed and available on your system PATH

You do not need to install Python yourself. The backend pins its version in
`backend/.python-version`, and uv downloads a matching interpreter automatically.

## Setup

### Option 1: Native Setup (uv & Node)

#### 1. Start the backend

```bash
cd backend
uv sync
uv run uvicorn main:app --reload
```

`uv sync` creates the `.venv` and installs the exact dependency versions locked in
`uv.lock`. `uv run` executes commands inside that environment, so there is no
virtual environment to activate manually — on any platform, including Windows.

The backend will run on `http://127.0.0.1:8000`.

#### 2. Start the frontend

```bash
cd synapse-frontend
npm install
npm run dev
```

The frontend will run on Vite's default development server, usually `http://127.0.0.1:5173`.

### Option 2: Docker Setup

Alternatively, run both services with Docker Compose:

```bash
docker-compose up --build
```

The backend will be available at `http://localhost:8000` and the frontend at `http://localhost:5173`.

## Managing backend dependencies

Dependencies are declared in `backend/pyproject.toml` and pinned in `backend/uv.lock`.
Edit them through uv rather than installing packages ad hoc, so the lockfile stays
in sync:

```bash
cd backend
uv add <package>            # add a runtime dependency
uv add --dev <package>      # add a development-only dependency
uv remove <package>         # remove a dependency
uv sync                     # match your environment to the lockfile
```

Commit both `pyproject.toml` and `uv.lock` whenever dependencies change.

## Usage

1. Open the frontend in your browser.
2. Paste a GitHub repository URL.
3. Click **Clone Repository**.
4. The app will call the backend and clone the repository into `backend/cloned_repo`.

## API

### `POST /clone`

Request body:

```json
{
  "url": "https://github.com/user/repository.git"
}
```

Success response:

```json
{
  "message": "Successfully cloned the repository."
}
```

Failure response:

```json
{
  "detail": "Cloning failed. Please check the URL."
}
```

## Notes

- The frontend currently shows clone progress and success/error state only.
- CORS is configured for the local Vite development origins used by the frontend.
- The clone target directory is removed and recreated on each request if it already exists.
- `parser.py` and `metadata.py` are present for future analysis features, but they are not wired into the current flow.

## Future Work

- Add repository parsing and metadata extraction.
- Persist cloned repository details and analysis results.
- Expand the UI beyond the current clone form and status display.
