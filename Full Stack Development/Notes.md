# Concept notes: Full Stack Web Development (Amazon)

Applied in `hotel-website` (see its README for file locations).

## 1. HTML
- Structure vs presentation: HTML describes meaning; CSS describes appearance.
- Semantic elements: `header`, `nav`, `main`, `section`, `article`, `footer`. They give landmarks for screen readers and search engines.
- One `h1` per page; headings in order.
- Forms: every control needs a `<label for>`; group with `fieldset`/`legend`; use the right `type` (`email`, `date`, `number`) and `required`.
- Accessibility: `lang` on `<html>`, `alt`/`aria-label` for non-text content, `aria-invalid` and `aria-describedby` for errors, `aria-live` for dynamic updates.
- Metadata: `<meta charset>`, `<meta name="viewport">` for responsive layouts.

## 2. CSS
- Cascade and specificity: later and more specific rules win; avoid `!important`.
- Box model: content, padding, border, margin; `box-sizing: border-box` simplifies sizing.
- Layout: flexbox (one dimension), grid (two dimensions); `repeat(auto-fit, minmax(240px, 1fr))` makes a responsive grid without breakpoints.
- Responsive design: mobile-first, relative units (`rem`, `%`), `min()`/`clamp()`, media queries for layout changes.
- Custom properties (`--brand`) centralise colours and sizes.
- `:focus-visible` keeps keyboard focus visible.

## 3. JavaScript (browser)
- DOM: select (`getElementById`, `querySelector`), create (`createElement`), update (`textContent`, `replaceChildren`).
- Use `textContent` for data; `innerHTML` with untrusted data allows XSS.
- Events: `addEventListener('submit' | 'input' | 'change')`; `preventDefault()` to stop default form submission.
- Async: `fetch` returns a Promise; `async/await`; `try/catch` for network and HTTP errors; `fetch` does not reject on 4xx/5xx, so check `res.ok`.
- Client-side validation: improves UX, but is never a security boundary; the server must validate again.
- ES modules: `type="module"`, `import`/`export`, top-level `await`.

## 4. HTTP
| Item | Notes |
|---|---|
| Model | Request/response, stateless; each request carries what the server needs |
| Methods | GET read, POST create, PUT/PATCH update, DELETE remove |
| Status codes | 200 OK, 201 Created, 204 No Content, 400 Bad Request, 404 Not Found, 409 Conflict, 500 Server Error |
| Headers | `Content-Type: application/json`, `Location` (new resource), `Accept` |
| Body | JSON for APIs; `JSON.stringify` / `res.json()` |
| URL | path identifies the resource, query string filters (`?type=suite`) |
| Safe / idempotent | GET is safe; PUT and DELETE are idempotent; POST is neither |

## 5. Backend and API basics (Node/Express)
- Node runs JavaScript outside the browser; Express adds routing and middleware.
- Middleware: functions `(req, res, next)` run in order: `express.json()` (parse body), `express.static()` (serve files), routers, error handler.
- REST design: nouns for resources (`/api/rooms`, `/api/bookings`), verbs from HTTP methods, consistent JSON errors.
- Validation and error handling: return `400` with field details, `404` for missing, `409` for conflicts, central handler for `500`.
- Separation of concerns: routes (HTTP) -> validation -> store (data).
- Persistence: in-memory is simple but ephemeral; a database is the next step.
- Not covered in the demo (next steps): authentication, CORS, environment config, database, deployment.

## 6. Where each concept appears
| Concept | Location in `hotel-website` |
|---|---|
| Semantic HTML, labelled forms | `public/*.html` |
| Responsive grid, media queries | `public/css/styles.css` |
| DOM rendering, events, fetch | `public/js/*.js` |
| Client validation | `public/js/booking.js` |
| Filtering and sorting | `public/js/rooms.js` |
| Status codes, `Location` header | `src/routes/bookings.js` |
| Middleware, routers, error handler | `server.js` |
| Overlap rule | `src/store.js` |
