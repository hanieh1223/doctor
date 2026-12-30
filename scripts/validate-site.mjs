#!/usr/bin/env node
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, extname, join, normalize, resolve, sep } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pages = [
  'index.html',
  'about.html',
  'contact.html',
  'doctor1.html',
  'doctor2.html',
  'doctor3.html',
  'doctor4.html',
  'faq.html',
  'gallery.html'
];

const errors = [];
const warnings = [];
const checked = { pages: 0, localReferences: 0, stylesheets: 0, scripts: 0 };

function read(relativePath) {
  const absolutePath = resolve(root, relativePath);
  if (!absolutePath.startsWith(root + sep) && absolutePath !== root) {
    errors.push(`Path escapes project root: ${relativePath}`);
    return '';
  }
  try {
    return readFileSync(absolutePath, 'utf8');
  } catch {
    errors.push(`Missing or unreadable file: ${relativePath}`);
    return '';
  }
}

function isExternal(reference) {
  return /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(reference.trim());
}

function resolveLocal(reference, fromFile) {
  const clean = decodeURIComponent(reference.trim().split(/[?#]/, 1)[0]);
  if (!clean || isExternal(clean)) return null;
  const normalized = clean.startsWith('/')
    ? clean.slice(1)
    : join(dirname(fromFile), clean);
  return normalize(normalized).replaceAll('\\', '/');
}

function checkReference(reference, fromFile, kind) {
  const target = resolveLocal(reference, fromFile);
  if (target === null) return;
  checked.localReferences += 1;
  if (!existsSync(resolve(root, target))) {
    errors.push(`Broken ${kind} reference in ${fromFile}: ${reference}`);
  }
}

for (const page of pages) {
  const html = read(page);
  if (!html) continue;
  checked.pages += 1;

  if (!/<title\b[^>]*>\s*[^<]+/i.test(html)) errors.push(`${page}: missing or empty title`);
  if (!/<meta\s+name=["']description["']\s+content=["'][^"']+["']/i.test(html)) {
    errors.push(`${page}: missing meta description`);
  }
  if (/id=["']siteBar["']/.test(html)) {
    if (!/id=["']mobileToggle["']/.test(html) || !/id=["']nav["']/.test(html)) {
      errors.push(`${page}: shared header is missing its mobile navigation controls`);
    }
    if (!/js\/components\/header-interactions\.js/.test(html)) {
      errors.push(`${page}: shared header interaction controller is not loaded`);
    }
  }

  const homeStyles = html.includes('css/pages/home-layout.css');
  const sharedStyles = html.includes('css/shared.css');
  if (page === 'index.html' && (!homeStyles || sharedStyles)) {
    errors.push('index.html: homepage must load its dedicated layout stylesheet');
  }
  if (page !== 'index.html' && (!sharedStyles || homeStyles)) {
    errors.push(`${page}: internal page must load only the shared structural stylesheet`);
  }

  const translationDataIndex = html.indexOf('js/data/translations.js');
  const translationRuntimeIndex = html.indexOf('js/core/site.js');
  if (translationRuntimeIndex >= 0 &&
      (translationDataIndex < 0 || translationDataIndex > translationRuntimeIndex)) {
    errors.push(`${page}: translation data must load before the shared runtime`);
  }

  if (page === 'faq.html' && !/js\/core\/site\.js/.test(html)) {
    errors.push('faq.html: shared translation runtime is missing');
  }
  if (page === 'faq.html' && /js\/components\/header\.js/.test(html)) {
    errors.push('faq.html: obsolete duplicate header translation module is still loaded');
  }

  if (page === 'index.html' && !/js\/pages\/home\.js/.test(html)) {
    errors.push('index.html: homepage interaction bundle is missing');
  }
  if (page !== 'index.html' && /js\/pages\/home\.js/.test(html)) {
    errors.push(`${page}: homepage-only bundle must not load on other pages`);
  }

  if (/id=["']siteBar["']/.test(html)) {
    if (!/class=["'][^"']*hd-drop-trigger[^"']*["']/.test(html) ||
        !/aria-haspopup=["']true["']/.test(html) ||
        !/aria-expanded=["']false["']/.test(html) ||
        !/aria-controls=["']bookingSubmenu["']/.test(html) ||
        !/id=["']bookingSubmenu["']/.test(html)) {
      errors.push(`${page}: booking submenu must use a semantic, labelled button and controlled panel`);
    }
    if (/<a[^>]*tabindex=["']0["'][^>]*aria-haspopup/.test(html)) {
      errors.push(`${page}: non-semantic focusable booking anchor remains`);
    }
  }

  const pageModule = {
    'index.html': 'js/pages/home.js',
    'about.html': 'js/pages/info.js',
    'contact.html': 'js/pages/info.js',
    'faq.html': 'js/pages/faq.js',
    'gallery.html': 'js/pages/gallery.js'
  }[page];
  if (pageModule && html.indexOf(pageModule) < html.indexOf('js/core/site.js')) {
    errors.push(`${page}: page module must load after the shared site runtime`);
  }

  if (page === 'about.html' || page === 'contact.html') {
    const infoDataIndex = html.indexOf('js/data/info-translations.js');
    const infoModuleIndex = html.indexOf('js/pages/info.js');
    if (infoDataIndex < 0 || infoModuleIndex < 0 || infoDataIndex > infoModuleIndex) {
      errors.push(`${page}: info translation data must load before the info page module`);
    }
  }

  if (page === 'faq.html') {
    const faqDataIndex = html.indexOf('js/data/faq-translations.js');
    const faqModuleIndex = html.indexOf('js/pages/faq.js');
    if (faqDataIndex < 0 || faqModuleIndex < 0 || faqDataIndex > faqModuleIndex) {
      errors.push('faq.html: FAQ translation data must load before its page module');
    }
  }

  if ((html.match(/<main\b/gi) || []).length !== 1) {
    errors.push(`${page}: expected exactly one main landmark`);
  }

  if ((html.match(/<h1\b/gi) || []).length !== 1) {
    errors.push(`${page}: expected exactly one primary h1 heading`);
  }

  for (const imageMatch of html.matchAll(/<img\b[^>]*>/gi)) {
    const imageTag = imageMatch[0];
    if (/\bloading=["']lazy["']/.test(imageTag) &&
        !/\bdecoding=["']async["']/.test(imageTag)) {
      errors.push(`${page}: lazy-loaded images must use asynchronous decoding`);
    }
    if (!/\balt\s*=/.test(imageTag)) {
      errors.push(`${page}: image is missing an alt attribute: ${imageTag.slice(0, 100)}`);
    }
    const source = imageTag.match(/\bsrc=["']([^"']+)["']/i);
    if (source && !isExternal(source[1]) &&
        (!/\bwidth=["']?\d+/.test(imageTag) || !/\bheight=["']?\d+/.test(imageTag))) {
      errors.push(`${page}: local image is missing intrinsic width/height: ${source[1]}`);
    }
  }

  for (const imageMatch of html.matchAll(/<img\b[^>]*>/gi)) {
    const source = imageMatch[0].match(/\bsrc=["']([^"']+)["']/i);
    if (!source || isExternal(source[1])) continue;

    const imagePath = resolve(root, resolveLocal(source[1], page));
    if (!existsSync(imagePath)) continue;

    const bytes = readFileSync(imagePath);
    const extension = extname(imagePath).toLowerCase();
    const isPng = bytes.length >= 8 &&
      bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47;
    const isJpeg = bytes.length >= 3 &&
      bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
    const isWebp = bytes.length >= 12 &&
      bytes.toString('ascii', 0, 4) === 'RIFF' &&
      bytes.toString('ascii', 8, 12) === 'WEBP';

    if ((extension === '.png' && !isPng) ||
        (['.jpg', '.jpeg', '.jfif'].includes(extension) && !isJpeg) ||
        (extension === '.webp' && !isWebp)) {
      errors.push(`${page}: image extension does not match file format: ${source[1]}`);
    }
  }

  for (const linkMatch of html.matchAll(/<a\b[^>]*target=["']_blank["'][^>]*>/gi)) {
    if (!/\brel=["'][^"']*\bnoopener\b[^"']*["']/i.test(linkMatch[0])) {
      errors.push(`${page}: target=_blank link must include rel=noopener`);
    }
  }

  for (const buttonMatch of html.matchAll(/<button\b[^>]*>/gi)) {
    if (!/\btype=["'](?:button|submit|reset)["']/i.test(buttonMatch[0])) {
      errors.push(`${page}: button must declare an explicit type`);
    }
  }

  if (html.includes('fonts.googleapis.com/css2') &&
      (!html.includes('rel="preconnect" href="https://fonts.googleapis.com"') ||
       !html.includes('href="https://fonts.gstatic.com" crossorigin'))) {
    errors.push(`${page}: Google Fonts origins should be preconnected before the font stylesheet`);
  }

  const ids = [...html.matchAll(/\bid=["']([^"']+)["']/gi)].map(match => match[1]);
  const seen = new Set();
  for (const id of ids) {
    if (seen.has(id)) errors.push(`${page}: duplicate id "${id}"`);
    seen.add(id);
  }

  for (const match of html.matchAll(/\b(?:src|href)=["']([^"']+)["']/gi)) {
    checkReference(match[1], page, 'HTML');
  }
  for (const match of html.matchAll(/\bsrcset=["']([^"']+)["']/gi)) {
    for (const candidate of match[1].split(',')) {
      const url = candidate.trim().split(/\s+/, 1)[0];
      checkReference(url, page, 'srcset');
    }
  }
}

const cssFiles = [];
const jsFiles = [];
function walk(directory) {
  for (const entry of readdirSync(resolve(root, directory), { withFileTypes: true })) {
    const relative = join(directory, entry.name).replaceAll('\\', '/');
    if (entry.isDirectory()) walk(relative);
    else if (entry.isFile() && relative.endsWith('.css')) cssFiles.push(relative);
    else if (entry.isFile() && relative.endsWith('.js')) jsFiles.push(relative);
  }
}
walk('css');
walk('js');

const definitions = new Set();
const references = new Set();
for (const cssFile of cssFiles) {
  const css = read(cssFile);
  checked.stylesheets += 1;
  for (const match of css.matchAll(/--([\w-]+)\s*:/g)) definitions.add(match[1]);
  for (const match of css.matchAll(/var\(\s*--([\w-]+)/g)) references.add(match[1]);
  for (const match of css.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/gi)) {
    checkReference(match[1], cssFile, 'CSS asset');
  }
  if (/font\s*:\s*(?:\d{3}\s+)?(?:\d*\.?\d+(?:px|rem|em|%)?)\s+inherit\b/i.test(css)) {
    errors.push(`${cssFile}: invalid font shorthand ends with inherit; use separate font properties or a valid font-family`);
  }
  if (/@media[^{]+\{\s*\}/.test(css.replace(/\/\*[\s\S]*?\*\//g, ''))) {
    errors.push(cssFile + ': empty media query block');
  }
  const withoutComments = css.replace(/\/\*[\s\S]*?\*\//g, '');
  if ((withoutComments.match(/\{/g) || []).length !== (withoutComments.match(/\}/g) || []).length) {
    errors.push(`${cssFile}: unbalanced CSS braces`);
  }
}

for (const jsFile of jsFiles) {
  const source = read(jsFile);
  checked.scripts += 1;
  for (const match of source.matchAll(/setProperty\(\s*["']--([\w-]+)/g)) definitions.add(match[1]);
  const result = spawnSync(process.execPath, ['--check', resolve(root, jsFile)], { encoding: 'utf8' });
  if (result.status !== 0) {
    errors.push(`${jsFile}: JavaScript syntax check failed\n${result.stderr || result.stdout}`);
  }
}

for (const page of pages) {
  const html = read(page);
  for (const match of html.matchAll(/--([\w-]+)\s*:/g)) definitions.add(match[1]);
  for (const match of html.matchAll(/var\(\s*--([\w-]+)/g)) references.add(match[1]);
}
for (const token of references) {
  if (!definitions.has(token)) errors.push(`Undefined CSS custom property: --${token}`);
}

const headerStyles = read('css/components/header.css');
if (/overflow\s*:\s*visible\s*!important/i.test(headerStyles)) {
  errors.push('Header CSS must not override mobile navigation scrolling with overflow:visible!important');
}
if (!/max-height\s*:\s*calc\(100vh\s*-\s*100px\)/i.test(headerStyles) ||
    !/overflow-y\s*:\s*auto/i.test(headerStyles)) {
  errors.push('Mobile navigation must retain a bounded, vertically scrollable panel');
}

const sharedTranslations = read('js/data/translations.js');
for (const key of ['menuOpenLabel', 'menuCloseLabel', 'languageLabel', 'previousImageLabel', 'nextImageLabel']) {
  const count = (sharedTranslations.match(new RegExp(key + ':', 'g')) || []).length;
  if (count !== 3) errors.push(`Shared ${key} must be defined for Persian, English and Arabic`);
}
const headerInteractions = read('js/components/header-interactions.js');
if (/setAttribute\\(['"]aria-label["'],\s*['"][^'"]*[آ-ی][^'"]*['"]\\)/.test(headerInteractions)) {
  errors.push('Header interaction labels must use the active language dictionary, not hardcoded Persian');
}
for (const page of pages) {
  const html = read(page);
  if (!/id=["']mobileToggle["'][^>]*data-i18n-aria-label=["']menuOpenLabel["']/.test(html)) {
    errors.push(`${page}: mobile navigation button must expose its translated accessible label`);
  }
}

const headerInteractionsRuntime = read('js/components/header-interactions.js');
if (!headerInteractionsRuntime.includes('requestAnimationFrame')) {
  errors.push('Sticky header scroll updates should be frame-scheduled');
}

const galleryRuntime = read('js/pages/gallery.js');
if (!galleryRuntime.includes('document.hidden') ||
    !galleryRuntime.includes('visibilitychange') ||
    !galleryRuntime.includes('handleMotionChange')) {
  errors.push('Gallery autoplay must pause when the document is hidden or reduced motion is enabled');
}

const homeRuntime = read('js/pages/home.js');
if (!homeRuntime.includes('clinic:languagechange') || homeRuntime.includes('new MutationObserver')) {
  errors.push('Homepage language updates must subscribe to the shared language-change event');
}

const sharedRuntime = read('js/core/site.js');
const faqRuntime = read('js/pages/faq.js');
const infoRuntime = read('js/pages/info.js');
if (!sharedRuntime.includes('clinic:languagechange')) {
  errors.push('Shared translation runtime does not publish language changes');
}
if (!faqRuntime.includes('clinic:languagechange')) {
  errors.push('FAQ page does not subscribe to the shared language state');
}
if (!infoRuntime.includes('clinic:languagechange')) {
  errors.push('Info pages do not subscribe to the shared language state');
}
if (/ctForm|ctStatus|ENDPOINT/.test(infoRuntime)) {
  errors.push('Info page runtime contains unreachable contact form integration code');
}

const headers = pages.map(page => {
  const html = read(page);
  const match = html.match(/<header\b[\s\S]*?<\/header>/i);
  return match ? match[0]
    .replace(/\saria-current=["']page["']/g, '')
    .replaceAll('href="#home"', 'href="index.html#home"') : '';
});
if (headers.some(header => !header) || headers.some(header => header !== headers[0])) {
  errors.push('Shared header markup differs between pages beyond the active navigation state');
}

const footers = pages.map(page => {
  const match = read(page).match(/<footer\b[\s\S]*?<\/footer>/i);
  return match ? match[0] : '';
});
if (footers.some(footer => !footer) || footers.some(footer => footer !== footers[0])) {
  errors.push('Shared footer markup is not identical across all pages');
}

function checkTranslationKeyParity(path) {
  const source = read(path);
  const start = source.indexOf('{');
  const end = source.lastIndexOf('}');
  if (start < 0 || end <= start) {
    errors.push(`${path}: translation data object could not be located`);
    return;
  }

  let data;
  try {
    data = JSON.parse(source.slice(start, end + 1));
  } catch {
    errors.push(`${path}: translation data must remain valid JSON-compatible content`);
    return;
  }

  const languages = Object.keys(data);
  if (languages.length < 2) {
    errors.push(`${path}: expected at least two language dictionaries`);
    return;
  }

  const referenceKeys = Object.keys(data[languages[0]]).sort().join('|');
  for (const language of languages.slice(1)) {
    if (Object.keys(data[language]).sort().join('|') !== referenceKeys) {
      errors.push(`${path}: translation keys differ for language ${language}`);
    }
  }
}

checkTranslationKeyParity('js/data/info-translations.js');
checkTranslationKeyParity('js/data/faq-translations.js');

if (errors.length) {
  console.error('Site validation failed:');
  errors.forEach(error => console.error(`- ${error}`));
} else {
  console.log('Site validation passed.');
}
console.log(`Checked: ${checked.pages} pages, ${checked.stylesheets} stylesheets, ${checked.scripts} scripts, ${checked.localReferences} local references.`);
if (warnings.length) warnings.forEach(warning => console.warn(`Warning: ${warning}`));
process.exitCode = errors.length ? 1 : 0;
