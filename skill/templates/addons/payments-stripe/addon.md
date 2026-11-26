# Addon: payments-stripe

For apps that take money through **Stripe** (hosted Checkout, webhooks, refunds). Generic payment safety only: the product decides *what* is paid for, *who* receives the money (platform account, Connect, or each merchant's own account) and *what counts* as paid. Ask those in the interview (round R3) and record them as decisions.

## What this addon adds
| Target | Addition |
|---|---|
| `CLAUDE.md` hard rules | `**Money safety:** a payment counts only after a verified Stripe webhook. Never trust the client.` and `**Stripe live mode** only after a human gate; test mode until {{LAUNCH_MILESTONE}}.` (merge into the secrets rule if that reads better) |
| `github.md` | area `payments`; `risk:high` list gets `payments, webhooks, money semantics` |
| `model-routing.md` Critical row | `payments/webhooks, idempotency` |
| `reviewer.md` critical bug classes | `an order/payment could become paid without a verified webhook, missing signature check, missing idempotency, client-trusted amount/status` |
| `implementer.md` never list | `, use Stripe live mode` |
| `human-gates.md` | row `\| Payments \| anything in Stripe **live mode**; obtaining real keys; webhook setup on a real account; refunds policy changes \|`; standing input `Stripe test-mode (sandbox) keys`; launch checklist: `Live test: a real minimum payment shows up correctly, then a refund reverts it`, `payment methods enabled and visible in Checkout`, `webhook configured on the live account; test delivery → 2xx` |
| `setup.md` | tool: `stripe` CLI: `stripe login` (test mode); optional Stripe agent plugin `stripe agent setup --client claude-code`. Account: **Stripe** in **test mode / sandbox**, never activate it for the PoC; create a restricted test key. Secrets: Stripe test restricted key + webhook secret |
| `tooling.md` row | `\| Stripe \| Stripe agent plugin (MCP + skills) \| **\`stripe\`** CLI (test key in the CLI profile) \| **test mode only**: \`listen\`, \`trigger\`, reading test objects \| anything in live mode, creating real keys \|` |
| `testing.md` level | `Stripe test mode: full flow with test cards, failures, cancel, async methods; Stripe CLI (\`listen\`, \`trigger\`) + preview deploy; by the implementer before a PR on payment issues` |
| `security.md` | webhooks section (rules 1-5 below); if the app stores other parties' Stripe keys: encrypt at rest (AES-256-GCM, random IV, versioned format, key only in env), decrypt only at use, reject live keys before launch |
| `.claude/settings.json` | allow `Bash(stripe listen:*)`, `Bash(stripe trigger:*)`; deny `Bash(stripe * --live:*)` |
| `docs/tech/README.md` | row for `payments.md` |
| new `docs/tech/payments.md` | from the skeleton below |

## Skeleton for `docs/tech/payments.md`
```md
# Payments (Stripe)

<1-2 lines: payment model decision (D#), who receives the money, test mode until the launch milestone.>

## Model
<platform account / Connect / merchant's own account, and why (D#). Fees, if any. What the app never does (e.g. hold money).>

## Interface
All payment code sits behind one interface (e.g. `PaymentProvider` in `src/lib/payments/provider.ts`) so the model can change later without touching business logic. <methods: createCheckout, verifyWebhook, mapEvent, ...>

## Checkout
<how a Checkout Session is created: server-side amount from validated input, metadata (internal ids), success/cancel URLs, idempotency key against double submit, payment methods (dynamic, from the account).>

## Webhooks
Endpoint: `POST /api/webhook/<...>`, verified with the matching `whsec_...` secret.

| Event | Action |
|---|---|
| `checkout.session.completed` | `payment_status = paid` → `paid`; `unpaid` (async method) → stays `pending` |
| `checkout.session.async_payment_succeeded` | → `paid` |
| `checkout.session.async_payment_failed` / `checkout.session.expired` | → `failed` (if still `pending`) |
| `charge.refunded` | `paid` → `refunded` (policy per D#) |
| `charge.dispute.created` | → `disputed` |
| anything else | 2xx, ignored |

Rules:
1. Read the **raw body** before parsing. Invalid/missing signature → 400, nothing written.
2. **Idempotent:** the event id is recorded first (unique key); a duplicate → 200 with no side effects. Status changes are one-directional (`pending → paid → refunded → disputed`, `pending → failed`), so replays and out-of-order events can't regress state.
3. Return 2xx only **after** the DB write; on DB error return 500 so Stripe retries. "Record event + update status" is one transaction.
4. Keep it fast: no external calls besides signature verification.
5. Log event id + type. Never log payloads with personal data or any key.

## Reconciliation and cleanup
<a scheduled job that asks Stripe about sessions still `pending` after N minutes and applies the same mapping; deletion/expiry of stale pending rows.>

## Testing with Stripe (test mode only until the launch milestone)
`stripe listen --forward-to localhost:3000/api/webhook/<...>`, `stripe trigger <event>`, test cards; e2e confirms sessions via the CLI because hosted Checkout can't be driven by a browser.

## Onboarding <merchant/account>
<steps to connect a real account at launch: keys, webhook endpoint + events, payment methods. Human gate.>
```
