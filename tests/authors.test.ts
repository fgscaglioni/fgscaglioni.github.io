import { describe, it, expect } from 'vitest';
import { isSelf, SELF_NAMES } from '../src/utils/authors';
import { publications } from '../src/data/researchData';

describe('isSelf', () => {
  it('reconhece o próprio nome nas duas formas da citação', () => {
    expect(isSelf('Scaglioni, F. G.')).toBe(true);
    expect(isSelf('Scaglioni, F.')).toBe(true);
  });

  it('não marca coautor', () => {
    expect(isSelf('Aguiar, M.')).toBe(false);
    expect(isSelf('Marins, E. F.')).toBe(false);
  });

  it('ignora espaço em volta', () => {
    expect(isSelf(' Scaglioni, F. G. ')).toBe(true);
  });

  it('todas as formas declaradas são reconhecidas', () => {
    for (const nome of SELF_NAMES) expect(isSelf(nome)).toBe(true);
  });
});

describe('publicações - lista de autores', () => {
  it('toda publicação tem ao menos um autor com nome', () => {
    const vazias = publications.filter((p) => !p.authors?.length || p.authors.some((a) => !a.name?.trim()));
    expect(vazias.map((p) => p.title)).toEqual([]);
  });

  it('o próprio autor aparece em toda publicação', () => {
    const semAutor = publications.filter((p) => !p.authors.some((a) => isSelf(a.name)));
    expect(semAutor.map((p) => p.title)).toEqual([]);
  });

  it('ID do Lattes é só dígitos, nunca URL colada', () => {
    const invalidos = publications.flatMap((p) =>
      p.authors.filter((a) => a.lattes && !/^\d{16}$/.test(a.lattes)),
    );
    expect(invalidos.map((a) => `${a.name}: ${a.lattes}`)).toEqual([]);
  });

  it('há ao menos um coautor com Lattes, e o link sai da base + ID', () => {
    const comId = publications.flatMap((p) => p.authors.filter((a) => a.lattes));
    expect(comId.length).toBeGreaterThan(0);
    for (const a of comId) {
      expect(`https://lattes.cnpq.br/${a.lattes}`).toMatch(/^https:\/\/lattes\.cnpq\.br\/\d{16}$/);
    }
  });
});
