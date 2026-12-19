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
import{r as e,g as t}from"./p-BcSxLdMb.js";const s=class{constructor(t){e(this,t)}get el(){return t(this)}name;selectDetails;htmlSelect;connectedCallback(){this._createLayerControlForSelect(),this.el.selectdetails=this.selectDetails,this.el.htmlselect=this.htmlSelect}disconnectedCallback(){}nameChanged(e,t){}_createLayerControlForSelect(){this.htmlSelect=this.transcribe();const e=document.createElement("details");e.className="mapml-layer-item-details mapml-control-layers";const t=document.createElement("summary"),s=document.createElement("label");s.innerText=this.name||"",this.el.hasAttribute("id")&&s.setAttribute("for",this.el.getAttribute("id")),t.appendChild(s),e.appendChild(t),e.appendChild(this.htmlSelect),this.selectDetails=e,this.htmlSelect.addEventListener("change",(()=>{this.el.parentElement?._extentLayer?.redraw?.()}))}transcribe(){const e=document.createElement("select"),t=this.el.getAttributeNames();for(let s=0;s<t.length;s++)e.setAttribute(t[s],this.el.getAttribute(t[s]));const s=this.el.querySelectorAll("map-option");for(let t=0;t<s.length;t++){const a=document.createElement("option"),n=s[t].getAttributeNames();for(let e=0;e<n.length;e++)a.setAttribute(n[e],s[t].getAttribute(n[e]));a.textContent=s[t].textContent,e.appendChild(a)}return e}async whenReady(){return new Promise(((e,t)=>{let s,a;this.selectDetails?e():(s=setInterval((function(n){n.selectDetails?(clearInterval(s),clearTimeout(a),e()):n.el.isConnected||(clearInterval(s),clearTimeout(a),t("map-select was disconnected while waiting to be ready"))}),300,this),a=setTimeout((function(){clearInterval(s),clearTimeout(a),t("Timeout reached waiting for map-select to be ready")}),1e4))}))}render(){return null}static get watchers(){return{name:[{nameChanged:0}]}}};export{s as map_select}