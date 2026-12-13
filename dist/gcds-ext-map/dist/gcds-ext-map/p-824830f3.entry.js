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
import{r as t,g as e,h as s}from"./p-Bau9JtuW.js";const r=class{constructor(e){t(this,e)}get el(){return e(this)}cs;csChanged(t,e){}connectedCallback(){Object.defineProperty(this.el,"cs",{get:()=>this.el.getAttribute("cs"),set:t=>{["tcrs","tilematrix","pcrs","gcrs","map","tile"].includes(t)&&(this.cs=t)},configurable:!0,enumerable:!0})}render(){return s("slot",{key:"0292142f016aa45fde558fb3f7ef8cf884661390"})}static get watchers(){return{cs:[{csChanged:0}]}}};export{r as map_geometry}