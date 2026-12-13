// gcds-ext-map, with <mapml-viewer> defined as a subclass of <gcds-ext-map>,
// so a page that authors <mapml-viewer> runs on gcds-ext-map as the
// mapml-test fixtures do (mapml-test scripts/run.mjs writes the same shim).
// Pages that author <gcds-ext-map> are unaffected.
import '../dist/gcds-ext-map/dist/gcds-ext-map/gcds-ext-map.esm.js';

await customElements.whenDefined('gcds-ext-map');
if (!customElements.get('mapml-viewer')) {
  customElements.define(
    'mapml-viewer',
    class extends customElements.get('gcds-ext-map') {}
  );
}
