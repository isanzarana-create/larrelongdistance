#!/usr/bin/env node
/* Hook PreToolUse (Bash): avisa antes de un commit, una fusión o un push a main que publicaría en Netlify
   (sin [skip netlify]) fuera de martes o viernes, salvo que el mensaje recoja el «publícalo ya» de Ignacio.
   Regla de CLAUDE.md §5 (máximo dos publicaciones por semana, martes y viernes). No bloquea: pide confirmación. */
import { execFileSync } from 'node:child_process';
let s = ''; process.stdin.on('data', (d) => (s += d)).on('end', () => {
  let cmd = '', cwd = process.cwd();
  try { const j = JSON.parse(s); cmd = (j.tool_input && j.tool_input.command) || ''; cwd = j.cwd || cwd; } catch {}
  if (!/\bgit\b[\s\S]*\b(commit|merge|push)\b/.test(cmd)) return;
  const git = (a) => { try { return execFileSync('git', a, { cwd, encoding: 'utf8' }).trim(); } catch { return ''; } };
  const branch = git(['rev-parse', '--abbrev-ref', 'HEAD']);
  const pushMain = /\bpush\b[\s\S]*\bmain\b/.test(cmd) || (/\bpush\b/.test(cmd) && branch === 'main');
  const commitMain = /\b(commit|merge)\b/.test(cmd) && (branch === 'main' || /checkout[^&;]*\bmain\b/.test(cmd));
  if (!pushMain && !commitMain) return;
  const day = process.env.AVISO_DIA_PRUEBA || new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Madrid', weekday: 'short' }).format(new Date());
  if (day === 'Tue' || day === 'Fri') return;
  const texto = commitMain ? cmd : git(['log', '-1', '--format=%B', 'main']) + '\n' + cmd;
  if (/\[skip netlify\]/.test(texto) || /publ[ií]calo ya/i.test(texto)) return;
  process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: 'PreToolUse', permissionDecision: 'ask',
    permissionDecisionReason: `Hoy no es martes ni viernes y este ${pushMain ? 'push a main' : 'commit en main'} publicaría en Netlify sin [skip netlify]. CLAUDE.md §5: solo martes y viernes, salvo «publícalo ya» de Ignacio o una excepción (web caída, seguridad, apertura del 2 de enero).` } }));
});
