# `<map-layer srclang>`: design notes

Implemented 2026-12-23 in MapML.js (MapML-Leaflet, MapML-OpenLayers,
MapML-MapLibre) and gcds-ext-map, on their `layer-srclang` branches; the
cross-port spec is MapML.js `test/e2e/elements/map-layer/map-layer-srclang.test.js`
and CONTRACT.md "Layer languages" describes it. Written the same day at the
end of a discussion, and reviewed before the implementation started.

## The problem

`<map-link rel="alternate" hreflang>` chooses a layer's document by the map's
language, but:

1. It has no inline alternatives: an inline layer can only move to a remote
   document, one way.
2. The layer fetches a document first, then the alternate in the map's
   language: two requests, the first possibly wasted.
3. Only the document's publisher can declare alternates, not the author of the
   page that uses them.

## Decided

1. **`srclang` on `<map-layer>`** gives the language of the document at its
   `src`, as `srclang` does for `<track src>`. A BCP 47 language tag.
2. **Inline layers (no `src`) use their own `lang` attribute**, already
   documented as an inline layer's content language for `hreflang`. Only a
   `lang` attribute on the `<map-layer>` itself counts, not one it inherits.
   `srclang` matters only with `src`, and `lang` only without it.
3. **Alternatives are grouped by language, over the union of the two:** the
   viewer's `<map-layer>`s with `src` and `srclang`, and those with no `src`
   and their own `lang`. Not by position, so the layer control reordering
   layers doesn't matter. No new element (no SVG `<switch>`-like wrapper) and
   no new grouping attribute.
4. **One language is chosen** among those layers' languages, by the same best
   match as `hreflang` and `<map-title lang>` (`Util.selectHreflang` with
   `Util.getOperatingLanguage`): the same tag or its prefix, another tag of
   the same language, then English, then the first. Layers in the chosen
   language are used; the others are not.
5. **Chosen once**, as the layers load. Not re-chosen when the map's language
   changes at runtime: keep it simple; maps aren't video, and the need is less.
6. **A layer that isn't chosen is permanently out:** not fetched, not drawn,
   not in the layer control, like a layer whose `media` query is false. A
   chosen layer behaves as any other (`checked`, `hidden`, `media`, `opacity`).
   Not with the `disabled` attribute: on `<map-layer>` that's a computed,
   read-only state that `_validateDisabled` sets and clears on every
   `moveend`, for a layer outside the map's extent.
7. **The layer control offers no choice of language:** unlike a video's
   captions menu, it shows only the chosen layers.
8. **A layer without `srclang` (with `src`) or its own `lang` (without
   `src`) is not an alternative: it is always used.** Give the attribute only
   to a layer that has alternatives. Grouped by language alone, a layer with
   `srclang="en"` or `lang="en"` in a map that also has English and French
   alternatives of another layer would be left out of a French map, although
   it has no French version.
   - **Its accessibility language is HTML's:** a `src` layer's content
     language is its document's `<mapml- lang>`. An inline layer's content
     inherits the nearest `lang` (the `<mapml-viewer>`'s, else `<html>`'s),
     and `lang` on its content (`<map-title>`, `<map-feature>`,
     `<map-properties>`, ...) overrides it. An English-only inline layer on a
     French page puts `lang="en"` on its content, not on the `<map-layer>`.
   - **The implementations must carry content `lang` to what they render**
     from it: the layer control's label (in shadow DOM), popups, feature
     captions. Otherwise the content's `lang` helps no one. Test it in every
     port.
   - **Authors will trip over this:** `lang` on a container is ordinary HTML
     practice, and here it removes the layer from a map in another language
     when some other layer offers that language. The docs must say so
     prominently; a console or validator warning ("`lang` on a layer with no
     alternative in the map's language") would help.
   - **"The map's language" means two things:** for accessibility, the
     inherited `lang` attribute; for selection, `Util.getOperatingLanguage`,
     which recognizes only `:lang(fr)` and `:lang(en)` and otherwise uses the
     locale or `navigator.language`. On a page with `lang="de"`, or none, they
     can differ. The docs shouldn't call them the same thing.
   - Rejected: a layer is an alternative only if another layer has its
     language and another has a different one (still guesses wrong in mixed
     maps); a grouping key (decision 3).
9. **Empty values:**
   - **`lang=""` on an inline `<map-layer>`** is not an alternative (it names
     no language to choose by): always used. For accessibility it keeps its
     HTML meaning, "language unknown", which stops inheritance; unlike no
     `lang`, its content isn't read in the page's language. Useful for content
     in mixed or unknown languages, e.g. place names from several.
   - **`srclang=""`** is the same as no `srclang`, as on `<track>`: always
     used; its content language is still its document's. Arguably an
     authoring error; a validator may flag it.
   - **Neither means "default" or "fallback":** that is `x-default`'s job
     (decision 10).
10. **Fallback when no layer is in the map's language:** as decision 4,
    `Util.selectHreflang` with its fallback to the first: the same tag or its
    prefix, another tag of the same language, `x-default`, English, then the
    first in document order. `x-default` is allowed in `srclang` and `lang`,
    with no special code, and is chosen before English.
11. **Layers added after load** (by script, pasted, from a link) are chosen
    each on its own, against the viewer's layers when it connects, as the
    page's own layers are (they all have connected by then, so they agree).
    A later layer can therefore differ: adding the first French layer to a
    French map shows it beside the English one chosen at load. A layer that
    connects again (appended again, moved) is chosen again. Rejected: the
    language chosen first kept by the viewer for later layers; choosing again
    whenever a layer joins or leaves, as `<map-link hreflang>` does, which
    would bring a layer back or take it out after the fact (decision 6).
12. **`media` and language:** language first, and for good; `media` only
    applies to a chosen layer. A `media` (or `src`, or `checked`) change
    never brings back a layer that isn't chosen.
13. **A layer that isn't chosen:** its `whenReady()` rejects at once, so
    `whenLayersReady()` doesn't wait for the 5 s timeout. No console message:
    it would come for every intended alternative too.

## Not done yet

- **Decision 8's accessibility work:** the implementations don't yet carry
  content `lang` to what they render from it (the layer control's label in
  shadow DOM, popups, feature captions). A separate change, in every port.
- **A validator or console warning** for `lang` on a layer with no
  alternative in the map's language: not done (see decision 13).

## `<map-link rel="alternate" hreflang>`: keep it, as the document-level mechanism

- `srclang` and inline `lang` are the **page-level** mechanism: the page's
  author knows the alternatives, and the map chooses before fetching anything,
  inline or remote.
- `rel="alternate" hreflang` is the **document-level** mechanism: a publisher
  declares a document's translations, as HTML pages do with
  `<link rel="alternate" hreflang>`. It's the only one that works where there
  is no page markup: a standalone MapML document rendered by the extension
  ("Render MapML resources"), a layer pasted or added by URL, a link followed
  to a document. And for federation: a page links one URL and gets the
  publisher's translation, without knowing its URL.
- **They compose at one point,** `_selectAlternateLanguage` in
  `packages/mapml-leaflet/src/layer.js` (and its ports). It takes the content
  language from the document's alternate link to itself, or, inline, from the
  layer's `lang`. `srclang` becomes one more source: for a `src` layer whose
  document doesn't list itself, the content language is its `srclang`. A
  document's alternates are then followed only when one matches the map's
  language better. The chosen `srclang` layer is usually already in the map's
  language, so there is no second fetch.
- **Inline content with `rel="alternate" hreflang`** (the one-way move to a
  remote document) becomes unnecessary: use inline alternatives with `lang`.
  Keep it working, but have the docs steer authors to `lang`.
- **Docs guidance:** in a page, `srclang` or `lang`; in a document, publish
  alternates, including the document itself.
- **Not yet considered: server-driven negotiation.** One `src` URL, fetched
  with `Accept-Language` set to the map's language (a CORS-safelisted request
  header), and the server chooses. No markup at all. Worth raising in the
  specification discussion; not needed for this.

## Where things are

- MapML.js `packages/mapml-leaflet/src/mapml/utils/Util.js`:
  `getOperatingLanguage`, `selectHreflang`, `layerLanguage`,
  `isLayerLanguageExcluded`, `languageOf`, `selectByLanguage` (around line
  1775).
- MapML.js `packages/mapml-leaflet/src/layer.js`: `media` handling
  (`_registerMediaQuery`, `connectedCallback`, where the language is
  chosen), `_selectAlternateLanguage`, `_validateDisabled`. Ports in
  MapML-OpenLayers, MapML-MapLibre (`core/hreflang.ts`, which defers its
  layer's connect until the choice) and gcds-ext-map.
- Cross-port specs: MapML.js `test/e2e/elements/map-layer/`
  (`map-layer-srclang.test.js`, `map-layer-title-lang.test.js`) and
  `test/e2e/elements/map-link/` (`map-link-hreflang.test.js`).
- Docs: web-map-doc `docs/elements/layer.md` (attributes) and
  `docs/elements/link.md#hreflang`, in English and French.
- Experiments: this folder, `experiments/i18n/lang-hreflang/`, inline and
  remote, four implementations; and `experiments/i18n/layer-srclang/`, a map
  with `srclang` and inline `lang` alternatives and a one-language layer, in
  the three MapML.js implementations.
