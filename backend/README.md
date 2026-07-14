# Synapse Backend

FastAPI service that clones a GitHub repository from a URL. See the
[root README](../README.md) for the full project overview.

## Requirements

- [uv](https://docs.astral.sh/uv/getting-started/installation/)
- Git available on your PATH

uv provisions the Python version pinned in `.python-version` (3.12), so a separate
Python installation is not required.

## Running

```bash
uv sync
uv run uvicorn main:app --reload
```

The API listens on `http://127.0.0.1:8000`.

## Dependencies

Declared in `pyproject.toml` and pinned in `uv.lock`:

```bash
uv add <package>       # add a runtime dependency
uv remove <package>    # remove a dependency
uv sync                # match the environment to the lockfile
```

Commit `pyproject.toml` and `uv.lock` together.

## Layout

- `main.py` - API entry point with the `/clone` route.
- `app/cloner.py` - Git clone implementation.
- `app/parser.py` - Placeholder for parsing logic.
- `app/metadata.py` - Placeholder for metadata extraction.

Cloned repositories are written to `cloned_repo/`, which is ignored by Git.
