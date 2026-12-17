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
// Pages are drawn 3 times larger (a device scale factor of 3; set
// WEBKIT_SCALE for another), in a window that fills a 3840x2160 screen (set
// WEBKIT_SCREEN, e.g. 2560x1440, for another; Playwright can't read it).
import { webkit } from 'playwright';

const base = process.env.EXPERIMENTS_URL || 'http://localhost:8080/';
const url = new URL(process.argv[2] || '', base).href;
const scale = Number(process.env.WEBKIT_SCALE) || 3;
const [screenWidth, screenHeight] = (process.env.WEBKIT_SCREEN || '3840x2160')
  .split('x')
  .map(Number);
// Room for the window's title bar, in screen pixels.
const TITLE_BAR = 60;

try {
  await fetch(base);
} catch {
  console.error(`Nothing is serving ${base}: start the site with npm start.`);
  process.exit(1);
}

let browser;
try {
  browser = await webkit.launch({ headless: false });
} catch (error) {
  if (/Executable doesn't exist/.test(error.message)) {
    console.error('WebKit is not installed: run npx playwright install webkit');
    process.exit(1);
  }
  throw error;
}

// A scaled page can't follow the window's size, so it is given the screen's,
// as far as it goes at this scale.
const context = await browser.newContext({
  viewport: {
    width: Math.floor(screenWidth / scale),
    height: Math.floor((screenHeight - TITLE_BAR) / scale)
  },
  deviceScaleFactor: scale
});
// Links that open a tab ("Open full page") get one; the browser closes with
// the last of them.
context.on('page', (page) => page.on('close', closeIfNoPages));
function closeIfNoPages() {
  if (context.pages().length === 0) browser.close();
}
browser.on('disconnected', () => process.exit(0));

const page = await context.newPage();
await page.goto(url);
console.log(`WebKit is showing ${url}. Close its window to stop.`);
