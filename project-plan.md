# Markdown to PDF Web App Plan

## 1. Overview

Build this as two separate apps in one repo: a React client for writing Markdown and showing live preview, and an Express server that accepts Markdown, renders it through a Handlebars HTML template, and uses Playwright to export the final PDF. Keep the browser-only preview in the client, and keep all PDF generation on the server so the architecture stays simple and easy to reason about.

## 2. Tech Stack

Frontend: Vite, React, Tailwind CSS v4.

Backend: Express.js, Handlebars via express-handlebars, Playwright, Markdown parser.

Support pieces: CORS for cross-origin requests, dotenv for environment config, nodemon for local backend reloads.

## 3. Required Packages

Frontend packages:
- react
- react-dom
- vite
- @vitejs/plugin-react
- tailwindcss
- @tailwindcss/vite

Backend packages:
- express
- express-handlebars
- playwright
- marked
- cors
- dotenv
- nodemon

Recommended split:
- client/package.json for frontend dependencies
- server/package.json for backend dependencies
- optional root package.json only if you want convenience scripts for running both together

## 4. Folder Structure

```text
markdown-to-pdf/
- client/
  - src/
    - components/
    - App.jsx
    - main.jsx
    - index.css
  - index.html
  - vite.config.js
  - package.json
- server/
  - src/
    - app.js
    - routes/
      - pdf.routes.js
    - controllers/
      - pdf.controller.js
    - services/
      - pdf.service.js
      - markdown.service.js
    - views/
      - layouts/
        - main.hbs
      - pdf.hbs
    - config/
      - handlebars.js
    - utils/
  - package.json
  - .env
- README.md
```

## 5. API Design

Keep the API small:

- GET /api/health
  - Purpose: simple server check
  - Response: { status: "ok" }

- POST /api/pdf
  - Purpose: accept Markdown and return a generated PDF
  - Request body:
    - markdown: string
    - title: optional string
  - Flow:
    - validate input
    - convert Markdown to HTML
    - inject HTML into Handlebars PDF template
    - open the rendered page in Playwright
    - generate PDF and stream it back
  - Response:
    - Content-Type: application/pdf
    - optionally set Content-Disposition so the browser downloads the file

Suggested request shape:
- { markdown: "# Hello", title: "My Document" }

## 6. Step-by-Step Implementation Plan

1. Initialize two separate projects, one for client and one for server.
2. Set up Tailwind v4 in the Vite React app and build a basic layout with a Markdown editor and live preview pane.
3. Add local Markdown parsing on the client for instant preview only; do not involve the backend in the live preview path.
4. Create the Express server with CORS, dotenv, and a health check route.
5. Configure Handlebars as the server view engine and create a PDF template that accepts rendered HTML content plus document metadata.
6. Add a Markdown-to-HTML service on the backend using marked.
7. Build the PDF generation service with Playwright, loading the rendered Handlebars HTML into a headless Chromium page and exporting PDF output.
8. Wire the POST /api/pdf route so the frontend can send Markdown and receive a PDF download.
9. Connect the client to the backend with a single form action, keeping client and server responsibilities separate.
10. Test the end-to-end flow with short, long, and formatted Markdown samples before polishing styles and error handling.

## 7. Optional Enhancements

- Add a file import/export flow for .md files.
- Add syntax highlighting in the live preview.
- Add PDF page settings like margins, header, footer, and page size controls.
- Add autosave in localStorage.
- Add a template selector for different PDF styles.
- Add request validation and better server-side error messages.
- Add a queue or rate limit if PDF generation becomes slow under load.
- Add Docker for easier local setup and deployment.
