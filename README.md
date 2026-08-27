# Airdog

Creator fees on the Airdog coin airdrop to holders automatically. Live stats come from the official CA in `.env.local` — there is no public import form.

## When you go live

Edit **`.env.local`** (project root, next to `package.json`) and put the same mint on both lines:

```
TOKEN_MINT=your_ca_here
NEXT_PUBLIC_TOKEN_MINT=your_ca_here
```

Restart `npm run dev`. The site will pull live holders and vault from your RPC. Visitors cannot change the CA.

## Env fields

| Field | What it is |
| --- | --- |
| `SOLANA_RPC_URL` | Your RPC |
| `TOKEN_MINT` / `NEXT_PUBLIC_TOKEN_MINT` | Official CA (empty until launch) |
| `AIRDROP_PRIVATE_KEY` | Fee-wallet secret (auto airdrop) |
| `FEE_WALLET` | Fee-wallet pubkey (vault stats) |

Do not commit `.env.local`.
