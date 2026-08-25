# Feature 2: Form + live preview

## Summary

Built the browser-based certificate form and live preview flow for the Black Border certificate. The form now controls a single client-side state model, updates the preview in real time, and keeps the preview readable when inputs are blank or partially filled.

## Goal

Allow a user to edit the certificate details in a simple form on the left and see the same values reflected instantly in the certificate preview on the right, without adding persistence or export logic.

## In scope

- Input controls for recipient name, course title, completion date, and instructor signatory
- Real-time form-to-preview data binding
- A polished two-column certificate studio layout
- Graceful fallback values for blank or partial inputs

## Out of scope

- Local storage persistence
- Template switching
- PNG/PDF export
- Brand settings and logo upload
- Validation beyond simple empty-state handling

## Verification

- Command: `npm run build`
- Result: success
- Evidence: Next.js production build completed successfully and generated the app route.

## How to try it

1. Run `npm run dev`
2. Open the app in the browser
3. Type into the certificate form
4. Confirm the preview updates immediately
5. Clear a field and verify the preview falls back gracefully rather than breaking the layout
