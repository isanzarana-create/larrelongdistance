// El reglamento, la web y el cobro dicen el mismo precio en los tres idiomas.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CUOTA, GESTION, ACCIDENTES, totalDe } from '../netlify/functions/_lib/precios.mjs';

const txt = (f) => readFileSync(new URL(`../public/${f}`, import.meta.url), 'utf8').replace(/<[^>]+>/g, '').replace(/&nbsp;|\u00a0/g, ' ');
const es = (n) => `${n.toFixed(2).replace('.', ',')} €`; const en = (n) => `€${n.toFixed(2)}`;
const H = JSON.parse(readFileSync(new URL('../tools/data/hechos.json', import.meta.url), 'utf8'));

test('totales: suman al céntimo y la cuota coincide con hechos.json', () => {
  assert.equal(totalDe('individual'), 217.14); assert.equal(totalDe('relevos'), 164.64); assert.deepEqual(CUOTA, H.cuotas);
});
test('reglamento ES/EU/EN: desglose y total del artículo 7', () => {
  for (const [f, fmt] of [['reglamento/index.html', es], ['eu/araudia/index.html', es], ['en/rules/index.html', en]]) {
    const t = txt(f);
    for (const n of [GESTION.individual, GESTION.relevos, ACCIDENTES, totalDe('individual'), totalDe('relevos')]) assert.ok(t.includes(fmt(n)), `${f}: ${fmt(n)}`);
  }
});
test('web: el total acompaña a la cuota y no quedan importes ni textos antiguos', () => {
  for (const [f, fmt] of [['index.html', es], ['eu/index.html', es], ['en/index.html', en], ['inscripcion/index.html', es], ['eu/izen-ematea/index.html', es], ['en/registration/index.html', en], ['relevos/index.html', es], ['en/relay/index.html', en], ['llms.txt', es]]) {
    const t = txt(f); assert.ok(t.includes(fmt(totalDe('relevos'))), f);
  }
  for (const f of ['reglamento/index.html', 'eu/araudia/index.html', 'en/rules/index.html', 'inscripcion/index.html', 'eu/izen-ematea/index.html', 'en/registration/index.html', 'relevos/index.html', 'autosuficiencia/index.html', 'index.html', 'llms.txt'])
    assert.doesNotMatch(txt(f), /194[.,]25|141[.,]75|complementari|dos seguros obligatorios|two mandatory insurances|cotizaci|kotizazio|\bquote\b/i, f);
});
