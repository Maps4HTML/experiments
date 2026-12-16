// Runtime support for the pmtiles stylesheet modules that build.mjs generates
// from MapLibre style documents (cbmt-en.js, cbmt-fr.js). Hand-written; the
// generated modules only hold data and call these.
//
// protomaps-leaflet's own symbolizers cover fills, circles and line labels.
// The rest of what the CBMT style uses has no protomaps equivalent, so it is
// here: offset and dashed lines, fill patterns and icons from the style's
// sprite, and point labels placed by MapLibre's text-anchor / text-offset /
// text-rotate rules.
//
// Every value may be a constant, a function of zoom (z) => v, or a function
// of zoom and feature (z, f) => v.

const { CircleSymbolizer, LineLabelSymbolizer, LineLabelPlacement } =
  window.protomapsL;

const val = (v, z, f) => (typeof v === 'function' ? v(z, f) : v);

// A legacy {stops} zoom function. Numbers and arrays of numbers interpolate
// linearly (base 1, the style's only base); anything else steps.
export function zoom(stops) {
  return (z) => {
    if (z <= stops[0][0]) return stops[0][1];
    const last = stops[stops.length - 1];
    if (z >= last[0]) return last[1];
    let i = 0;
    while (stops[i + 1][0] < z) i++;
    const [z0, v0] = stops[i];
    const [z1, v1] = stops[i + 1];
    const t = (z - z0) / (z1 - z0);
    if (typeof v0 === 'number') return v0 + t * (v1 - v0);
    if (Array.isArray(v0)) return v0.map((v, j) => v + t * (v1[j] - v));
    return z < z1 ? v0 : v1;
  };
}

// {type: "identity"}: the feature's own property.
export function prop(name, fallback) {
  return (z, f) => f.props[name] ?? fallback;
}

// {type: "categorical"}: a lookup on a feature property.
export function match(name, cases, fallback) {
  const table = new Map(cases);
  return (z, f) =>
    table.has(f.props[name]) ? table.get(f.props[name]) : fallback;
}

// "{_name}" or "Numbered/{_len}": a string with feature-property tokens.
function resolve(template, f) {
  return template.replace(/\{([^}]+)\}/g, (m, k) => f.props[k] ?? '');
}

export function font({ family, weight, style }, size) {
  return (z, f) => `${style} ${weight} ${val(size, z, f)}px ${family}`;
}

// The style's sprite: one image of every icon and pattern, and an index of
// where each is in it. The @2x sheet on high-density screens.
export class Sprite {
  constructor(url) {
    this.url = url;
    this.index = {};
    this.patterns = new Map();
  }
  load() {
    this.ready ??= (async () => {
      this.ratio = window.devicePixelRatio > 1 ? 2 : 1;
      const suffix = this.ratio === 2 ? '@2x' : '';
      const image = new Image();
      image.crossOrigin = 'anonymous';
      image.src = `${this.url}${suffix}.png`;
      const [index] = await Promise.all([
        fetch(`${this.url}${suffix}.json`).then((r) => r.json()),
        image.decode()
      ]);
      this.index = index;
      this.image = image;
      return this;
    })().catch((e) => {
      console.warn(`Sprite ${this.url} not loaded; no icons or patterns`, e);
      return this;
    });
    return this.ready;
  }
  get(name) {
    return this.index[name];
  }
  // Draws icon `name` centred on the origin, `size` times its CSS pixel size.
  draw(ctx, name, size = 1) {
    const icon = this.index[name];
    if (!icon || !this.image) return;
    const w = (icon.width / icon.pixelRatio) * size;
    const h = (icon.height / icon.pixelRatio) * size;
    ctx.drawImage(
      this.image,
      icon.x,
      icon.y,
      icon.width,
      icon.height,
      -w / 2,
      -h / 2,
      w,
      h
    );
  }
  pattern(ctx, name) {
    if (!this.patterns.has(name)) {
      const icon = this.index[name];
      let pattern = null;
      if (icon && this.image) {
        const tile = document.createElement('canvas');
        tile.width = icon.width;
        tile.height = icon.height;
        tile
          .getContext('2d')
          .drawImage(
            this.image,
            icon.x,
            icon.y,
            icon.width,
            icon.height,
            0,
            0,
            icon.width,
            icon.height
          );
        pattern = ctx.createPattern(tile, 'repeat');
        pattern?.setTransform(new DOMMatrix().scale(1 / icon.pixelRatio));
      }
      this.patterns.set(name, pattern);
    }
    return this.patterns.get(name);
  }
}

function tracePolygon(ctx, geom) {
  ctx.beginPath();
  for (const ring of geom) {
    for (let i = 0; i < ring.length; i++) {
      if (i === 0) ctx.moveTo(ring[i].x, ring[i].y);
      else ctx.lineTo(ring[i].x, ring[i].y);
    }
    ctx.closePath();
  }
}

// fill-color, fill-outline-color, fill-pattern.
export class Fill {
  constructor({ color = '#000000', outline, pattern, sprite }) {
    Object.assign(this, { color, outline, pattern, sprite });
  }
  draw(ctx, geom, z, f) {
    ctx.globalAlpha = 1;
    tracePolygon(ctx, geom);
    if (this.pattern) {
      const pattern = this.sprite.pattern(ctx, val(this.pattern, z, f));
      if (!pattern) return;
      ctx.fillStyle = pattern;
    } else {
      ctx.fillStyle = val(this.color, z, f);
    }
    ctx.fill();
    if (this.outline) {
      ctx.lineWidth = 1;
      ctx.setLineDash([]);
      ctx.strokeStyle = val(this.outline, z, f);
      ctx.stroke();
    }
  }
}

function normal(a, b) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy);
  // Screen y runs down, so (-dy, dx) is to the right of the direction of
  // travel, MapLibre's positive line-offset.
  return len ? { x: -dy / len, y: dx / len } : null;
}

// A polyline moved `d` pixels to its right, mitred at the vertices.
function offsetLine(line, d) {
  const pts = line.filter(
    (p, i) => i === 0 || p.x !== line[i - 1].x || p.y !== line[i - 1].y
  );
  if (pts.length < 2) return pts;
  return pts.map((p, i) => {
    const a = i > 0 ? normal(pts[i - 1], p) : null;
    const b = i < pts.length - 1 ? normal(p, pts[i + 1]) : null;
    let n = a && b ? { x: a.x + b.x, y: a.y + b.y } : a || b;
    if (a && b) {
      const len = Math.hypot(n.x, n.y);
      if (len < 1e-6) n = a;
      else {
        n = { x: n.x / len, y: n.y / len };
        const miter = 1 / Math.max(n.x * a.x + n.y * a.y, 0.5);
        n = { x: n.x * miter, y: n.y * miter };
      }
    }
    return { x: p.x + n.x * d, y: p.y + n.y * d };
  });
}

// line-color, line-width, line-cap, line-join, line-dasharray (in line
// widths, as MapLibre has it) and line-offset.
export class Line {
  constructor({
    color = '#000000',
    width = 1,
    cap = 'butt',
    join = 'miter',
    dash,
    offset = 0
  }) {
    Object.assign(this, { color, width, cap, join, dash, offset });
  }
  draw(ctx, geom, z, f) {
    const width = val(this.width, z, f);
    if (!(width > 0)) return;
    const offset = val(this.offset, z, f);
    ctx.globalAlpha = 1;
    ctx.strokeStyle = val(this.color, z, f);
    ctx.lineWidth = width;
    ctx.lineCap = this.cap;
    ctx.lineJoin = this.join;
    ctx.setLineDash(this.dash ? this.dash.map((d) => d * width) : []);
    ctx.beginPath();
    for (const part of geom) {
      const line = offset ? offsetLine(part, offset) : part;
      for (let i = 0; i < line.length; i++) {
        if (i === 0) ctx.moveTo(line[i].x, line[i].y);
        else ctx.lineTo(line[i].x, line[i].y);
      }
    }
    ctx.stroke();
    ctx.setLineDash([]);
  }
}

export function circle({ radius = 5, color = '#000000', stroke, strokeWidth }) {
  return new CircleSymbolizer({
    radius,
    fill: color,
    stroke: stroke ?? '#000000',
    width: strokeWidth ?? 0
  });
}

const RAD = Math.PI / 180;

// symbol-placement: line icons (contour ticks, cliffs, ...). The style has
// them all icon-allow-overlap, so they are painted in layer order rather than
// placed as labels; MapLibre draws them in layer order too.
export class LineIcons {
  constructor({
    sprite,
    icon,
    size = 1,
    rotate = 0,
    offset = [0, 0],
    spacing = 250,
    keepUpright = false
  }) {
    Object.assign(this, {
      sprite,
      icon,
      size,
      rotate,
      offset,
      spacing,
      keepUpright
    });
  }
  draw(ctx, geom, z, f) {
    const name = resolve(this.icon, f);
    if (!this.sprite.get(name)) return;
    const size = val(this.size, z, f);
    const rotate = val(this.rotate, z, f) * RAD;
    const [ox, oy] = val(this.offset, z, f);
    const spacing = Math.max(val(this.spacing, z, f), 1);
    ctx.globalAlpha = 1;
    for (const line of geom) {
      let next = spacing / 2;
      let walked = 0;
      for (let i = 1; i < line.length; i++) {
        const a = line[i - 1];
        const b = line[i];
        const len = Math.hypot(b.x - a.x, b.y - a.y);
        if (!len) continue;
        let angle = Math.atan2(b.y - a.y, b.x - a.x);
        if (
          this.keepUpright &&
          (angle > Math.PI / 2 || angle < -Math.PI / 2)
        ) {
          angle += Math.PI;
        }
        while (next <= walked + len) {
          const t = (next - walked) / len;
          ctx.save();
          ctx.translate(a.x + t * (b.x - a.x), a.y + t * (b.y - a.y));
          ctx.rotate(angle + rotate);
          ctx.translate(ox * size, oy * size);
          this.sprite.draw(ctx, name, size);
          ctx.restore();
          next += spacing;
        }
        walked += len;
      }
    }
  }
}

// MapLibre's text-anchor: where the anchor point sits on the label's box,
// as fractions of its width and height.
const ANCHORS = {
  center: [0.5, 0.5],
  left: [0, 0.5],
  right: [1, 0.5],
  top: [0.5, 0],
  bottom: [0.5, 1],
  'top-left': [0, 0],
  'top-right': [1, 0],
  'bottom-left': [0, 1],
  'bottom-right': [1, 1]
};

function anchorPoints(geom, geomType) {
  if (geomType === 1) return geom.map((part) => part[0]);
  if (geomType === 2) {
    const line = geom[0];
    return [line[Math.floor(line.length / 2)]];
  }
  // A polygon: the centroid of its outer ring.
  const ring = geom[0];
  let area = 0;
  let cx = 0;
  let cy = 0;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const cross = ring[j].x * ring[i].y - ring[i].x * ring[j].y;
    area += cross;
    cx += (ring[j].x + ring[i].x) * cross;
    cy += (ring[j].y + ring[i].y) * cross;
  }
  if (!area) return [ring[0]];
  return [{ x: cx / (3 * area), y: cy / (3 * area) }];
}

function rotatedBox(box, angle, a) {
  if (!angle) return box;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const xs = [];
  const ys = [];
  for (const [x, y] of [
    [box.minX, box.minY],
    [box.maxX, box.minY],
    [box.maxX, box.maxY],
    [box.minX, box.maxY]
  ]) {
    const dx = x - a.x;
    const dy = y - a.y;
    xs.push(a.x + dx * cos - dy * sin);
    ys.push(a.y + dx * sin + dy * cos);
  }
  return {
    minX: Math.min(...xs),
    minY: Math.min(...ys),
    maxX: Math.max(...xs),
    maxY: Math.max(...ys)
  };
}

function wrap(ctx, text, maxWidth) {
  const lines = [];
  for (const paragraph of text.split('\n')) {
    let line = '';
    for (const word of paragraph.split(' ')) {
      const candidate = line ? `${line} ${word}` : word;
      if (line && ctx.measureText(candidate).width > maxWidth) {
        lines.push(line);
        line = word;
      } else {
        line = candidate;
      }
    }
    lines.push(line);
  }
  return lines;
}

// symbol-placement: point, with text, an icon, or both (road shields: the
// number drawn on the shield). MapLibre's collision rules are approximated
// with protomaps' label index: an allow-overlap symbol occupies only its
// anchor point, so it is always placed and blocks little.
export class PointSymbol {
  constructor({
    sprite,
    icon,
    iconSize = 1,
    iconRotate = 0,
    iconOffset = [0, 0],
    iconTranslate = [0, 0],
    text,
    font: fontFn,
    size = 16,
    color = '#000000',
    haloColor = 'rgba(0,0,0,0)',
    haloWidth = 0,
    anchor = 'center',
    offset = [0, 0],
    justify = 'center',
    letterSpacing = 0,
    maxWidth = 10,
    lineHeight = 1.2,
    rotate = 0,
    allowOverlap = false,
    padding = 2
  }) {
    Object.assign(this, {
      sprite,
      icon,
      iconSize,
      iconRotate,
      iconOffset,
      iconTranslate,
      text,
      font: fontFn,
      size,
      color,
      haloColor,
      haloWidth,
      anchor,
      offset,
      justify,
      letterSpacing,
      maxWidth,
      lineHeight,
      rotate,
      allowOverlap,
      padding
    });
  }

  place(layout, geom, f) {
    const z = layout.zoom;
    const ctx = layout.scratch;
    const iconName = this.icon && resolve(this.icon, f);
    const icon = iconName && this.sprite.get(iconName);
    const text = this.text ? resolve(this.text, f).trim() : '';
    if (!icon && !text) return undefined;

    const iconSize = val(this.iconSize, z, f);
    const iconRotate = val(this.iconRotate, z, f) * RAD;
    const [iox, ioy] = val(this.iconOffset, z, f);
    const [itx, ity] = val(this.iconTranslate, z, f);
    const iconBox = icon && {
      x: itx + iox * iconSize,
      y: ity + ioy * iconSize,
      w: (icon.width / icon.pixelRatio) * iconSize,
      h: (icon.height / icon.pixelRatio) * iconSize
    };

    let lines = [];
    let textBox;
    const size = val(this.size, z, f);
    const fontString = this.font?.(z, f);
    const spacing = val(this.letterSpacing, z, f) * size;
    const lineHeight = val(this.lineHeight, z, f) * size;
    const textRotate = val(this.rotate, z, f) * RAD;
    const justify = val(this.justify, z, f);
    if (text) {
      ctx.font = fontString;
      ctx.letterSpacing = `${spacing}px`;
      lines = wrap(ctx, text, val(this.maxWidth, z, f) * size).map((s) => ({
        s,
        w: ctx.measureText(s).width
      }));
      ctx.letterSpacing = '0px';
      const w = Math.max(...lines.map((l) => l.w));
      const h = lines.length * lineHeight;
      const [fx, fy] = ANCHORS[val(this.anchor, z, f)] ?? ANCHORS.center;
      const [ox, oy] = val(this.offset, z, f);
      textBox = { x: -fx * w + ox * size, y: -fy * h + oy * size, w, h };
    }

    const p = this.padding;
    const labels = [];
    for (const a of anchorPoints(geom, f.geomType)) {
      const bboxes = [];
      if (this.allowOverlap) {
        bboxes.push({ minX: a.x, minY: a.y, maxX: a.x, maxY: a.y });
      } else {
        if (iconBox) {
          bboxes.push(
            rotatedBox(
              {
                minX: a.x + iconBox.x - iconBox.w / 2 - p,
                minY: a.y + iconBox.y - iconBox.h / 2 - p,
                maxX: a.x + iconBox.x + iconBox.w / 2 + p,
                maxY: a.y + iconBox.y + iconBox.h / 2 + p
              },
              iconRotate,
              a
            )
          );
        }
        if (textBox) {
          bboxes.push(
            rotatedBox(
              {
                minX: a.x + textBox.x - p,
                minY: a.y + textBox.y - p,
                maxX: a.x + textBox.x + textBox.w + p,
                maxY: a.y + textBox.y + textBox.h + p
              },
              textRotate,
              a
            )
          );
        }
      }
      const draw = (ctx) => {
        ctx.globalAlpha = 1;
        if (iconBox) {
          ctx.save();
          ctx.rotate(iconRotate);
          ctx.translate(iconBox.x, iconBox.y);
          this.sprite.draw(ctx, iconName, iconSize);
          ctx.restore();
        }
        if (textBox) {
          ctx.save();
          ctx.rotate(textRotate);
          ctx.font = fontString;
          ctx.letterSpacing = `${spacing}px`;
          ctx.textBaseline = 'middle';
          const halo = val(this.haloWidth, z, f);
          ctx.lineJoin = 'round';
          ctx.lineWidth = halo * 2;
          ctx.strokeStyle = val(this.haloColor, z, f);
          ctx.fillStyle = val(this.color, z, f);
          lines.forEach((line, i) => {
            const x =
              textBox.x +
              (justify === 'left'
                ? 0
                : justify === 'right'
                  ? textBox.w - line.w
                  : (textBox.w - line.w) / 2);
            const y = textBox.y + (i + 0.5) * lineHeight;
            if (halo > 0) ctx.strokeText(line.s, x, y);
            ctx.fillText(line.s, x, y);
          });
          ctx.restore();
        }
      };
      labels.push({ anchor: a, bboxes, draw });
    }
    return labels;
  }
}

// symbol-placement: line text (rivers, contours, roads). protomaps' own line
// labeller; its halo is a centred stroke, so twice MapLibre's halo width.
export function lineText({
  text,
  font: fontFn,
  size = 16,
  color = '#000000',
  haloColor = 'rgba(0,0,0,0)',
  haloWidth = 0,
  anchor = 'center',
  offset = [0, 0],
  spacing = 250
}) {
  const field = text.match(/^\{([^}]+)\}$/)?.[1];
  return new LineLabelSymbolizer({
    labelProps: [field],
    font: fontFn,
    fill: color,
    stroke: haloColor,
    width: (z, f) => 2 * val(haloWidth, z, f),
    position:
      anchor === 'bottom'
        ? LineLabelPlacement.Above
        : anchor === 'top'
          ? LineLabelPlacement.Below
          : LineLabelPlacement.Center,
    offset: (z, f) => -val(offset, z, f)[1] * val(size, z, f),
    repeatDistance: spacing,
    maxLabelChars: 1000
  });
}
