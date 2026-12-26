const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const helpers = require('../lib/helpers');

test('parses a single configured header', () => {
  const old = { name: process.env.PW_HEADER_NAME, value: process.env.PW_HEADER_VALUE, extra: process.env.PW_EXTRA_HEADERS };
  try {
    process.env.PW_HEADER_NAME = 'X-Test'; process.env.PW_HEADER_VALUE = 'true'; delete process.env.PW_EXTRA_HEADERS;
    assert.deepEqual(helpers.getExtraHeadersFromEnv(), { 'X-Test': 'true' });
  } finally { restoreEnv(old); }
});

test('parses multiple configured headers', () => {
  const old = { name: process.env.PW_HEADER_NAME, value: process.env.PW_HEADER_VALUE, extra: process.env.PW_EXTRA_HEADERS };
  try {
    delete process.env.PW_HEADER_NAME; delete process.env.PW_HEADER_VALUE;
    process.env.PW_EXTRA_HEADERS = JSON.stringify({ 'X-One': '1', 'X-Two': '2' });
    assert.deepEqual(helpers.getExtraHeadersFromEnv(), { 'X-One': '1', 'X-Two': '2' });
  } finally { restoreEnv(old); }
});

test('detects a running HTTP server on a custom port', async () => {
  const server = http.createServer((request, response) => { response.writeHead(200); response.end(); });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const port = server.address().port;
  try { assert.ok((await helpers.detectDevServers([port])).includes(`http://localhost:${port}`)); }
  finally { await new Promise(resolve => server.close(resolve)); }
});

test('creates a configured screenshot directory', async () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'playwright-skill-'));
  const previous = process.env.PW_ARTIFACT_DIR;
  try {
    process.env.PW_ARTIFACT_DIR = path.join(directory, 'artifacts');
    const page = { screenshot: async options => fs.writeFileSync(options.path, 'test') };
    const filename = await helpers.takeScreenshot(page, 'result');
    assert.equal(fs.existsSync(filename), true);
  } finally {
    if (previous === undefined) delete process.env.PW_ARTIFACT_DIR; else process.env.PW_ARTIFACT_DIR = previous;
    fs.rmSync(directory, { recursive: true, force: true });
  }
});

function restoreEnv(old) {
  for (const [key, value] of [['PW_HEADER_NAME', old.name], ['PW_HEADER_VALUE', old.value], ['PW_EXTRA_HEADERS', old.extra]]) {
    if (value === undefined) delete process.env[key]; else process.env[key] = value;
  }
}
