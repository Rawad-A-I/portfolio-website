# Portfolio Website

Personal portfolio site showcasing projects, skills, and contact information.

Repository: https://github.com/Rawad-A-I/portfolio-website

## Stack

- [Next.js](https://nextjs.org/) 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- ESLint

## Getting started

### Prerequisites

- Node.js 20+
- npm

### Install

```bash
npm install
```

### Environment variables

Copy the example file and adjust values as needed:

```bash
cp .env.example .env.local
```

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | No | Public site URL for metadata and absolute links |
| `CONTACT_EMAIL_TO` | No | Destination inbox for contact form submissions |
| `RESEND_API_KEY` | No | Resend API key when email delivery is wired up |

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production build

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

## API routes

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Health check |
| `POST` | `/api/contact` | Contact form submission stub |

### Contact payload

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "message": "Hello, I'd like to connect."
}
```

Successful responses use `{ "ok": true, "data": ... }`. Errors use `{ "ok": false, "error": { "code", "message", "details?" } }`.

## Project structure

```text
app/
  api/          Route handlers (backend)
  layout.tsx    Root layout
  page.tsx      Home page
components/     Shared UI components
lib/
  api/          API response and error helpers
  validation/   Request validation
public/         Static assets
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm start` | Run production server |
| `npm run lint` | Run ESLint |
