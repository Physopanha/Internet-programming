# Week 7 / Week 9 Practice — Answers

## 1. Why does `Booking` have an `eventId` column but `Event` has no `bookingIds` column?
In relational databases, a 1-to-N relationship is always stored on the **"many"** side (`Booking`) as a foreign key column (`eventId`) pointing to the primary key of the **"one"** side (`Event`). Storing an array of `bookingIds` in a single `Event` column would violate First Normal Form (1NF) and prevent foreign-key constraints, indexing, and `ON DELETE CASCADE` from working properly.

## 2. Why keep `booked` if it can be computed with `COUNT` and `SUM`, and what must the code do so it never becomes wrong?
Keeping `booked` as a cached counter on `Event` lets the API read seat availability and filter events quickly without running an aggregate `SUM(seats)` query across `Booking` on every request. To ensure `booked` never drifts out of sync, every operation that adds or removes a booking must insert/delete the `Booking` row and increment/decrement `booked` inside the same atomic database transaction.

## 3. What is the difference between `prisma migrate dev` and `prisma generate`? Which one changes the database?
`prisma migrate dev` compares `schema.prisma` to the database, generates a new SQL migration file in `prisma/migrations/`, and executes that SQL to **change the database schema**. `prisma generate` does not touch the database at all—it only reads `schema.prisma` to regenerate the TypeScript types and Prisma Client in `src/generated` so your application code reflects the latest models.

## 4. A page lists 20 events with their bookings: 1 query vs. 21 queries. Name the problem and show how `include` fixes it.
This is the **N+1 query problem**: 1 query fetches the 20 events, followed by 20 separate queries to fetch the bookings for each event individually. Adding `include: { bookings: true }` inside `prisma.event.findMany({ include: { bookings: true } })` tells Prisma to load all related bookings in a single batch query instead of looping.

## 5. Two students book the last seat at the same moment. Explain step by step why read-check-update can sell two seats and why conditional `updateMany` cannot.
In read-check-update, both requests read `booked = 29` (out of 30) concurrently, both pass the JavaScript check `29 + 1 <= 30`, and both update `booked`, overselling the event to `31`. With conditional `updateMany` (`WHERE id = ? AND booked <= capacity - seats`), PostgreSQL locks the row during the `UPDATE`: the first request increments `booked` to `30`, and when the second request acquires the lock, its `WHERE` check sees `30 <= 29` (false), updates `0` rows (`count === 0`), and throws `ConflictException`.