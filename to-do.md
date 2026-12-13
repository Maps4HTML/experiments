- add a `<map-input step>` experiment under "shared primitives" (perhaps)
- add a GeoJSON tag
- add queryability to the GeoTIFF experiment if possible
- convert /api/map-feature/ to 3-implementation version
- fix / understand / convert CSP /security/csp/
- `<map-caption>` experiment or tag?
- other Defaults experiments?
- remove laea experiment
- review those experiments that are inline-only or remote-only and see if they must be so, add remote versions
- review all prose and comments
- convert /linking/features/ to 3-implementation version
- convert /globe to "3-implementation" format
- make a `<map is="web-map">` "shared primitive" experiment - JS-expected, so should fall back to real web map / mapml-viewer behaviour, perhaps through a descendant autonomous custom element bundle. i.e.

<!-- js-fallback future markup pattern: -->
<!-- real element -->
  <!-- fallback autonomous element -->
    <!-- real element -->
      <!-- fallback autonomous element -->
      <!-- etc -->
      <!-- /fallback -->
    <!-- /real -->
  <!-- /fallback -->
<!-- /real -->


<!-- "real" pretend that the un-prefixed elements here are future native elements (ignore the is attribute) -->
<mapviewer projection="CBMTILE" controls etc>
  <!-- fallback to autonomous custom mapml-viewer element family wrapping future actual elements -->
  <mapml-viewer projection="CBMTILE" controls etc>
    <!-- "real" future element mapcaption text value is the caption -->
    <mapcaption><!-- fallback autonomous: --><map-caption>Canada Base Map</map-caption></mapcaption>
    <!-- "real" future element -->
    <layer label="Canada Base Map" src="URL to map content">
      <!-- fallback autonomous element -->
      <map-layer label="Canada Base Map" src="a different URL"></map-layer>
    </layer>
    <!-- real -->
    <layer>
      <!-- fallback -->
      <map-layer>
        <!-- tbd: how does a <feature> work? -->
        <!-- real -->
        <feature><map-a></map-a></feature>
        <tile><map-tile></map-tile></tile>
      </map-layer>
    </layer>
  </mapml-viewer>
</map>


