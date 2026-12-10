import { describe, it, expect } from 'vitest';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { mediaEntries } from '../src/data/mediaData';
import { formatIsoDate } from '../src/utils/dates';

const ROOT = path.resolve(import.meta.dirname!, '..');
const DIST = path.join(ROOT, 'dist/midia/index.html');

/** Todas as URLs registradas: a da peça e as das reproduções. */
const todasAsUrls = () =>
  mediaEntries.flatMap((e) => [e.url, ...(e.reposts ?? []).map((r) => r.url)]);

/** Data ISO que existe no calendário (31/02 é normalizado pelo Date e reprova). */
function dataReal(iso: string): boolean {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return false;
  const [ano, mes, dia] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const d = new Date(Date.UTC(ano, mes - 1, dia));
  return d.getUTCFullYear() === ano && d.getUTCMonth() === mes - 1 && d.getUTCDate() === dia;
}

describe('menções na mídia - dados', () => {
  it('toda entrada tem veículo, título e URL https', () => {
    const ruins = mediaEntries
      .filter((e) => !e.outlet?.trim() || !e.title?.trim() || !/^https:\/\//.test(e.url))
      .map((e) => e.title || e.outlet);
    expect(ruins).toEqual([]);
  });

  it('data em AAAA-MM-DD e dia real do calendário', () => {
    const invalidas = mediaEntries.filter((e) => !dataReal(e.date)).map((e) => `${e.outlet}: ${e.date}`);
    expect(invalidas).toEqual([]);
  });

  it('está em ordem decrescente de data (a mais nova primeiro)', () => {
    const datas = mediaEntries.map((e) => e.date);
    expect([...datas].sort((a, b) => b.localeCompare(a))).toEqual(datas);
  });

  it('reprodução também tem veículo, data real e URL https', () => {
    const ruins = mediaEntries.flatMap((e) =>
      (e.reposts ?? [])
        .filter((r) => !r.outlet?.trim() || !dataReal(r.date) || !/^https:\/\//.test(r.url))
        .map((r) => `${e.outlet} → ${r.outlet || '(sem veículo)'}: ${r.date}`),
    );
    expect(ruins).toEqual([]);
  });

  it('reprodução não é anterior à peça original', () => {
    const fora = mediaEntries.flatMap((e) =>
      (e.reposts ?? []).filter((r) => r.date < e.date).map((r) => `${r.outlet} (${r.date}) antes de ${e.outlet}`),
    );
    expect(fora).toEqual([]);
  });

  it('não repete a mesma URL, nem entre peças e reproduções', () => {
    const urls = todasAsUrls();
    expect(new Set(urls).size).toBe(urls.length);
  });

  it('todo kind tem rótulo na página', () => {
    const page = fs.readFileSync(path.join(ROOT, 'src/pages-ocultas/midia.astro'), 'utf-8');
    for (const kind of new Set(mediaEntries.map((e) => e.kind))) {
      expect(page).toContain(`${kind}:`);
    }
  });
});

describe('menções na mídia - página oculta', () => {
  // Gerada só com SHOW_HIDDEN=1 ou em `astro dev`; o build publicado não a tem.
  const gerada = fs.existsSync(DIST);

  it('não entra no build publicado', () => {
    expect(fs.existsSync(path.join(ROOT, 'dist/index.html')), 'rode pnpm build antes do teste').toBe(true);
    if (process.env.SHOW_HIDDEN === '1') return; // build local: existe de propósito
    expect(gerada).toBe(false);
  });

  it.skipIf(!gerada)('lista cada veículo, com as reproduções', () => {
    const html = fs.readFileSync(DIST, 'utf-8');
    for (const e of mediaEntries) {
      expect(html, `veículo ausente: ${e.outlet}`).toContain(e.outlet);
      expect(html).toContain(e.url);
      for (const r of e.reposts ?? []) {
        expect(html, `reprodução ausente: ${r.outlet}`).toContain(r.outlet);
        expect(html).toContain(r.url);
      }
    }
  });
});

describe('formatIsoDate', () => {
  it('converte AAAA-MM-DD para DD/MM/AAAA', () => {
    expect(formatIsoDate('2025-02-14')).toBe('14/02/2025');
  });

  it('devolve o original quando o formato não casa', () => {
    expect(formatIsoDate('14/02/2025')).toBe('14/02/2025');
  });
});
