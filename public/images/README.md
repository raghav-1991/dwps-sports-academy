# Static images

Files here are served from the site root — `public/images/foo.png` → `/images/foo.png`.
They are copied into `dist/` verbatim at build time and are not hashed or bundled,
so reference them by plain path rather than importing them.

## Expected assets

| File | Used by | Notes |
| --- | --- | --- |
| `dwps-logo.png` | `src/components/ui/Logo.jsx` | Official school lockup (crest + wordmark), 2048×439. Rendered on a white plate in the navbar and footer. If missing, `Logo` falls back to the crest wordmark instead of showing a broken image. |
