# Content in the map's language: notes

Working notes from building this comparison of `<map-link hreflang>`, which
chooses among links by the map's language (inline, links of the same `rel`;
remote, `rel="alternate"` documents), and of `<map-title lang>`,
`<map-caption lang>` and `<map-featurecaption lang>`, which choose a layer's,
the map's and each feature's name among their siblings the same way. It
combines two earlier experiments, `i18n/hreflang` and `i18n/map-title-lang`,
and adds the GC Design System map component, `<gcds-ext-map>`, to MapML.js,
MapML-MapLibre and MapML-OpenLayers. The four implementations agree on every
page and language here.

## What the experiment shows

| Map language | Map name (caption) | Capitals' names (feature captions) | Inline basemap | Inline capitals | Remote basemap | Remote capitals |
|---|---|---|---|---|---|---|
| English | English | English | English | English | English | English |
| French | French | French | French | **English** | French | French |
| Unknown (the browser's: German, say) | English | English | English | English | English | English |

The bold cell is the consequence of a title's language being inherited, as in
HTML and SVG 2: the inline capitals layer's English title has no `lang`, so in
a viewer with `lang="fr"` it is French, ties with the French title, and wins
because it comes first. In a remote document the same untagged title is safe,
because it inherits its `<mapml->`'s language, or none, never the page's.

## Candidate issues

1. **An untagged inline title takes the page's language.** The usual
   bilingual pattern, a default title plus a translation
   (`<map-title>Roads</map-title><map-title lang="fr">Routes</map-title>`),
   shows "Roads" on a French page. That is correct HTML (the page says the
   text is French), and the specification's note and the docs tell authors to
   mark every title, but authors may well not. Alternatives considered: a
   title with its own `lang` beats one that only inherits the same language;
   or only a title's own `lang` counts and an untagged title is the default,
   as `x-default` is for `hreflang`. Pure inheritance was chosen; this
   experiment is the place to judge it.
2. **The choice is made once in MapML.js, MapML-OpenLayers and
   gcds-ext-map, and live in MapML-MapLibre.** Change the viewer's `lang`
   after the layers have loaded and MapML-MapLibre's `layer.label` follows it,
   while the others keep the
   title they chose. `hreflang` is likewise decided as links connect. Should a
   change of the map's language at runtime re-choose titles and links, or is
   the map's language fixed when it loads?
3. **A remote document's `<mapml- lang>` now gives its titles their
   language, but not the layer's content language.** When a layer chooses
   among `rel=alternate hreflang` documents, its content's language is that of
   the alternate that links to it, or for inline content the layer's `lang`;
   a document's own `<mapml- lang>` isn't consulted. The two should probably
   agree.
4. **`<map-properties>`** could take the same rule as titles and captions
   (siblings in different languages, the best match used), but it is
   arbitrary HTML, and less clear-cut than a short caption. Here each
   capital's popup holds both languages, each paragraph with its own `lang`.
5. **The map's name is read in the viewer's language, not its caption's.**
   The chosen caption becomes the viewer's `aria-label`, and an attribute
   has no language of its own: assistive technology reads it in the
   viewer's. When the two differ, as in this experiment's "unknown" mode
   (the viewer's `lang=""`, a French browser, the French caption chosen),
   the name may be pronounced wrongly. `aria-labelledby`, pointing at the
   caption, would carry its `lang`.
