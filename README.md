# TV Maze Series Explorer

React + Node technical test that lets users search TV shows, open a details view, mark episodes as watched, and post comments for a show or a specific episode.

## Features

- Search series using the public TV Maze API.
- Show details with poster, summary, genres, and episodes grouped by season.
- Mark episodes as watched (persisted in Postgres).
- Post comments for the show or a selected episode (persisted in Postgres).

## Stack

- React + Vite (TypeScript 5.9.3)
- Node 24 + Express API
- Postgres 16
- Shared domain/usecases in `packages/shared`

## Architecture (Clean Architecture style)

- `packages/shared`: domain models + usecases (pure and testable)
- `apps/web`: UI + app layer + infra (TV Maze client + API client)
- `apps/server`: API + persistence (routes -> services -> repositories)

## Requirements

- Node >= 24 (npm >= 10)
- Docker (optional, for DB and production-like run)
- Postgres 16 (if not using Docker)

## Local development (recommended)

```bash
npm install
docker compose up -d db
npm run dev
```

- Web: `http://localhost:5173`
- API: `http://localhost:7777`

## Local development (without Docker)

Create a local Postgres database and user:

```bash
brew install postgresql@16
brew services start postgresql@16
psql postgres -c "CREATE USER tvmaze WITH PASSWORD 'tvmaze';"
psql postgres -c "CREATE DATABASE tvmaze OWNER tvmaze;"
```

Then:

```bash
npm run dev
```

## Docker (full stack)

```bash
docker compose up --build
```

- App + API at `http://localhost:7777`

## Scripts

- `npm run dev` - start shared build + server + web (watch mode)
- `npm run test` - unit tests in `packages/shared`
- `npm run build` - build all packages/apps

## API routes

- `GET /api/watched?showId=ID`
- `PUT /api/watched` body: `{ showId, episodeId, watched }`
- `GET /api/comments?showId=ID&episodeId=ID`
- `POST /api/comments` body: `{ showId, episodeId?, author?, body }`

## Notes

- The web app uses the TV Maze public API for search/details/episodes.
- Watched state and comments are stored in Postgres via the local API.
