# Experiments

![Sync Repositories](https://github.com/Maps4HTML/MapML.js/workflows/Sync%20Repositories/badge.svg)

Hosts experiments for the [Web Map Custom Element](https://github.com/Maps4HTML/MapML.js) polyfill.

Experiments are listed here: https://maps4html.org/experiments/index.html

## Creating a three- or four-implementation experiment

An experiment compares one use case in MapML.js (Leaflet), MapML-MapLibre and
MapML-OpenLayers, each in its own `<iframe>`, because each library defines its
own `<mapml-viewer>`. Pick the template folder to copy:

- [templates/use-case/](templates/use-case/): those three implementations,
  with both `<mapml-viewer>` and `<map is="web-map">` variants.
- [templates/use-case-4/](templates/use-case-4/): the same three plus the GC
  Design System map component, `<gcds-ext-map>`, as a fourth frame (see
  [the fourth implementation](#the-fourth-implementation-gcds-ext-map) below).

Each template's `index.html` comment describes its layout. For a single map in
one library, a `<map is="web-map">` with a `<mapml-viewer>` fallback, copy
[templates/full-page/index.html](templates/full-page/index.html) instead.

1. **Build the libraries into `dist/`.** Pages load them from there, through
   [templates/experiment.js](templates/experiment.js). `dist/` is laid out as
   a MapML.js release's: `dist/mapml-leaflet/`, `dist/mapml-openlayers/` and
   `dist/mapml-maplibre/`, each with its `mapml.js`, and
   `dist/mapml-loader.js`. The MapML.js repository, checked out beside this
   one, builds and copies them all:

   ```sh
   (cd ../mapml.js && npm run experiments)              # build, then copy
   (cd ../mapml.js && npm run experiments -- ol)        # one of them
   (cd ../mapml.js && npm run experiments:copy)         # copy existing builds
   ```

   That also builds the GC Design System map component, `<gcds-ext-map>`
   (needed by four-implementation experiments), in a `gcds-ext-map` checkout
   beside them, and copies it to `dist/gcds-ext-map/`; name the others
   (`npm run experiments -- leaflet ol maplibre`) to leave it out.

   Then serve the site with `npm start`, which runs Vite on
   http://localhost:8080/. Use this server, not a plain static one: it serves
   `.mapml` as `text/mapml`.

2. **Copy the template** into its section of the site, named after the use
   case:

   ```sh
   cp -r templates/use-case styling/my-use-case     # three implementations
   cp -r templates/use-case-4 styling/my-use-case   # or four
   ```

3. **Fix the script path in every page.** Each page has one relative path, the
   `<script src=".../experiment.js">`, and in the template it points at
   `templates/experiment.js` from inside `templates/`. For a use case two
   folders below the root (like `styling/my-use-case/`), run:

   ```sh
   cd styling/my-use-case
   find . -name '*.html' -exec sed -i 's|src="\(\(\.\./\)*\)experiment\.js"|src="../\1templates/experiment.js"|' {} +
   ```

   At another depth, put one `../` in the replacement for each folder level
   below the root, minus one. The breadcrumb's `data-home` link is rewritten at
   runtime, so its static `href` only matters without scripting.

4. **Drop the variants that don't apply.** The landing page is a matrix of
   content type (inline or remote) by root element (`<mapml-viewer>` or
   `<map is="web-map">`). Delete the pages you don't need, along with their nav
   links and matrix cells. If only one variant is left, delete the landing page
   too and rename the comparison page to the use case's `index.html`. Name the
   remaining variant in the header with `.experiment-tags`, as
   [progressive-enhancement/index.html](progressive-enhancement/index.html)
   does.

5. **Author the map once, then copy it to the other implementations.**
   - Write the markup in one frame, for example `inline/leaflet/index.html`,
     between its `<!-- code -->` and `<!-- /code -->` markers. That's what the
     comparison page shows under **View code** and what **Copy code** copies.
   - Copy it to the other frames. Only `data-impl`, the `<title>` and the
     `<h1>` differ. Check with
     `diff inline/leaflet/index.html inline/ol/index.html`.
   - Each frame's `web-map.html` has the same layer markup inside
     `<map is="web-map">`, and again inside the `<mapml-viewer>` nested in
     it: the `<map>` stands in for a future, native map viewer element, and
     the `<mapml-viewer>` is its JavaScript fallback, which runs only where
     the `<map>` doesn't become a viewer (Safari, and every browser on iOS).
     Give the fallback the `<map>`'s attributes, except `is` and `name`, and
     its `<map-caption>`. A script that uses the map should use whichever of
     the two becomes a viewer, and set it up as it's defined, before its
     layers start:

     ```js
     const webMap = document.querySelector('map[is="web-map"]');
     customElements.whenDefined('web-map').then(() => {
       if ('whenReady' in webMap) setUpMap(webMap);
     });
     customElements.whenDefined('mapml-viewer').then(() => {
       if (!('whenReady' in webMap)) setUpMap(webMap.querySelector('mapml-viewer'));
     });
     ```

     WebKit defines `web-map` too, but doesn't upgrade the `<map>`. Waiting
     for one before the other runs the script too late for the second: after
     its layers have started, which breaks, for one,
     `defineCustomProjection()`.
   - Remote variant: put the layer content in `.mapml` documents beside each
     frame (one set per implementation folder, identical unless the markup
     really has to differ). Frames reference them with
     `<map-layer src="…" checked>`. These documents are parsed as XML, so
     boolean attributes need values (`checked="checked"`). A bare `checked`
     is a parse error and the layer doesn't load.
   - Put assets shared by every variant (styles, data) in the use case's
     `styles/` folder.

6. **Write the prose.** Each comparison page has a `.lede` saying what to look
   for, one `.example-description` per implementation, and a footer. The
   landing page has a lede and a note explaining any empty cells. Keep the
   column order MapML.js, MapML-MapLibre, MapML-OpenLayers.

7. **Mark what an implementation can't do.** Keep the column and replace its
   `<iframe>` with a note, so the gap is visible:

   ```html
   <article class="example" data-unavailable>
     <h2>MapML-MapLibre</h2>
     <div class="example-map example-unavailable">
       <p>MapML-MapLibre does not support … yet.</p>
     </div>
   </article>
   ```

8. **Tag it.** Add
   `<p class="experiment-feature-tags" data-tags="tag-a tag-b"></p>` to the
   header of each comparison page. Each name must match a
   `<button data-tag>` in the root [index.html](index.html) (its
   `data-tag-buttons` list), which also sets the pill colours. Use existing tags
   where possible. Add a new tag only if several experiments will share it;
   [tags.js](tags.js) explains why.

9. **List it on the site.** In the matching section of the root
    [index.html](index.html), add
    `<li data-tags="tag-a tag-b"><a href="styling/my-use-case/">…</a>`.

10. **Check every page** at http://localhost:8080/. Each frame should render
    with no console errors. **View code** should show the authored markup, and
    **Open full page** should open the frame. To try a frame with another
    library, add `?impl=leaflet|maplibre|openlayers` to its URL. To see what
    Safari and iOS get, where `<map is="web-map">` never upgrades, open a page
    in Playwright's WebKit with `npm run webkit -- <path>` (the index without
    a path). On Linux, its file dialogs are zenity's (`sudo apt install
    zenity`), as Playwright's WebKit for Linux has none of its own.

11. **Record findings.** If building the comparison turns up a defect or a
    design question, write it in a `README.md` in the use case folder, ending
    with a **Candidate issues** section. Then add a row for it to the table
    below.

### The fourth implementation: gcds-ext-map

[templates/use-case-4/](templates/use-case-4/) is modelled on
[interoperability/framework/](interoperability/framework/). It differs from the
three-implementation template in these ways, in both its `inline/` and
`remote/` variants:

- A fourth frame, `stencil/`, is a copy of another frame with
  `data-impl="gcds"` (which loads `dist/gcds-ext-map/`), the GC Design System
  core stylesheet and script, and the root element renamed from
  `<mapml-viewer>` to `<gcds-ext-map>`. The layer markup inside it is the same:
  when you copy the authored map between frames (step 5), rename only the root
  element in `stencil/`.
- `<gcds-ext-map>` has no `<map is="web-map">` form, so there is no root
  element axis: no `web-map.html` pages, and a landing page with a single
  column.
- The comparison pages have a fourth `.example` and the `examples-four` class
  on `<main class="examples">`, which lays the frames out four, two or one
  across, so they never wrap three over one. Keep the column order MapML.js,
  MapML-MapLibre, MapML-OpenLayers, Stencil.js.

## Findings to raise as issues

Some experiments carry a `README.md` of working notes: a defect or a design
question found while building the comparison, written down because the
experiment demonstrates it but cannot by itself report it. Each of those files
ends with a **Candidate issues** section.

**Review these before merging the `MapML-OpenLayers` branch,** and open the
issues then. Findings that cut across renderers belong in this repository, with
a link to the live experiment; ones that name a single implementation belong in
that implementation's repository, again linked back to the experiment here.

| Notes | Live experiment | What is waiting there |
|---|---|---|
| [change-projection/zoomin-zoomout](change-projection/zoomin-zoomout/README.md) | [zoom-driven projection change](https://maps4html.org/experiments/change-projection/zoomin-zoomout/inline/) | 5 candidates. MapML.js spins forever at a projection boundary because a projection change loses the zoom; what a projection change should preserve, zoom number or scale; a `map-scale` media feature; non-integer client zoom; a latent re-entrancy hole in MapML-OpenLayers' `_changeProjection`. |
| [change-projection/projection-extent-fallback](change-projection/projection-extent-fallback/README.md) | [layer that stays visible when the projection changes](https://maps4html.org/experiments/change-projection/projection-extent-fallback/inline/) | 4 candidates. The three implementations disagree on what `map.projection` does with a value the renderer cannot draw — whether the setter throws, what the getter then returns, and whether anything is dispatched. Includes a real defect: the setter's `throw` sits inside a promise `.catch`, so it is an uncatchable unhandled rejection in both MapML.js and MapML-OpenLayers. |
| [styling/vector-tile-styles](styling/vector-tile-styles/README.md) | [one MapLibre style, three renderers](https://maps4html.org/experiments/styling/vector-tile-styles/) | 8 candidates. An unhandled rejection in MapML-MapLibre when a media-gated stylesheet is disabled while loading; MapML.js's one-second stylesheet timeout, after which a layer never draws; the 512px vs 256px tile zoom difference (already tracked) seen on a real basemap; whether MapML.js should read MapLibre styles; a custom projection's `tilesize`, ignored by tile links in MapML.js and MapML-OpenLayers; MapML.js drawing vector tiles in OSMTILE only; and two upstream renderer bugs, in protomaps-leaflet's `IconSymbolizer` and ol-mapbox-style's `icon-color`. |
| [interoperability/map-fallback](interoperability/map-fallback/README.md) | [a `<mapml-viewer>` fallback in a `<map is="web-map">`](https://maps4html.org/experiments/interoperability/map-fallback/) | 4 candidates. Whether a fallback viewer should take up its `<map>`'s layers, so a map is authored once; in WebKit, MapML.js's and MapML-OpenLayers' `<map-caption>` label the plain `<map>`, MapML-MapLibre's doesn't; the fallback decides whether to run once, as it connects; a page script has to set up whichever element becomes the viewer, as it's defined. |
| [i18n/map-title-lang](i18n/map-title-lang/README.md) | [layer titles and map captions in the map's language](https://maps4html.org/experiments/i18n/map-title-lang/) | 5 candidates. An untagged inline `<map-title>` takes the page's language, so a default title beats its translation on a page in that language; MapML-MapLibre re-chooses a title when the map's language changes at runtime, the others don't; `<mapml- lang>` gives titles their language but not the layer's content language for `hreflang`; extending the rule to feature captions and properties; the map's name, its chosen caption, is read in the viewer's language as an `aria-label`, not in the caption's. |

`api/pwa/file-handling/README.md` is deliberately not in this list — it is a
published article about that experiment, not working notes.
