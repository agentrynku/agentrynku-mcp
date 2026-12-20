import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';

// Synthetic test key used only by the loopback fixture. The test verifies both
// the existing startup probe and the downstream Authorization header.
const fakeKey = 'synthetic-local-test-key';
const bridge = fileURLToPath(new URL('../bin/agentrynku-mcp.js', import.meta.url));

test('bridge forwards a supplied key and rejects a revoked key against a legacy endpoint', { timeout: 30_000 }, async () => {
  const requests = [];
  const server = createServer(async (req, res) => {
    if (req.method !== 'POST') {
      res.writeHead(405, { Allow: 'POST' }).end();
      return;
    }
    let body = '';
    for await (const chunk of req) body += chunk;
    const rpc = JSON.parse(body);
    const authenticated = req.headers.authorization === `Bearer ${fakeKey}`;
    requests.push({ method: rpc.method, arguments: rpc.params?.arguments, authenticated });
    if (!authenticated) {
      res.writeHead(401).end();
      return;
    }
    if (rpc.id === undefined) {
      res.writeHead(202).end();
      return;
    }
    const result = rpc.method === 'initialize'
      ? { protocolVersion: '2025-11-25', capabilities: { tools: {} }, serverInfo: { name: 'fixture', version: '1' } }
      : rpc.method === 'tools/list'
        ? { tools: [{ name: 'get_spot_price', inputSchema: { type: 'object' } }] }
        : { content: [{ type: 'text', text: JSON.stringify({ symbol: rpc.params?.arguments?.symbol }) }] };
    res.writeHead(200, { 'Content-Type': 'application/json' }).end(JSON.stringify({ jsonrpc: '2.0', id: rpc.id, result }));
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const endpoint = `http://127.0.0.1:${server.address().port}/api/mcp`;
  const clientFor = key => {
    const client = new Client({ name: 'bridge-local-test', version: '1' });
    const transport = new StdioClientTransport({
      command: process.execPath,
      args: [bridge],
      env: { PATH: process.env.PATH, AGENTRYNKU_MCP_URL: endpoint, AGENTRYNKU_API_KEY: key },
      stderr: 'pipe',
    });
    return { client, transport };
  };
  try {
    const valid = clientFor(fakeKey);
    try {
      await valid.client.connect(valid.transport);
      assert.equal((await valid.client.listTools()).tools[0].name, 'get_spot_price');
      const quote = await valid.client.callTool({ name: 'get_spot_price', arguments: { symbol: 'KGHM' } });
      assert.deepEqual(JSON.parse(quote.content[0].text), { symbol: 'KGHM' });
      assert.ok(requests.every(request => request.authenticated));
      assert.deepEqual(requests.filter(request => request.method === 'tools/call').map(request => request.arguments.symbol), ['WIG20', 'KGHM']);
    } finally {
      await valid.client.close();
    }
    requests.length = 0;
    const revoked = clientFor('synthetic-revoked-key');
    try {
      await assert.rejects(revoked.client.connect(revoked.transport));
      assert.deepEqual(requests, [{ method: 'tools/call', arguments: { symbol: 'WIG20' }, authenticated: false }]);
    } finally {
      await revoked.client.close();
    }
  } finally {
    await new Promise(resolve => server.close(resolve));
  }
});
