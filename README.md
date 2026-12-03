# Angular Pagination Frontend

Standalone Angular application for the Spring Boot pagination API shared in this conversation.

## Stack

- Angular 19
- TypeScript strict mode
- Standalone components
- HttpClient
- RxJS
- Server-side pagination, search and sorting

## Requirements

- Node.js 20.11+ (Node.js 22 LTS recommended)
- npm 10+

## 1. Install dependencies

```bash
npm install
```

## 2. Start the Spring Boot backend

Start the companion Spring Boot pagination API on `http://localhost:8080`.

The backend endpoint should be:

`GET http://localhost:8080/api/users`

Expected query parameters: `page`, `size`, `search`, `sortBy`, `direction`.

## 3. Run Angular

```bash
npm start
```

Open `http://localhost:4200/users`.

The development environment points to `http://localhost:8080/api`. If you prefer using the included Angular dev proxy, change `environment.ts` apiBaseUrl to an empty string and add `--proxy-config proxy.conf.json` to the `start` script.

## 4. Production build

```bash
npm run build
```

Build output is generated under `dist/angular-pagination/browser`.

For deployment, set `src/environments/environment.prod.ts` `apiBaseUrl` to the deployed API base URL, or serve the frontend and API behind the same origin with `/api` reverse-proxy routing.

## Features

- Server-side pagination (zero-based page index)
- Page sizes: 10, 20, 50 and 100
- Search by name/email with 300 ms debounce
- Server-side sorting by ID, name, email and created date
- Loading state, empty state, API error message and retry
- Responsive table layout
- Strict TypeScript and Angular template checking

## Backend compatibility

The UI expects the response fields `content`, `pageNumber`, `pageSize`, `totalElements`, `totalPages`, `first`, `last`, and `empty`, matching the Spring Boot `PageResponse<T>` DTO from the companion project.

## Production checklist

- Configure the correct production API URL and HTTPS.
- Configure backend CORS for the exact frontend origin (or use a same-origin reverse proxy).
- Add authentication/authorization if the API is protected.
- Run `npm audit` and keep Angular dependencies patched.
- Add unit/e2e tests and CI build checks for your deployment process.
