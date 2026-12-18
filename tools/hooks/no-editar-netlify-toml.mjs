#!/usr/bin/env node
// Hook PreToolUse (Edit/Write/MultiEdit): netlify.toml lo genera tools/make-netlify.mjs; no se edita a mano.
let s = ''; process.stdin.on('data', (d) => (s += d)).on('end', () => {
  let f = '';
  try { const j = JSON.parse(s); f = (j.tool_input && (j.tool_input.file_path || j.tool_input.path)) || ''; } catch {}
  if (/(^|[\\/])netlify\.toml$/.test(f)) {
    process.stderr.write('netlify.toml se genera con `node tools/make-netlify.mjs` (CLAUDE.md §7). Cambia tools/make-netlify.mjs y regenera; no lo edites a mano.\n');
    process.exit(2);
  }
});
