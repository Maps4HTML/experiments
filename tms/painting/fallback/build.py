#!/usr/bin/env python3
"""Build the image map the <map is="web-map"> pages of this experiment fall
back to, where the <map> never becomes a web-map (no customized built-ins, as
in Safari) or nothing runs at all (no scripting).

Writes, next to this script:

  painting.jpg   the map's starting view of the painting (its zoom, lat and
                 lon), VIEW pixels of it stitched from its TMS tiles: the
                 <img usemap> the areas are drawn over;
  <id>.jpg       a close-up of each figure whose link moves the map
                 (href="#zoom,lon,lat"), at the tile set's last zoom (4): what
                 that link shows, for a page that has no map to move;

and rewrites the <area> elements between the "<!-- areas -->" and
"<!-- /areas -->" comments of every */*/web-map.html, one per figure drawn at
the starting zoom, its coordinates the figure's polygon in painting.jpg's
pixels, and the <img usemap>'s width and height. The
figures are read from remote/ol/people.mapml (the remote pages fetch it, the
inline pages copy it); a page whose features don't match is reported.

Run it again whenever the figures change. Needs Pillow.

    python3 tms/painting/fallback/build.py
"""
import html
import io
import math
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

from PIL import Image

HERE = Path(__file__).resolve().parent
PAINTING = HERE.parent
FEATURES = PAINTING / 'remote' / 'ol' / 'people.mapml'
PAGES = sorted(PAINTING.glob('*/*/web-map.html'))

TILES = ('https://maps4html.org/TiledArt-Rousseau/'
         'TheBanksOfTheBièvreNearBicêtre/{z}/{x}/{y}.png')
# The painting at the tile set's last zoom (its tilemapresource.xml): one
# pixel per unit, its bottom left corner at the bottom left of WGS84's tile
# matrix (-180, -90), since the tiles are TMS, counted from the bottom.
NATIVE_ZOOM, NATIVE_WIDTH, NATIVE_HEIGHT = 4, 3110, 3710
TILE = 256
# The size of the starting view the image shows, in pixels.
VIEW = 640, 480
CLOSE_UP_ZOOM = NATIVE_ZOOM
# A feature with no max zoom of its own goes to its layer's, 7.
MAX_ZOOM = 7

NS = {'m': 'http://www.w3.org/1999/xhtml'}
MAP = re.compile(r'<map is="web-map"[^>]*>')
IMG = re.compile(r'<img usemap="#painting"[^>]*>')
MARKERS = re.compile(r'(?P<indent>[ \t]*)<!-- areas -->.*?<!-- /areas -->',
                     re.S)


def resolution(zoom):
    """WGS84 degrees per pixel: 180 degrees in one 256 pixel tile at zoom 0."""
    return 180 / TILE / 2 ** zoom


def size(zoom):
    scale = 2 ** (NATIVE_ZOOM - zoom)
    return math.floor(NATIVE_WIDTH / scale), math.floor(NATIVE_HEIGHT / scale)


def to_pixel(lon, lat, zoom):
    """A longitude, latitude in the painting's pixels at zoom, from the top."""
    height = size(zoom)[1]
    res = resolution(zoom)
    return (lon + 180) / res, height - (lat + 90) / res


_tiles = {}


def tile(z, x, y):
    url = urllib.parse.quote(TILES.format(z=z, x=x, y=y), safe=':/')
    if url not in _tiles:
        try:
            with urllib.request.urlopen(url) as response:
                _tiles[url] = Image.open(io.BytesIO(response.read())).convert('RGBA')
        except urllib.error.HTTPError:
            _tiles[url] = None
    return _tiles[url]


def stitch(zoom, left, top, right, bottom):
    """The painting's pixels [left, right) x [top, bottom) at zoom."""
    height = size(zoom)[1]
    image = Image.new('RGB', (right - left, bottom - top), 'white')
    # TMS rows count up from the painting's bottom edge.
    up_top, up_bottom = height - top, height - bottom
    for x in range(left // TILE, (right - 1) // TILE + 1):
        for y in range(up_bottom // TILE, (up_top - 1) // TILE + 1):
            t = tile(zoom, x, y)
            if t is not None:
                image.paste(t, (x * TILE - left, up_top - (y + 1) * TILE), t)
    return image


class Figure:
    def __init__(self, el):
        self.id = el.get('id')
        self.min = float(el.get('min', 0))
        self.max = float(el.get('max', MAX_ZOOM))
        self.caption = el.findtext('m:map-featurecaption', '', NS).strip()
        a = el.find('.//m:map-a', NS)
        self.href = a.get('href') if a is not None else None
        self.coordinates = el.findtext('.//m:map-coordinates', '', NS).strip()
        numbers = [float(n) for n in self.coordinates.split()]
        self.points = list(zip(numbers[0::2], numbers[1::2]))

    def pixels(self, zoom):
        return [to_pixel(lon, lat, zoom) for lon, lat in self.points]

    def close_up(self):
        """The figure's box at CLOSE_UP_ZOOM, with as much again around it."""
        xs, ys = zip(*self.pixels(CLOSE_UP_ZOOM))
        pad = max(max(xs) - min(xs), max(ys) - min(ys)) * 0.75
        width, height = size(CLOSE_UP_ZOOM)
        return stitch(CLOSE_UP_ZOOM,
                      max(0, math.floor(min(xs) - pad)),
                      max(0, math.floor(min(ys) - pad)),
                      min(width, math.ceil(max(xs) + pad)),
                      min(height, math.ceil(max(ys) + pad)))


def starting_view():
    """The zoom, lon and lat every page's <map> starts at."""
    views = set()
    for page in PAGES:
        tag = MAP.search(page.read_text(encoding='utf-8')).group(0)
        views.add(tuple(float(re.search(f' {a}="([^"]*)"', tag).group(1))
                        for a in ('zoom', 'lon', 'lat')))
    if len(views) != 1:
        sys.exit(f'The pages start at different views: {views}')
    zoom, lon, lat = views.pop()
    return int(zoom), lon, lat


def view_box(zoom, lon, lat):
    """VIEW pixels round lon, lat at zoom, moved to lie on the painting."""
    width, height = size(zoom)
    x, y = to_pixel(lon, lat, zoom)
    left = min(max(0, round(x - VIEW[0] / 2)), width - VIEW[0])
    top = min(max(0, round(y - VIEW[1] / 2)), height - VIEW[1])
    return left, top, left + VIEW[0], top + VIEW[1]


def area(figure, zoom, left, top):
    coords = ','.join(f'{round(x - left)},{round(y - top)}'
                      for x, y in figure.pixels(zoom))
    href = figure.href
    if href is None or href.startswith('#'):
        href = f'../../fallback/{figure.id}.jpg'
    return (f'<area shape="poly" coords="{coords}" '
            f'href="{html.escape(href)}" alt="{html.escape(figure.caption)}">')


def main():
    zoom, lon, lat = starting_view()
    left, top, right, bottom = view_box(zoom, lon, lat)
    root = ET.parse(FEATURES).getroot()
    figures = [Figure(el) for el in root.iterfind('.//m:map-feature', NS)]
    shown = [f for f in figures if f.min <= zoom <= f.max]

    stitch(zoom, left, top, right, bottom).save(
        HERE / 'painting.jpg', quality=85, optimize=True)
    for figure in shown:
        if figure.href is None or figure.href.startswith('#'):
            figure.close_up().save(HERE / f'{figure.id}.jpg', quality=85,
                                   optimize=True)

    areas = [area(f, zoom, left, top) for f in shown]
    problems = 0
    for page in PAGES:
        text = page.read_text(encoding='utf-8')
        if '/inline/' in page.as_posix():
            for figure in figures:
                if figure.coordinates not in text:
                    print(f'{page}: {figure.id} differs from {FEATURES.name}',
                          file=sys.stderr)
                    problems += 1

        def replace(match):
            indent = match.group('indent')
            lines = ['<!-- areas -->', *areas, '<!-- /areas -->']
            return '\n'.join(indent + line for line in lines)

        def resize(match):
            tag = re.sub(r' width="\d*"', f' width="{VIEW[0]}"', match.group(0))
            return re.sub(r' height="\d*"', f' height="{VIEW[1]}"', tag)

        text, count = MARKERS.subn(replace, text)
        text, images = IMG.subn(resize, text)
        if count != 1 or images != 1:
            print(f'{page}: no "<!-- areas -->" comment or no <img usemap>',
                  file=sys.stderr)
            problems += 1
            continue
        page.write_text(text, encoding='utf-8')

    print(f'painting.jpg {VIEW[0]}x{VIEW[1]} at zoom {zoom}, from '
          f'({left}, {top}), {len(areas)} areas, {len(PAGES)} pages')
    return 1 if problems else 0


if __name__ == '__main__':
    sys.exit(main())
