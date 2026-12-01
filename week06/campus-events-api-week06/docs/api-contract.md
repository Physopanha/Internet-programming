# Campus Lost & Found API contract (week 6)

Base URL: `http://localhost:3000`. All bodies are JSON. Errors use Nest's format:
`{ "statusCode": 400, "message": ["..."], "error": "Bad Request" }`.

## Resources

**Item**: `id` (int), `title` (3–100 chars), `type` (`lost` | `found`), `category` (`electronics` | `books` | `id-card` | `personal` | `other`),
`location` (1–100 chars), `date` (ISO 8601), `status` (`open` | `claimed` | `returned`, set by the server, default `open`),
`description` (≤ 500 chars, optional), `imageUrl` (valid URL, optional), `createdAt` (ISO 8601, set by the server).

**Claim**: `id` (int), `itemId` (int), `claimantName` (2–100 chars), `claimantEmail` (valid email),
`proof` (5–500 chars), `status` (`pending` | `approved` | `rejected`, set by the server, default `pending`), `createdAt` (ISO 8601).

## Endpoints

| Method | Path | Body | Success | Errors | Auth (Week 8) |
| --- | --- | --- | --- | --- | --- |
| GET | `/items?type=&category=&status=&search=` | | 200 Item[] newest first | 400 bad query value | Public |
| GET | `/items/:id` | | 200 Item | 400 id not a number, 404 | Public |
| POST | `/items` | title, type, category, location, date, description?, imageUrl? | 201 Item | 400 invalid or unknown field | Student / Admin |
| PATCH | `/items/:id` | any Item field except id, createdAt | 200 Item | 400, 404 | Owner / Admin |
| DELETE | `/items/:id` | | 204 | 404 | Owner / Admin |
| GET | `/claims` | | 200 Claim[] newest first | | Student (own) / Admin (all) |
| GET | `/claims/:id` | | 200 Claim | 400 id not a number, 404 | Owner / Admin |
| POST | `/items/:id/claims` | claimantName, claimantEmail, proof | 201 Claim | 400, 404, 409 item already claimed | Student / Admin |
| PATCH | `/claims/:id` | status (`approved` \| `rejected`) | 200 Claim, item `status` updates if approved | 400, 404, 409 already resolved | Admin only |
| DELETE | `/claims/:id` | | 204 | 404 | Owner / Admin |

Not in this version (added later): authentication & role guards (week 8), pagination (week 11).