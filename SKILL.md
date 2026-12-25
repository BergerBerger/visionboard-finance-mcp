---
name: visionboard-finance
description: Query live US macro business-cycle scores, official BLS/BEA/FOMC release schedules, S&P 500 11-sector rotation, WTI/Brent crude & 3-2-1 refinery crack spreads, 18,600+ Phase 2/3 ClinicalTrials.gov biotech catalysts, 100-point NCT protocol audits, event options implied moves, and short-squeeze rankings via VisionBoard Finance MCP.
---

# VisionBoard Finance & Catalysts Skill

Connect Claude Code, Cursor, Codex, or ChatGPT to VisionBoard Finance's remote Streamable-HTTP MCP server (`https://visionboardfinance.com/mcp`) for primary-source financial, macroeconomic, energy, and clinical trial data.

## Quick Setup (Zero Dependencies)

```bash
claude mcp add --transport http visionboard https://visionboardfinance.com/mcp
```

Free daily preview queries work immediately with zero authentication. For unlimited Pro queries, 50-row catalyst scans, exact post-readout options strike ladders, and 25-stock squeeze rankings, pass a `Bearer vbf_live_...` key from `https://visionboardfinance.com/checkout/mcp` ($6.99/month) or `https://visionboardfinance.com/checkout/weekly` ($1.99/week), or a HyperEVM wallet (`0x...`) holding `>= 100 VBV`.

## Available Read-Only Tools (7 Desks)

1. `biotech_catalysts` — Search 18,675 scanned Phase 2/3 ClinicalTrials.gov studies mapped to 846 public tickers and 229 verified licensing/royalty deals, scored 0-100 on clinical design quality.
2. `biotech_options_setup` — Match a biotech ticker's next clinical readout to the first post-catalyst options expiration and calculate the ATM straddle implied move (`+/-%`) and defined-risk spread payoffs.
3. `clinical_trial_protocol_lookup` — Real-time 100-point 5-pillar clinical trial design audit (`randomizationAndMasking /25`, `statisticalPower /20`, `phaseMaturity /20`, `endpointRigor /20`, `readoutProximity /15`) for any `NCT########` study.
4. `oil_and_chokepoint_intel` — Live WTI, Brent, RBOB gasoline, ULSD diesel, Henry Hub, tankers (`FRO`, `STNG`), 3-2-1 refinery crack spreads, 5 maritime chokepoints, and mechanical WTI-to-CPI shock pass-through.
5. `macro_cycle_and_calendar` — 0-100 FRED US business-cycle score, official vs reality-adjusted shadow macro gaps (Cleveland Fed Median CPI vs Headline CPI, Broad U-6 vs Official U-3 unemployment), cross-asset tape, and official BLS/BEA/FOMC release dates.
6. `sector_rotation_and_calculators` — 11-sector S&P 500 GICS matrix (`1D-1Y`), 1913-present BLS `CPIAUCNS` dollar purchasing-power calculator, `10Y-2Y` Treasury yield curve spread, and HyperEVM `VBV` vault telemetry.
7. `short_squeeze_scanner` — Ranked Nasdaq, NYSE, and AMEX high-short-interest candidates combining short % of float, FINRA days to cover, borrow tension, and tape momentum.

## Workflow Guidelines

- Always distinguish primary-source observations (FRED, BLS, BEA, EIA, FINRA, ClinicalTrials.gov timestamps) from model scores or scenario simulations.
- When evaluating binary biotech readouts, pair `biotech_catalysts` or `clinical_trial_protocol_lookup` (protocol rigor out of 100) with `biotech_options_setup` (ATM straddle implied move `+/-%`).
- All outputs are informational and educational research data, never individualized investment advice or trade execution.
