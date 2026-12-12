/*!
 * @gcds-extensions/map -- the <gcds-ext-map> component suite.
 * Copyright (c) 2026 Natural Resources Canada.
 * @license MIT AND W3C-20150513
 *
 * Includes material copied from or derived from MapML.js
 * (https://github.com/Maps4HTML/MapML.js), copyright 2015-2024 Canada Centre
 * for Mapping and Earth Observation, Natural Resources Canada, and the
 * MapML.js contributors, licensed under the W3C Software and Document License
 * (http://www.w3.org/Consortium/Legal/2015/copyright-software-and-document),
 * and modified by Natural Resources Canada.
 *
 * Bundles Leaflet (BSD-2-Clause), proj4 (MIT), Proj4Leaflet (BSD-2-Clause),
 * Leaflet.Locate (MIT), protomaps-leaflet and PMTiles (BSD-3-Clause), and
 * media-query-parser/-solver (MIT).
 *
 * Full notices, which must be retained on redistribution:
 * https://github.com/gcds-extensions/map/blob/main/NOTICE
 */
import { B as BUILD, c as consoleDevInfo, H, w as win, N as NAMESPACE, p as promiseResolve, g as globalScripts, b as bootstrapLazy } from './index-__LRwdYb.js';
export { s as setNonce } from './index-__LRwdYb.js';

/*
 Stencil Client Patch Browser v4.43.5 | MIT Licensed | https://stenciljs.com
 */

var patchBrowser = () => {
  if (BUILD.isDev && !BUILD.isTesting) {
    consoleDevInfo("Running in development mode.");
  }
  if (BUILD.cloneNodeFix) {
    patchCloneNodeFix(H.prototype);
  }
  const scriptElm = BUILD.scriptDataOpts ? win.document && Array.from(win.document.querySelectorAll("script")).find(
    (s) => new RegExp(`/${NAMESPACE}(\\.esm)?\\.js($|\\?|#)`).test(s.src) || s.getAttribute("data-stencil-namespace") === NAMESPACE
  ) : null;
  const importMeta = import.meta.url;
  const opts = BUILD.scriptDataOpts ? (scriptElm || {})["data-opts"] || {} : {};
  if (importMeta !== "") {
    opts.resourcesUrl = new URL(".", importMeta).href;
  }
  return promiseResolve(opts);
};
var patchCloneNodeFix = (HTMLElementPrototype) => {
  const nativeCloneNodeFn = HTMLElementPrototype.cloneNode;
  HTMLElementPrototype.cloneNode = function(deep) {
    if (this.nodeName === "TEMPLATE") {
      return nativeCloneNodeFn.call(this, deep);
    }
    const clonedNode = nativeCloneNodeFn.call(this, false);
    const srcChildNodes = this.childNodes;
    if (deep) {
      for (let i = 0; i < srcChildNodes.length; i++) {
        if (srcChildNodes[i].nodeType !== 2) {
          clonedNode.appendChild(srcChildNodes[i].cloneNode(true));
        }
      }
    }
    return clonedNode;
  };
};

patchBrowser().then(async (options) => {
  await globalScripts();
  return bootstrapLazy([["gcds-ext-map",[[513,"gcds-ext-map",{"lat":[7170],"lon":[7170],"zoom":[7170],"projection":[1025],"controls":[516],"static":[516],"_controlslist":[513,"controlslist"],"_featureindex":[1,"featureindex"],"locale":[1032],"whenProjectionDefined":[64],"whenReady":[64],"whenLayersReady":[64]},null,{"controls":[{"controlsChanged":0}],"_controlslist":[{"controlsListChanged":0}],"_featureindex":[{"featureIndexAttributeChanged":0}],"projection":[{"projectionChanged":0}],"static":[{"staticChanged":0}]}]]],["map-a",[[0,"map-a"]]],["map-caption",[[0,"map-caption"]]],["map-extent",[[513,"map-extent",{"checked":[1540],"_label":[1025],"_opacity":[1026],"units":[513],"disabled":[1540],"opacity":[7170],"hidden":[7172],"whenReady":[64],"whenLinksReady":[64]},null,{"units":[{"unitsChanged":0}],"_label":[{"labelChanged":0}],"checked":[{"checkedChanged":0}],"_opacity":[{"opacityChanged":0}],"hidden":[{"hiddenChanged":0}]}]]],["map-feature",[[513,"map-feature",{"zoom":[1026],"min":[1538],"max":[1538],"whenReady":[64]},null,{"zoom":[{"zoomChanged":0}],"min":[{"minChanged":0}],"max":[{"maxChanged":0}]}]]],["map-featurecaption",[[0,"map-featurecaption"]]],["map-geometry",[[772,"map-geometry",{"cs":[1537]},null,{"cs":[{"csChanged":0}]}]]],["map-input",[[512,"map-input",{"name":[513],"type":[513],"value":[1537],"axis":[513],"units":[513],"position":[513],"rel":[513],"min":[7169],"max":[7169],"step":[513],"whenReady":[64]}]]],["map-layer",[[513,"map-layer",{"src":[1537],"checked":[1540],"_opacity":[1026],"media":[1537],"opacity":[7170],"hidden":[7172],"whenReady":[64],"whenElemsReady":[64]},null,{"src":[{"srcChanged":0}],"checked":[{"checkedChanged":0}],"_opacity":[{"opacityChanged":0}],"media":[{"mediaChanged":0}],"hidden":[{"hiddenChanged":0}]}]]],["map-link",[[513,"map-link",{"rel":[513],"href":[513],"hreflang":[513],"tref":[513],"media":[513],"tms":[516],"projection":[513],"disabled":[1540],"whenReady":[64]},null,{"rel":[{"relChanged":0}],"href":[{"hrefChanged":0}],"hreflang":[{"hreflangChanged":0}],"tref":[{"trefChanged":0}],"media":[{"mediaChanged":0}],"tms":[{"tmsChanged":0}],"projection":[{"projectionChanged":0}],"disabled":[{"disabledChanged":0}]}]]],["map-meta",[[0,"map-meta"]]],["map-properties",[[1,"map-properties"]]],["map-select",[[512,"map-select",{"name":[513],"whenReady":[64]},null,{"name":[{"nameChanged":0}]}]]],["map-span",[[0,"map-span"]]],["map-style",[[512,"map-style",{"media":[513]},null,{"media":[{"mediaChanged":0}]}]]],["map-tile",[[512,"map-tile",{"row":[514],"col":[514],"zoom":[514],"src":[513],"zoomTo":[64]},null,{"src":[{"srcChanged":0}]}]]]], options);
});
//# sourceMappingURL=gcds-ext-map.esm.js.map

//# sourceMappingURL=gcds-ext-map.esm.js.map