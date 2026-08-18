# Support API

A backend REST API for managing support tickets.

This project was built as a learning project to practice Node.js, Express, TypeScript, Zod, and SQLite.

## Features

- Create support tickets
- Get all tickets
- Get a ticket by ID
- Update tickets
- Delete tickets
- Filter tickets by status and priority
- Validate incoming data with Zod
- Centralized error handling
- SQLite database
- Ticket statistics

## Tech Stack

- Node.js
- Express
- TypeScript
- Zod
- SQLite
- better-sqlite3

## Project Structure

```text
src/
├── controller/
│   └── ticketsController.ts
├── data/
│   └── migrate.ts
├── middleware/
│   └── errorHandler.ts
├── repository/
│   └── ticketsRepository.ts
├── routes/
│   └── support.routes.ts
├── types/
│   └── ticket.types.ts
└── server.ts


Install the project dependencies:

"npm install"

Environment Variables

Create a .env file in the project root:

"PORT=8080"

Running the Project

"npm run dev"

The development server runs the TypeScript source using tsx and automatically restarts when files change.

Build

"npx tsc"

This compiles the TypeScript files from src/ into JavaScript files in dist/.

Production

"npm start"

This runs the compiled JavaScript server from dist/.