# Git Workflow

## Branching

- `main`: Protected integration branch.
- Create short-lived feature branches from `main` using descriptive names (e.g., `feat/module-1-auth`, `fix/health-check`).

## Commits & Pull Requests

1. Keep commits focused and descriptive.
2. Never commit `.env` files, API keys, or secrets.
3. Run local checks (frontend build, backend tests) before opening a PR.
4. Fill out all sections of `.github/pull_request_template.md`.
5. Every feature module PR should maintain vertical ownership across frontend, backend, database, and tests.
