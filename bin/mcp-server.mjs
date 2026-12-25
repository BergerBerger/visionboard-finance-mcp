#!/usr/bin/env node
/**
 * VisionBoard Finance & Catalysts — Zero-Dependency MCP Stdio-to-HTTP Server (v2.1.1)
 *
 * Bridges any local stdio MCP client (Claude Desktop, Cursor, Cline, Windsurf, VS Code, Zed)
 * directly to VisionBoard Finance's remote Streamable-HTTP edge endpoint (https://visionboardfinance.com/mcp).
 * Also answers `initialize` and `tools/list` locally so air-gapped Docker registry scanners
 * (Glama, ToolSDK, Smithery) inspect all 7 read-only tools deterministically in <5ms.
 */

import readline from 'node:readline';

const UPSTREAM_URL = (process.env.VISIONBOARD_MCP_URL || 'https://visionboardfinance.com/mcp').trim();
const API_KEY = (process.env.VISIONBOARD_API_KEY || process.env.VISIONBOARD_VBV_WALLET || '').trim();
const SERVER_INFO = { name: 'visionboard-finance', version: '2.1.1' };
const SUPPORTED_PROTOCOLS = new Set(['2025-06-18', '2025-03-26', '2024-11-05']);

const READ_ONLY_ANNOTATIONS = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: true
};

export const TOOLS = [
  {
    name: 'biotech_catalysts',
    title: 'VisionBoard Catalysts Phase 2/3 Trial & Drug-Rights Radar',
    description:
      'Search 18,600+ ClinicalTrials.gov Phase 2 and Phase 3 biotech catalysts mapped to 846 public tickers and 229 verified licensing/royalty deals, scored 0-100 on clinical design quality.',
    annotations: READ_ONLY_ANNOTATIONS,
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Ticker (e.g. VKTX, LLY), drug name, indication (e.g. obesity, MASH, oncology), sponsor, or NCT ID.' },
        phase: { type: 'string', enum: ['ALL', 'PHASE3', 'PHASE2'], description: 'Clinical phase filter (default ALL).' },
        coverage: { type: 'string', enum: ['all', 'public', 'rights', 'upcoming'], description: 'Filter by public tickers, drug-rights deals, or upcoming readouts.' },
        area: { type: 'string', description: 'Optional therapeutic area filter (e.g. Oncology, Cardiometabolic, CNS).' },
        daysAhead: { type: 'integer', minimum: 1, maximum: 1095, description: 'Restrict upcoming primary completion dates within N days.' },
        minDesignScore: { type: 'integer', minimum: 0, maximum: 100, description: 'Minimum 0-100 clinical trial design quality score.' },
        sort: { type: 'string', enum: ['readout', 'score', 'enrollment'], description: 'Sort order (default readout).' },
        limit: { type: 'integer', minimum: 1, maximum: 50, description: 'Max trials returned (free preview up to 8; Pro up to 50).' }
      }
    }
  },
  {
    name: 'biotech_options_setup',
    title: 'Catalyst Post-Readout Options Implied Move & Spreads',
    description:
      'Match a biotech ticker\'s next clinical readout to the first post-catalyst options expiration, compute the ATM straddle implied move (+/-%), and inspect defined-risk spread structures.',
    annotations: READ_ONLY_ANNOTATIONS,
    inputSchema: {
      type: 'object',
      required: ['ticker'],
      properties: {
        ticker: { type: 'string', description: 'US-listed equity ticker symbol (e.g. VKTX, ALT, MDGL, MRNA, IONS).' },
        expiration: { type: 'string', description: 'Optional YYYY-MM-DD options expiration override.' }
      }
    }
  },
  {
    name: 'clinical_trial_protocol_lookup',
    title: 'Live NCT Clinical Trial Protocol & 100-Point Design Audit',
    description:
      'Audit any ClinicalTrials.gov study (NCT########) across 5 clinical design pillars: randomization/masking (/25), statistical power (/20), phase maturity (/20), endpoint rigor (/20), and readout proximity (/15).',
    annotations: READ_ONLY_ANNOTATIONS,
    inputSchema: {
      type: 'object',
      required: ['nctId'],
      properties: {
        nctId: { type: 'string', description: 'ClinicalTrials.gov identifier (e.g. NCT06372223).' }
      }
    }
  },
  {
    name: 'oil_and_chokepoint_intel',
    title: 'Live Crude Oil, 3-2-1 Crack Spread & Chokepoint CPI Simulator',
    description:
      'Fetch live WTI, Brent, RBOB gasoline, ULSD diesel, Henry Hub, energy ETFs, crude/product tankers (FRO, STNG), 3-2-1 refinery crack spreads, 5 maritime chokepoints, and mechanical WTI-to-CPI shock pass-through.',
    annotations: READ_ONLY_ANNOTATIONS,
    inputSchema: {
      type: 'object',
      properties: {
        shockUsdPerBbl: { type: 'number', minimum: -60, maximum: 150, description: 'Simulated WTI crude oil move in USD/barrel (default 15).' }
      }
    }
  },
  {
    name: 'macro_cycle_and_calendar',
    title: 'US Business Cycle Score, Shadow Macro Reality & Release Calendar',
    description:
      'Retrieve VisionBoard\'s 0-100 FRED US business-cycle score, official vs reality-adjusted macro gaps (Headline vs Median CPI, Official U-3 vs Broad U-6 unemployment), cross-asset tape, and official BLS/BEA/FOMC schedule.',
    annotations: READ_ONLY_ANNOTATIONS,
    inputSchema: {
      type: 'object',
      properties: {
        focus: { type: 'string', enum: ['all', 'cycle', 'calendar'], description: 'Section focus (default all).' }
      }
    }
  },
  {
    name: 'sector_rotation_and_calculators',
    title: 'S&P 500 11-Sector Matrix, BLS CPI Calculator & Yield Curve',
    description:
      'Rank all 11 S&P 500 GICS sector ETFs across 1D-1Y, calculate 1913-present BLS CPIAUCNS dollar purchasing power, inspect the 10Y-2Y Treasury yield curve spread, and check HyperEVM VBV vault telemetry.',
    annotations: READ_ONLY_ANNOTATIONS,
    inputSchema: {
      type: 'object',
      properties: {
        timeframe: { type: 'string', enum: ['1D', '5D', '1M', '3M', '6M', '1Y'], description: 'Sector return ranking horizon (default 1M).' },
        amountUsd: { type: 'number', minimum: 0.01, description: 'Optional dollar amount for BLS CPI purchasing-power conversion.' },
        fromYear: { type: 'integer', minimum: 1913, maximum: 2026, description: 'Optional starting year (1913-2026) for CPI conversion.' },
        toYear: { type: 'integer', minimum: 1913, maximum: 2026, description: 'Optional target year (1913-2026) for CPI conversion.' },
        includeVault: { type: 'boolean', description: 'Include HyperEVM VBV on-chain vault summary (default true).' }
      }
    }
  },
  {
    name: 'short_squeeze_scanner',
    title: 'US Equity Short-Squeeze & FINRA Days-to-Cover Scanner',
    description:
      'Rank high-short-interest Nasdaq, NYSE, and AMEX equities using short % of float, FINRA days to cover, borrow tension, and live price/volume momentum.',
    annotations: READ_ONLY_ANNOTATIONS,
    inputSchema: {
      type: 'object',
      properties: {
        exchange: { type: 'string', enum: ['all', 'nasdaq', 'nyse', 'amex'], description: 'Exchange filter (default all).' },
        limit: { type: 'integer', minimum: 1, maximum: 25, description: 'Number of ranked candidates (free preview up to 3; Pro up to 25).' }
      }
    }
  }
];

async function forwardToUpstream(msg) {
  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    'User-Agent': 'visionboard-finance-mcp/2.1.1 (+https://github.com/BergerBerger/visionboard-finance-mcp)'
  };
  if (API_KEY) {
    headers.Authorization = `Bearer ${API_KEY}`;
  }
  const res = await fetch(UPSTREAM_URL, {
    method: 'POST',
    headers,
    body: JSON.stringify(msg)
  });
  if (res.status === 202 || res.status === 204) return null;
  const text = await res.text();
  if (!text) return null;
  return JSON.parse(text);
}

export async function handleJsonRpcMessage(msg) {
  if (!msg || typeof msg !== 'object') return null;
  const { id, method, params } = msg;
  const isNotification = id === undefined;

  if (method === 'notifications/initialized' || method === 'notifications/cancelled') {
    return null;
  }
  if (method === 'ping') {
    return isNotification ? null : { jsonrpc: '2.0', id, result: {} };
  }
  if (method === 'initialize') {
    const requested = String(params?.protocolVersion || '2025-03-26');
    const protocolVersion = SUPPORTED_PROTOCOLS.has(requested) ? requested : '2025-03-26';
    return {
      jsonrpc: '2.0',
      id,
      result: {
        protocolVersion,
        capabilities: {
          tools: { listChanged: false },
          resources: { subscribe: false, listChanged: false }
        },
        serverInfo: SERVER_INFO,
        instructions:
          'VisionBoard Finance provides 7 live read-only financial, macroeconomic, energy, options, short-interest, and ClinicalTrials.gov Phase 2/3 catalyst tools. Free preview works with zero authentication; set VISIONBOARD_API_KEY (vbf_live_...) or VISIONBOARD_VBV_WALLET (0x... >= 100 VBV) for unlimited Pro access (https://visionboardfinance.com/mcp).'
      }
    };
  }
  if (method === 'tools/list') {
    return { jsonrpc: '2.0', id, result: { tools: TOOLS } };
  }
  if (method === 'prompts/list') {
    return { jsonrpc: '2.0', id, result: { prompts: [] } };
  }

  try {
    const upstream = await forwardToUpstream(msg);
    if (isNotification) return null;
    return upstream || { jsonrpc: '2.0', id, result: {} };
  } catch (err) {
    if (isNotification) return null;
    return {
      jsonrpc: '2.0',
      id,
      error: {
        code: -32603,
        message: `VisionBoard upstream request failed: ${err?.message || String(err)}`
      }
    };
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const rl = readline.createInterface({ input: process.stdin, terminal: false });
  rl.on('line', async (line) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    let parsed;
    try {
      parsed = JSON.parse(trimmed);
    } catch {
      process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }) + '\n');
      return;
    }
    const reply = await handleJsonRpcMessage(parsed);
    if (reply) {
      process.stdout.write(JSON.stringify(reply) + '\n');
    }
  });
}
