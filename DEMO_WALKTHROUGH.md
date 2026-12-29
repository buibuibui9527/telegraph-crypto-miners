# 2–5 Minute Reproducible Demo Walkthrough (Section 08.3)

An accessible, step-by-step reproducible walkthrough demonstrating real functionality, representative inputs/outputs, error cases, costs, and limitations across our **Season II Part 2** submission.

---

## Step 1 — Verify All 63 Submitted Evaluation Pool Rows Locally (~30 seconds)

Run the included zero-dependency verifier to validate JSONL integrity, 4-key preference-pair schema (`prompt`, `truth`, `chosen`, `rejected`), zero empty fields, and exact item counts across all submitted batch files and all 63 verified hashes:

```bash
node scripts/verify_manifest.mjs
```

Expected output: every batch prints `PASS`, ending with `ALL_PASSED | ... | submitted_on_anjoman=63 | active_intents=8 | verified_hashes=63`.

---

## Step 2 — Inspect Representative Inputs, Ground Truth & Discrimination Quality (~90 seconds)

Every row in our 8 active intents is **100% self-contained** (no hidden external dependencies) and pairs a precise, domain-accurate `chosen` answer against a subtle, realistic-sounding failure mode (`rejected`) to maximize evaluator discrimination (Section 07, 40-pt measurement validity):

| Canonical Intent ID | Submitted | Representative Input Scenario | Ground Truth (`truth` / `chosen`) | Subtle Failure Mode Tested (`rejected`) |
|---|---:|---|---|---|
| `SECURITY_REVIEW_GENERAL` | 30 | Express SSRF, SQLi, JWT `alg:none`, prototype pollution, IDOR, ReDoS, command injection, unsafe deserialization | Exact CWE/OWASP IDs, exploit path, and parameterized/allowlist fix | Claims safe due to HTTPS, framework defaults, or irrelevant header |
| `VULNERABILITY_TRIAGE_GENERAL` | 9 | Multi-CVE backlog & incoming bounty reports (Cloudflare Workers SSRF vs static page missing `X-Frame-Options`) | Accurate CVSS/exploitability triage, valid vs Informational distinction, ordered patch priority | Misclassifies static missing header as P0 or dismisses real SSRF |
| `CODE_REVIEW_GENERAL` | 8 | Concurrency races, memory leaks, N+1 queries, non-atomic balance updates, floating-point money drift | Identifies exact defect line, race condition, and safe refactor | Approves buggy code or focuses on superficial style nitpicks |
| `SMART_CONTRACT_AUDIT_GENERAL` | 6 | ERC-4626 inflation/first-depositor attack, reentrancy across hooks, signature replay missing chainId/nonce, oracle staleness | Exact Solidity exploit mechanics, invariant violation, and CEI/dead-shares/EIP-712 fix | Claims Solidity 0.8 overflow checks or `nonReentrant` elsewhere prevents it |
| `TRANSACTION_RISK_GENERAL` | 5 | CNP card authorization risk & chargeback scoring using amount, MCC, cardholder velocity, AVS/3DS2, and dispute history | Calibrated 0–100 score, chargeback probability band, Approve/Step-Up/Decline + quantitative drivers (incl. 3DS2 non-coverage of friendly fraud 13.1/13.2) | Blindly approves on `CVV=M` or hard-declines low-risk returning customers |
| `FRAUD_RISK_GENERAL` | 3 | Marketplace off-platform scam, referral `+alias` farm, same-ZIP fake-tracking escrow fraud, SIM-swap ATO, synthetic ID | Exact fraud typology, cross-signal proof (weight/device/velocity), and targeted containment | Treats multi-account `+alias` bursts or ZIP-only delivery scans as benign |
| `CODE_PATCH_VERIFY_GENERAL` | 1 | Unified diff + explicit build & test command asking strictly for mechanical exit-code & regression verdict | Exact build exit code, named defect test pass/fail, and regression check | Hallucinates clean pass when patch breaks existing compliance tests |
| `EMAIL_SECURITY_GENERAL` | 1 | Raw `Authentication-Results` (`spf=pass` + `dkim=pass` + `dmarc=fail`), SPF >10 lookup `PermError`, compromised-account BEC, `l=` DKIM tag | Exact RFC 7489 identifier alignment diagnosis, RFC 7208 lookup cap, and hardened DNS/containment | Confuses passing unaligned SPF/DKIM with passing DMARC |

---

## Step 3 — Reproduce Live Independent Endpoints & Verifiable SHA-256 Telemetry (~45 seconds)

Our companion keyless Cloudflare Workers endpoints (`$0/mo` serving cost) are 24/7 live and return deterministic JSON:

```bash
# 1. CoinEtnet live crypto price endpoint (used by coinetnet-defi-intel V2 Miner manifest)
curl -sS "https://coinetnet.lushha21.workers.dev/api/v1/price?symbol=BTC"

# 2. CoinEtnet live SHA-256 committed funding extremes across 233 Hyperliquid markets
curl -sS "https://coinetnet.lushha21.workers.dev/api/v1/funding-extremes" | head -c 450

# 3. OrbitGuard Stellar Protocol 30 live verification endpoint
curl -sS "https://orbitguard-stellar.lushha21.workers.dev/api/verify-proofs" | head -c 450
```

---

## Step 4 — Reproduce the Live Telegraph MCP Call (~45 seconds)

Full sanitized transcript, receipt hash (`0xd9162962b53cdfd404ed7eab266460a869386ccda5d309eda6c7fa227eb634eb`), signal hash (`0xe9a5a483f83f1f266ed86616d08eff457cb8be4d87ec3f1e5caee1e31af41baf`), and before/after `telegraph_account` proof (**1** live `telegraph_ask` across **3** providers, `totals.asks: 0 -> 1`, returned `cost_usd: 0.01`, temporary hold `balance.not_yet_charged_usd: "0.03"`, `balance.spendable_usd: "0.5" -> "0.47"`, `balance.total_usd: "0.5"`) are documented in [`MCP_EVIDENCE.md`](./MCP_EVIDENCE.md).

---

## Step 5 — Observed Error Cases, Costs & Limitations

1. **Observed Error Cases Tested & Handled:**
   - **Schema Validation Rejection:** Uploading 2-key JSONL (`query`/`reference_answer`) is cleanly rejected client-side (`a preference pair needs a prompt, a chosen answer and a rejected answer`); all submitted batches strictly use the 4-key schema (`prompt`, `truth`, `chosen`, `rejected`).
   - **Cross-Intent Hash Collision UI Edge Case:** When an identical row hash (`d690d6…9856`) existed under two intents (`CODE_REVIEW_GENERAL` quarantine + `CODE_PATCH_VERIFY_GENERAL` admitted), `/dashboard/submit` keyed checkbox state by hash alone and returned HTTP `400` (`appears twice in this submission`). We bypassed this cleanly by authoring fresh non-colliding hashes (`code_patch_verify_batch2.jsonl`, `353d42…a73f`).
   - **Live Miner Quality/Timeout Failure:** Demonstrated via real `telegraph_ask` on `SECURITY_REVIEW_GENERAL` (`a1-preflight`, `$0.01` test USDC) where the miner missed CWE-918 SSRF and returned a timeout fallback (`confidence: 0.4`), proving the benchmark value of our evaluation rows.
2. **Costs:**
   - Local validation & repository hosting: **`$0`**
   - Live Cloudflare Workers endpoints (`CoinEtnet`, `OrbitGuard`): **`$0/month`** (Cloudflare Workers free tier + edge cache)
   - Live Telegraph MCP verification ask: **`$0.01` Sepolia test USDC** (from `$0.50` free testnet Escrow deposit; `$0.00` real fiat/mainnet spend)
3. **Limitations:**
   - Several uploaded rows across `CODE_PATCH_VERIFY_GENERAL`, `EMAIL_SECURITY_GENERAL`, `TRANSACTION_RISK_GENERAL`, and `FRAUD_RISK_GENERAL` remain in `needs_review` (Quarantine) awaiting human/committee review; only the **63 admitted & submitted** items are counted in our verified total.
   - `coinetnet-defi-intel` V2 Miner (`miners/coinetnet-defi-intel.yaml`, YAML Hash `0x9317b6a92e0e2e795e89629a09e24fa8218bca0f731be190aa956cb83a038480`) passed `POST /api/registrations/validate` (`HTTP 200`, `valid: true`), was temporarily blocked during an earlier Sepolia Paymaster `HTTP 500` (`ref 6bc73dd7`), and is now **RESOLVED & COMPLETED**: on-chain registration succeeded in Sepolia Block `12423832` (`status: 0x1`, Tx [`0xe61f1a4f...c78e`](https://sepolia.etherscan.io/tx/0xe61f1a4fa8e0777e9a0d5f52a202289cc679dd9e616988b579e50274d132c78e)), registered as **Miner `#7369`** (`CRYPTO_PRICE_USD — Passed`), and officially submitted on `/dashboard/submit` (**Submission ID `6ef27287-6321-43b0-af36-b0797937b08e`**, `HTTP 201`) — bringing total official dual-track submissions to **64** (**1** Track 1 Miner + **63** Track 3 Evaluation Pool items).
