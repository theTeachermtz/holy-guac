/**
 * check-jsx.mjs
 * Compila el bloque <script type="text/babel"> de un renderer con el MISMO
 * Babel que usa el navegador (vendor/babel.min.js), para cazar errores de
 * sintaxis sin abrir la página.
 *
 *   node check-jsx.mjs ../fortress.html ../darts.html ../holycow.html
 *
 * OJO — lo que esto NO detecta (sigue siendo revisión a mano):
 *   · un icono de lucide usado sin importar: compila y truena en runtime.
 *   · una variable o función que no existe: es válido sintácticamente.
 * Sirve para lo que sí: paréntesis, llaves y JSX mal cerrados.
 */
import fs   from 'fs';
import path from 'path';
import vm   from 'vm';
import { fileURLToPath } from 'url';

const HERE = path.dirname(fileURLToPath(import.meta.url));

// babel.min.js es un UMD de navegador: se ejecuta en un sandbox con un `window`
// de mentiras y de ahí se recoge el objeto Babel.
const babelSrc = fs.readFileSync(path.join(HERE, '..', 'vendor', 'babel.min.js'), 'utf8');
const sandbox  = { window: {}, self: {}, document: { querySelectorAll: () => [] }, console, navigator: { userAgent: 'node' } };
sandbox.window = sandbox; sandbox.self = sandbox; sandbox.global = sandbox;
vm.createContext(sandbox);
vm.runInContext(babelSrc, sandbox, { timeout: 60000 });
const Babel = sandbox.Babel || sandbox.window?.Babel;
if (!Babel?.transform) { console.error('❌ No pude cargar Babel desde vendor/babel.min.js'); process.exit(1); }

const files = process.argv.slice(2);
if (!files.length) { console.error('❌ Pásame al menos un .html'); process.exit(1); }

let bad = 0;
for (const f of files) {
    const abs  = path.resolve(HERE, f);
    const name = path.basename(abs);
    let html;
    try { html = fs.readFileSync(abs, 'utf8'); }
    catch { console.log(`  ${name.padEnd(18)} ❌ no existe`); bad++; continue; }

    const m = html.match(/<script type="text\/babel"[^>]*>([\s\S]*?)<\/script>/);
    if (!m) { console.log(`  ${name.padEnd(18)} ⚠️  sin bloque text/babel`); continue; }

    try {
        Babel.transform(m[1], { presets: [['react', {}]], plugins: [], filename: name, sourceType: 'module' });
        const lines = m[1].split('\n').length;
        console.log(`  ${name.padEnd(18)} ✅ compila (${lines} líneas de JSX)`);
    } catch (e) {
        console.log(`  ${name.padEnd(18)} ❌ ${String(e.message).split('\n')[0]}`);
        bad++;
    }
}
process.exit(bad ? 1 : 0);
