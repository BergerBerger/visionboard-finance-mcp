# VisionBoard Finance & Catalysts MCP Server
[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-bergerberger-visionboard-finance-mcp-719049fe/badge.svg)](https://www.tensorblock.co/mcp/servers/github-bergerberger-visionboard-finance-mcp-719049fe)


Remote **Streamable-HTTP** and zero-dependency **Stdio** Model Context Protocol (`MCP`) server for [VisionBoard Finance](https://visionboardfinance.com/mcp) — connecting **ChatGPT**, **Claude Code**, **Claude Desktop / Web**, **Cursor**, **VS Code**, **Cline**, and **Windsurf** to 7 live financial, macroeconomic, energy, options, and clinical trial desks.

- **Official Global MCP Registry:** `com.visionboardfinance/visionboard-finance` (`v2.1.1`)
- **Remote Streamable-HTTP Endpoint:** `https://visionboardfinance.com/mcp`
- **Zero-Login ChatGPT Endpoint (25 calls/day):** `https://visionboardfinance.com/mcp/public`
- **OAuth 2.1 + PKCE Endpoint (ChatGPT & Claude Web):** `https://visionboardfinance.com/mcp/oauth`
- **OpenAPI 3.1 GPT Actions Schema:** `https://visionboardfinance.com/openapi.json`
- **Live Playground & 1-Click IDE Install:** `https://visionboardfinance.com/mcp`
- **LLM Discovery Briefings:** `https://visionboardfinance.com/llms.txt` · `https://visionboardfinance.com/llms-full.txt`

---

## 7 Live Read-Only Financial & Clinical Tools

| Tool | Primary Sources | Coverage & Output |
| :--- | :--- | :--- |
| `biotech_catalysts` | ClinicalTrials.gov + VisionBoard Catalysts | 18,675 scanned Phase 2/3 trials mapped to 846 global public tickers and 229 verified drug-rights / licensing deals, scored `0-100` on protocol design quality. |
| `biotech_options_setup` | US Options Tape + Catalyst Calendar | Matches a ticker's next clinical readout to the first post-catalyst options expiration, computes the ATM straddle implied move (`+/-%`), and models Bull Call Spreads, OTM Calls, and Straddles. |
| `clinical_trial_protocol_lookup` | ClinicalTrials.gov API v2 | Real-time 100-point 5-pillar design quality audit (`randomization/masking /25`, `enrollment power /20`, `phase maturity /20`, `endpoint rigor /20`, `readout proximity /15`) for any `NCT########` ID. |
| `oil_and_chokepoint_intel` | Market Feeds + EIA / Maritime | Live WTI, Brent, RBOB, ULSD, Henry Hub, `XLE`/`XOP`, tankers (`FRO`, `STNG`), 3-2-1 refinery crack spread (`$/bbl`), 5 maritime chokepoints, and mechanical WTI-to-pump-to-CPI shock pass-through. |
| `macro_cycle_and_calendar` | FRED + BLS + BEA + Census + Fed | 0-100 US business-cycle score, Official vs Shadow Reality gaps (Headline CPI vs Cleveland Fed Median CPI, Official U-3 vs Broad U-6 unemployment), cross-asset tape, and exact release timestamps. |
| `sector_rotation_and_calculators` | SPDR GICS + BLS `CPIAUCNS` + FRED `T10Y2Y` | Ranks all 11 S&P 500 GICS sector ETFs (`1D-1Y`), computes 1913-present CPI purchasing power, `10Y-2Y` Treasury yield curve slope, and HyperEVM `VBV` vault telemetry. |
| `short_squeeze_scanner` | FINRA + US Equity Tape | Ranked Nasdaq, NYSE, and AMEX high-short-interest candidates combining short `%` of float, FINRA days to cover, borrow tension, and live momentum. |

All 7 tools are strictly read-only (`readOnlyHint: true`, `destructiveHint: false`). No local third-party API keys (FRED, Polygon, ClinicalTrials.gov) are required.

---

## Quick Install

### 1. Claude Code (1 Command — Streamable HTTP)

```bash
claude mcp add --transport http visionboard https://visionboardfinance.com/mcp
```

With an optional Pro Bearer key (`vbf_live_...`) or HyperEVM wallet (`0x...` holding `>= 100 VBV`):

```bash
claude mcp add --transport http visionboard https://visionboardfinance.com/mcp \
  --header "Authorization: Bearer vbf_live_YOUR_KEY"
```

### 2. Cursor & VS Code (Direct Streamable HTTP or 1-Click Deeplink)

Click **Install in Cursor** or **Install in VS Code** on [https://visionboardfinance.com/mcp](https://visionboardfinance.com/mcp), or add to `~/.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "visionboard-finance": {
      "url": "https://visionboardfinance.com/mcp"
    }
  }
}
```

### 3. ChatGPT & Claude Web Connectors

- **Zero-Login Instant Mode (25 free queries/day):**
  - MCP Server URL: `https://visionboardfinance.com/mcp/public`
  - Authentication: `None`
- **OAuth 2.1 + PKCE Mode (ChatGPT & Claude.ai Web):**
  - MCP Server URL: `https://visionboardfinance.com/mcp/oauth`
  - Authentication: `OAuth`

### 4. Local Stdio Bridge (`npx` / Claude Desktop / Cline)

For MCP clients that prefer local `stdio` transport:

```json
{
  "mcpServers": {
    "visionboard-finance": {
      "command": "npx",
      "args": ["-y", "github:BergerBerger/visionboard-finance-mcp"],
      "env": {
        "VISIONBOARD_API_KEY": ""
      }
    }
  }
}
```

---

## Example Prompts

- `"List Phase 3 obesity and MASH biotech catalysts reading out in the next 120 days sorted by design score, and check VKTX post-readout options implied move."`
- `"Audit the clinical trial protocol design quality and primary endpoint rigor of NCT06372223."`
- `"Compare official US CPI and U-3 unemployment against shadow median CPI and broad U-6, and list the next official CPI, Jobs, and FOMC release dates."`
- `"Check the live 3-2-1 refinery crack spread, tanker tape, and simulate a +$25/bbl Strait of Hormuz crude shock on US headline CPI."`
- `"Rank all 11 S&P 500 GICS sectors over 1M and 3M, and surface the top Nasdaq short-squeeze candidates by days to cover."`

---

## Access Tiers & 1-Tap Checkout (No Pre-Registration Required)

- **Free Daily Tier (`$0`):** Works out-of-the-box with zero login (`25` calls/day on `/mcp/public`, `5` calls/day on `/mcp`).
- **ChatGPT & MCP Monthly Pass (`$6.99/month`):** Instant 1-tap Stripe Checkout (Apple Pay, Google Pay, Stripe Link) at [https://visionboardfinance.com/checkout/mcp](https://visionboardfinance.com/checkout/mcp) — auto-provisions your `vbf_live_...` key for unlimited queries, 50-row catalyst scans, exact options strike ladders, and 25-stock squeeze rankings.
- **Weekly All-Access (`$1.99/week`):** Instant 1-tap Stripe Checkout at [https://visionboardfinance.com/checkout/weekly](https://visionboardfinance.com/checkout/weekly) — includes unlimited MCP + full Web Pro Dashboard and member reports.
- **On-Chain Holder Access (`>= 100 VBV`):** Verified directly against HyperEVM Chain `999` (`0x0a5e236425aca07fd087904F8863CAd554675E06`).

---

## Security, Privacy & Disclaimers

- Operated by **Berger & Berger Global Enterprises Corp.** ([Privacy & Terms](https://visionboardfinance.com/legal/)).
- Zero dependencies in `package.json` (uses built-in Node.js `>= 18` `fetch` and `readline`).
- Informational and educational market/clinical research data only; VisionBoard Finance never executes trades or provides individualized investment advice.

## License

[MIT](./LICENSE)
