# Week 6 Answers

## 1. Is `DELETE` still idempotent if the first call returns 204 and the second returns 404?
Yes, `DELETE` is still idempotent. Idempotency is about the **server's state**, not the HTTP status code returned: making the same request once or multiple times leaves the server in the exact same state (event 2 no longer exists). Even though the second response is `404 Not Found` instead of `204 No Content`, no further side effects occur on the server.

## 2. Which program blocks the response when CORS is not configured, and why can `curl` read it anyway?
The **web browser** blocks the frontend JavaScript from reading the response, not the NestJS server. CORS (Cross-Origin Resource Sharing) is a browser security policy designed to protect users from malicious websites making unauthorized requests across origins. Because `curl` is a command-line HTTP client rather than a browser, it does not enforce browser CORS policies and reads the response directly.

## 3. Who creates `EventsService`, when, and how many are created?
NestJS's **Dependency Injection (DI) container** creates `EventsService` automatically when the application bootstraps and initializes `EventsModule`. By default, NestJS providers are **singletons**, meaning only **one** instance of `EventsService` is created and shared across the entire application (so both `EventsController` and `BookingsService` share the same in-memory events array).

## 4. Which line of code refuses `{ ..., "booked": 50 }`, and what would happen without it?
`forbidNonWhitelisted: true` inside `ValidationPipe` (in `src/setup.ts`) refuses the request with a `400 Bad Request` because `booked` is not declared on `CreateEventDto`. Without `forbidNonWhitelisted: true` (assuming `whitelist: true` is still on), NestJS would silently strip `booked` from the request body and proceed. Without both `whitelist` and `forbidNonWhitelisted`, `booked: 50` would be passed through and could overwrite the server-controlled seat count if copied directly onto the entity.

## 5. Why is the “not enough seats” rule in `BookingsService` and not in `BookingsController` or only in the Vue form?
It cannot live only in the Vue form because anyone can bypass the frontend and send a request directly with `curl` or a script, and two users could also book the last seats at the same time. It belongs in `BookingsService` rather than `BookingsController` because controllers should only handle HTTP concerns (routes, status codes, parsing parameters), while services hold business logic so it stays reusable and easy to unit-test without an HTTP server.