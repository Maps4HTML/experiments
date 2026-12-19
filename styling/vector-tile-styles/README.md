# Vector tile styles: notes

This experiment draws the Canada Base Map – Transportation (CBMT) vector tiles
with the tile service's own MapLibre style, in MapML.js, MapML-MapLibre and
MapML-OpenLayers. The tiles come from Natural Resources Canada's ArcGIS vector
tile service:

```
https://tiles.arcgis.com/tiles/HsjBaDykC1mjhXz9/arcgis/rest/services/CBMT_CBCT_3857_V_OSM/VectorTileServer
```

The style is the one the [globe experiment](../../globe/README.md) uses.

A second set of pages, in `lambert/`, draws the same service's EPSG:3978
(Canada Lambert) tiles with that service's style, in a custom projection
([Canada Lambert](#canada-lambert) below):

```
https://tiles.arcgis.com/tiles/HsjBaDykC1mjhXz9/arcgis/rest/services/CBMT_CBCT_3978_V_OSM/VectorTileServer
```

## Files

| File                     | What it is                                                                                           |
| ------------------------ | ---------------------------------------------------------------------------------------------------- |
| `styles/root-en.json`    | copy of `globe/root-en.json`: the service's style without its French labels                          |
| `styles/root-fr.json`    | copy of `globe/root-fr.json`: the service's style without its English labels                         |
| `styles/build.mjs`       | generates `cbmt-en.js` and `cbmt-fr.js` from the two style documents                                 |
| `styles/cbmt-en.js`      | GENERATED: the MapML.js stylesheet module (`application/pmtiles+stylesheet`) for `root-en.json`      |
| `styles/cbmt-fr.js`      | GENERATED: the same for `root-fr.json`                                                               |
| `styles/symbolizers.js`  | hand-written runtime support for the generated modules: the sprite and custom protomaps symbolizers |
| `inline/`, `remote/`     | the two comparison pages, one frame per implementation; `remote/*/cbmt.mapml` are the layer documents |
| `styles/lambert/`        | the same for the EPSG:3978 service: `root.json` (its style), `root-en.json`, `root-fr.json`, and the GENERATED `cbmt-en.js`, `cbmt-fr.js` |
| `lambert/inline/`, `lambert/remote/` | the Canada Lambert comparison pages                                                        |

MapML-MapLibre and MapML-OpenLayers link `root-*.json` as
`type="application/vnd.maplibre-style+json"`. MapML.js links `cbmt-*.js` as
`type="application/pmtiles+stylesheet"`.

## Refreshing the styles

When the service changes (see the globe experiment's README), refresh the
globe's styles, copy them here and regenerate the modules:

```bash
cd experiments
node globe/split-style.mjs
cp globe/root-en.json globe/root-fr.json styling/vector-tile-styles/styles/
node globe/split-style.mjs https://tiles.arcgis.com/tiles/HsjBaDykC1mjhXz9/arcgis/rest/services/CBMT_CBCT_3978_V_OSM/VectorTileServer styling/vector-tile-styles/styles/lambert
node styling/vector-tile-styles/styles/build.mjs
```

`build.mjs` prints how many paint and label rules each module got (in December
2026: 524 paint rules, and 298 label rules in English or 303 in French; for
the EPSG:3978 service, 403 paint rules and 244 or 246 label rules). The
head of each generated module lists the layers it skipped and the properties it
ignored.

## How the MapML.js stylesheet is made

protomaps-leaflet, which draws MapML.js's vector tiles, can't read a MapLibre
style, and version 4 no longer includes the converter its predecessor had.
MapML.js's vector tile stylesheet is instead an ES module that exports
`pmtilesRules`, a `Map` from a tile link's resolved `tref` to protomaps
`PAINT_RULES` and `LABEL_RULES`, and `pmtilesRulesReady`, a promise of it.
`build.mjs` writes one such module per style document, one rule per style
layer.

The CBMT style is a simple one. Its values are literals, legacy `{stops}` zoom
functions, `identity` functions (`text-rotate` from `_label_angle*`) and
`categorical` ones (`text-offset` by `_symbol`). Its filters are the legacy
`==` and `all` on `_symbol`, `_label_class*` and `$type`, and it uses no
expressions. `build.mjs` turns filters into JavaScript predicates and functions
into calls to `zoom()`, `prop()` and `match()` in `symbolizers.js`. It would
reject an expression it can't translate by skipping that layer and listing it
in the module's header.

| MapLibre layer                         | protomaps rule                                                                                                                                |
| -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `fill`                                 | paint rule, `Fill`: colour, outline colour, or a pattern from the sprite                                                                     |
| `line`                                 | paint rule, `Line`: colour, width, cap, join, dashes (in line widths, as MapLibre has them), and `line-offset`, which protomaps lacks       |
| `circle`                               | paint rule, protomaps' `CircleSymbolizer`                                                                                                     |
| `symbol`, `line` placement, icon       | paint rule, `LineIcons`: the icon repeated along the line, turned with it (contour ticks, cliffs, ...). All of them are `icon-allow-overlap` |
| `symbol`, `line` placement, text       | label rule, protomaps' `LineLabelSymbolizer`                                                                                                  |
| `symbol`, `point` placement            | label rule, `PointSymbol`: text placed by `text-anchor`, `text-offset`, `text-justify` and `text-rotate`, an icon, or both (road shields)  |

### Decisions

- **Generated, not converted at load time.** The modules are static code and
  can be compared with the style layer for layer (every rule keeps its style
  layer's `id`). They have to be regenerated when the style changes.
- **The style is evaluated at the zoom of the tiles drawn.** CBMT's source
  layers are per tile level: `Road/Med/(4-7)` is only in tiles of levels 4 to
  7, and the style layers that draw it have `minzoom` 4. The style's zooms are
  therefore tile levels, and evaluating it a zoom off its tiles enables layers
  for data that isn't there. A first version shifted the style by one zoom to
  match MapML-MapLibre's scale, and lost every Canadian road at zoom 4 that
  way. MapML.js asks for tile level z at map zoom z (CONTRACT.md "Vector tile
  zooms"), so the style is used as it is. Layer `minzoom`/`maxzoom` become
  protomaps' (whose `maxzoom` is inclusive, MapLibre's exclusive).
- **CSS fonts, not the style's glyphs.** The style's fonts (Aboriginal Sans,
  Aboriginal Serif, Arial) are signed-distance-field PBFs that only MapLibre
  can draw. Each becomes CSS `sans-serif` or `serif` with the font's weight and
  style.
- **The sprite is loaded at run time** from the service (`sprite@2x` on
  high-density screens). It is the rules' `sheet`, which MapML.js has
  protomaps await before drawing tiles, so it draws icons, shields and fill
  patterns without delaying the stylesheet (see candidate issue 6).
- **Collisions are protomaps', approximated.** MapLibre gives the topmost
  symbol layer first pick of the space, so the label rules are in reverse
  layer order. A symbol that is `icon-allow-overlap` or `text-allow-overlap`
  takes only its anchor point in protomaps' label index (protomaps draws only
  the labels in its index, so it can't take none).
- **Ignored**, because MapLibre ignores them too or they don't apply:
  `icon-color` (the sprite has no SDF icons), `icon-rotation-alignment` (all
  `map`), `text-optional`, and `icon-allow-overlap` on line-placed icons,
  which are painted anyway. **Not translated**: `text-letter-spacing` on line
  labels (protomaps' line labeller has none). Four style layers have a
  `minzoom` above their `maxzoom` and never draw; they're skipped.

## Choosing the language

Each layer has two stylesheet links, one per language:

```html
<map-link rel="stylesheet" hreflang="fr" … href="…fr…"></map-link>
<map-link rel="stylesheet" hreflang="en" … href="…en…"></map-link>
```

Links of the same `rel` with `hreflang` are alternatives: only the one in the
map's language is enabled, the other is `disabled` from the start, and a
vector tile link uses the first enabled stylesheet (CONTRACT.md "Vector tile
stylesheets"). The map's language is the page's here (`<html lang="en">`), so
the labels are English; a `lang="fr"` viewer would get French ones, and a
viewer in neither language the browser's, else English. See the
[hreflang experiment](../../i18n/hreflang/). (These pages used the
`prefers-lang` media feature before; it is deprecated.)

## MapML-OpenLayers changes this experiment needed

MapML-OpenLayers drew nothing with this style. Three changes in
`packages/mapml-openlayers` (in the MapML.js repository) fix it:

- `TemplatedPMTilesLayer._applyGlStyle` stamped its synthetic source only on
  style layers that named none. Every CBMT layer names one (`"source": "esri"`),
  as published styles' layers do, so ol-mapbox-style matched no layer. It now
  overwrites the source, as MapML-MapLibre does.
- It dropped the style's `sprite`, so icons, shields and patterns couldn't
  draw. It now loads the sprite. It also removes `icon-color` from layers whose
  icons aren't SDF: ol-mapbox-style tints every icon with it, and hides one
  whose colour is transparent (CBMT has `rgba(255,255,255,0)` icons), whereas
  MapLibre applies it to SDF icons only.
- For `{z}/{x}/{y}` tiles it evaluated the style at ol-mapbox-style's 512px
  zooms, one lower than the 256px tiles it asks for. Like MapML.js's first
  attempt above, that lost the layers whose tile level didn't match. It now
  evaluates the style at the tile matrix's zooms, as MapML.js does.

## Canada Lambert

The service is also published in EPSG:3978, Canada Lambert Conformal Conic,
which is CBMTILE's projection. CBMTILE's tile grid is not the service's,
though: CBMTILE has its own origin and zoom levels that are cartographic
scales, while the service's levels halve, from an origin of its own. A MapML
`tref` names tiles of its `<map-extent>`'s tile matrix, so no CBMTILE extent
can name these tiles. The pages therefore define a custom projection,
`CBMT3978`, that is the service's grid, with `defineCustomProjection()`.

- **The service's tiles are 512px, described as 256px.** A custom projection
  can say `"tilesize": 512`, but MapML.js and MapML-OpenLayers ignore that for
  tile links. With it, MapML-OpenLayers asked for tiles that don't exist. A
  512px tile at resolution r covers the same ground as a 256px tile at 2r,
  which is also how OSMTILE lines up with the Web Mercator service, so
  `CBMT3978`'s resolutions are twice the service's.
- **What each implementation does.** Vector tiles in a projection other than
  OSMTILE are a capability, `vector-tile-projections` (MapML.js
  `test/docs/CONTRACT.md`, "Vector tile projections"):
  - MapML.js doesn't have it. Its vector tile layer is never in view outside
    OSMTILE, so its layer is disabled and nothing is fetched. Its stylesheet
    modules are generated for this service anyway (`styles/lambert/cbmt-*.js`),
    so only the projection stands in the way.
  - MapML-MapLibre has it: it draws a custom projection on MapLibre's own tile
    grid, which for this projection is the service's, and asks for the 512px
    tiles a zoom lower, as it does in OSMTILE. That is what the service and its
    style were made for.
  - MapML-OpenLayers drew vector tiles in OSMTILE only, like MapML.js. With
    only that check lifted, in its `vector tile projections` commit, it
    draws them on the tile matrix's grid and evaluates the style at its zoom.
    pmtiles archives stay OSMTILE-only everywhere: the PMTiles format is Web
    Mercator only.
- The pages define the projection from a script after the map, as the map
  becomes a viewer: the `<map is="web-map">` as `web-map` is defined, or,
  where it doesn't become one, its `<mapml-viewer>` fallback as
  `mapml-viewer` is, as the
  [custom projection experiments](../../custom-projections/) do.

## Candidate issues

1. **MapML-MapLibre: a stylesheet link disabled by its `media` while loading
   throws an unhandled rejection.** With the globe's former markup (both
   links gated by `prefers-lang` media) in a French browser, the page threw
   `<map-link> was torn down before stylesheet loaded`, every time. It comes
   from `packages/mapml-maplibre/src/elements/map-link.ts`, which rejects
   `#pmtilesStyleReady` on teardown when nothing is awaiting it. The map draws
   correctly. The globe now chooses with `hreflang`, which disables the
   other link before it loads, so it no longer shows the error.
2. **The implementations draw different tiles at the same zoom.** MapML-MapLibre
   asks for MapLibre's 512px tiles a zoom lower than the tile matrix's
   (prushforth/MapML-MapLibre#3, CONTRACT.md "Vector tile zooms"), so here it
   draws one level less detail than the other two. That's the level this
   service's style was designed for. MapML.js and MapML-OpenLayers draw the
   256px-tile level, which is denser: more roads, places and icons at a zoom,
   and slightly heavier symbols at a given scale. Already tracked; this
   experiment shows its effect on a real basemap.
3. **MapML.js: should it read MapLibre styles?** The other two implementations
   read `application/vnd.maplibre-style+json`, and MapML.js needs a generated
   module here. `pmtilesRules` is keyed by the tile link's resolved `tref`, so
   the module has to know the tile URL character for character (variable names
   included) and can't style another link with the same schema. `build.mjs`
   and `symbolizers.js` suggest a converter for the style features published
   basemaps use is small enough to build into MapML.js.
4. **protomaps-leaflet: `IconSymbolizer` draws icons at half size on
   standard-density screens.** It draws a sprite icon into a box of
   `loc.w / 2` × `loc.h / 2`, which is right only at a device pixel ratio of 2
   (protomaps-leaflet 4.1.1, `symbolizer.ts`). `symbolizers.js` draws its own
   icons for that reason. Raise it in protomaps/protomaps-leaflet.
5. **ol-mapbox-style: `icon-color` tints non-SDF icons**, and hides those whose
   `icon-color` is transparent, unlike MapLibre (worked around in
   MapML-OpenLayers, above). Raise it in openlayers/ol-mapbox-style.
6. **MapML.js: a pmtiles stylesheet gets one second to load, and the layer
   never recovers if it misses.** A vector tile link awaits its stylesheet
   link's `whenReady()`, which rejects after 1000 ms
   (`Timeout reached waiting for link to be ready`) if the module hasn't
   loaded by then. The layer then stays `disabled` and draws nothing, even
   once the module has loaded. A stylesheet is network-bound, unlike the
   other things `whenReady()` waits for. On Vite's dev server (`npm start`),
   which serves each 250 KB module as 1.4 MB with an inline source map, the
   inline MapML.js frame here misses about half the time when the three maps
   load together. From a static server it loads in under 200 ms. The modules
   already avoid waiting for the sprite: it's handed over as the rules'
   `sheet`, which protomaps awaits before drawing. (MapML.js used to import
   the French module here as well, as a stylesheet's `media` query is
   evaluated after it starts loading; `hreflang` disables it first.)
7. **MapML.js and MapML-OpenLayers: a custom projection's `tilesize` is
   ignored by tile links.** `defineCustomProjection()` accepts
   `"tilesize": 512` (or 1024, 2048, 4096) and records it in the projection's
   `tile` coordinate system, but MapML.js's `TemplatedTileLayer` uses
   Leaflet's default 256px tiles, and MapML-OpenLayers' `getTileGrid` always
   uses 256. A 512px tile service then needs the 256px-at-twice-the-resolution
   description used here. Either honour `tilesize`, or say in the
   specification that tile links are always 256px.
8. **MapML.js: vector tiles in OSMTILE only.** MapML-MapLibre and
   MapML-OpenLayers draw `{z}/{x}/{y}` vector tiles in a custom projection
   (the Canada Lambert pages). MapML.js's `TemplatedPMTilesLayer.isVisible`
   rules it out; whether protomaps-leaflet can draw in a Proj4Leaflet CRS
   hasn't been tried.
