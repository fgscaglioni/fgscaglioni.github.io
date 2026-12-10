import { describe, it, expect } from 'vitest';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { travels, countriesVisited } from '../src/data/travelData';

const ROOT = path.resolve(import.meta.dirname!, '..');
const PAGINA = path.join(ROOT, 'dist/viagens/index.html');

describe('viagens - dados', () => {
  it('tem ao menos uma viagem registrada', () => {
    expect(travels.length).toBeGreaterThan(0);
  });

  it('cada lugar tem cidade, país e ano plausível', () => {
    const ruins = travels
      .filter((t) => !t.place?.trim() || !t.country?.trim() || !(t.year >= 1950 && t.year <= 2100))
      .map((t) => `${t.place || '(sem lugar)'} / ${t.country || '(sem país)'}: ${t.year}`);
    expect(ruins).toEqual([]);
  });

  it('coordenada dentro do globo: latitude -90..90 e longitude -180..180', () => {
    // Latitude com sinal trocado põe o marcador no hemisfério errado e isso não
    // aparece na lista, só no mapa.
    const fora = travels
      .filter((t) => !(t.lat >= -90 && t.lat <= 90) || !(t.lon >= -180 && t.lon <= 180))
      .map((t) => `${t.place}: ${t.lat}, ${t.lon}`);
    expect(fora).toEqual([]);
  });

  it('não repete o mesmo lugar no mesmo ano', () => {
    const chaves = travels.map((t) => `${t.place}|${t.year}`);
    expect(new Set(chaves).size).toBe(chaves.length);
  });

  it('conta países distintos sem repetir', () => {
    const unicos = [...new Set(travels.map((t) => t.country))].sort();
    expect([...countriesVisited].sort()).toEqual(unicos);
  });
});

describe('viagens - página oculta', () => {
  // A rota só é gerada com SHOW_HIDDEN=1 ou em `astro dev`; o build publicado
  // não a contém, e é isso que a torna pessoal.
  const gerada = fs.existsSync(PAGINA);

  it('não entra no build publicado', () => {
    expect(fs.existsSync(path.join(ROOT, 'dist/index.html')), 'rode pnpm build antes do teste').toBe(true);
    if (process.env.SHOW_HIDDEN === '1') return; // build local: existe de propósito
    expect(gerada).toBe(false);
  });

  it.skipIf(!gerada)('lista os lugares e desenha o mapa quando gerada', () => {
    const html = fs.readFileSync(PAGINA, 'utf-8');
    for (const t of travels) expect(html).toContain(t.place);
    expect(html).toContain('data-map');
  });
});
