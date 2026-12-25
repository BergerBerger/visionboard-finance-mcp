import test from 'node:test';
import assert from 'node:assert/strict';
import { handleJsonRpcMessage, TOOLS } from '../bin/mcp-server.mjs';

test('stdio MCP bridge advertises all 7 read-only VisionBoard tools and proxies live calls', async () => {
  assert.equal(TOOLS.length, 7);

  const init = await handleJsonRpcMessage({
    jsonrpc: '2.0',
    id: 1,
    method: 'initialize',
    params: { protocolVersion: '2025-03-26', capabilities: {}, clientInfo: { name: 'test', version: '1.0.0' } }
  });
  assert.equal(init.result.protocolVersion, '2025-03-26');
  assert.equal(init.result.serverInfo.name, 'visionboard-finance');

  const list = await handleJsonRpcMessage({ jsonrpc: '2.0', id: 2, method: 'tools/list' });
  assert.equal(list.result.tools.length, 7);
  for (const tool of list.result.tools) {
    assert.equal(tool.annotations.readOnlyHint, true);
    assert.equal(tool.annotations.destructiveHint, false);
  }

  const live = await handleJsonRpcMessage({
    jsonrpc: '2.0',
    id: 3,
    method: 'tools/call',
    params: { name: 'clinical_trial_protocol_lookup', arguments: { nctId: 'NCT06372223' } }
  });
  assert.ok(live.result, 'expected live upstream MCP result');
  assert.ok(Array.isArray(live.result.content));
});
