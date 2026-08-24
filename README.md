# Certificreate

Certificreate is a Next.js application for creating polished course-completion
certificates. The current experience previews a reference-based certificate with
recipient, course, completion date, and instructor details.

## Development

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Commands

- `npm run dev` - start the development server
- `npm run build` - create a production build
- `npm run start` - start the production server
- `npm run lint` - run ESLint

## Current Scope

The first release is a local-only certificate studio. It currently includes the
certificate template and preview workspace. Form editing, PNG/PDF export, local
brand settings, certificate history, and additional templates are planned next.

No test runner or automated test command is configured yet.

## Project Structure

- `app/` - Next.js App Router pages and global styles
- `components/certificate/` - reusable certificate template component
- `public/` - static assets

## Deployment

The planned deployment target is Render. Production deployment configuration
will be added as the export and rendering pipeline is implemented.
