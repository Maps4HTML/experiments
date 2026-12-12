// The tags a map viewer element can have. Besides <gcds-ext-map>, a page may
// define <mapml-viewer> as a subclass of it, as the MapML cross-port test
// suite does to run MapML.js's fixtures unchanged. Children find their map
// with this selector, never with a single tag name.
const MAP_ELEMENT_SELECTOR = 'gcds-ext-map,mapml-viewer';

function isMapElement(el) {
  return !!el?.matches?.(MAP_ELEMENT_SELECTOR);
}

export { MAP_ELEMENT_SELECTOR as M, isMapElement as i };
//# sourceMappingURL=mapElement-CwkPfEr9.js.map

//# sourceMappingURL=mapElement-CwkPfEr9.js.map