# Finance Dashboard v0.1

Status: READY TO PUBLISH
Owner: Henrico Amaral
Surface: `/dashboard/`

## Purpose

Private personal finance surface for debt cleanup, cash-flow organization and future Open Finance automation. It remains operationally separate from MotoristaOPS.

## Security boundary

- No bank balance, statement, debt amount, CPF debt detail, Banco MCP tokenized URL, API key or database credential is embedded in the public HTML.
- The route is `noindex, nofollow, noarchive`.
- Authentication is provided by Neon Auth (Better Auth) with Google OAuth.
- Neon Auth trusted origin: `https://henrico.works`.
- Sensitive finance records live in the separate Neon project `henrico-finance`.
- The Data API / RLS layer will be enabled only after the owner account is authenticated and assigned the private finance role.

## Classification rules already established in henrico-finance

- family support is separated from earned income;
- own-account transfers do not count as new income;
- work income can feed personal finance without merging MotoristaOPS operational data;
- debt records distinguish confirmed values from records requiring verification.

## Publication state

v0.1 publishes the private access shell first. After the owner completes the first Google sign-in, the authenticated Neon user can be promoted to the private finance role, followed by Data API + RLS wiring and Banco MCP sync.

## Acceptance

- no sensitive values in static source;
- private auth gate visible at `/dashboard/`;
- Google OAuth initiation available;
- responsive desktop/tablet/mobile;
- no navigation entry from the public landing;
- MotoristaOPS remains isolated.
