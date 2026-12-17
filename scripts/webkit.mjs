// Opens the experiments site in Playwright's WebKit, the engine of Safari,
// which has no customized built-in elements: every <map is="web-map"> stays a
// plain <map>. Use it to see what Apple devices get.
//
//   npm run webkit                                           # the index
//   npm run webkit -- interoperability/map-fallback/         # a page
//   npm run webkit -- http://localhost:8080/some/page.html   # any URL
//
// The site must be served (npm start). Set EXPERIMENTS_URL to use another
// server than http://localhost:8080/. The window stays open until you close
// it, or all its tabs.
//
// Everything is drawn 3 times larger, the page and the Web Inspector alike
// (set WEBKIT_SCALE, a whole number, for another factor).
//
// Playwright's WebKit for Linux doesn't open a native file dialog for <input
// type="file">, so there the script shows zenity's (sudo apt install zenity).
// Elsewhere, handling the file chooser would stop WebKit opening its own.
import { execFile } from 'node:child_process';
import { webkit } from 'playwright';

const base = process.env.EXPERIMENTS_URL || 'http://localhost:8080/';
const url = new URL(process.argv[2] || '', base).href;
const scale = Math.max(1, Math.round(Number(process.env.WEBKIT_SCALE) || 3));
// GTK draws the cursor GDK_SCALE times larger too, and a remote desktop can't
// show one that large: it vanishes over the window. So ask for one that much
// smaller, which is drawn at the usual size (XCURSOR_SIZE, else 24px).
const cursorSize = Math.max(
  1,
  Math.round((Number(process.env.XCURSOR_SIZE) || 24) / scale)
);

try {
  await fetch(base);
} catch {
  console.error(`Nothing is serving ${base}: start the site with npm start.`);
  process.exit(1);
}

let browser;
try {
  // Playwright's WebKit is a GTK application, which GDK_SCALE scales, window
  // and inspector, but only on X11: under Wayland, GTK ignores it.
  browser = await webkit.launch({
    headless: false,
    env: {
      ...process.env,
      GDK_BACKEND: 'x11',
      GDK_SCALE: String(scale),
      XCURSOR_SIZE: String(cursorSize)
    }
  });
} catch (error) {
  if (/Executable doesn't exist/.test(error.message)) {
    console.error('WebKit is not installed: run npx playwright install webkit');
    process.exit(1);
  }
  throw error;
}

// The page follows the window's size.
const context = await browser.newContext({ viewport: null });
// Links that open a tab ("Open full page") get one; the browser closes with
// the last of them.
context.on('page', (page) => {
  page.on('close', closeIfNoPages);
  if (process.platform === 'linux') page.on('filechooser', chooseFiles);
});
function closeIfNoPages() {
  if (context.pages().length === 0) browser.close();
}

// Shows zenity's file dialog for the input, filtered by the extensions in its
// accept attribute, and gives the input the files chosen. Cancelling chooses
// none, as with a native dialog.
async function chooseFiles(chooser) {
  const accept = (await chooser.element().getAttribute('accept')) || '';
  const patterns = accept
    .split(',')
    .map((type) => type.trim())
    .filter((type) => type.startsWith('.'))
    .map((ext) => `*${ext}`);
  const args = ['--file-selection', '--separator=\n'];
  if (chooser.isMultiple()) args.push('--multiple');
  if (patterns.length) {
    args.push(`--file-filter=${patterns.join(' ')} | ${patterns.join(' ')}`);
    args.push('--file-filter=All files | *');
  }
  execFile(
    'zenity',
    args,
    { env: { ...process.env, GDK_BACKEND: 'x11', GDK_SCALE: String(scale) } },
    (error, stdout) => {
      if (error?.code === 'ENOENT') {
        console.error('No file dialog: run sudo apt install zenity');
        return;
      }
      const files = stdout.split('\n').filter(Boolean);
      if (files.length) chooser.setFiles(files).catch(() => {});
    }
  );
}
browser.on('disconnected', () => process.exit(0));

const page = await context.newPage();
await page.goto(url);
console.log(`WebKit is showing ${url}. Close its window to stop.`);
