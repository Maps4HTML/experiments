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

const MapSelect = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    get el() { return getElement(this); }
    name;
    selectDetails;
    htmlSelect;
    connectedCallback() {
        this._createLayerControlForSelect();
        // Publish as lowercase to match MapML source compatibility
        this.el.selectdetails = this.selectDetails;
        this.el.htmlselect = this.htmlSelect;
    }
    disconnectedCallback() { }
    nameChanged(newValue, oldValue) {
        if (oldValue !== newValue) {
            // handle side effects if needed
        }
    }
    _createLayerControlForSelect() {
        this.htmlSelect = this.transcribe();
        const selectdetails = document.createElement('details');
        selectdetails.className = 'mapml-layer-item-details mapml-control-layers';
        const selectsummary = document.createElement('summary');
        const selectSummaryLabel = document.createElement('label');
        selectSummaryLabel.innerText = this.name || '';
        if (this.el.hasAttribute('id'))
            selectSummaryLabel.setAttribute('for', this.el.getAttribute('id'));
        selectsummary.appendChild(selectSummaryLabel);
        selectdetails.appendChild(selectsummary);
        selectdetails.appendChild(this.htmlSelect);
        this.selectDetails = selectdetails;
        // Add change event listener to trigger redraw
        this.htmlSelect.addEventListener('change', () => {
            this.el.parentElement?._extentLayer?.redraw?.();
        });
    }
    transcribe() {
        const select = document.createElement('select');
        const elementAttrNames = this.el.getAttributeNames();
        for (let i = 0; i < elementAttrNames.length; i++) {
            select.setAttribute(elementAttrNames[i], this.el.getAttribute(elementAttrNames[i]));
        }
        // Use querySelectorAll to get actual DOM children (this.el.children is a FakeNodeList in Stencil)
        const options = this.el.querySelectorAll('map-option');
        for (let i = 0; i < options.length; i++) {
            const option = document.createElement('option');
            const optionAttrNames = options[i].getAttributeNames();
            for (let j = 0; j < optionAttrNames.length; j++) {
                option.setAttribute(optionAttrNames[j], options[i].getAttribute(optionAttrNames[j]));
            }
            // textContent (not innerHTML) so that a malicious option body
            // cannot inject markup into the layer control.
            option.textContent = options[i].textContent;
            select.appendChild(option);
        }
        return select;
    }
    async whenReady() {
        return new Promise((resolve, reject) => {
            let interval, failureTimer;
            if (this.selectDetails) {
                resolve();
            }
            else {
                const selectElement = this;
                interval = setInterval(testForSelect, 300, selectElement);
                failureTimer = setTimeout(selectNotDefined, 10000);
            }
            function testForSelect(selectElement) {
                if (selectElement.selectDetails) {
                    clearInterval(interval);
                    clearTimeout(failureTimer);
                    resolve();
                }
                else if (!selectElement.el.isConnected) {
                    clearInterval(interval);
                    clearTimeout(failureTimer);
                    reject('map-select was disconnected while waiting to be ready');
                }
            }
            function selectNotDefined() {
                clearInterval(interval);
                clearTimeout(failureTimer);
                reject('Timeout reached waiting for map-select to be ready');
            }
        });
    }
    render() {
        // Render the details/summary/select structure
        return null;
    }
    static get watchers() { return {
        "name": [{
                "nameChanged": 0
            }]
    }; }
};

export { MapSelect as map_select };
//# sourceMappingURL=map-select.entry.esm.js.map

//# sourceMappingURL=map-select.entry.js.map