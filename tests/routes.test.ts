import { describe, it, expect } from 'vitest';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { spawnSync } from 'node:child_process';
import { slugifyTag } from '../src/utils/tags';
import { parseFrontmatter } from '../scripts/frontmatter.mjs';

const BLOG_DIR = path.resolve(import.meta.dirname!, '../src/content/blog');
const DIST_DIR = path.resolve(import.meta.dirname!, '../dist');
const ROOT_DIR = path.resolve(import.meta.dirname!, '..');

describe('Rotas estáticas do blog', () => {
  it('astro build completa sem erros', () => {
    const result = spawnSync('pnpm', ['build'], {
      cwd: ROOT_DIR,
      encoding: 'utf-8',
      timeout: 60_000,
    });

    if (result.error) throw result.error;
    if (result.status !== 0) {
      console.error(result.stdout);
      console.error(result.stderr);
    }
    expect(result.status).toBe(0);
  });

  it('todo post publicado gera uma página HTML', () => {
    const files = fs.readdirSync(BLOG_DIR).filter((f: string) => f.endsWith('.md'));
    expect(files.length).toBeGreaterThan(0);

    const missing: string[] = [];

    for (const file of files) {
      const data = parseFrontmatter(fs.readFileSync(path.join(BLOG_DIR, file), 'utf-8'))?.data ?? {};
      if (data.draft === 'true') continue;

      const slug = file.replace(/\.md$/, '');
      const htmlPath = path.join(DIST_DIR, 'blog', slug, 'index.html');

      if (!fs.existsSync(htmlPath)) {
        missing.push(`${file} → /blog/${slug}/index.html`);
      }
    }

    expect(missing, `Posts sem página gerada:\n${missing.join('\n')}`).toEqual([]);
  });

  it('cada tag existente gera página de filtro (slug normalizado)', () => {
    const files = fs.readdirSync(BLOG_DIR).filter((f: string) => f.endsWith('.md'));
    const tags = new Set<string>();

    for (const file of files) {
      const data = parseFrontmatter(fs.readFileSync(path.join(BLOG_DIR, file), 'utf-8'))?.data ?? {};
      // Post em draft não é gerado, então tag que só existe nele também não tem
      // página. Antes o teste cobrava a página e reprovava o draft.
      if (String(data.draft ?? '').toLowerCase() === 'true') continue;
      const fileTags = Array.isArray(data.tags) ? data.tags : [];
      for (const t of fileTags) {
        if (typeof t === 'string' && t) tags.add(t);
      }
    }

    const missing: string[] = [];
    for (const tag of tags) {
      const slug = slugifyTag(tag);
      const htmlPath = path.join(DIST_DIR, 'blog', 'tag', slug, 'index.html');
      if (!fs.existsSync(htmlPath)) {
        missing.push(`tag "${tag}" → /blog/tag/${slug}/index.html`);
      }
    }

    expect(missing, `Páginas de tag não geradas:\n${missing.join('\n')}`).toEqual([]);
  });

  it('cabeçalho linka a busca e rodapé linka a privacidade', () => {
    const html = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf-8');
    expect(html).toContain('aria-label="Buscar artigos"');
    expect(html).toContain('href="/privacidade/"');
  });

  it('URLs de tag não contêm espaço nem acento', () => {
    const tagDir = path.join(DIST_DIR, 'blog', 'tag');
    const bad = fs
      .readdirSync(tagDir)
      .filter((dir) => !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(dir));

    expect(bad, `Tags fora do padrão slug:\n${bad.join('\n')}`).toEqual([]);
  });
});

/**
 * Classe repetida no mesmo atributo é sempre engano de composição: o componente
 * já declara a utilitária e a chamada passa de novo. Não quebra nada visível,
 * mas é o tipo de resíduo que se acumula a cada alteração.
 */
describe('HTML construído - higiene de classes', () => {
  it('nenhum elemento repete o mesmo token em class', () => {
    const problemas: string[] = [];

    for (const file of fs.readdirSync(DIST_DIR, { recursive: true }) as string[]) {
      if (!file.endsWith('.html')) continue;
      const html = fs.readFileSync(path.join(DIST_DIR, file), 'utf-8');

      for (const m of html.matchAll(/class="([^"]+)"/g)) {
        const tokens = m[1].split(/\s+/).filter(Boolean);
        const vistos = new Set<string>();
        const repetidos = new Set<string>();
        for (const t of tokens) {
          if (vistos.has(t)) repetidos.add(t);
          vistos.add(t);
        }
        if (repetidos.size > 0) {
          problemas.push(`${file}: ${[...repetidos].join(', ')}`);
        }
      }
    }

    expect(problemas, `Classes repetidas:\n${problemas.slice(0, 10).join('\n')}`).toEqual([]);
  });
});
