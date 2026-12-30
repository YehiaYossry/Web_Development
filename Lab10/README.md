# Lab 10: Docker, CI and Railway

Books API (Express + MongoDB).

## Run

    npm install
    npm test

    docker build -t first-time .
    docker run -p 5000:5000 first-time

    docker compose up --build

Then open http://localhost:5000/api/health. `docker run` alone has no database, so
`/books` needs Compose (or `--env-file .env`).

## Routes

| Method | Path | |
|---|---|---|
| GET | /api/health | `{ "status": "ok" }` |
| GET | /books | list books |
| GET | /books/:id | one book |
| POST | /books | body: `{ "title", "author" }` |
| DELETE | /books/:title | delete by title |

## Railway

- Root Directory: `/Lab10`
- Variable: `MONGO_URI=${{MongoDB.MONGO_URL}}`
- Settings: Generate Domain, turn on Wait for CI
