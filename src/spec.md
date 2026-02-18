# Specification

## Summary
**Goal:** Add guest-facing public artist and media browsing experiences so visitors can play published media and donate to artists without logging in.

**Planned changes:**
- Replace the “coming soon” placeholder on public artist pages with a Media section that lists the artist’s published media items and supports in-page playback/viewing for audio and video.
- Add public (no-auth) backend query API(s) to fetch media items by artist principal (and support guest rendering with required fields and blob-access URLs when applicable).
- Create a guest-accessible Media browsing page route (e.g., `/media`) that lists media items, links to artist pages, and includes basic media-type filtering.
- Update donation flow so guests can initiate Stripe checkout from the public artist page and complete the post-checkout success flow without requiring authentication, with clear English “unavailable” states when Stripe isn’t configured or the artist isn’t connected.

**User-visible outcome:** Guests can visit an artist’s public page to view and play that artist’s published media, browse media on a dedicated `/media` page with basic filtering, navigate to artist pages from media items, and donate to artists via Stripe checkout without logging in (when available).
