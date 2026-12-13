# One Text Away — Santa's Gift Concierge
Merry Shipmas · Linq Main Challenge ($2,000)
Text who it's for, your budget, and one thing they love. Get a gift shortlist, a card draft, and buy-by reminders — inside iMessage/RCS/SMS via the Linq API. No app, no account.
- `index.html` — live web twin of the text thread (same concierge brain).
- `linq-webhook.mjs` — production webhook: subscribes to `message.received`, replies via `POST /v3/chats/{chat_id}/messages`. Sandbox rules respected: inbound-first, first outbound has no links.
Run: `LINQ_API_KEY=... LINQ_NUMBER=+1... node linq-webhook.mjs`
