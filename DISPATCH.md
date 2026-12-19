# L2 Dispatch — newsletter signup

The public newsletter page and its server-side Brevo integration.

- Page: `/dispatch` — `app/dispatch/page.tsx`, `app/dispatch/DispatchExperience.tsx`, `app/dispatch/dispatch.css`
- API: `POST /api/dispatch/subscribe` — `app/api/dispatch/subscribe/route.ts`
- Logic: `lib/dispatch/*` — `config.ts`, `validate.ts`, `interests.ts`, `wording.ts`, `brevo.ts`, `consent.ts`

Nothing outside this folder was modified except `app/sitemap.ts` (route added),
`.env.example` (placeholders) and `components/MobileStickyCTA.tsx` (the sticky
"L2 Signals" bar is suppressed on `/dispatch` so it cannot cover the form).

---

## 1. How a signup actually works

```
browser form
   │  POST application/json  { firstName, email, consent, interests[], company }
   ▼
/api/dispatch/subscribe        ← no list id, tier, status or consent flag is accepted from the browser
   │  1. config gate          (no key or no DOI template → 503, never a fake success)
   │  2. same-origin guard + JSON-only + body ≤ 4 KB
   │  3. per-IP rate limit (6 / 10 min) + 45 s per-address throttle
   │  4. honeypot "company"    (filled → generic success shape, nothing is sent)
   │  5. validate name, email, consent, interests
   │  6. GET  /v3/contacts/{email}     does this person already exist?
   │  7. GET  /v3/contacts/attributes  which custom fields exist?
   │  8. POST /v3/contacts/doubleOptinConfirmation
   ▼
Brevo sends the confirmation email  →  visitor clicks the link  →  Brevo adds the
contact to the Prospects list and redirects to /dispatch?confirmed=1
```

The list, the tier and the status are decided on the server. A visitor can be
added to **one** list only: Prospects.

---

## 2. Environment variables

All server-only. Never add a `NEXT_PUBLIC_` prefix to any of them — that would
ship the key to the browser and let anyone send mail as the business.

| Variable | Required | Default | Purpose |
| --- | --- | --- | --- |
| `BREVO_API_KEY` | yes | — | Brevo API v3 key (`xkeysib-…`). Missing → the route answers 503 "being set up". |
| `BREVO_DOI_TEMPLATE_ID` | yes | — | Template id of the **double opt-in confirmation** email. Missing → same 503. There is no single-opt-in fallback. |
| `BREVO_DOI_REDIRECT_URL` | no | `<site>/dispatch?confirmed=1` | Where Brevo returns the visitor after confirming. Must be absolute. |
| `BREVO_LIST_PROSPECTS` | no | `3` | The only list this website writes to. |
| `BREVO_LIST_GENERAL` | no | `4` | Declared for segmentation; not assigned here. |
| `BREVO_LIST_LITE` | no | `5` | Paying-member list; never assigned here. |
| `BREVO_LIST_STANDARD` | no | `6` | Paying-member list; never assigned here. |
| `BREVO_LIST_PRO` | no | `7` | Paying-member list; never assigned here. |
| `BREVO_LIST_FORMER` | no | `8` | Former-member list; never assigned here. |

List **2 is intentionally unused** and must not be referenced.

Set the same values in **Vercel → Project → Settings → Environment Variables**
(Production and Preview). `.env.example` carries placeholders only.

---

## 3. Brevo setup (one time)

The sending domain `l2signals.com` is already authenticated, so this is the
remaining work.

### 3.1 Lists

Create the lists so their ids match the table above: Prospects (3), General (4),
Lite (5), Standard (6), Pro (7), Former (8). If your account already has them at
those ids, nothing to do. If a list has a different id, change the env var — not
the code.

### 3.2 Custom attributes

Brevo → **Contacts → Settings → Contact attributes**. Create exactly these:

| Attribute | Type | Value written by this site |
| --- | --- | --- |
| `L2_STATUS` | Text | `Prospect` |
| `L2_TIER` | Text | `None` |
| `L2_SOURCE` | Text | `Website` |
| `L2_CONSENT` | Boolean | `true` |
| `L2_CONSENT_DATE` | Date | the UTC calendar day of the request (`YYYY-MM-DD`) |
| `L2_INTERESTS` | Text | *optional* — comma-separated topic ids; only written if the attribute exists |

`FIRSTNAME` is a built-in Brevo attribute and is always written.

Notes:

- **Types matter.** `L2_CONSENT` must be **Boolean** — a text attribute receives
  the string `"true"` and cannot be filtered the same way. `L2_CONSENT_DATE`
  must be **Date**; Brevo expects a calendar date, so the route sends
  `YYYY-MM-DD`. The full timestamp is kept in Firestore (see §6).
- **Missing attributes are skipped, not fatal.** The route reads the account's
  attribute schema and only sends fields that exist, because Brevo rejects the
  entire request over one unknown name. If the schema cannot be read, only
  `FIRSTNAME` is sent. It never loses a subscriber over a missing column.
- If a request is still rejected for an attribute (for example a field deleted
  after the schema cache was filled), the route retries once **without** custom
  attributes and logs the rejection.

### 3.3 Double opt-in template

Brevo → **Campaigns → Templates → New template** (email). It must be a
**double opt-in** template — the one Brevo sends from
`POST /v3/contacts/doubleOptinConfirmation`.

- Subject: e.g. `Confirm your L2 Dispatch subscription`
- Sender: `L2 Signals | Dispatch <dispatch@l2signals.com>`
- Body must contain the confirmation link. Brevo accepts **either** placeholder —
  `{{ doubleoptin }}` or `{{ params.DOIurl }}` — and substitutes the signed URL
  that also honours `redirectionUrl`. A template with neither produces an email
  nobody can act on.

```html
<a href="{{ doubleoptin }}">Confirm my subscription</a>
```

The footer must also carry a visible one-click unsubscribe link using Brevo's
`{{ unsubscribe }}` placeholder:

```html
<a href="{{ unsubscribe }}">Unsubscribe from L2 Dispatch</a>
```

Brevo replaces that placeholder with its hosted unsubscribe URL, which records
the opt-out on the contact so the signup route refuses to add the address again.
Any future DOI or campaign template edit must keep an unsubscribe link.

> **Shipped template (2026-12-13; unsubscribe footer added 2026-12-19): `L2 Dispatch -
> Double opt-in confirmation`, id 5.** Created through `POST /v3/smtp/templates`,
> active, sender `dispatch@l2signals.com`, subject *Confirm your L2 Dispatch
> subscription*, using `{{ doubleoptin }}` in both the button and the plain-link
> fallback — the same placeholder Brevo's own default DOI template uses — and
> `{{ unsubscribe }}` in the footer link **Unsubscribe from L2 Dispatch**.
> Read back from Brevo after the update: template `active`, `tag: optin`,
> `doiTemplate: true`, sender/subject unchanged, both placeholders present.
> `BREVO_DOI_TEMPLATE_ID=5` is set in `.env`. Never quote an id that was not read
> back from Brevo.

Read the template id from the template's URL (`.../templates/17/edit` → `17`) and
set `BREVO_DOI_TEMPLATE_ID` to that number. **Do not guess or invent an id** — an
invalid id makes Brevo reject every signup, and the route will (correctly) report
"could not start your signup".

Suggested body copy:

> You asked to receive L2 Dispatch, the L2 Signals letter.
>
> Confirm your address and you are on the list — desk notes, product releases and
> measured research, sent when there is something worth saying.
>
> [Confirm my subscription]
>
> If you did not ask for this, ignore this email. Nothing is added until the link
> is opened, and the address is deleted if it is never confirmed.

### 3.4 Sender

`dispatch@l2signals.com` / `L2 Signals | Dispatch` is the identity used in
`lib/dispatch/config.ts` (`DISPATCH_SENDER`). Create it under
**Senders, Domains & Dedicated IPs → Senders** if it is not already there. Keep it
on the authenticated domain so SPF/DKIM/DMARC pass.

---

## 4. What the site writes, and what it refuses to overwrite

Public signups always receive the initial values:

```
L2_STATUS      = Prospect
L2_TIER        = None
L2_SOURCE      = Website
L2_CONSENT     = true
L2_CONSENT_DATE= <UTC day>
```

Before writing, the route reads the existing contact and **only fills blank
fields**. That means:

- A paying member who signs up for the newsletter keeps their `L2_STATUS`,
  `L2_TIER`, `L2_SOURCE` and `FIRSTNAME`. A form on a marketing page can never
  demote a member to "Prospect".
- A contact who is already in the Prospects list is told **"already on the list"**
  and no second email is sent.
- A contact marked `emailBlacklisted` (or listed in `listUnsubscribed` for
  Prospects) is refused with **409 "previously unsubscribed"**. The site never
  silently re-subscribes someone who opted out — that has to come from them,
  through a human.

---

## 5. Response contract

| Situation | Status | Body |
| --- | --- | --- |
| Confirmation sent (or Brevo says "duplicate request") | 200 | `{ ok: true, state: "pending", message }` |
| Address already in Prospects | 200 | `{ ok: true, state: "already", message }` |
| Same address retried within 45 s | 200 | `{ ok: true, state: "pending", message }` — truthful: a mail did just leave |
| Validation failure | 400 | `{ ok: false, field: "firstName" \| "email" \| "consent" \| "interests" \| "form", error }` |
| Cross-site request / wrong content type | 403 / 415 | generic |
| Body over 4 KB | 413 | generic |
| Address previously unsubscribed | 409 | `{ ok: false, code: "unsubscribed", error }` |
| Rate limited | 429 | `Retry-After` header |
| Key/template missing, or Brevo unavailable | 503 | `{ ok: false, code: "not_ready" \| "unavailable", error }` |

The response never contains the email address, a Brevo message, a list id or
anything that distinguishes a new address from a pending one to a third party.

---

## 6. Consent record (Firestore)

Every accepted request writes one document — best effort, and never allowed to
block the signup:

```
dispatchConsents/{sha256(email)}
{
  email, emailHash, firstName, interests: string[],
  source: "website",
  consentVersion: "dispatch-2026.12.1",
  consentWording: "<the exact sentence shown beside the checkbox>",
  consentedAt, firstRequestAt, lastRequestAt,   // server timestamps (UTC)
  listIds: [3],
  templateId: <number>,
  outcome: "confirmation_sent" | "confirmation_pending",
  ipHash: "<sha256(ip)[0..16]>" | null,          // never the raw address
  userAgent: "<≤200 chars>",
  requestCount: <int>
}
```

Why it exists: Brevo stores that consent happened; it does not store what the
person was shown. The wording and its version are recorded beside the address so a
later question can be answered from evidence rather than memory.

The document id is a hash so the collection cannot be enumerated from an export,
while the address itself is kept because an erasure request cannot be actioned
from a hash. Deleting a document here does **not** remove the Brevo contact —
do both. (`ipHash` is a correlation key; the raw IP is never stored.)

If Firebase Admin credentials are absent on the landing site, the write is
skipped and the signup still succeeds. The route reports `recorded: false` so an
operator can notice the gap without failing the visitor.

---

## 7. Security posture

- **Server-only key.** `lib/dispatch/config.ts` is not imported by any client
  component; the browser bundle contains no key, no list id and no template id.
  Verified: nothing in `app/dispatch/*` imports it.
- **No client-controlled targeting.** List, tier, status, source, consent value
  and template all come from server config.
- **Same-origin enforced** via `Origin` and `sec-fetch-site`.
- **JSON only**, body capped at 4 KB, parsed defensively.
- **Rate limits.** 6 requests / 10 min per IP (in-memory, per warm instance) and
  one real confirmation per address per 45 s. Neither is a wall — Brevo's own
  limits and the double opt-in are the durable control.
- **Honeypot** field `company`, hidden from sight and from assistive tech.
- **No PII in logs.** Failures log a code and a truncated provider message; the
  email is never logged. The consent-collection error handler logs the error
  *name* only, because a Firestore error can echo a document path — and the path
  is a hash of an address.
- **No admin surface.** There is no endpoint to read, edit or export contacts.
  Brevo is the contact system; Firestore holds consent evidence only.

---

## 8. Manual steps left for the operator

These were deliberately **not** done, because the files involved were being edited
by another workstream at the time.

### 8.1 Navigation

`components/Navbar.tsx` and `components/Footer.tsx` have no link to `/dispatch`
yet. Add one when those files are free:

- Navbar: a `Dispatch` item next to `Services` (`href="/dispatch"`).
- Footer: a `Dispatch` link in the business/company column.

Until then the page is reachable by URL and listed in `sitemap.xml`.

### 8.2 Privacy policy

`app/privacy/page.tsx` does not mention the newsletter. Three edits are needed —
wording below is a suggestion, not a legal opinion:

**§2 Data we collect** — add a bullet:

> **Newsletter:** the email address you submit to L2 Dispatch, the first name you
> type, the topics you choose, and a record of the consent wording and the time you
> gave it. The record is kept as evidence that the subscription was consented to.

**§4 Payment providers and third-party processors** — add:

> **Brevo** — email delivery for the L2 Dispatch newsletter. Brevo stores the
> address, the first name and the topics you selected, and handles the
> confirmation and unsubscribe links. It sends mail on our instruction and does not
> use the list for its own marketing.

**§5 Cookies and local storage** — no change needed. The signup sets no cookie.

`LEGAL_VERSION` was **not** bumped. Bumping it invalidates stored `/pay` consent
records by design, which is the owner's decision and not a side effect of adding a
newsletter paragraph.

### 8.3 Confirmation copy and the confirmed landing

Check the Brevo template subject and body read as the business wants them to. The
site cannot change that copy; Brevo owns it.

**What the visitor sees after clicking matters as much as the email.** Brevo
redirects to `/dispatch?confirmed=1`, and that request renders a *different hero*:
**“You are on the list.”**, one line saying the address is confirmed and the next
letter will arrive, the unsubscribe-in-one-click note, and three facts
(confirmation recorded · one list, one switch · no membership created).

That decision is made **on the server** in `app/dispatch/page.tsx` from
`searchParams`, so the confirmation is the first paint. The earlier version
decided it in the browser and rendered a small panel *below the form*, which
meant a person who had just confirmed saw the subscribe pitch and had to scroll to
find out whether it worked. That panel also had no stylesheet rules at all, so it
read as a bare line of text.

Two deliberate consequences:

- **The page is now dynamic**, because it reads `searchParams`. It costs a server
  render on a page that already had a client form; it buys a correct first paint.
- **`?confirmed=1` is not proof of anything.** Anyone can type it, and it changes
  only which hero is shown — never a contact, a list or a record. It is a courtesy
  message for someone returning from the email, not an authentication token. The
  query is stripped from the address bar client-side afterwards so a refresh or a
  copied URL does not keep replaying it.

### 8.4 The footer band, and why it hides on `/dispatch`

The band that closes every page is `components/FooterLetter.tsx`: a gold-bordered
panel reading **“Get the next letter in your inbox.”** with one sentence and a
`Subscribe to the letter` button. It is deliberately loud — it is the last thing a
visitor sees after scrolling, and a quiet grey strip at the bottom of a long page
is a form nobody fills in.

It renders **only where it is not redundant**. The band is a client component for
that one reason: it reads `usePathname()` and returns `null` on any `/dispatch*`
path. A visitor who has just confirmed an address should not be shown a second
invitation to subscribe two screens below the confirmation, and the SSR HTML on
`/dispatch` and `/dispatch?confirmed=1` confirms the band is absent from the first
paint, not removed after hydration.

It carries a **link**, never a second form. `/dispatch` owns the only write path,
which is what keeps one consent record, one honeypot and one rate limit.

### 8.5 Provider names are not user-facing copy

The signup page and its privacy line describe what happens — *“kept by our email
provider”* — and never name the vendor. The processor is named where the law
expects it: `/privacy` §4 lists it. A subscriber does not need the vendor's name on
a form, and a sentence that reads like an implementation note reads as
over-explanation.

The same rule applies to the pending state: it says the email usually arrives in a
few minutes, not that it comes “from a newsletter platform”.

---

## 9. Testing

### Automated / offline (done)

| Check | Result |
| --- | --- |
| `npx tsc --noEmit` (landing site) | clean, no errors |
| Route responds 503 with a clear message when `BREVO_API_KEY`/`BREVO_DOI_TEMPLATE_ID` are unset | confirmed by code path; `not_ready` |
| `GET /api/dispatch/subscribe` | 405 |
| Key absent from any client bundle | `lib/dispatch/config.ts` is imported only by the route and `brevo.ts` (server); no client component imports it |
| Form validation: empty name, invalid email, unticked consent, oversized body, non-JSON content type | implemented; each returns a field error or 400/413/415 |
| Honeypot filled | returns the normal "pending" shape, sends nothing |
| Already subscribed | 200 `state: "already"` |
| Previously unsubscribed / blacklisted | 409, never re-added |
| Brevo attribute rejected | one retry without custom fields |
| Brevo rate limit | 429 with `Retry-After` |
| Brevo down / timeout (12 s) | 503 "try again", no partial state |
| Consent wording version stored beside the email | `dispatchConsents` |

### Verified end to end (2026-12-13, real account, real inbox)

**Confirmed by the account owner clicking the link in the delivered email.**

| Item | State |
| --- | --- |
| `BREVO_API_KEY` accepted by Brevo | **yes** — `/v3/account` returns 200 for *L2 Signals Services* |
| Lists 3–8 exist with the expected ids | **yes** — `L2-Prospects`, `L2-General Audience`, `L2-Lite Members`, `L2-Standard Members`, `L2-Pro Members`, `L2-Former Members` (list 2 is Brevo's unused default) |
| Attributes exist with the right types | **yes** — `L2_STATUS/TIER/SOURCE` text, `L2_CONSENT` boolean, `L2_CONSENT_DATE` date |
| Sender `dispatch@l2signals.com` exists and is active | **yes** |
| DOI template is a real DOI template | **yes** — id 5, but only after tagging it `optin`. A template created with any other tag is rejected by Brevo with `An active DOI template does not exist`, which the route correctly surfaces as 503 |
| Route accepts a real signup | **yes** — 200 `state: "pending"`, `recorded: true` |
| Consent evidence written | **yes** — one `dispatchConsents` document: hashed id, `listIds: [3]`, `templateId: 5`, consent wording + version, 16-hex IP fingerprint, **no raw IP** |
| Confirmation email delivered | **yes** — arrived in the inbox and the button worked |
| Link click adds the contact to Prospects (3) | **yes** — `listIds: [2, 3]`; Brevo also stamps its own `DOUBLE_OPT-IN: "1"` |
| The `L2_*` attributes arrive with the right types | **yes** — `L2_STATUS=Prospect`, `L2_TIER=None`, `L2_SOURCE=Website`, `L2_CONSENT=true` (Boolean), `L2_CONSENT_DATE=2026-12-13` |
| An existing contact is not overwritten | **yes** — the test submitted `FIRSTNAME=Test`; the contact kept `Ayo`. The blank-only merge is proven, not just intended |
| `L2_INTERESTS` was not written | **by design** — the account does not declare that attribute, so the schema gate skipped it instead of letting Brevo reject the whole request. Declare `L2_INTERESTS` (text) in Brevo if interest segmentation should be stored there; the selection is recorded in `dispatchConsents.interests` either way |
| Redirect after confirmation lands on `/dispatch?confirmed=1` | **404 at the time of the test** — `/dispatch` was not deployed. Brevo confirms the address *before* redirecting, so the subscription succeeded and the visitor saw a 404 afterwards. The page was pushed the same day and `?confirmed=1` now serves 200 |
| DOI email unsubscribe link | **added 2026-12-19** — Brevo template 5 footer now contains `<a href="{{ unsubscribe }}">Unsubscribe from L2 Dispatch</a>`; read-back from Brevo confirmed both `{{ unsubscribe }}` and `{{ doubleoptin }}` remain, with sender/subject/tag/active/`doiTemplate` unchanged |
| Unsubscribed address refused end to end | not yet exercised |
| Deliverability (SPF/DKIM/DMARC, spam placement) | not yet measured — the mail arrived, which is not the same as an audit |

**Brevo's authorised-IP restriction — found, explained, resolved 2026-12-13.** The
account had **Settings → Security → Authorized IPs** blocking unknown IPs, which
rejected this dev box's first call (`401 … unrecognised IP address`) and then
rejected Vercel's egress (`503 unavailable` in production). The traffic light that
looked like an outage was configuration.

**Why adding a Vercel IP cannot work:** per Brevo's own help article, *authorising
an IP is what activates blocking for every other IP*, and Vercel's functions call
out from a rotating set of addresses, not one fixed IP. Brevo offers fixed egress
only on paid plans, and nothing in this codebase can pin it.

**Resolution:** the **API keys** row was set to *Deactivate for API* (the SMTP row
was left alone — it is not used). The key exists only in Vercel's server-side
environment, never in the browser bundle, and is read by one route, so the
protection removed was small against a signup path that would otherwise fail
silently. If both are ever wanted, the correct answer is Vercel's fixed-egress
add-on or a small proxy with a stable IP, not the same key on this plan.

If blocking is ever re-enabled, every signup returns `503 "could not start your
signup"` — which is the intended honest failure, not a bug in the form.

**Production is live and proven reachable.** `https://l2signals.com/dispatch`
serves 200 with the hero, form, consent checkbox and `/privacy` link;
`POST /api/dispatch/subscribe` passes the config gate (a field error, not
`not_ready`), reaches Brevo from Vercel, and answers `state: "already"` for a
confirmed address — a check that sends no mail.

**Still open** — two rows in the table above: an unsubscribed address being
refused end to end, and a real SPF/DKIM/DMARC/deliverability audit. Mail arriving
once is not an audit.

Next live test — the one still outstanding:

1. Unsubscribe through the email link in Brevo.
2. Submit the same address again on `/dispatch`.
3. It must be refused with "This address previously unsubscribed…", not silently
   re-added.

---

## 10. Reuse by the L2 official app

The separation is intentional and worth keeping:

- **Brevo is the contact system.** Everything about a person's mail state lives
  there (`listIds`, `emailBlacklisted`, `listUnsubscribed`, attributes).
- **Firestore holds consent evidence only**, keyed by email hash.
- **The list ids are configuration, not code.** A future member app reads the same
  env names (or its own copy of the same numbers) and can move a contact between
  Lite/Standard/Pro/Former without this site knowing anything changed.
- **This site never writes a paying-member list.** A member who signs up for the
  newsletter only gains Prospects; their tier is preserved because the route fills
  blanks and never overwrites.

If a second front end is added later, give it its own API route and its own key
scoped to contacts — do not expose this one publicly and do not let a client send
a list id.
