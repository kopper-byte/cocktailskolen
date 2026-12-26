import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';

const pakke = JSON.parse(readFileSync('package.json', 'utf8')) as { version: string };

/** Skriver sw.js med en liste over alle filer i bygningen, så hele appen ligger på telefonen. */
function serviceWorker(): Plugin {
  return {
    name: 'cocktailskolen-sw',
    apply: 'build',
    enforce: 'post',
    generateBundle(_valg, bundle) {
      const hash = createHash('sha256');
      const filer = new Set<string>(['./']);
      for (const [navn, fil] of Object.entries(bundle)) {
        hash.update(navn).update(fil.type === 'chunk' ? fil.code : fil.source);
        if (navn !== 'index.html') filer.add('./' + navn);
      }
      for (const navn of readdirSync('public')) {
        hash.update(navn).update(readFileSync('public/' + navn));
        filer.add('./' + navn);
      }
      const kilde = readFileSync('sw/sw.js', 'utf8');
      hash.update(kilde);
      this.emitFile({
        type: 'asset',
        fileName: 'sw.js',
        source: kilde
          .replace('__VERSION__', JSON.stringify(hash.digest('hex').slice(0, 12)))
          .replace('__FILER__', JSON.stringify([...filer].sort())),
      });
    },
  };
}

/** GitHub Pages kan ikke sende egne HTTP-headere, så reglerne for indhold står i siden selv. */
function indholdsregler(): Plugin {
  const regler = "default-src 'self'; img-src 'self' blob: data:; style-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'none'; form-action 'self'";
  return {
    name: 'cocktailskolen-csp',
    apply: 'build',
    transformIndexHtml: (html) => html.replace('<meta charset="utf-8" />', `<meta charset="utf-8" />\n    <meta http-equiv="Content-Security-Policy" content="${regler}" />\n    <meta name="referrer" content="no-referrer" />`),
  };
}

export default defineConfig({
  base: './',
  define: { __APP_VERSION__: JSON.stringify(pakke.version) },
  oxc: { jsx: { runtime: 'automatic', importSource: 'preact' } },
  // iPhone: Safari 16 og frem. Ældre får ikke syntaks, de ikke kan læse.
  build: { target: ['chrome107', 'safari16'] },
  plugins: [indholdsregler(), serviceWorker()],
});
