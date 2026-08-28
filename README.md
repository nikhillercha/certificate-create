# Certificreate

Certificreate is a local-first certificate studio for creating polished,
branded course-completion certificates. Enter the certificate details, preview
the result live, and export a high-resolution PNG without leaving the studio.

![Certificreate certificate studio](public/certificate-studio.png)

## Features

- Black Border certificate template with responsive styling
- Live preview for recipient, course, date, and instructor details
- High-resolution PNG export through Puppeteer
- Graceful fallback content for empty fields
- Server-side request validation with safe error responses
- Local-only workflow with no account or database required
- Focused unit tests with Vitest

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm

### Install

```bash
npm install
npx puppeteer browsers install chrome
```

The second command downloads Chrome for Testing into the local Puppeteer cache
used by the PNG export route.

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. Enter a recipient name, course or achievement, completion date, and
	 instructor name.
2. Review the live certificate preview.
3. Select **Export PNG**.
4. Open the downloaded `certificate.png` file.

The export request is transient. Certificate data is not stored by the server.

## API

### `POST /api/export/png`

Creates a PNG from the submitted certificate data.

Request body:

```json
{
	"recipientName": "Maya Rodriguez",
	"courseTitle": "Advanced React & Next.js",
	"date": "24/08/2026",
	"instructorName": "Brad Traversy"
}
```

Successful responses return an `image/png` attachment named
`certificate.png`. Invalid request bodies return `400`; render failures return
`500` with a safe user-facing error.

## Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npm test` | Run the Vitest unit test suite |
| `npm run test:watch` | Run Vitest in watch mode |

Run the main checks together before submitting changes:

```bash
npm run lint && npm test && npm run build
```

## Project Structure

```text
app/
	api/export/png/       PNG export route
	globals.css           Theme tokens and global styles
	layout.tsx            Root layout and metadata
	page.tsx              Certificate studio screen
components/
	certificate/          Certificate markup, styles, and unit tests
lib/
	certificate/          Puppeteer rendering and render queue
public/
	certificate-studio.png README screenshot
```

## Architecture Notes

- The app uses the Next.js App Router with TypeScript and Tailwind CSS v4.
- The interactive studio is a client component because form values update local
	React state.
- The PNG route runs on the server and uses one shared Puppeteer browser with a
	small render queue.
- Preview and export share the same certificate markup and styling source.
- Browser-local persistence, PDF export, additional templates, brand settings,
	and certificate history are planned follow-up features.

## Deployment

The planned deployment target is Render. The production service should run
`npm run build` followed by `npm run start`, keep Puppeteer in production
dependencies, and provide the Chrome for Testing cache during the build.

## Roadmap

- PDF export using the shared Puppeteer pipeline
- Multiple certificate templates and a style picker
- Local brand settings, colors, and logo upload
- Certificate history and saved last-used values
- Input formatting, validation, and long-name fitting
- Render production hardening and concurrency checks
