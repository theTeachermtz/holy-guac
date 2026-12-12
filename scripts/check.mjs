/**
 * check.mjs — ¿se puede leer todo lo que vamos a subir?
 *
 *   node scripts/check.mjs            (todo lo que git conoce)
 *   node scripts/check.mjs a.html b.js (solo esos)
 *
 * Revisa SINTAXIS, nada más:
 *   · .html → cada <script> en línea: text/babel con el MISMO Babel del
 *     navegador (vendor/babel.min.js); JS normal y module con V8/Babel;
 *     importmap y ld+json como JSON.
 *   · .js .mjs .cjs .jsx → que compilen.
 *   · .json → que JSON.parse no truene.
 * No caza variables inexistentes ni iconos sin importar (eso truena en runtime).
 * Se salta vendor/ y node_modules/. Corre solo como hook de pre-push
 * (.githooks/pre-push; se activa con `git config core.hooksPath .githooks`).
 */
import fs   from 'fs';
import path from 'path';
import vm   from 'vm';
import { execFileSync } from 'child_process';
import { fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SKIP = /(^|\/)(vendor|node_modules)\//;
const EXT  = /\.(html|js|mjs|cjs|jsx|json)$/;

// ── Babel del navegador, cargado en un sandbox (igual que check-jsx.mjs) ──
let Babel;
function babel() {
    if (Babel) return Babel;
    const src = fs.readFileSync(path.join(ROOT, 'vendor', 'babel.min.js'), 'utf8');
    const sb  = { window: {}, self: {}, document: { querySelectorAll: () => [] }, console, navigator: { userAgent: 'node' } };
    sb.window = sb; sb.self = sb; sb.global = sb;
    vm.createContext(sb);
    vm.runInContext(src, sb, { timeout: 60000 });
    Babel = sb.Babel || sb.window?.Babel;
    if (!Babel?.transform) throw new Error('No pude cargar Babel desde vendor/babel.min.js');
    return Babel;
}

const firstLine = e => String(e.message || e).split('\n')[0];

function babelCheck(code, name, { jsx = false, module = true } = {}) {
    try {
        babel().transform(code, {
            presets: jsx ? [['react', {}]] : [], plugins: [],
            filename: name, sourceType: module ? 'module' : 'script',
            code: false, ast: false, compact: true,
        });
        return null;
    } catch (e) { return firstLine(e).replace(/^.*?\.(html|jsx|js|mjs|cjs): /, ''); }
}

// JS sin JSX: primero V8 como script clásico; si huele a módulo, Babel como módulo.
function jsCheck(code, name, { module = null } = {}) {
    const src = code.replace(/^#!.*/, '');
    if (module === true) return babelCheck(src, name, { module: true });
    let v8err;
    try { new vm.Script(src, { filename: name }); return null; }
    catch (e) { v8err = firstLine(e); }
    // CommonJS permite `return` arriba: probar envuelto en función.
    try { vm.compileFunction(src, ['exports', 'require', 'module', '__filename', '__dirname'], { filename: name }); return null; }
    catch { /* sigue */ }
    if (module === null && /^\s*(import|export)\b|\bawait\b/m.test(src)) return babelCheck(src, name, { module: true });
    return v8err;
}

function lineOf(text, idx) { return text.slice(0, idx).split('\n').length; }

function checkHtml(html, name) {
    const errs = [];
    const re = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
    let m;
    while ((m = re.exec(html))) {
        const attrs = m[1], body = m[2];
        if (!body.trim()) continue;                        // <script src=…></script>
        const type = (attrs.match(/\btype\s*=\s*["']([^"']*)["']/i) || [])[1]?.toLowerCase() || '';
        const at   = `línea ${lineOf(html, m.index)}`;
        let err = null;
        if (type === 'text/babel') {
            err = babelCheck(body, name, { jsx: true, module: /data-type\s*=\s*["']module["']/i.test(attrs) });
        } else if (type === 'importmap' || type.endsWith('json')) {
            try { JSON.parse(body); } catch (e) { err = firstLine(e); }
        } else if (type === 'module') {
            err = jsCheck(body, name, { module: true });
        } else if (!type || /javascript|ecmascript/.test(type)) {
            err = jsCheck(body, name, { module: false });
        } else continue;                                   // plantillas, x-shader, etc.
        if (err) errs.push(`${at}: ${err}`);
    }
    return errs;
}

function checkFile(rel) {
    const abs = path.resolve(ROOT, rel);
    let text;
    try { text = fs.readFileSync(abs, 'utf8'); } catch { return ['no existe']; }
    if (text.charCodeAt(0) === 0xFEFF) text = text.slice(1);
    const ext = path.extname(rel);
    if (ext === '.html') return checkHtml(text, rel);
    if (ext === '.json') { try { JSON.parse(text); return []; } catch (e) { return [firstLine(e)]; } }
    if (ext === '.jsx')  { const e = babelCheck(text, rel, { jsx: true }); return e ? [e] : []; }
    const e = jsCheck(text, rel, { module: ext === '.mjs' ? true : ext === '.cjs' ? false : null });
    return e ? [e] : [];
}

// ── qué revisar ──
let files = process.argv.slice(2).map(f => path.relative(ROOT, path.resolve(f)).replace(/\\/g, '/'));
if (!files.length) {
    files = execFileSync('git', ['ls-files', '-z'], { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 << 20 })
        .split('\0').filter(Boolean);
}
files = files.filter(f => EXT.test(f) && !SKIP.test(f));

const t0 = Date.now();
let bad = 0;
for (const f of files) {
    const errs = checkFile(f);
    if (!errs.length) continue;
    bad++;
    for (const e of errs) console.log(`❌ ${f} — ${e}`);
}
const secs = ((Date.now() - t0) / 1000).toFixed(1);
if (bad) {
    console.log(`\n${bad} archivo(s) con error de sintaxis de ${files.length} revisados (${secs}s).`);
    process.exit(1);
}
console.log(`✅ ${files.length} archivos se leen bien (${secs}s).`);
