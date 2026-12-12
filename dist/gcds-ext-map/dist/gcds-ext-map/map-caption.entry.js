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
import { r as registerInstance, a as getElement } from './index-__LRwdYb.js';
import { i as isMapElement } from './mapElement-CwkPfEr9.js';

const MapCaption = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    get el() { return getElement(this); }
    observer;
    connectedCallback() {
        if (isMapElement(this.el.parentElement)) {
            // Wait a tick for Stencil to finish rendering/hydrating the element's content
            setTimeout(() => {
                // Only the first map-caption child should manage the aria-label
                const firstMapCaption = this.el.parentElement.querySelector('map-caption');
                const isFirstCaption = firstMapCaption === this.el;
                if (!isFirstCaption) {
                    // Not the first caption, don't set up observer or aria-label
                    return;
                }
                // calls MutationObserver; needed to observe changes to content between <map-caption> tags and update to aria-label
                let mapcaption = this.el.innerText;
                this.observer = new MutationObserver(() => {
                    let mapcaptionupdate = this.el.innerText;
                    if (mapcaptionupdate !== mapcaption) {
                        this.el.parentElement.setAttribute('aria-label', mapcaptionupdate);
                        mapcaption = mapcaptionupdate;
                    }
                });
                this.observer.observe(this.el, {
                    characterData: true,
                    subtree: true,
                    attributes: true,
                    childList: true
                });
                // don't change aria-label if one already exists from user  (checks when element is first created)
                if (!this.el.parentElement.hasAttribute('aria-label')) {
                    const ariaLabel = this.el.innerText;
                    this.el.parentElement.setAttribute('aria-label', ariaLabel);
                }
            }, 0);
        }
    }
    disconnectedCallback() {
        if (this.observer) {
            this.observer.disconnect();
        }
    }
    render() {
        return null;
    }
};

export { MapCaption as map_caption };
//# sourceMappingURL=map-caption.entry.esm.js.map

//# sourceMappingURL=map-caption.entry.js.map