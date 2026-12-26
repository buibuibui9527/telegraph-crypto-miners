# Telegraph Crypto & DeFi Miners + Evaluation Pool (Season II Part 2)

Public repository for **Telegraph Hackathon — Season II Part 2** (`17 Dec 2026 – 1 Jan 2027`), targeting:
- **Track 1 — Miners / Providers** (`Mission 01 Exchange`, `Mission 02 Stablecoin`, `Mission 14 Web3 Native & DeFi`)
- **Track 3 — Evaluation Pool Material** (`ONCHAIN_METRIC_VERIFY_GENERAL`, `CRYPTO_TRANSFER_VERIFY_GENERAL`, `CRYPTO_YIELD_RATE_GENERAL`, `VULNERABILITY_TRIAGE_GENERAL`)

## Live Independent Miners (Keyless, 24/7 Cloudflare Workers)

1. **`coinetnet-defi-intel`** (`miners/coinetnet-defi-intel.yaml`)
   - Live Base URL: `https://coinetnet.lushha21.workers.dev`
   - Intents: `CRYPTO_PRICE_USD`, `ONCHAIN_METRIC_VERIFY_GENERAL`, `CRYPTO_YIELD_RATE_GENERAL`
   - Endpoints: `GET /api/v1/terminal` (live BTC/ETH/SOL/HYPE/SUI/BNB/XRP/DOGE mark prices, 100 Hyperliquid perpetual markets, multi-chain EVM gas, DeFiLlama stablecoin pegs & DeFi exploits) and `GET /api/v1/funding-track-record` (SHA-256 committed 8-hour funding APRs).
2. **`orbitguard-stellar-verify`** (`miners/orbitguard-stellar-verify.yaml`)
   - Live Base URL: `https://orbitguard-stellar.lushha21.workers.dev`
   - Intents: `CROSS_CHAIN_STATE_VERIFY_GENERAL`, `ONCHAIN_METRIC_VERIFY_GENERAL`, `CRYPTO_TRANSFER_VERIFY_GENERAL`
   - Endpoints: `GET /api/live` (live Stellar Protocol 30 Soroban XDR decoded contract state + CAP-87 ML-DSA-65 guardian key) and `GET /api/verify-proofs` (7/7 Horizon Testnet cryptographic TX proofs).

## Evaluation Pool Material

- `eval/web3_defi_eval_pairs.jsonl` — 10 domain-expert preference pairs (`prompt`, `chosen`, `rejected`) covering Base USDC receipt verification, Soroban 7-day RPC retention vs Horizon verification, perpetual funding carry traps, stablecoin depeg thresholds, CEX adapter safety invariants, and SSRF/phishing defenses.

## Reproducible Verification

```bash
# Verify both live Miner endpoints return HTTP 200 JSON
curl -sS https://coinetnet.lushha21.workers.dev/api/v1/terminal | head -c 300
curl -sS https://orbitguard-stellar.lushha21.workers.dev/api/verify-proofs | head -c 300
```

## License
MIT
