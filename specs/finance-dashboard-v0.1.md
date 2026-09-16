# Finance Dashboard v0.1 — henrico.works

Status: IMPLEMENTING
Owner: Henrico Amaral
Date: 2026-09-15
Route target: `/dashboard/` initially; desired public hostname `dashboard.henrico.works` after secure hosting/access setup.

## Purpose

Create a separate personal-finance control surface for Henrico. It is intentionally **not** merged with MotoristaOPS at this stage. Work income may appear here, but operational MotoristaOPS metrics remain in the MotoristaOPS dashboard.

Primary goal: organize household cash flow and build a realistic debt-payoff plan before resuming vehicle-upgrade decisions.

## Source data in v0.1

- Serasa debt screenshots supplied on 2026-09-15.
- User-defined transaction classification rules:
  - transfers from Maria do Carmo = family support / household support, not earned work income;
  - transfers from the user's C6 account to Nubank = internal transfer, never count as income twice;
  - work receipts = earned income;
  - MotoristaOPS remains a separate operational system.

The two tokenized MCP links supplied in chat are treated as credentials/temporary authorization material and MUST NOT be committed to Git or rendered in the browser.

## Banking integration target

Banco MCP / Open Finance, read-only.

Production architecture must be:

`Banco MCP REST API -> server-side proxy/edge function -> private database/cache -> dashboard`

Rules:
- Banco MCP workspace API key is server-side secret only;
- never call Banco MCP directly from the browser with a private key;
- sync is idempotent using provider IDs;
- classify transfers separately from earned income;
- dashboard must remain useful when live sync is temporarily unavailable.

## Security boundary

Financial balances, statements, debt values and transaction descriptions are sensitive data. A hidden URL is not an access-control mechanism.

The production financial dashboard must use passwordless private access (magic link/passkey/one-time login) or equivalent before live banking data is enabled. `noindex` is required but is not sufficient by itself.

## Modules

1. Summary
   - settlement cost currently known
   - items/offers captured
   - negative vs overdue status
   - sync state
2. Debt plan
   - creditor
   - original amount when shown
   - settlement amount/condition
   - discount
   - status
   - verification flag
3. Cash flow
   - earned income
   - family support
   - internal transfers
   - essential expenses
   - debt payments
4. Classification rules
5. Sync health / data freshness
6. Missing-data checklist

## Debt-source caveats

- Serasa UI reports 21 available items; Creditas also states that one offer groups 10 debts. Treat the UI count as `items/offers displayed`, not as a legal-contract count.
- Safra shows R$ 8.862,79 but the screenshot does not show a prior/original amount or discount.
- ARC4/SuperSim shows an original amount of R$ 2.053,94 and an installment headline of up to 12x R$ 148,09, plus a maximum savings statement. Exact cash payoff must be confirmed in offer details before it is used as a numeric payoff target.

## v0.1 acceptance

- clean light-first interface consistent with henrico.works visual system;
- mobile-first responsive state and desktop ledger/table state;
- no external banking secret in source;
- no merge with MotoristaOPS;
- no public navigation link from the main landing page;
- `noindex, nofollow, noarchive`;
- deployment blocked until access-control decision and live-data backend are ready.
