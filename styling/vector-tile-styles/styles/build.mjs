// Generates the MapML.js (Leaflet) pmtiles stylesheet modules, cbmt-en.js and
// cbmt-fr.js, from the MapLibre style documents beside this script,
// root-en.json and root-fr.json (copies of ../../../globe/root-*.json), and
// the same in lambert/ from the EPSG:3978 service's styles there.
//
//   cd experiments
//   node styling/vector-tile-styles/styles/build.mjs
//
// See ../README.md for what is translated and what is not.

import { readFileSync, writeFileSync } from 'node:fs';

const here = new URL('./', import.meta.url);

// Each folder's styles, and the tile template the pages use them with.
// MapML.js looks the rules up by it, so it must match the
// <map-link rel="tile"> tref character for character.
const SERVICES =
  'https://tiles.arcgis.com/tiles/HsjBaDykC1mjhXz9/arcgis/rest/services';
const FOLDERS = {
  '': `${SERVICES}/CBMT_CBCT_3857_V_OSM/VectorTileServer/tile/{zed}/{why}/{ex}.pbf`,
  'lambert/': `${SERVICES}/CBMT_CBCT_3978_V_OSM/VectorTileServer/tile/{zed}/{why}/{ex}.pbf`
};


// The style's glyph fonts are signed-distance-field PBFs that only MapLibre
// can draw. Canvas gets the nearest CSS font.
function cssFont(stack) {
  const name = stack?.[0] ?? 'Open Sans Regular';
  return {
    family: /serif/i.test(name) && !/sans/i.test(name) ? 'serif' : 'sans-serif',
    weight: /bold/i.test(name) ? 700 : 400,
    style: /italic/i.test(name) ? 'italic' : 'normal'
  };
}

const GEOM_TYPES = { Point: 1, LineString: 2, Polygon: 3 };

const js = (v) => JSON.stringify(v);

class Unsupported extends Error {}

// Legacy (non-expression) filters, the only kind the style has.
function filter(f) {
  const [op, ...args] = f;
  const get = (k) =>
    k === '$type' ? 'f.geomType' : k === '$id' ? 'f.id' : `f.props[${js(k)}]`;
  const lit = (k, v) => (k === '$type' ? GEOM_TYPES[v] : v);
  switch (op) {
    case 'all':
      return args.length ? args.map(filter).join(' && ') : 'true';
    case 'any':
      return args.length ? `(${args.map(filter).join(' || ')})` : 'false';
    case 'none':
      return `!(${args.map(filter).join(' || ') || 'false'})`;
    case '==':
    case '!=':
      return `${get(args[0])} ${op}= ${js(lit(args[0], args[1]))}`;
    case '<':
    case '>':
    case '<=':
    case '>=':
      return `${get(args[0])} ${op} ${js(args[1])}`;
    case 'in':
    case '!in': {
      const [k, ...vs] = args;
      const test = `${js(vs.map((v) => lit(k, v)))}.includes(${get(k)})`;
      return op === 'in' ? test : `!${test}`;
    }
    case 'has':
      return `${js(args[0])} in f.props`;
    case '!has':
      return `!(${js(args[0])} in f.props)`;
    default:
      throw new Unsupported(`filter ${op}`);
  }
}

// A paint or layout value: a literal, or a legacy function.
function value(v) {
  if (v === undefined) return undefined;
  if (Array.isArray(v) || typeof v !== 'object' || v === null) return js(v);
  if (v.property === undefined && v.stops) {
    if (v.base !== undefined && v.base !== 1) throw new Unsupported('base');
    return `zoom(${js(v.stops)})`;
  }
  if (v.type === 'identity') return `prop(${js(v.property)}, ${js(v.default)})`;
  if (v.type === 'categorical') {
    return `match(${js(v.property)}, ${js(v.stops)}, ${js(v.default)})`;
  }
  throw new Unsupported(`function ${js(Object.keys(v))}`);
}

// A JS object literal from {key: code}, leaving out undefined entries.
function options(o) {
  const entries = Object.entries(o).filter(([, v]) => v !== undefined);
  return `{ ${entries.map(([k, v]) => `${k}: ${v}`).join(', ')} }`;
}

const ignored = new Map();
function ignore(layer, props) {
  for (const p of props) {
    if (p in (layer.paint ?? {}) || p in (layer.layout ?? {})) {
      ignored.set(p, (ignored.get(p) ?? 0) + 1);
    }
  }
}

function fontCode(layout) {
  const size = value(layout['text-size']) ?? '16';
  return `font(${js(cssFont(layout['text-font']))}, ${size})`;
}

// Returns [kind, symbolizer code], kind 'paint' or 'label'.
function symbolizer(layer) {
  const paint = layer.paint ?? {};
  const layout = layer.layout ?? {};
  switch (layer.type) {
    case 'fill':
      return [
        'paint',
        `new Fill(${options({
          color: value(paint['fill-color']),
          outline: value(paint['fill-outline-color']),
          pattern: value(paint['fill-pattern']),
          sprite: paint['fill-pattern'] ? 'sprite' : undefined
        })})`
      ];
    case 'line':
      return [
        'paint',
        `new Line(${options({
          color: value(paint['line-color']),
          width: value(paint['line-width']),
          cap: value(layout['line-cap']),
          join: value(layout['line-join']),
          dash: value(paint['line-dasharray']),
          offset: value(paint['line-offset'])
        })})`
      ];
    case 'circle':
      return [
        'paint',
        `circle(${options({
          radius: value(paint['circle-radius']),
          color: value(paint['circle-color']),
          stroke: value(paint['circle-stroke-color']),
          strokeWidth: value(paint['circle-stroke-width'])
        })})`
      ];
    case 'symbol': {
      // Not SDF icons, so MapLibre ignores icon-color too.
      ignore(layer, [
        'icon-color',
        'text-optional',
        'icon-rotation-alignment',
        'text-halo-blur'
      ]);
      const text = layout['text-field'];
      const icon = layout['icon-image'];
      const placement = layout['symbol-placement'] ?? 'point';
      if (placement === 'line' && text && !icon) {
        ignore(layer, ['text-letter-spacing']);
        return [
          'label',
          `lineText(${options({
            text: value(text),
            font: fontCode(layout),
            size: value(layout['text-size']),
            color: value(paint['text-color']),
            haloColor: value(paint['text-halo-color']),
            haloWidth: value(paint['text-halo-width']),
            anchor: value(layout['text-anchor']),
            offset: value(layout['text-offset']),
            spacing: value(layout['symbol-spacing'])
          })})`
        ];
      }
      if (placement === 'line' && icon && !text) {
        ignore(layer, ['icon-allow-overlap']);
        return [
          'paint',
          `new LineIcons(${options({
            sprite: 'sprite',
            icon: value(icon),
            size: value(layout['icon-size']),
            rotate: value(layout['icon-rotate']),
            offset: value(layout['icon-offset']),
            spacing: value(layout['symbol-spacing']),
            keepUpright: value(layout['icon-keep-upright'])
          })})`
        ];
      }
      if (placement !== 'point') throw new Unsupported('line text with icon');
      return [
        'label',
        `new PointSymbol(${options({
          sprite: icon ? 'sprite' : undefined,
          icon: value(icon),
          iconSize: value(layout['icon-size']),
          iconRotate: value(layout['icon-rotate']),
          iconOffset: value(layout['icon-offset']),
          iconTranslate: value(paint['icon-translate']),
          text: value(text),
          font: text ? fontCode(layout) : undefined,
          size: value(layout['text-size']),
          color: value(paint['text-color']),
          haloColor: value(paint['text-halo-color']),
          haloWidth: value(paint['text-halo-width']),
          anchor: value(layout['text-anchor']),
          offset: value(layout['text-offset']),
          justify: value(layout['text-justify']),
          letterSpacing: value(layout['text-letter-spacing']),
          maxWidth: value(layout['text-max-width']),
          lineHeight: value(layout['text-line-height']),
          rotate: value(layout['text-rotate']),
          allowOverlap: value(
            layout['icon-allow-overlap'] ?? layout['text-allow-overlap']
          )
        })})`
      ];
    }
    default:
      throw new Unsupported(`layer type ${layer.type}`);
  }
}

// The style's zooms are used as they are. CBMT's source layers are per tile
// level ("Road/Med/(4-7)" is only in tiles of levels 4 to 7), and each style
// layer is enabled at the levels its source layer is in, so the style has to
// be evaluated at the level of the tile being drawn. MapML.js asks for tile
// level z at map zoom z (see ../README.md for why MapML-MapLibre doesn't).
//
// protomaps' maxzoom is inclusive and MapLibre's exclusive. MapML.js zooms
// are whole numbers, so the last zoom a layer draws at is ceil(maxzoom) - 1.
function zooms(layer) {
  const min = layer.minzoom ?? 0;
  const max =
    layer.maxzoom !== undefined ? Math.ceil(layer.maxzoom) - 1 : undefined;
  return { min, max };
}

function build(folder, lang) {
  const dir = new URL(folder, here);
  const file = `root-${lang}.json`;
  const style = JSON.parse(readFileSync(new URL(file, dir), 'utf8'));
  ignored.clear();
  const paintRules = [];
  const labelRules = [];
  const skipped = [];
  for (const layer of style.layers) {
    if (layer.layout?.visibility === 'none') continue;
    const { min, max } = zooms(layer);
    if (max !== undefined && max < Math.ceil(min)) {
      skipped.push(`${layer.id} (never drawn: minzoom > maxzoom)`);
      continue;
    }
    let kind, code, filterCode;
    try {
      [kind, code] = symbolizer(layer);
      filterCode = layer.filter && `(z, f) => ${filter(layer.filter)}`;
    } catch (e) {
      if (!(e instanceof Unsupported)) throw e;
      skipped.push(`${layer.id} (${e.message})`);
      continue;
    }
    const rule = options({
      id: js(layer.id),
      dataLayer: js(layer['source-layer']),
      minzoom: min ? js(min) : undefined,
      maxzoom: max !== undefined ? js(max) : undefined,
      filter: filterCode,
      symbolizer: code
    });
    (kind === 'paint' ? paintRules : labelRules).push(rule);
  }
  // MapLibre gives the topmost symbol layer first pick of the space;
  // protomaps gives it to the first label rule.
  labelRules.reverse();

  const out = `// GENERATED by build.mjs from ${file}; do not edit. Rebuild with:
//   node styling/vector-tile-styles/styles/build.mjs
//
// A MapML.js pmtiles stylesheet (<map-link rel="stylesheet"
// type="application/pmtiles+stylesheet">): protomaps-leaflet paint and label
// rules for the CBMT vector tiles, keyed by the tile template they style.
// ${style.layers.length} style layers: ${paintRules.length} paint rules, ${labelRules.length} label rules, ${skipped.length} skipped.
${skipped.map((s) => `//   skipped: ${s}`).join('\n')}
// Ignored properties: ${[...ignored].map(([p, n]) => `${p} (${n})`).join(', ') || 'none'}.

import { Sprite, zoom, prop, match, font, Fill, Line, circle, LineIcons, PointSymbol, lineText } from '${folder ? '../' : './'}symbolizers.js';

const TREF = ${js(FOLDERS[folder])};
const sprite = new Sprite(${js(style.sprite)});

const PAINT_RULES = [
${paintRules.map((r) => `  ${r}`).join(',\n')}
];

const LABEL_RULES = [
${labelRules.map((r) => `  ${r}`).join(',\n')}
];

// The sprite is a 'sheet': MapML.js has protomaps wait for its load() before
// drawing tiles, so the rules are ready without waiting for it (a stylesheet
// link not ready within a second is given up on).
const pmtilesRules = new Map([
  [TREF, { rules: { PAINT_RULES, LABEL_RULES }, sheet: sprite }]
]);
const pmtilesRulesReady = Promise.resolve(pmtilesRules);

export { pmtilesRules, pmtilesRulesReady };
`;
  writeFileSync(new URL(`cbmt-${lang}.js`, dir), out);
  console.log(
    `${folder}cbmt-${lang}.js: ${paintRules.length} paint rules, ${labelRules.length} label rules, ${skipped.length} skipped`
  );
}

for (const folder of Object.keys(FOLDERS)) {
  build(folder, 'en');
  build(folder, 'fr');
}
