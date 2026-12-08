# youssefelkarmi.tech

Payload CMS 3 (Next.js) + PostgreSQL, run with Docker on the VPS.

- Site: https://youssefelkarmi.tech
- Admin: https://youssefelkarmi.tech/admin

## Deploy
Push to `main`. Every minute the VPS checks GitHub; on a new commit it pulls into
`/var/www/youssefelkarmi.tech` and runs `docker compose up -d --build`.
Log: `/var/log/deploy-youssefelkarmi.tech.log`.

Database migrations in `src/migrations` run automatically when the app starts.
After changing collections, create one locally with:

    pnpm payload migrate:create <name>

## Local development
    cp .env.example .env   # point DATABASE_URL at a local Postgres
    pnpm install
    pnpm dev

## Server layout
- `docker-compose.yml`: `app` (Payload, port 3000 on 127.0.0.1 only) and `db` (Postgres 17, internal only)
- Volumes: `pgdata` (database), `media` (uploads)
- Host Nginx proxies the domain to `127.0.0.1:3000`; HTTPS via Certbot
- Secrets live only in `/var/www/youssefelkarmi.tech/.env` on the VPS (not in git)
