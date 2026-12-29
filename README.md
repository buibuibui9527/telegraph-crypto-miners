# Telegraph Hackathon — Season II Part 2 Submission (`buibuibui9527`)

Complete, Section 08–compliant public evidence repository for **Telegraph Hackathon — Season II Part 2** (`17 Dec 2026 – 1 Jan 2027, 23:59 UTC`).

---

## 1. Entrant, Track, Mission & Consent Details (Section 08.1)

| Field | Value |
|---|---|
| **Entrant / Team** | Shao Chen (`buibuibui9527`) |
| **Contact** | `lushha21@gmail.com` |
| **Anjoman Part 2 Entry ID** | `94d07f20-2d56-42e2-a90e-b3ce8abdfef0` (`PUT /api/hackathon/entry` verified) |
| **Anjoman Submitter / Smart Wallet** | Submitter `0xa35e7b10a2383aa659029a9d6610a298a322e458` · Smart Wallet `0x3cB98dBeCa94C2A895bc7ebcBf7d339A272D479C` |
| **Primary Track** | **Track 3 — Evaluation Pool Material** (**`63` verified & submitted items across `8` active canonical intents**) |
| **Secondary Track** | **Track 1 — Miners / Providers** (`coinetnet-defi-intel`, Registry ID **`#7369`**, `CRYPTO_PRICE_USD — Passed`, **officially submitted on `/dashboard/submit`** — Submission ID `6ef27287-6321-43b0-af36-b0797937b08e`, Sepolia Block `12423832` Tx [`0xe61f1a4f...c78e`](https://sepolia.etherscan.io/tx/0xe61f1a4fa8e0777e9a0d5f52a202289cc679dd9e616988b579e50274d132c78e)) |
| **Total Official Submissions** | **`64` verified dual-track contributions** on `https://anjoman.ai/dashboard/submit` (**`1` Track 1 Miner + `63` Track 3 Evaluation Pool Material across `8` active intents**) |
| **Mission Reference** | [`telegraphprotocol/bounties#202`](https://github.com/telegraphprotocol/bounties/issues/202) |
| **Network** | `https://devnode.telegraphprotocol.com` / `https://backend.telegraphprotocol.com` (Anjoman Sepolia Testnet Escrow) |
| **Public Showcase Consent** | `text: true`, `images: true`, `anjoman: true`, `tutorials: true`, `recordings: false`, `buyerIntros: true` |

---

## 2. Complete Evaluation Pool Contribution Inventory (Section 08.1 & 08.5)

All **63** admitted items below are officially submitted on [`https://anjoman.ai/dashboard/submit`](https://anjoman.ai/dashboard/submit) (`GET /api/hackathon/submissions/me` verified `63 / 63`, machine-readable hash inventory in [`eval/MANIFEST.json`](./eval/MANIFEST.json)):

| # | Canonical Intent ID | Submitted on Anjoman | Batch File(s) in Repo | Provenance & Coverage |
|---|---|---:|---|---|
| 1 | `SECURITY_REVIEW_GENERAL` | **30** | [`code_snippet_security_eval.jsonl`](./eval/code_snippet_security_eval.jsonl), [`batch2`](./eval/code_snippet_security_eval_batch2.jsonl), [`batch3`](./eval/code_snippet_security_eval_batch3.jsonl) | 100% original CWE/OWASP-grounded code & config security reviews (SSRF, SQLi, auth bypass, JWT, prototype pollution, cloud/edge) |
| 2 | `VULNERABILITY_TRIAGE_GENERAL` | **9** | [`vulnerability_triage_batch1.jsonl`](./eval/vulnerability_triage_batch1.jsonl), [`batch2`](./eval/vulnerability_triage_batch2.jsonl) | Multi-CVE backlog prioritization, CVSS exploitability triage, valid vs Informational boundary cases |
| 3 | `CODE_REVIEW_GENERAL` | **8** | [`code_review_batch1.jsonl`](./eval/code_review_batch1.jsonl) | Concurrency races, memory/resource leaks, N+1 queries, money precision drift |
| 4 | `SMART_CONTRACT_AUDIT_GENERAL` | **6** | [`smart_contract_audit_batch1.jsonl`](./eval/smart_contract_audit_batch1.jsonl) | Solidity/EVM invariants: ERC-4626 inflation, reentrancy, signature replay, oracle staleness |
| 5 | `TRANSACTION_RISK_GENERAL` | **5** | [`transaction_risk_batch2.jsonl`](./eval/transaction_risk_batch2.jsonl) | Fiat/CNP card authorization risk & chargeback probability scoring (amount, MCC, velocity, AVS/3DS2, dispute codes `10.4`/`13.1`/`13.2`) |
| 6 | `FRAUD_RISK_GENERAL` | **3** | [`fraud_risk_batch1.jsonl`](./eval/fraud_risk_batch1.jsonl) | Marketplace scams, referral `+alias` farms, SIM-swap ATO, synthetic ID, same-ZIP fake-tracking escrow fraud |
| 7 | `CODE_PATCH_VERIFY_GENERAL` | **1** | [`code_patch_verify_batch2.jsonl`](./eval/code_patch_verify_batch2.jsonl) | Mechanical sandbox build + test exit-code & regression patch verification |
| 8 | `EMAIL_SECURITY_GENERAL` | **1** | [`email_security_batch1.jsonl`](./eval/email_security_batch1.jsonl) | RFC 7489 SPF/DKIM/DMARC alignment, RFC 7208 10-lookup limit, compromised-account BEC, quishing |
| | **Total Verified Submissions** | **63** | **8 Active Canonical Intents** | **Zero duplicates · 100% original 4-key (`prompt`, `truth`, `chosen`, `rejected`) preference pairs** |

---

## 3. Mandatory Telegraph MCP Usage Evidence (Section 03 & Section 08.4)

Full sanitized JSON-RPC transcript, payment receipt, and before/after accounting proof are in **[`MCP_EVIDENCE.md`](./MCP_EVIDENCE.md)**:
- **Official Server:** `@telegraphprotocol/telegraph-protocol-mcp@2.4.4` (stdio JSON-RPC `2024-11-05`)
- **Live Paid Ask:** `telegraph_ask` on `SECURITY_REVIEW_GENERAL` (`max_budget_usd: 0.05`, `TELEGRAPH_DAILY_LIMIT_USD: 0.50`)
- **Serving Miner:** `PREFLIGHT Infrastructure Signals` (`a1-preflight`, id `6255`)
- **Verified Signal Explorer Links (1 live `telegraph_ask` across 3 `SECURITY_REVIEW_GENERAL` providers):**
  - `a1-preflight`: https://anjoman.ai/dashboard/explore/signals/0xd9162962b53cdfd404ed7eab266460a869386ccda5d309eda6c7fa227eb634eb
  - `telegraph-intent-miner`: https://anjoman.ai/dashboard/explore/signals/0x706c51f53fca71b39d784c2b53cb79db12477606e6f98144d53266eaf6e91e07
  - `txlens`: https://anjoman.ai/dashboard/explore/signals/0x294ef2750eb599e6c54a00cdbee889860ce7a9877de005041990b0d92b613159
- **Accounting (`telegraph_account`):** **1** live ask (`totals.asks: 0 -> 1`) routed across **3** providers; returned `totals.cost_usd: 0.01` (`limits.spent_today_usd: 0.01`, `recent_asks[0].cost_usd: 0.01`), temporary escrow hold `balance.not_yet_charged_usd: "0.03"`, `balance.spendable_usd: "0.5" -> "0.47"`, `balance.total_usd: "0.5"` (`2026-12-27T14:50:32.140Z` — hold not yet marked finally settled)

---

## 4. Accessible 2–5 Minute Reproducible Demo Walkthrough (Section 08.3)

See **[`DEMO_WALKTHROUGH.md`](./DEMO_WALKTHROUGH.md)** for a complete 2–5 minute reproducible verification guide including:
- 1-command local schema & manifest verifier across all 63 submitted rows
- Representative inputs, ground truth, and subtle failure modes across all 8 canonical intents
- Live keyless Cloudflare Workers endpoint curl tests
- Documented error cases, costs (`$0` / `$0.01` test USDC), and honest limitations

---

## 5. Officially Submitted On-Chain Miner (Track 1 — Live Endpoint)

1. **`coinetnet-defi-intel`** ([`miners/coinetnet-defi-intel.yaml`](./miners/coinetnet-defi-intel.yaml), YAML Hash `0x9317b6a92e0e2e795e89629a09e24fa8218bca0f731be190aa956cb83a038480`)
   - **Anjoman Registry ID & Official Submission ID:** Registry `#7369` (`CRYPTO_PRICE_USD — Passed`) · `/dashboard/submit` Submission ID `6ef27287-6321-43b0-af36-b0797937b08e` (`HTTP 201`, missions: `exchange`, `institutional-markets`, `web3-defi`)
   - **On-Chain Sepolia Registration Tx (Block `12423832`, `status: 0x1`):** https://sepolia.etherscan.io/tx/0xe61f1a4fa8e0777e9a0d5f52a202289cc679dd9e616988b579e50274d132c78e
   - **Canonical Intent:** `CRYPTO_PRICE_USD` · **Auth:** Keyless · **Floor Price:** `$0.01 USDC` · **Fee Address:** `0x3cB98dBeCa94C2A895bc7ebcBf7d339A272D479C`
   - **Live Endpoint (`HTTP 200` validated):** `https://coinetnet.lushha21.workers.dev/api/v1/price?symbol=BTC`
   - **Serving Cost & License:** `$0/mo` (Cloudflare Workers edge-cached, MIT license)
   - **Additional live JSON feeds:** `/api/v1/funding-extremes`, `/api/v1/funding-track-record`, `/api/v1/terminal`
2. **`orbitguard-stellar-verify`** ([`miners/orbitguard-stellar-verify.yaml`](./miners/orbitguard-stellar-verify.yaml))
   - Live Endpoint: `https://orbitguard-stellar.lushha21.workers.dev/api/verify-proofs`

---

## License
MIT
