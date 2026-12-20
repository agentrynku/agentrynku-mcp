import assert from 'node:assert/strict';
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';

// Read-only live smoke. Private calls have no key and must be rejected.
const endpoint = process.argv[2] ?? 'https://agentrynku.pl/api/mcp';
const proof = { endpoint, measuredAt: new Date().toISOString(), clients: [] };
for (const mode of ['http', 'stdio']) {
  const client = new Client({ name: 'agentrynku-live-smoke', version: '1.2.0' });
  const transport = mode === 'http'
    ? new StreamableHTTPClientTransport(new URL(endpoint))
    : new StdioClientTransport({ command: process.execPath, args: [fileURLToPath(new URL('../bin/agentrynku-mcp.js', import.meta.url))], env: { PATH: process.env.PATH, AGENTRYNKU_MCP_URL: endpoint }, stderr: 'pipe' });
  try {
    await client.connect(transport);
    const catalog = (await client.listTools()).tools;
    const tools = catalog.map(t => t.name);
    for (const name of ['get_quarterly_kpis', 'search_gpw_companies', 'get_public_earnings_calendar', 'get_financial_ratios', 'get_public_dividends', 'get_public_price_history']) assert.ok(tools.includes(name), name);
    const writeTool = catalog.find(t => t.name === 'modify_holdings');
    if (writeTool) {
      assert.equal(writeTool.annotations?.readOnlyHint, false);
      assert.ok(writeTool._meta?.securitySchemes?.some(s => s.type === 'oauth2'), 'discovered write requires OAuth');
    }
    const result = await client.callTool({ name: 'get_quarterly_kpis', arguments: { symbol: 'KGHM', quartersBack: 1 } });
    const data = JSON.parse(result.content[0].text);
    assert.equal(data.symbol, 'KGHM'); assert.equal(data.quarters.length, 1); assert.ok(data.coverage);
    const priceResult = await client.callTool({ name: 'get_public_price_history', arguments: { symbol: 'KGHM', days: 3650, limit: 3 } });
    const prices = JSON.parse(priceResult.content[0].text);
    assert.equal(prices.candleCount, 3); assert.equal(prices.truncated, true); assert.ok(prices.source);
    const parallel = await Promise.allSettled([
      client.callTool({ name: 'get_quarterly_kpis', arguments: { symbol: 'KGHM', quartersBack: 8 } }),
      client.callTool({ name: 'modify_holdings', arguments: {} }),
    ]);
    assert.equal(parallel[0].status, 'fulfilled');
    const concurrentData = JSON.parse(parallel[0].value.content[0].text);
    assert.ok(concurrentData.quarters.length > 0 && concurrentData.quarters.length <= 8);
    assert.equal(parallel[1].status, 'rejected');
    const rejection = { code: parallel[1].reason.code, message: parallel[1].reason.message };
    assert.equal(rejection.code, mode === 'http' ? 401 : -32001);
    proof.clients.push({ mode, server: client.getServerVersion(), tools, data, prices, concurrentQuarterCount: concurrentData.quarters.length, rejection });
  } finally { await client.close(); }
}
// Direct stateless HTTP, independent of the legacy SDK and stdio transport.
const protocolVersion = '2026-07-28';
async function statelessRpc(method, params = {}, toolName) {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      'MCP-Protocol-Version': protocolVersion,
      'MCP-Method': method,
      ...(toolName ? { 'MCP-Name': toolName } : {}),
    },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params: {
      ...params,
      _meta: {
        'io.modelcontextprotocol/protocolVersion': protocolVersion,
        'io.modelcontextprotocol/clientCapabilities': {},
      },
    } }),
    signal: AbortSignal.timeout(30_000),
  });
  return { status: response.status, body: await response.json() };
}
const discover = await statelessRpc('server/discover');
assert.equal(discover.status, 200);
assert.equal(discover.body.result.resultType, 'complete');
assert.ok(discover.body.result.supportedVersions.includes(protocolVersion));
const args = { name: 'get_quarterly_kpis', arguments: { symbol: 'KGHM', quartersBack: 1 } };
const direct = await statelessRpc('tools/call', args, args.name);
assert.equal(direct.status, 200);
assert.equal(direct.body.result.resultType, 'complete');
assert.equal(JSON.parse(direct.body.result.content[0].text).symbol, 'KGHM');
const mismatch = await statelessRpc('tools/call', args, 'get_public_price_history');
assert.equal(mismatch.status, 400);
assert.equal(mismatch.body.error.code, -32020);
proof.stateless = { discover: discover.body.result, call: direct.body.result, mismatch };
if (process.argv[3]) writeFileSync(process.argv[3], JSON.stringify(proof, null, 2) + '\n');
console.log('Legacy HTTP and stdio: public KGHM data read, private writes rejected without a key. Stateless HTTP: discovery and public read succeeded, mismatched header rejected.');
