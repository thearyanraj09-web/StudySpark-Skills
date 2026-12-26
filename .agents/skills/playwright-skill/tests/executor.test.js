const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const skillDir = path.resolve(__dirname, '..');

test('file scripts can load skill helpers', () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'playwright-skill-'));
  try {
    const script = path.join(directory, 'helper-check.js');
    fs.writeFileSync(script, "const helpers = require(`${process.env.PW_SKILL_DIR}/lib/helpers`); console.log(typeof helpers.detectDevServers);");
    const result = spawnSync(process.execPath, [path.join(skillDir, 'run.js'), script], { encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /function/);
  } finally { fs.rmSync(directory, { recursive: true, force: true }); }
});

test('throwing scripts propagate a non-zero exit code', () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'playwright-skill-'));
  try {
    const script = path.join(directory, 'throw-check.js');
    fs.writeFileSync(script, "throw new Error('boom');");
    const result = spawnSync(process.execPath, [path.join(skillDir, 'run.js'), script], { encoding: 'utf8' });
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /boom/);
  } finally { fs.rmSync(directory, { recursive: true, force: true }); }
});

test('missing scripts fail with a useful error', () => {
  const result = spawnSync(process.execPath, [path.join(skillDir, 'run.js'), '/nonexistent/missing.js'], { encoding: 'utf8' });
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Script not found/);
});

test('inline execution exits even when handles stay open', () => {
  const result = spawnSync(process.execPath, [path.join(skillDir, 'run.js'), '-e', "setInterval(() => {}, 1000); console.log('inline-ok');"], { encoding: 'utf8', timeout: 15000 });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /inline-ok/);
});

test('scripts keep the caller working directory', () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'playwright-skill-'));
  try {
    const script = path.join(directory, 'cwd-check.js');
    fs.writeFileSync(script, 'console.log(process.cwd());');
    const result = spawnSync(process.execPath, [path.join(skillDir, 'run.js'), script], { cwd: directory, encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.stdout.trim(), fs.realpathSync(directory));
  } finally { fs.rmSync(directory, { recursive: true, force: true }); }
});
