# JS-based map fallback: notes

The experiment nests a `<mapml-viewer>` in a `<map is="web-map">`. The `<map>`
stands in for a [future, native map viewer element](https://maps4html.org/MapML-Specification/spec/#the-mapviewer-element-0); the `<mapml-viewer>` is its
JavaScript fallback, for the browsers where the `<map>` doesn't become a
viewer. Today those are Safari and every browser on iOS, which don't support
customized built-in elements. The point is not that they should, but the
opposite: the fallback has to detect whether its `<map>` ancestor is operating,
and only take over when it isn't.

## What it took

Without changes to the implementations, every frame showed one map, in Chromium
and in WebKit, but not cleanly:

| | MapML.js | MapML-MapLibre | MapML-OpenLayers |
|---|---|---|---|
| Chromium: the hidden fallback upgraded and built a second map | yes | yes, and fetched tiles (12 requests instead of 8) | yes |
| Chromium: the `<map>`'s `layers` held the fallback's layers too | yes | no | yes |
| Chromium: the `<map>`'s layer control listed the fallback's layer | no | no | yes |
| WebKit: the `<map>`'s `<map-caption>` was text above the fallback | yes | yes | yes |
| Both, inline: the MapML elements of the map that doesn't run logged timeouts after 10 seconds | yes (`<map-input>`, `<map-link>`, `<map-feature>`) | no | no |

So each implementation now:

- **Leaves the fallback inert where the `<map>` is a viewer.** `isFallbackMap()`,
  which already made the MapML elements in a `<map>` that never upgraded leave
  it alone, is also true for a `<mapml-viewer>` whose nearest `<map>` ancestor
  did upgrade. The viewer doesn't start, and the MapML elements in it don't
  either. `web-map` is now defined before `mapml-viewer`, so the fallback knows
  which case it is in as it connects. In MapML.js, `<map-input>`,
  `<map-link>`, `<map-feature>` and `<map-tile>` now check it too, as
  `<map-layer>` and `<map-extent>` did: they waited for an extent or layer
  that never became ready, and logged a timeout each, and a `<map-tile>`
  fetched its image. That was already so in a `<map>` that never upgrades.
- **Gives the `<map>` only its own layers.** A web map's `layers` is its
  `<map-layer>` children (`:scope > map-layer`), not every `<map-layer>` in it,
  and so are the layers it re-attaches when its projection changes (MapML.js).
- **Hides `<map-caption>`.** A running viewer adds a stylesheet to its document
  (or shadow root) with `map-caption { display: none; }`. No viewer draws a
  caption anyway, but in WebKit the `<map>`'s caption isn't in any viewer.

The cross-port spec `test/e2e/web-map/mapFallback.test.js` in the MapML.js
repository tests both cases. It emulates the WebKit case in Chromium by
building the `<map>` with a script, setting `is` after the element was created.

## Candidate issues

1. **The layer markup is written twice**, once for the `<map>` and once for the
   fallback, as a `<video>`'s fallback content repeats what the video says.
   Should a fallback viewer take up its `<map>`'s layers instead, so a map is
   authored once? That would make the fallback a polyfill of the `<map>` rather
   than fallback content, which is a different design: the native element's
   markup and the polyfill's would have to be the same.
2. **In WebKit, the `<map>`'s caption still labels it.** MapML.js's and
   MapML-OpenLayers' `<map-caption>` set `aria-label` on a parent `<map>`,
   whether or not it became a viewer, so the plain `<map>`, which shows nothing,
   is named after a map; MapML-MapLibre's doesn't. The `<map>` isn't focusable
   and has no role, so it is unlikely to be announced, but the three disagree.
3. **The fallback decides once, as it connects.** If the `<map>` became a viewer
   later (a library that defines `web-map` loaded after the one that defined
   `mapml-viewer`), the fallback would already be running. With one library on
   the page, `web-map` is defined first and this can't happen.
4. **A page script has to know about both elements, and when each is
   defined.** WebKit defines `web-map` too, but doesn't upgrade the `<map>`.
   A script that sets up the map before its layers start, as
   `defineCustomProjection()` must, has to set up the `<map>` as `web-map` is
   defined, or its `<mapml-viewer>` as `mapml-viewer` is: waiting for one and
   then the other is too late for the second, and throws in
   MapML-OpenLayers (`change-projection/zoomin-zoomout`). The experiments'
   `<map is="web-map">` frames now carry the fallback and this pattern (see the
   README's authoring step), except those whose fallback is an image map
   (`progressive-enhancement`, `tms/painting`); a viewer that took up its
   `<map>`'s role (issue 1) would spare page scripts the choice.
