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
import{r as t,g as s}from"./p-Bau9JtuW.js";import{M as i}from"./p-CwkPfEr9.js";const h=class{constructor(s){t(this,s)}get el(){return s(this)}media;_mql;_changeHandler;_observer;styleElement;_stylesheetHost;async mediaChanged(t,s){s!==t&&await this._registerMediaQuery(t)}getMapEl(){return window.M?.Util?.getClosest?.(this.el,i)||this.el.closest(i)}_connect(){this.styleElement=document.createElement("style"),this.styleElement.mapStyle=this.el,this.styleElement.textContent=this.el.textContent,this._copyAttributes(this.el,this.styleElement),Object.defineProperty(this.el,"styleElement",{get:()=>this.styleElement,configurable:!0,enumerable:!0}),this._stylesheetHost&&(this._stylesheetHost._layer?this._stylesheetHost._layer.renderStyles?.(this.el):this._stylesheetHost._templatedLayer?this._stylesheetHost._templatedLayer.renderStyles?.(this.el):this._stylesheetHost._extentLayer&&this._stylesheetHost._extentLayer.renderStyles?.(this.el),this._observer=new MutationObserver((()=>{this.styleElement.textContent=this.el.textContent})),this._observer.observe(this.el,{childList:!0,subtree:!0,characterData:!0}))}_disconnect(){this._observer&&(this._observer.disconnect(),this._observer=void 0),this._stylesheetHost&&this.styleElement&&(this.styleElement.remove(),this.styleElement=void 0)}_copyAttributes(t,s){Array.from(t.attributes).forEach((t=>{"media"!==t.nodeName&&"data-testid"!==t.nodeName&&s.setAttribute(t.nodeName,t.nodeValue)}))}async _registerMediaQuery(t){if(this._changeHandler||(this._changeHandler=()=>{this._disconnect(),this._mql&&this._mql.matches&&this._connect()}),t){const s=this.getMapEl();if(!s)return;"function"==typeof s.whenReady&&await s.whenReady(),this._mql&&this._mql.removeEventListener("change",this._changeHandler),this._mql=s.matchMedia(t),this._changeHandler(),this._mql.addEventListener("change",this._changeHandler)}else this._mql&&(this._mql.removeEventListener("change",this._changeHandler),this._mql=void 0,this._disconnect(),this._connect())}async connectedCallback(){this._stylesheetHost=this.el.getRootNode()instanceof ShadowRoot?this.el.getRootNode().host:this.el.parentElement,this._stylesheetHost&&(this.media?await this._registerMediaQuery(this.media):this._connect())}disconnectedCallback(){this._disconnect()}static get watchers(){return{media:[{mediaChanged:0}]}}};export{h as map_style}