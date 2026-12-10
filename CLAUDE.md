# Working on youssefelkarmi.tech

## Git and deploy (read before pushing)
- Branches: `develop` (dev site, password-protected) and `main` (production). Keep them identical:
  push to `develop`, then fast-forward `main` to the same commit.
- Before every commit and push: `git fetch origin` and `git rebase origin/main`.
  The owner also commits from other sessions; never overwrite their work and never force-push.
- Production: the VPS polls GitHub every minute and runs `docker compose up -d --build`.
  A push to `main` is live in about 2 to 9 minutes.
- Check what is live: `curl -s https://youssefelkarmi.tech/version.json` shows the deployed commit.
  The deploy is done when its `commit` equals `git rev-parse origin/main`.
- If the build fails on the VPS, the previous container keeps running; `version.json` stays on the old commit.
  Log on the VPS: `/var/log/deploy-youssefelkarmi.tech.log` (no SSH from cloud sessions; ask the owner).
- `next dev` generates an `AGENTS.md`; do not commit it.
- Commit only source changes; never `.env` or secrets.

## Checks before pushing
- `pnpm typecheck` (use pnpm 10). GitHub Actions runs the same check on every push.

## Content rules from the owner
- Never mention Kognivera, Soriana or City Club anywhere.
- Palette: at most 3 colours. Content only from the owner's real CV facts; nothing invented.
