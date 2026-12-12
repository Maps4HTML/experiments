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
import{r as t,g as e}from"./p-Bau9JtuW.js";const s=class{constructor(e){t(this,e)}get el(){return e(this)}name;selectDetails;htmlSelect;connectedCallback(){this._createLayerControlForSelect(),this.el.selectdetails=this.selectDetails,this.el.htmlselect=this.htmlSelect}disconnectedCallback(){}nameChanged(t,e){}_createLayerControlForSelect(){this.htmlSelect=this.transcribe();const t=document.createElement("details");t.className="mapml-layer-item-details mapml-control-layers";const e=document.createElement("summary"),s=document.createElement("label");s.innerText=this.name||"",this.el.hasAttribute("id")&&s.setAttribute("for",this.el.getAttribute("id")),e.appendChild(s),t.appendChild(e),t.appendChild(this.htmlSelect),this.selectDetails=t,this.htmlSelect.addEventListener("change",(()=>{this.el.parentElement?._extentLayer?.redraw?.()}))}transcribe(){const t=document.createElement("select"),e=this.el.getAttributeNames();for(let s=0;s<e.length;s++)t.setAttribute(e[s],this.el.getAttribute(e[s]));const s=this.el.querySelectorAll("map-option");for(let e=0;e<s.length;e++){const a=document.createElement("option"),n=s[e].getAttributeNames();for(let t=0;t<n.length;t++)a.setAttribute(n[t],s[e].getAttribute(n[t]));a.textContent=s[e].textContent,t.appendChild(a)}return t}async whenReady(){return new Promise(((t,e)=>{let s,a;this.selectDetails?t():(s=setInterval((function(n){n.selectDetails?(clearInterval(s),clearTimeout(a),t()):n.el.isConnected||(clearInterval(s),clearTimeout(a),e("map-select was disconnected while waiting to be ready"))}),300,this),a=setTimeout((function(){clearInterval(s),clearTimeout(a),e("Timeout reached waiting for map-select to be ready")}),1e4))}))}render(){return null}static get watchers(){return{name:[{nameChanged:0}]}}};export{s as map_select}