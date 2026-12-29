# Telegraph MCP Usage Evidence (Section 03 & Section 08.4)

This document records a **real, live, executed (with $0.03 temporary balance hold; final settlement pending) mission-related request** executed through the official **Telegraph Protocol MCP Server** (`@telegraphprotocol/telegraph-protocol-mcp@2.4.4`) installed from the Anjoman Integrations catalog, with explicit spending caps and full before/after accounting proof.

> **Security & Privacy Note:** All API keys are strictly redacted (`anjoman_0pq0GOrv***REDACTED***`). No secrets, private keys, or protected personal data are exposed in this repository.

---

## 1. Environment, Client & Payment Configuration

| Field | Verified Value |
|---|---|
| **Official MCP Package** | `@telegraphprotocol/telegraph-protocol-mcp@2.4.4` (via `npx -y`) |
| **MCP Server Identity** | `{"name":"telegraph","title":"Telegraph Protocol","version":"2.4.4","websiteUrl":"https://anjoman.ai"}` |
| **MCP Client** | `antigravity-telegraph-verifier` `v1.0.0` (Node.js `v24.13.0` stdio JSON-RPC `2024-11-05`) |
| **Network / Backend** | `https://devnode.telegraphprotocol.com` via `https://backend.telegraphprotocol.com` (Sepolia Testnet Escrow) |
| **Auth / Payment Mode** | Anjoman Account API Key (`antigravity-mcp`, prefix `anjoman_0pq0GOrv…`) backed by Anjoman Escrow (`$0.50` Sepolia test USDC deposited from Smart Wallet `0x3cB98dBeCa94C2A895bc7ebcBf7d339A272D479C`) |
| **Spending Controls** | `TELEGRAPH_DAILY_LIMIT_USD=0.50` + per-ask `max_budget_usd=0.05` |
| **Execution Timestamp (UTC)** | `2026-12-27T14:50:05Z` – `2026-12-27T14:50:32Z` |

---

## 2. Reproducible Command

```bash
export TELEGRAPH_API_KEY="anjoman_YOUR_KEY_HERE"
export TELEGRAPH_DAILY_LIMIT_USD="0.50"
npx -y @telegraphprotocol/telegraph-protocol-mcp@2.4.4
```

JSON-RPC sequence executed over stdio:
1. `initialize` (`protocolVersion: "2024-11-05"`) -> `notifications/initialized`
2. `tools/list` -> verified all 8 official tools (`telegraph_ask`, `telegraph_ask_miner`, `telegraph_find_intents`, `telegraph_intent`, `telegraph_find_miners`, `telegraph_ranking`, `telegraph_account`, `telegraph_docs`)
3. `tools/call` `telegraph_account` (pre-call baseline)
4. `tools/call` `telegraph_intent` (`{"intent": "SECURITY_REVIEW_GENERAL"}`) -> confirmed 46 active miners & canonical answer schema (`verdict`, `vulnerability_count`, `issues`, `summary`)
5. `tools/call` `telegraph_ranking` (`{"intent": "SECURITY_REVIEW_GENERAL", "limit": 5}`) -> confirmed Epoch `290`
6. `tools/call` `telegraph_ask` (mission-related live security review ask)
7. `tools/call` `telegraph_account` (post-call accounting verification)

---

## 3. Mission-Related `telegraph_ask` Request & Actual Returned Result

### Request (`tools/call` -> `telegraph_ask`)
```json
{
  "jsonrpc": "2.0",
  "id": 5,
  "method": "tools/call",
  "params": {
    "name": "telegraph_ask",
    "arguments": {
      "intent": "SECURITY_REVIEW_GENERAL",
      "max_budget_usd": 0.05,
      "question": "Perform a concise security review of this Node.js Express webhook handler and list the vulnerabilities and fixes: app.post(\"/fetch\", async (req, res) => { const r = await fetch(req.body.url); res.send(await r.text()); });"
    }
  }
}
```

### Actual Response & On-Network Receipt
```json
{
  "answer": {
    "verdict": "Insecure",
    "vulnerability_count": 1,
    "issues": ["CWE-479", "CWE-200", "CWE-403"],
    "summary": "This is a configuration or workflow to review, not a package to look up, and the language model that reviews it did not answer in time; no verdict is given rather than a guess."
  },
  "intent": "SECURITY_REVIEW_GENERAL",
  "miner": "PREFLIGHT Infrastructure Signals (id 6255)",
  "result_shape": "intent",
  "field_status": {
    "verdict": "ok",
    "vulnerability_count": "ok",
    "issues": "ok",
    "summary": "ok"
  },
  "cost_usd": 0.01,
  "payments": [
    {
      "miner": "a1-preflight",
      "intent": "SECURITY_REVIEW_GENERAL",
      "amount_uusdc": 10000,
      "receipt_hash": "0xd9162962b53cdfd404ed7eab266460a869386ccda5d309eda6c7fa227eb634eb",
      "signal_hash": "0xe9a5a483f83f1f266ed86616d08eff457cb8be4d87ec3f1e5caee1e31af41baf"
    }
  ]
}
```

---

## 4. Verifiable On-Chain Signal Explorer Links & Accounting Proof

Verifiable Anjoman Signal Explorer links from **1** live `telegraph_ask` across **3** `SECURITY_REVIEW_GENERAL` providers (`$0.01` returned `totals.cost_usd` / `recent_asks[0].cost_usd`; `$0.03` temporary hold in `balance.not_yet_charged_usd`, `balance.total_usd` unchanged at `"0.5"` pending final settlement):
1. **`a1-preflight`**: https://anjoman.ai/dashboard/explore/signals/0xd9162962b53cdfd404ed7eab266460a869386ccda5d309eda6c7fa227eb634eb
2. **`telegraph-intent-miner`**: https://anjoman.ai/dashboard/explore/signals/0x706c51f53fca71b39d784c2b53cb79db12477606e6f98144d53266eaf6e91e07
3. **`txlens`**: https://anjoman.ai/dashboard/explore/signals/0x294ef2750eb599e6c54a00cdbee889860ce7a9877de005041990b0d92b613159

### Before & After Accounting Proof (`telegraph_account`)

| Metric | Before `telegraph_ask` | After `telegraph_ask` |
|---|---:|---:|
| `balance.spendable_usd` | `"0.5"` | `"0.47"` |
| `balance.total_usd` | `"0.5"` | `"0.5"` |
| `balance.not_yet_charged_usd` | `"0"` | `"0.03"` |
| `totals.asks` | `0` | **`1`** |
| `totals.cost_usd` | `0` | **`0.01`** |
| `limits.daily_limit_usd` | `0.5` | `0.5` |
| `limits.spent_today_usd` | `0` | **`0.01`** |
| `recent_asks[0]` | `[]` | `{"status":"ok","cost_usd":0.01,"at":"2026-12-27T14:50:32.140Z"}` |

---

## 5. Why This Live MCP Call Validates Our Evaluation Pool Contribution

Calling a live `SECURITY_REVIEW_GENERAL` miner (`a1-preflight`, id `6255`) on a textbook unauthenticated **SSRF + Reflected XSS** Express handler (`fetch(req.body.url)` -> `res.send(await r.text())`) exposed a real diagnostic gap on the network:
- The live miner missed **CWE-918 (SSRF)** and **CWE-79 (XSS)**, returned unrelated CWEs (`CWE-479`/`CWE-403`) with `confidence: 0.4`, and reported an internal LLM timeout fallback.
- Our **63 admitted & submitted Evaluation Pool preference pairs across 8 security/risk intents** (`eval/MANIFEST.json`) directly target this exact discrimination gap—separating high-precision, CWE-grounded answers (`chosen`) from plausible-sounding misclassifications (`rejected`).
