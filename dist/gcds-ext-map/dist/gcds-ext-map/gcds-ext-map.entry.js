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
import { l as leafletSrcExports, U as Util, r as registerInstance, a as getElement, d as localeFr, e as locale } from './index-__LRwdYb.js';
import { M as MAP_ELEMENT_SELECTOR } from './mapElement-CwkPfEr9.js';

/*
 * This file includes material copied from or derived from MapML.js
 * <https://github.com/Maps4HTML/MapML.js>.
 * Copyright 2015-2024 Canada Centre for Mapping and Earth Observation,
 * Natural Resources Canada, and the MapML.js contributors.
 * Licensed under the W3C Software and Document License
 * <http://www.w3.org/Consortium/Legal/2015/copyright-software-and-document>.
 * SPDX-License-Identifier: W3C-20150513
 *
 * Modified by Natural Resources Canada for @gcds-extensions/map.
 * See the NOTICE file in the root of this distribution for the full notice,
 * which must be retained in all copies and derivative works.
 */
// Export the class directly as DOMTokenList for easy use
class CustomDOMTokenList {
    // Private properties using TypeScript private fields
    element;
    valueSet;
    attribute;
    domain;
    domtokenlist;
    constructor(initialValue, element, attribute, domain) {
        // create donor/host div to extract DomTokenList from
        const hostingElement = document.createElement('div');
        this.domtokenlist = hostingElement.classList;
        // to check if value is being set, protects from infinite recursion
        // from attributeChangedCallback of mapml-viewer and web-map
        this.valueSet = false;
        this.domtokenlist.value = initialValue ?? '';
        this.element = element;
        this.attribute = attribute;
        this.domain = domain;
    }
    get isValueSet() {
        return this.valueSet;
    }
    get length() {
        return this.domtokenlist.length;
    }
    get value() {
        return this.domtokenlist.value;
    }
    set value(val) {
        if (val === null) {
            // when attribute is being removed
            this.domtokenlist.value = '';
        }
        else {
            this.domtokenlist.value = val.toLowerCase();
            this.valueSet = true;
            this.element.setAttribute(this.attribute, this.domtokenlist.value);
            this.valueSet = false;
        }
    }
    item(index) {
        return this.domtokenlist.item(index);
    }
    contains(token) {
        return this.domtokenlist.contains(token);
    }
    // Modified default behavior
    add(token) {
        this.domtokenlist.add(token);
        this.element.setAttribute(this.attribute, this.domtokenlist.value);
    }
    // Modified default behavior
    remove(token) {
        this.domtokenlist.remove(token);
        this.element.setAttribute(this.attribute, this.domtokenlist.value);
    }
    // Modified default behavior
    replace(oldToken, newToken) {
        const result = this.domtokenlist.replace(oldToken, newToken);
        this.element.setAttribute(this.attribute, this.domtokenlist.value);
        return result;
    }
    // Modified default behavior
    supports(token) {
        return this.domain.includes(token);
    }
    // Modified default behavior
    // https://developer.mozilla.org/en-US/docs/Web/API/DOMTokenList/toggle
    toggle(token, force) {
        const result = this.domtokenlist.toggle(token, force);
        this.element.setAttribute(this.attribute, this.domtokenlist.value);
        return result;
    }
    entries() {
        const tokenList = this.domtokenlist;
        return tokenList.entries ? tokenList.entries() : this._manualEntries();
    }
    // https://developer.mozilla.org/en-US/docs/Web/API/DOMTokenList/forEach
    forEach(callback, thisArg) {
        if (this.domtokenlist.forEach) {
            this.domtokenlist.forEach((value, key) => callback.call(thisArg, value, key, this));
        }
        else {
            for (let i = 0; i < this.domtokenlist.length; i++) {
                callback.call(thisArg, this.domtokenlist[i], i, this);
            }
        }
    }
    // https://developer.mozilla.org/en-US/docs/Web/API/DOMTokenList/keys
    keys() {
        const tokenList = this.domtokenlist;
        return tokenList.keys ? tokenList.keys() : this._manualKeys();
    }
    // https://developer.mozilla.org/en-US/docs/Web/API/DOMTokenList/values
    values() {
        const tokenList = this.domtokenlist;
        return tokenList.values ? tokenList.values() : this._manualValues();
    }
    // Make it iterable
    [Symbol.iterator]() {
        return this.values();
    }
    // Fallback implementations for older browsers
    *_manualEntries() {
        for (let i = 0; i < this.domtokenlist.length; i++) {
            yield [i, this.domtokenlist[i]];
        }
    }
    *_manualKeys() {
        for (let i = 0; i < this.domtokenlist.length; i++) {
            yield i;
        }
    }
    *_manualValues() {
        for (let i = 0; i < this.domtokenlist.length; i++) {
            yield this.domtokenlist[i];
        }
    }
}

const t$3 = '<'.codePointAt(0),
	n$2 = '>'.codePointAt(0),
	e$3 = '='.codePointAt(0),
	i$2 = '/'.codePointAt(0),
	a$2 = (n, i = 0) => {
		const a = n.at(i);
		if ('delim' === (null == a ? void 0 : a._t) && a.value === t$3) {
			const t = n.at(i + 1),
				a = 'delim' === (null == t ? void 0 : t._t) && t.value === e$3 && !t.isAfterSpace;
			return {t: {t: 'lt', isIncl: a}, i: i + (a ? 2 : 1)}
		}
	},
	o$2 = (t, i = 0) => {
		const a = t.at(i);
		if ('delim' === (null == a ? void 0 : a._t) && a.value === n$2) {
			const n = t.at(i + 1),
				a = 'delim' === (null == n ? void 0 : n._t) && n.value === e$3 && !n.isAfterSpace;
			return {t: {t: 'gt', isIncl: a}, i: i + (a ? 2 : 1)}
		}
	},
	r$2 = (t, n = 0) => {
		var i, r;
		return null !== (r = null !== (i = a$2(t, n)) && void 0 !== i ? i : o$2(t, n)) && void 0 !== r
			? r
			: ((t, n = 0) => {
					const i = t.at(n);
					if ('delim' === (null == i ? void 0 : i._t) && i.value === e$3)
						return {t: {t: 'eq'}, i: n + 1}
				})(t, n)
	},
	s$2 = (t, n = 0) => {
		const e = ((t, n = 0) => {
			const e = t.at(n);
			if ('number' === (null == e ? void 0 : e._t) && e.value >= 0) {
				const a = t.at(n + 1);
				if ('delim' === (null == a ? void 0 : a._t) && a.value === i$2) {
					const i = t.at(n + 2);
					if ('number' === (null == i ? void 0 : i._t) && i.value >= 0)
						return {
							t: {_t: 'ratio', left: e.value, right: i.value, start: e.start, end: i.end},
							i: n + 3
						}
				}
			}
		})(t, n);
		if (e) return e
		const a = t.at(n);
		if (a && ('number' === a._t || 'dimension' === a._t)) {
			return {
				t:
					'number' === a._t
						? {_t: 'number', value: a.value, flag: a.flag, start: a.start, end: a.end}
						: {_t: 'dimension', value: a.value, unit: a.unit, start: a.start, end: a.end},
				i: n + 1
			}
		}
	},
	c = (t, n = 0) => {
		const e = s$2(t, n);
		if (e) return e
		const i = t.at(n);
		return 'ident' === (null == i ? void 0 : i._t)
			? {t: {_t: 'ident', value: i.value, start: i.start, end: i.end}, i: n + 1}
			: void 0
	};
const matchPlain = (t, n = 0) => {
	const e = t.at(n);
	if ('ident' === (null == e ? void 0 : e._t)) {
		const i = t.at(n + 1);
		if ('colon' === (null == i ? void 0 : i._t)) {
			const i = c(t, n + 2);
			if (i)
				return {
					t: {
						_t: 'feature',
						context: 'value',
						feature: e.value,
						value: i.t,
						start: e.start,
						end: i.t.end
					},
					i: i.i
				}
		}
	}
};
const matchBoolean = (t, n = 0) => {
	const e = t.at(n);
	if ('ident' === (null == e ? void 0 : e._t))
		return {
			t: {_t: 'feature', context: 'boolean', feature: e.value, start: e.start, end: e.end},
			i: n + 1
		}
};
const matchFeature = (t, n = 0) => {
	var e, i;
	const s = t.at(n);
	if ('(' === (null == s ? void 0 : s._t)) {
		const s =
			null !==
				(i =
					null !== (e = matchPlain(t, n + 1)) && void 0 !== e
						? e
						: ((t, n = 0) => {
								var e;
								const i = c(t, n);
								if (i) {
									const n = r$2(t, i.i);
									if (n) {
										const r = c(t, n.i);
										if (r) {
											const s = null !== (e = a$2(t, r.i)) && void 0 !== e ? e : o$2(t, r.i);
											if (s) {
												const e = c(t, s.i);
												if (e && 'ident' === r.t._t && 'ident' !== i.t._t && 'ident' !== e.t._t) {
													if ('lt' === n.t.t && 'lt' === s.t.t)
														return {
															t: {
																_t: 'feature',
																context: 'range',
																ops: 2,
																feature: r.t.value,
																minValue: i.t,
																minOp: n.t.isIncl ? '<=' : '<',
																maxOp: s.t.isIncl ? '<=' : '<',
																maxValue: e.t,
																start: i.t.start,
																end: e.t.end
															},
															i: e.i
														}
													if ('gt' === n.t.t && 'gt' === s.t.t)
														return {
															t: {
																_t: 'feature',
																context: 'range',
																ops: 2,
																feature: r.t.value,
																minValue: e.t,
																minOp: s.t.isIncl ? '<=' : '<',
																maxOp: n.t.isIncl ? '<=' : '<',
																maxValue: i.t,
																start: i.t.start,
																end: e.t.end
															},
															i: e.i
														}
												}
											}
											let u = '=';
											if (
												('lt' === n.t.t
													? (u = n.t.isIncl ? '<=' : '<')
													: 'gt' === n.t.t && (u = n.t.isIncl ? '>=' : '>'),
												'ident' === i.t._t && 'ident' !== r.t._t)
											)
												return {
													t: {
														_t: 'feature',
														context: 'range',
														feature: i.t.value,
														ops: 1,
														op: u,
														value: r.t,
														start: i.t.start,
														end: r.t.end
													},
													i: r.i
												}
											if ('ident' === r.t._t && 'ident' !== i.t._t) {
												let t = '=';
												return (
													'<' === u
														? (t = '>')
														: '<=' === u
															? (t = '>=')
															: '>' === u
																? (t = '<')
																: '>=' === u && (t = '<='),
													{
														t: {
															_t: 'feature',
															context: 'range',
															feature: r.t.value,
															ops: 1,
															op: t,
															value: i.t,
															start: i.t.start,
															end: r.t.end
														},
														i: r.i
													}
												)
											}
										}
									}
								}
							})(t, n + 1)) && void 0 !== i
				? i
				: matchBoolean(t, n + 1);
		if (s) {
			const n = t.at(s.i);
			if (')' === (null == n ? void 0 : n._t)) return {t: s.t, i: s.i + 1}
		}
	}
};
const matchGeneralEnclosed = (t, n = 0) => {
	var e;
	const i = t.at(n);
	if (i && ('function' === i._t || '(' === i._t)) {
		const a = ['('];
		let o = n + 1,
			r = t.at(o);
		t: for (; r; ) {
			switch (r._t) {
				case 'function':
				case '(':
					a.push('(');
					break
				case '{':
				case '[':
					a.push(r._t);
					break
				case ')':
					if (('(' === a.at(-1) && a.pop(), 0 === a.length)) break t
					break
				case ']':
					'[' === a.at(-1) && a.pop();
					break
				case '}':
					'{' === a.at(-1) && a.pop();
			}
			r = t.at(++o);
		}
		if (0 === a.length)
			return {
				t: {
					_t: 'general-enclosed',
					tokens: t.slice(n, o),
					start: i.start,
					end: (null !== (e = t.at(o)) && void 0 !== e ? e : t[o - 1]).end
				},
				i: o
			}
	}
};
const matchInParens = (t, n = 0) => {
	const e = matchFeature(t, n);
	if (e) return {t: {_t: 'in-parens', node: e.t}, i: e.i}
	const i = t.at(n);
	if ('(' === (null == i ? void 0 : i._t)) {
		const e = matchCondition(t, n + 1);
		if (e) {
			const n = t.at(e.i);
			if (')' === (null == n ? void 0 : n._t)) return {t: {_t: 'in-parens', node: e.t}, i: e.i + 1}
		}
	}
	const a = matchGeneralEnclosed(t, n);
	return a ? {t: {_t: 'in-parens', node: a.t}, i: a.i} : void 0
};
const matchOr = (t, n = 0) => {
	const e = t.at(n);
	if ('ident' === (null == e ? void 0 : e._t) && 'or' === e.value) {
		const e = matchInParens(t, n + 1);
		if (e) return {t: e.t, i: e.i}
	}
};
const matchAnd = (t, n = 0) => {
	const e = t.at(n);
	if ('ident' === (null == e ? void 0 : e._t) && 'and' === e.value) {
		const e = matchInParens(t, n + 1);
		if (e) return {t: e.t, i: e.i}
	}
};
const matchNot = (t, n = 0) => {
	const e = t.at(n);
	if ('ident' === (null == e ? void 0 : e._t) && 'not' === e.value) {
		const e = matchInParens(t, n + 1);
		if (e) return {t: e.t, i: e.i}
	}
};
const matchCondition = (t, n = 0) => {
	const e = matchNot(t, n);
	if (e)
		return {
			t: {_t: 'condition', op: 'not', nodes: [e.t], start: t[n].start, end: t[e.i - 1].end},
			i: e.i
		}
	{
		const e = matchInParens(t, n);
		if (e) {
			const i = matchAnd(t, e.i);
			if (i) {
				const a = [i.t];
				let o = i.i,
					r = matchAnd(t, i.i);
				for (; r; ) a.push(r.t), (o = r.i), (r = matchAnd(t, r.i));
				return {
					t: {_t: 'condition', op: 'and', nodes: [e.t, ...a], start: t[n].start, end: t[o - 1].end},
					i: o
				}
			}
			const a = matchOr(t, e.i);
			if (a) {
				const i = [a.t];
				let o = a.i,
					r = matchOr(t, a.i);
				for (; r; ) i.push(r.t), (o = r.i), (r = matchOr(t, r.i));
				return {
					t: {_t: 'condition', op: 'or', nodes: [e.t, ...i], start: t[n].start, end: t[o - 1].end},
					i: o
				}
			}
			return {
				t: {_t: 'condition', op: 'and', nodes: [e.t], start: t[n].start, end: t[e.i - 1].end},
				i: e.i
			}
		}
	}
};
const matchConditionWithoutOr = (t, n = 0) => {
	const e = matchNot(t, n);
	if (e)
		return {
			t: {_t: 'condition', op: 'not', nodes: [e.t], start: t[n].start, end: t[e.i - 1].end},
			i: e.i
		}
	{
		const e = matchInParens(t, n);
		if (e) {
			const i = matchAnd(t, e.i);
			if (i) {
				const a = [i.t];
				let o = i.i,
					r = matchAnd(t, i.i);
				for (; r; ) a.push(r.t), (o = r.i), (r = matchAnd(t, r.i));
				return {
					t: {_t: 'condition', op: 'and', nodes: [e.t, ...a], start: t[n].start, end: t[o - 1].end},
					i: o
				}
			}
			return {
				t: {_t: 'condition', op: 'and', nodes: [e.t], start: t[n].start, end: t[e.i - 1].end},
				i: e.i
			}
		}
	}
};
const matchQuery = t => {
	const n = matchCondition(t, 0);
	if (n) return {t: {_t: 'query', condition: n.t, start: 0, end: t[n.i - 1].end}, i: n.i}
	{
		const n = t.at(0);
		if ('ident' === (null == n ? void 0 : n._t)) {
			if ('not' === n.value || 'only' === n.value) {
				const e = t.at(1);
				if ('ident' === (null == e ? void 0 : e._t)) {
					const i = t.at(2);
					if ('ident' === (null == i ? void 0 : i._t) && 'and' === i.value) {
						const i = matchConditionWithoutOr(t, 3);
						if (i)
							return {
								t: {
									_t: 'query',
									condition: i.t,
									type: e.value,
									prefix: n.value,
									start: 0,
									end: t[i.i - 1].end
								},
								i: i.i
							}
					}
					return {t: {_t: 'query', type: e.value, prefix: n.value, start: 0, end: e.end}, i: 2}
				}
			}
			const e = t.at(1);
			if ('ident' === (null == e ? void 0 : e._t) && 'and' === e.value) {
				const e = matchConditionWithoutOr(t, 2);
				if (e)
					return {
						t: {_t: 'query', condition: e.t, type: n.value, start: 0, end: t[e.i - 1].end},
						i: e.i
					}
			}
			return {t: {_t: 'query', type: n.value, start: 0, end: n.end}, i: 1}
		}
	}
};
const matchQueryList = t => {
	const n = splitMediaQueryList(t);
	if (1 === n.length && 0 === n[0].length)
		return {_t: 'query-list', nodes: [{_t: 'query', type: 'all', start: 0, end: 0}]}
	{
		const t = [];
		for (const e of n) {
			const n = matchQuery(e);
			n && n.i === e.length ? t.push(n.t) : t.push(void 0);
		}
		return {_t: 'query-list', nodes: t}
	}
};
const splitMediaQueryList = t => {
	const n = [[]],
		e = [];
	for (const i of t)
		if ('comma' === i._t && 0 === e.length) n.push([]);
		else {
			switch (i._t) {
				case 'function':
				case '(':
					e.push(')');
					break
				case '[':
					e.push(']');
					break
				case '{':
					e.push('}');
					break
				case ')':
				case ']':
				case '}':
					e.at(-1) === i._t && e.pop();
					break
			}
			n[n.length - 1].push(i);
		}
	return n
};

const generateQueryList = e =>
	e.nodes.map(e => (e ? generateQuery(e) : 'not all')).join(', ');
const generateQuery = e => {
	var t;
	let n = '';
	e.prefix && (n += e.prefix + ' ');
	return (
		(void 0 !== e.prefix || !e.condition || void 0 !== e.type) &&
			((n += null !== (t = e.type) && void 0 !== t ? t : 'all'), e.condition && (n += ' and')),
		e.condition && ('' !== n && (n += ' '), (n += generateCondition(e.condition))),
		n
	)
};
const generateInParens = e =>
	'condition' === e.node._t
		? '(' + generateCondition(e.node) + ')'
		: 'feature' === e.node._t
			? generateFeature(e.node)
			: '(general enclosed)';
const generateCondition = e => {
	var t;
	return 'not' === e.op
		? 'not ' + generateInParens(e.nodes[0])
		: (null !== (t = e.nodes) && void 0 !== t ? t : [])
				.map(e => `${generateInParens(e)}`)
				.join(` ${e.op} `)
};
const generateFeature = e => {
	let t = '(';
	return (
		'boolean' === e.context
			? (t += generateFeatureBoolean(e))
			: 'value' === e.context
				? (t += generateFeatureValue(e))
				: (t += generateFeatureRange(e)),
		(t += ')'),
		t
	)
};
const generateFeatureBoolean = e => e.feature;
const generateFeatureValue = e => e.feature + ': ' + generateValue(e.value);
const generateFeatureRange = e =>
	1 === e.ops ? generateFeatureSingleRange(e) : generateFeatureDoubleRange(e);
const generateFeatureSingleRange = e => `${e.feature} ${e.op} ${generateValue(e.value)}`;
const generateFeatureDoubleRange = e =>
	`${generateValue(e.minValue)} ${e.minOp} ${e.feature} ${e.maxOp} ${generateValue(e.maxValue)}`;
const generateValue = e =>
	'dimension' === e._t
		? generateDimension(e)
		: 'ident' === e._t
			? generateIdent(e)
			: 'ratio' === e._t
				? generateRatio(e)
				: generateNumber(e);
const generateRatio = e => `${e.left}/${e.right}`;
const generateNumber = e => `${e.value}`;
const generateDimension = e => `${e.value}${e.unit}`;
const generateIdent = e => e.value;

const isParserError = r => 'object' == typeof r && null !== r && '_errid' in r;

let e$2;
const readCodepoints = s => {
	const t = (() => {
			let s;
			return e$2 ? (s = e$2) : ((s = new TextEncoder()), (e$2 = s)), s
		})().encode(s),
		r = [],
		a = t.length;
	for (let e = 0; e < a; e += 1) {
		const s = t.at(e);
		if (s < 128)
			switch (s) {
				case 0:
					r.push(65533);
					break
				case 12:
					r.push(10);
					break
				case 13:
					r.push(10), 10 === t.at(e + 1) && (e += 1);
					break
				default:
					r.push(s);
			}
		else
			s < 224
				? r.push(((s << 59) >>> 53) | ((t[++e] << 58) >>> 58))
				: s < 240
					? r.push(((s << 60) >>> 48) | ((t[++e] << 58) >>> 52) | ((t[++e] << 58) >>> 58))
					: r.push(
							((s << 61) >>> 43) |
								((t[++e] << 58) >>> 46) |
								((t[++e] << 58) >>> 52) |
								((t[++e] << 58) >>> 58)
						);
	}
	return r
};

const convertToParserTokens = e => {
	const r = [];
	let t = !1;
	for (const s of e)
		switch (s._t) {
			case '{':
				return {_errid: 'NO_LCURLY', start: s.start, end: s.end}
			case 'semicolon':
				return {_errid: 'NO_SEMICOLON', start: s.start, end: s.end}
			case 'whitespace':
				t = !0;
				break
			case 'EOF':
				break
			default:
				r.push({...s, isAfterSpace: t}), (t = !1);
		}
	return r
};

const t$2 = 10,
	e$1 = 32,
	n$1 = 45,
	s$1 = 48,
	u$1 = 57,
	r$1 = 65,
	o$1 = 92,
	l$1 = 97,
	i$1 = 122,
	a$1 = 128;
const codepointsToTokens = (f, c = 0) => {
	const d = [];
	for (; c < f.length; c += 1) {
		const h = f.at(c),
			p = c;
		if (47 === h && 42 === f.at(c + 1)) {
			c += 2;
			for (let t = f.at(c); void 0 !== t; t = f.at(++c))
				if (42 === t && 47 === f.at(c + 1)) {
					c += 1;
					break
				}
		} else if (9 === h || h === e$1 || h === t$2) {
			let n = f.at(++c);
			for (; 9 === n || n === e$1 || n === t$2; ) n = f.at(++c);
			c -= 1;
			const s = d.at(-1);
			'whitespace' === (null == s ? void 0 : s._t)
				? (d.pop(), d.push({_t: 'whitespace', start: s.start, end: c}))
				: d.push({_t: 'whitespace', start: p, end: c});
		} else if (34 === h) {
			const t = consumeString(f, c);
			if (null === t) return {_errid: 'INVALID_STRING', start: c, end: c}
			const [e, n] = t
			;(c = e), d.push({_t: 'string', value: n, start: p, end: c});
		} else if (35 === h) {
			if (c + 1 < f.length) {
				const e = f.at(c + 1);
				if (
					95 === e ||
					(e >= r$1 && e <= 90) ||
					(e >= l$1 && e <= i$1) ||
					e >= a$1 ||
					(e >= s$1 && e <= u$1) ||
					(e === o$1 && c + 2 < f.length && f.at(c + 2) !== t$2)
				) {
					const t = wouldStartIdentifier(f, c + 1) ? 'id' : 'unrestricted',
						e = consumeIdentUnsafe(f, c + 1);
					if (null !== e) {
						const [n, s] = e
						;(c = n), d.push({_t: 'hash', value: s.toLowerCase(), flag: t, start: p, end: c});
						continue
					}
				}
			}
			d.push({_t: 'delim', value: h, start: p, end: c});
		} else if (39 === h) {
			const t = consumeString(f, c);
			if (null === t) return {_errid: 'INVALID_STRING', start: c, end: c}
			const [e, n] = t
			;(c = e), d.push({_t: 'string', value: n, start: p, end: c});
		} else if (40 === h) d.push({_t: '(', start: p, end: c});
		else if (41 === h) d.push({_t: ')', start: p, end: c});
		else if (43 === h) {
			const t = consumeNumeric(f, c);
			if (null === t) d.push({_t: 'delim', value: h, start: p, end: c});
			else {
				const [e, n] = t
				;(c = e),
					'dimension' === n[0]
						? d.push({
								_t: 'dimension',
								value: n[1],
								unit: n[2].toLowerCase(),
								flag: 'number',
								start: p,
								end: c
							})
						: 'number' === n[0]
							? d.push({_t: n[0], value: n[1], flag: n[2], start: p, end: c})
							: d.push({_t: n[0], value: n[1], flag: 'number', start: p, end: c});
			}
		} else if (44 === h) d.push({_t: 'comma', start: p, end: c});
		else if (h === n$1) {
			const t = consumeNumeric(f, c);
			if (null !== t) {
				const [e, n] = t
				;(c = e),
					'dimension' === n[0]
						? d.push({
								_t: 'dimension',
								value: n[1],
								unit: n[2].toLowerCase(),
								flag: 'number',
								start: p,
								end: c
							})
						: 'number' === n[0]
							? d.push({_t: n[0], value: n[1], flag: n[2], start: p, end: c})
							: d.push({_t: n[0], value: n[1], flag: 'number', start: p, end: c});
				continue
			}
			if (c + 2 < f.length) {
				const t = f.at(c + 1),
					e = f.at(c + 2);
				if (t === n$1 && 62 === e) {
					;(c += 2), d.push({_t: 'CDC', start: p, end: c});
					continue
				}
			}
			const e = consumeIdentLike(f, c);
			if (null !== e) {
				const [t, n, s] = e
				;(c = t), d.push({_t: s, value: n, start: p, end: c});
				continue
			}
			d.push({_t: 'delim', value: h, start: p, end: c});
		} else if (46 === h) {
			const t = consumeNumeric(f, c);
			if (null !== t) {
				const [e, n] = t
				;(c = e),
					'dimension' === n[0]
						? d.push({
								_t: 'dimension',
								value: n[1],
								unit: n[2].toLowerCase(),
								flag: 'number',
								start: p,
								end: c
							})
						: 'number' === n[0]
							? d.push({_t: n[0], value: n[1], flag: n[2], start: p, end: c})
							: d.push({_t: n[0], value: n[1], flag: 'number', start: p, end: c});
				continue
			}
			d.push({_t: 'delim', value: h, start: p, end: c});
		} else if (58 === h) d.push({_t: 'colon', start: p, end: c});
		else if (59 === h) d.push({_t: 'semicolon', start: p, end: c});
		else if (60 === h) {
			if (c + 3 < f.length) {
				const t = f.at(c + 1),
					e = f.at(c + 2),
					s = f.at(c + 3);
				if (33 === t && e === n$1 && s === n$1) {
					;(c += 3), d.push({_t: 'CDO', start: p, end: c});
					continue
				}
			}
			d.push({_t: 'delim', value: h, start: p, end: c});
		} else if (64 === h) {
			const t = consumeIdent(f, c + 1);
			if (null !== t) {
				const [e, n] = t
				;(c = e), d.push({_t: 'at-keyword', value: n.toLowerCase(), start: p, end: c});
				continue
			}
			d.push({_t: 'delim', value: h, start: p, end: c});
		} else if (91 === h) d.push({_t: '[', start: p, end: c});
		else if (93 === h) d.push({_t: ']', start: p, end: c});
		else if (123 === h) d.push({_t: '{', start: p, end: c});
		else if (125 === h) d.push({_t: '}', start: p, end: c});
		else if (h >= s$1 && h <= u$1) {
			const t = consumeNumeric(f, c),
				[e, n] = t
			;(c = e),
				'dimension' === n[0]
					? d.push({
							_t: 'dimension',
							value: n[1],
							unit: n[2].toLowerCase(),
							flag: 'number',
							start: p,
							end: c
						})
					: 'number' === n[0]
						? d.push({_t: n[0], value: n[1], flag: n[2], start: p, end: c})
						: d.push({_t: n[0], value: n[1], flag: 'number', start: p, end: c});
		} else if (95 === h || (h >= r$1 && h <= 90) || (h >= l$1 && h <= i$1) || h >= a$1 || h === o$1) {
			const t = consumeIdentLike(f, c);
			if (null === t) d.push({_t: 'delim', value: h, start: p, end: c});
			else {
				const [e, n, s] = t
				;(c = e), d.push({_t: s, value: n, start: p, end: c});
			}
		} else d.push({_t: 'delim', value: h, start: p, end: c});
	}
	return d.push({_t: 'EOF', start: c, end: c}), d
};
const consumeString = (e, n) => {
	if (e.length <= n + 1) return null
	const s = e.at(n),
		u = [];
	for (let r = n + 1; r < e.length; r += 1) {
		const n = e.at(r);
		if (n === s) return [r, String.fromCodePoint(...u)]
		if (n === o$1) {
			const t = consumeEscape(e, r);
			if (null === t) return null
			const [n, s] = t;
			u.push(s), (r = n);
		} else {
			if (n === t$2) return null
			u.push(n);
		}
	}
	return null
};
const wouldStartIdentifier = (e, s) => {
	const u = e.at(s);
	if (void 0 === u) return !1
	if (u === n$1) {
		const u = e.at(s + 1);
		if (void 0 === u) return !1
		if (u === n$1 || 95 === u || (u >= r$1 && u <= 90) || (u >= l$1 && u <= i$1) || u >= a$1) return !0
		if (u === o$1) {
			if (e.length <= s + 2) return !1
			return e.at(s + 2) !== t$2
		}
		return !1
	}
	if (95 === u || (u >= r$1 && u <= 90) || (u >= l$1 && u <= i$1) || u >= a$1) return !0
	if (u === o$1) {
		if (e.length <= s + 1) return !1
		return e.at(s + 1) !== t$2
	}
	return !1
};
const consumeEscape = (n, i) => {
	if (n.length <= i + 1) return null
	if (n.at(i) !== o$1) return null
	const a = n.at(i + 1);
	if (a === t$2) return null
	if ((a >= s$1 && a <= u$1) || (a >= r$1 && a <= 70) || (a >= l$1 && a <= 102)) {
		const o = [a],
			f = Math.min(i + 7, n.length);
		let c = i + 2;
		for (; c < f; c += 1) {
			const t = n.at(c);
			if (!((t >= s$1 && t <= u$1) || (t >= r$1 && t <= 70) || (t >= l$1 && t <= 102))) break
			o.push(t);
		}
		if (c < n.length) {
			const s = n.at(c)
			;(9 !== s && s !== e$1 && s !== t$2) || (c += 1);
		}
		return [c - 1, Number.parseInt(String.fromCodePoint(...o), 16)]
	}
	return [i + 1, a]
};
const consumeNumeric = (t, e) => {
	const n = consumeNumber(t, e);
	if (null === n) return null
	const [s, u, r] = n,
		o = consumeIdent(t, s + 1);
	if (null !== o) {
		const [t, e] = o;
		return [t, ['dimension', u, e]]
	}
	return s + 1 < t.length && 37 === t.at(s + 1) ? [s + 1, ['percentage', u]] : [s, ['number', u, r]]
};
const consumeNumber = (t, e) => {
	const r = t.at(e);
	if (void 0 === r) return null
	let o = 'integer';
	const l = [];
	for ((43 !== r && r !== n$1) || ((e += 1), r === n$1 && l.push(n$1)); e < t.length; ) {
		const n = t.at(e);
		if (!(n >= s$1 && n <= u$1)) break
		l.push(n), (e += 1);
	}
	if (e + 1 < t.length) {
		const n = t.at(e),
			r = t.at(e + 1);
		if (46 === n && r >= s$1 && r <= u$1)
			for (l.push(n, r), o = 'number', e += 2; e < t.length; ) {
				const n = t.at(e);
				if (!(n >= s$1 && n <= u$1)) break
				l.push(n), (e += 1);
			}
	}
	if (e + 1 < t.length) {
		const r = t.at(e),
			i = t.at(e + 1),
			a = t.at(e + 2);
		if (69 === r || 101 === r) {
			let r = !1;
			if (
				(i >= s$1 && i <= u$1
					? (l.push(69, i), (e += 2), (r = !0))
					: (i === n$1 || 43 === i) &&
						void 0 !== a &&
						a >= s$1 &&
						a <= u$1 &&
						(l.push(69), i === n$1 && l.push(n$1), l.push(a), (e += 3), (r = !0)),
				r)
			)
				for (o = 'number'; e < t.length; ) {
					const n = t.at(e);
					if (!(n >= s$1 && n <= u$1)) break
					l.push(n), (e += 1);
				}
		}
	}
	const i = String.fromCodePoint(...l);
	let a = 'number' === o ? Number.parseFloat(i) : Number.parseInt(i);
	return 0 === a && (a = 0), Number.isNaN(a) ? null : [e - 1, a, o]
};
const consumeIdentUnsafe = (t, e) => {
	if (t.length <= e) return null
	const o = [];
	for (let f = t.at(e); e < t.length; f = t.at(++e)) {
		if (
			!(
				f === n$1 ||
				95 === f ||
				(f >= r$1 && f <= 90) ||
				(f >= l$1 && f <= i$1) ||
				f >= a$1 ||
				(f >= s$1 && f <= u$1)
			)
		) {
			{
				const n = consumeEscape(t, e);
				if (null !== n) {
					const [t, s] = n;
					o.push(s), (e = t);
					continue
				}
			}
			break
		}
		o.push(f);
	}
	return 0 === e ? null : [e - 1, String.fromCodePoint(...o)]
};
const consumeIdent = (t, e) => (wouldStartIdentifier(t, e) ? consumeIdentUnsafe(t, e) : null);
const consumeUrl = (n, s) => {
	let u = n.at(s);
	for (; 9 === u || u === e$1 || u === t$2; ) u = n.at(++s);
	const r = [];
	let l = !1;
	for (; s < n.length; ) {
		if (41 === u) return [s, String.fromCodePoint(...r)]
		if (34 === u || 39 === u || 40 === u) return null
		if (9 === u || u === e$1 || u === t$2) !l && r.length > 0 && (l = !0);
		else if (u === o$1) {
			const t = consumeEscape(n, s);
			if (null === t || l) return null
			const [e, u] = t;
			r.push(u), (s = e);
		} else {
			if (l) return null
			r.push(u);
		}
		u = n.at(++s);
	}
	return null
};
const consumeIdentLike = (n, s) => {
	const u = consumeIdent(n, s);
	if (null === u) return null
	const [r, o] = u;
	if ('url' === o.toLowerCase()) {
		if (n.length > r + 1) {
			if (40 === n.at(r + 1)) {
				for (let s = 2; r + s < n.length; s += 1) {
					const u = n.at(r + s);
					if (34 === u || 39 === u) return [r + 1, o.toLowerCase(), 'function']
					if (9 !== u && u !== e$1 && u !== t$2) {
						const t = consumeUrl(n, r + s);
						if (null === t) return null
						const [e, u] = t;
						return [e, u, 'url']
					}
				}
				return [r + 1, o.toLowerCase(), 'function']
			}
		}
	} else if (n.length > r + 1) {
		if (40 === n.at(r + 1)) return [r + 1, o.toLowerCase(), 'function']
	}
	return [r, o.toLowerCase(), 'ident']
};

const lexer = m => {
	const e = codepointsToTokens(readCodepoints(m));
	return isParserError(e) ? e : convertToParserTokens(e)
};

/**! media-query-parser | Tom Golden <oss@tom.bio> (https://tom.bio) | @license MIT  */
/*! v3.0.2 */
const parseMediaQueryList = t => {
	const r = lexer(t);
	return isParserError(r) ? r : matchQueryList(r)
};
const parseMediaQuery = t => {
	var r, n, o, i;
	const s = lexer(t);
	if (isParserError(s)) return s
	{
		const t = matchQuery(s);
		return t && t.i === s.length
			? t.t
			: {
					_errid: 'INVALID_QUERY',
					start:
						null !== (n = null === (r = s.at(0)) || void 0 === r ? void 0 : r.start) && void 0 !== n
							? n
							: 0,
					end:
						null !== (i = null === (o = s.at(-1)) || void 0 === o ? void 0 : o.end) && void 0 !== i
							? i
							: 0
				}
	}
};
const parseMediaCondition = r => {
	var e, n, o, i;
	const s = lexer(r);
	if (isParserError(s)) return s
	{
		const r = matchCondition(s);
		return r && r.i === s.length
			? r.t
			: {
					_errid: 'INVALID_CONDITION',
					start:
						null !== (n = null === (e = s.at(0)) || void 0 === e ? void 0 : e.start) && void 0 !== n
							? n
							: 0,
					end:
						null !== (i = null === (o = s.at(-1)) || void 0 === o ? void 0 : o.end) && void 0 !== i
							? i
							: 0
				}
	}
};
const parseMediaFeature = t => {
	var e, n, o, i;
	const s = lexer(t);
	if (isParserError(s)) return s
	{
		const t = matchFeature(s);
		return t && t.i === s.length
			? t.t
			: {
					_errid: 'INVALID_FEATURE',
					start:
						null !== (n = null === (e = s.at(0)) || void 0 === e ? void 0 : e.start) && void 0 !== n
							? n
							: 0,
					end:
						null !== (i = null === (o = s.at(-1)) || void 0 === o ? void 0 : o.end) && void 0 !== i
							? i
							: 0
				}
	}
};
const stringify = t => {
	switch (t._t) {
		case 'query-list':
			return generateQueryList(t)
		case 'query':
			return generateQuery(t)
		case 'condition':
			return generateCondition(t)
		case 'feature':
			return generateFeature(t)
		default:
			return generateValue(t)
	}
};

const isValueInteger = t => 'number' === t._t && 'integer' === t.flag;
const isValueLength = t =>
	('dimension' === t._t && r(t.unit)) ||
	('number' === t._t && 'integer' === t.flag && 0 === t.value);
const isValueResolution = t => 'dimension' === t._t && o(t.unit);
const isValueRatio = t => 'ratio' === t._t || (isValueInteger(t) && t.value >= 0);
const t$1 = new Set(['cm', 'mm', 'q', 'in', 'pc', 'pt', 'px']),
	e = e => t$1.has(e.unit),
	n = new Set([
		...t$1,
		'em',
		'ex',
		'cap',
		'ch',
		'ic',
		'rem',
		'lh',
		'rlh',
		'vw',
		'vh',
		'vi',
		'vb',
		'vmin',
		'vmax',
		'svw',
		'svh',
		'svi',
		'svb',
		'svmin',
		'svmax',
		'lvw',
		'lvh',
		'lvi',
		'lvb',
		'lvmin',
		'lvmax',
		'dvw',
		'dvh',
		'dvi',
		'dvb',
		'dvmin',
		'dvmax',
		'cqw',
		'cqh',
		'cqi',
		'cqb',
		'cqmin',
		'cqmax'
	]),
	r = t => n.has(t);
const compareLength = (t, n) => {
	const r =
			'number' === t._t ? {_t: 'dimension', value: 0, unit: 'px', start: t.start, end: n.end} : t,
		i = 'number' === n._t ? {_t: 'dimension', value: 0, unit: 'px', start: t.start, end: n.end} : n;
	if (e(r)) {
		const t = u(r);
		if (e(i)) {
			const e = u(i);
			return t === e ? 'eq' : t > e ? 'gt' : 'lt'
		}
		return 0 === t && 0 === i.value ? 'eq' : 'unknown'
	}
	if (e(i)) {
		const t = compareLength(i, r);
		return 'lt' === t ? 'gt' : 'gt' === t ? 'lt' : t
	}
	return 0 === r.value && 0 === i.value ? 'eq' : 'unknown'
};
const i = new Map([
		['cm', 96 / 2.54],
		['mm', 96 / 25.4],
		['q', 96 / 101.6],
		['in', 96],
		['pc', 16],
		['pt', 96 / 72]
	]),
	u = t => {
		var e;
		return t.value * (null !== (e = i.get(t.unit)) && void 0 !== e ? e : 1)
	};
const compareRatio = (t, e) => {
	const n = 'number' === t._t ? t.value : t.left,
		r = 'number' === t._t ? 1 : t.right,
		i = 'number' === e._t ? e.value : e.left,
		u = 'number' === e._t ? 1 : e.right;
	if (0 === n && 0 === r) return 0 === i && 0 === u ? 'eq' : 'incomparable'
	if (0 === i && 0 === u) return 'incomparable'
	if (0 === n && 0 === i) return 'eq'
	if (0 === r && 0 === u) return 'eq'
	if (0 !== n && 0 !== i && 0 !== r && 0 !== u && n * u == i * r) return 'eq'
	const a = n / r,
		o = i / u;
	return a > o ? 'gt' : a < o ? 'lt' : 'eq'
};
const a = new Set(['dpi', 'dpcm', 'dppx', 'x']),
	o = t => a.has(t);
const compareResolution = (t, e) => {
	const n = l(t),
		r = l(e);
	return n === r ? 'eq' : n > r ? 'gt' : 'lt'
};
const s = new Map([
		['dpi', 96],
		['dpcm', 96 / 2.54],
		['dppx', 1]
	]),
	l = t => {
		var e;
		return t.value * (null !== (e = s.get(t.unit)) && void 0 !== e ? e : 1)
	};

const solveMediaFeature = (n, r) => {
	const u = 'string' == typeof n ? parseMediaFeature(n) : n;
	return isParserError(u) ? 'false' : solveMediaFeature_(u, createSolverConfig(r))
};
const solveMediaFeature_ = (e, a) => {
	const t = e.feature.startsWith('min-'),
		c = e.feature.startsWith('max-');
	if ((t || c) && 'value' === e.context && 'ident' !== e.value._t)
		return solveMediaFeature_(
			{
				_t: 'feature',
				context: 'range',
				ops: 1,
				feature: e.feature.slice(4),
				op: t ? '>=' : '<=',
				value: e.value,
				start: e.start,
				end: e.end
			},
			a
		)
	{
		const t = a.features.get(e.feature);
		if (t) {
			if ('boolean' === e.context) {
				return ('discrete' === t.type && (t.values.has('none') || t.values.has(0))) ||
					('range' === t.type && ('ratio' === t.valueType ? t.canNumeratorBeZero : t.canBeZero))
					? a.solveUnknownFeature(e)
					: 'true'
			}
			if ('value' === e.context) {
				if ('discrete' === t.type) {
					let n;
					if ('ident' === e.value._t) n = e.value.value;
					else {
						if ('number' !== e.value._t || 'integer' !== e.value.flag) return 'false'
						n = e.value.value;
					}
					return t.values.has(n) ? a.solveUnknownFeature(e) : 'false'
				}
				if ('integer' === t.valueType) {
					if (isValueInteger(e.value)) {
						return (e.value.value < 0 && !t.canBeNegative) || (0 === e.value.value && !t.canBeZero)
							? 'false'
							: a.solveUnknownFeature(e)
					}
					return 'false'
				}
				if ('length' === t.valueType) {
					if (isValueLength(e.value)) {
						const r = compareLength(e.value, {_t: 'number', value: 0, flag: 'integer', start: 0, end: 0});
						return ('lt' === r && !t.canBeNegative) || ('eq' === r && !t.canBeZero)
							? 'false'
							: a.solveUnknownFeature(e)
					}
					return 'false'
				}
				if ('ratio' === t.valueType) {
					if (isValueRatio(e.value)) {
						return 'eq' ===
							compareRatio(e.value, {_t: 'number', value: 0, flag: 'integer', start: 0, end: 0}) &&
							!t.canNumeratorBeZero
							? 'false'
							: a.solveUnknownFeature(e)
					}
					return 'false'
				}
				if (isValueResolution(e.value)) {
					const n = compareResolution(e.value, {_t: 'dimension', value: 0, unit: 'x', start: 0, end: 0});
					return ('lt' === n && !t.canBeNegative) || ('eq' === n && !t.canBeZero)
						? 'false'
						: a.solveUnknownFeature(e)
				}
				return 'false'
			}
			if ('discrete' === t.type) return 'false'
			if (2 === e.ops)
				return solveMediaCondition_(
					{
						_t: 'condition',
						op: 'and',
						nodes: [
							{
								_t: 'in-parens',
								node: {
									_t: 'feature',
									context: 'range',
									ops: 1,
									feature: e.feature,
									op: '<' === e.minOp ? '>' : '>=',
									value: e.minValue,
									start: e.minValue.start,
									end: e.minValue.end
								}
							},
							{
								_t: 'in-parens',
								node: {
									_t: 'feature',
									context: 'range',
									ops: 1,
									feature: e.feature,
									op: e.maxOp,
									value: e.maxValue,
									start: e.maxValue.start,
									end: e.maxValue.end
								}
							}
						],
						start: e.start,
						end: e.end
					},
					a
				)
			if ('ratio' === t.valueType) {
				if (isValueRatio(e.value)) {
					const n = 'number' === e.value._t ? e.value.value : e.value.left,
						r = 'number' === e.value._t ? 1 : e.value.right;
					if (
						(0 === n &&
							0 !== r &&
							(('=' === e.op && !t.canNumeratorBeZero) ||
								('<=' === e.op && !t.canNumeratorBeZero) ||
								'<' === e.op)) ||
						(0 === n &&
							0 === r &&
							(!t.canNumeratorBeZero || !t.canDenominatorBeZero) &&
							('<' === e.op || '>' === e.op))
					)
						return 'false'
					return ('>=' === e.op && 0 === n && 0 !== r && !t.canDenominatorBeZero) ||
						('>' === e.op &&
							0 === n &&
							0 !== r &&
							!t.canNumeratorBeZero &&
							t.canDenominatorBeZero) ||
						('<=' === e.op &&
							0 !== n &&
							0 === r &&
							!(t.canNumeratorBeZero && t.canDenominatorBeZero)) ||
						('<' === e.op && 0 !== n && 0 === r && !t.canDenominatorBeZero)
						? 'true'
						: a.solveUnknownFeature(e)
				}
				return 'false'
			}
			if ('integer' === t.valueType) {
				if (isValueInteger(e.value)) {
					if (
						('=' === e.op && !t.canBeNegative && e.value.value < 0) ||
						('=' === e.op && !t.canBeZero && 0 === e.value.value) ||
						('<=' === e.op && !t.canBeNegative && e.value.value < 0) ||
						('<=' === e.op && !t.canBeNegative && !t.canBeZero && 0 === e.value.value) ||
						('<' === e.op && !t.canBeNegative && e.value.value <= 0) ||
						('<' === e.op && !t.canBeNegative && !t.canBeZero && 1 === e.value.value)
					)
						return 'false'
					return ('>=' === e.op && !t.canBeNegative && e.value.value <= 0) ||
						('>=' === e.op && !t.canBeNegative && !t.canBeZero && 1 === e.value.value) ||
						('>' === e.op && !t.canBeNegative && e.value.value < 0) ||
						('>' === e.op && !t.canBeNegative && !t.canBeZero && 0 === e.value.value)
						? 'true'
						: a.solveUnknownFeature(e)
				}
				return 'false'
			}
			if ('length' === t.valueType) {
				if (isValueLength(e.value)) {
					if (
						('=' === e.op && !t.canBeNegative && e.value.value < 0) ||
						('=' === e.op && !t.canBeZero && 0 === e.value.value) ||
						('<=' === e.op && !t.canBeNegative && e.value.value < 0) ||
						('<=' === e.op && !t.canBeNegative && !t.canBeZero && 0 === e.value.value) ||
						('<' === e.op && !t.canBeNegative && e.value.value <= 0)
					)
						return 'false'
					return ('>=' === e.op && !t.canBeNegative && e.value.value <= 0) ||
						('>' === e.op && !t.canBeNegative && e.value.value < 0) ||
						('>' === e.op && !t.canBeNegative && !t.canBeZero && 0 === e.value.value)
						? 'true'
						: a.solveUnknownFeature(e)
				}
				return 'false'
			}
			if (isValueResolution(e.value)) {
				if (
					('=' === e.op && !t.canBeNegative && e.value.value < 0) ||
					('=' === e.op && !t.canBeZero && 0 === e.value.value) ||
					('<=' === e.op && !t.canBeNegative && e.value.value < 0) ||
					('<=' === e.op && !t.canBeNegative && !t.canBeZero && 0 === e.value.value) ||
					('<' === e.op && !t.canBeNegative && e.value.value <= 0)
				)
					return 'false'
				return ('>=' === e.op && !t.canBeNegative && e.value.value <= 0) ||
					('>' === e.op && !t.canBeNegative && e.value.value < 0) ||
					('>' === e.op && !t.canBeNegative && !t.canBeZero && 0 === e.value.value)
					? 'true'
					: a.solveUnknownFeature(e)
			}
			return 'false'
		}
		return 'false'
	}
};

const solveMediaInParens = (r, s) => {
	let t;
	if ('string' == typeof r) {
		const n = parseMediaCondition('(' + r + ')');
		t = isParserError(n) ? n : n.nodes[0];
	} else t = r;
	return isParserError(t) ? 'false' : solveMediaInParens_(t, createSolverConfig(s))
};
const solveMediaInParens_ = (e, o) =>
	'condition' === e.node._t
		? solveMediaCondition_(e.node, o)
		: 'feature' === e.node._t
			? solveMediaFeature_(e.node, o)
			: o.solveGeneralEnclosed(e.node);

const solveMediaCondition = (s, n) => {
	const r = 'string' == typeof s ? parseMediaCondition(s) : s;
	return isParserError(r) ? 'false' : solveMediaCondition_(r, createSolverConfig(n))
};
const solveMediaCondition_ = (o, e) =>
	'and' === o.op
		? and(...o.nodes.map(o => solveMediaInParens_(o, e)))
		: 'or' === o.op
			? or(...o.nodes.map(o => solveMediaInParens_(o, e)))
			: not(solveMediaInParens_(o.nodes[0], e));

const solveMediaQuery = (o, t) => {
	const s = 'string' == typeof o ? parseMediaQuery(o) : o;
	return isParserError(s) ? 'false' : solveMediaQuery_(s, createSolverConfig(t))
};
const solveMediaQuery_ = (e, r) => {
	if ('true' === r.isLegacyBrowser && 'only' === e.prefix) return 'false'
	let i;
	i =
		void 0 === e.type || 'all' === e.type
			? 'true'
			: 'screen' === e.type
				? r.isMediaTypeScreen
				: 'print' === e.type
					? not(r.isMediaTypeScreen)
					: 'false';
	const n = void 0 === e.condition ? 'true' : solveMediaCondition_(e.condition, r),
		p = and(i, n);
	return 'not' === e.prefix ? not(p) : p
};

const not = e => ('true' === e ? 'false' : 'false' === e ? 'true' : 'unknown');
const and = (...e) =>
	e.reduce(
		(e, n) =>
			'false' === e || 'false' === n
				? 'false'
				: 'unknown' === e || 'unknown' === n
					? 'unknown'
					: 'true',
		'true'
	);
const or = (...e) =>
	e.reduce(
		(e, n) =>
			'true' === e || 'true' === n
				? 'true'
				: 'unknown' === e || 'unknown' === n
					? 'unknown'
					: 'false',
		'false'
	);
const DEFAULT_KNOWN_FEATURES = {
	'color-gamut': {type: 'discrete', values: ['srgb', 'p3', 'rec2020']},
	'display-mode': {type: 'discrete', values: ['fullscreen', 'standalone', 'minimal-ui', 'browser']},
	'dynamic-range': {type: 'discrete', values: ['standard', 'high']},
	'environment-blending': {type: 'discrete', values: ['opaque', 'additive', 'subtractive']},
	orientation: {type: 'discrete', values: ['portrait', 'landscape']},
	'prefers-color-scheme': {type: 'discrete', values: ['light', 'dark']},
	'prefers-contrast': {type: 'discrete', values: ['no-preference', 'less', 'more', 'custom']},
	'prefers-reduced-data': {type: 'discrete', values: ['no-preference', 'reduce']},
	'prefers-reduced-motion': {type: 'discrete', values: ['no-preference', 'reduce']},
	'prefers-reduced-transparency': {type: 'discrete', values: ['no-preference', 'reduce']},
	scan: {type: 'discrete', values: ['interlace', 'progressive']},
	'video-color-gamut': {type: 'discrete', values: ['srgb', 'p3', 'rec2020']},
	'video-dynamic-range': {type: 'discrete', values: ['standard', 'high']},
	'any-hover': {type: 'discrete', values: ['none', 'hover']},
	'any-pointer': {type: 'discrete', values: ['none', 'coarse', 'fine']},
	'forced-colors': {type: 'discrete', values: ['none', 'active']},
	hover: {type: 'discrete', values: ['none', 'hover']},
	'inverted-colors': {type: 'discrete', values: ['none', 'inverted']},
	'nav-controls': {type: 'discrete', values: ['none', 'back']},
	'overflow-block': {type: 'discrete', values: ['none', 'scroll', 'paged']},
	'overflow-inline': {type: 'discrete', values: ['none', 'scroll']},
	pointer: {type: 'discrete', values: ['none', 'coarse', 'fine']},
	update: {type: 'discrete', values: ['none', 'slow', 'fast']},
	scripting: {type: 'discrete', values: ['none', 'initial-only', 'enabled']},
	grid: {type: 'discrete', values: [0, 1]},
	resolution: {
		type: 'range',
		valueType: 'resolution',
		canBeZero: !0,
		canBeNegative: !1,
		extraValues: {infinite: Number.POSITIVE_INFINITY}
	},
	'device-height': {type: 'range', valueType: 'length', canBeZero: !0, canBeNegative: !1},
	'device-width': {type: 'range', valueType: 'length', canBeZero: !0, canBeNegative: !1},
	height: {type: 'range', valueType: 'length', canBeZero: !0, canBeNegative: !1},
	width: {type: 'range', valueType: 'length', canBeZero: !0, canBeNegative: !1},
	'device-aspect-ratio': {
		type: 'range',
		valueType: 'ratio',
		canNumeratorBeZero: !0,
		canDenominatorBeZero: !0
	},
	'aspect-ratio': {
		type: 'range',
		valueType: 'ratio',
		canNumeratorBeZero: !0,
		canDenominatorBeZero: !0
	},
	color: {type: 'range', valueType: 'integer', canBeZero: !0, canBeNegative: !1},
	'horizontal-viewport-segments': {
		type: 'range',
		valueType: 'integer',
		canBeZero: !0,
		canBeNegative: !1
	},
	'color-index': {type: 'range', valueType: 'integer', canBeZero: !0, canBeNegative: !1},
	monochrome: {type: 'range', valueType: 'integer', canBeZero: !0, canBeNegative: !1},
	'vertical-viewport-segments': {
		type: 'range',
		valueType: 'integer',
		canBeZero: !0,
		canBeNegative: !1
	}
};
const t = e => Object.entries(e);
const createSolverConfig = e => {
	var n, r, a, o, s, i;
	const l = new Map();
	for (const [a, o] of t({...DEFAULT_KNOWN_FEATURES, ...(null == e ? void 0 : e.features)}))
		'discrete' === o.type
			? l.set(a, {...o, values: new Set(null !== (n = o.values) && void 0 !== n ? n : [])})
			: l.set(a, {
					...o,
					extraValues: new Map(
						t(null !== (r = null == o ? void 0 : o.extraValues) && void 0 !== r ? r : {})
					)
				});
	return {
		solveUnknownFeature:
			null !== (a = null == e ? void 0 : e.solveUnknownFeature) && void 0 !== a
				? a
				: () => 'unknown',
		solveGeneralEnclosed:
			null !== (o = null == e ? void 0 : e.solveGeneralEnclosed) && void 0 !== o
				? o
				: () => 'unknown',
		isMediaTypeScreen:
			null !== (s = null == e ? void 0 : e.isMediaTypeScreen) && void 0 !== s ? s : 'unknown',
		isLegacyBrowser:
			null !== (i = null == e ? void 0 : e.isLegacyBrowser) && void 0 !== i ? i : 'unknown',
		features: l
	}
};
const solveMediaQueryList = (r, t) => {
	const a = 'string' == typeof r ? parseMediaQueryList(r) : r;
	return isParserError(a) ? 'false' : solveMediaQueryList_(a, createSolverConfig(t))
};
const solveMediaQueryList_ = (e, n) => {
	const t = e.nodes.map(e => (void 0 === e ? 'false' : solveMediaQuery_(e, n)));
	if (0 === t.length) return 'true'
	{
		let e = 'false';
		for (const n of t) {
			if ('true' === n) return 'true'
			'unknown' === n && (e = 'unknown');
		}
		return e
	}
};

/**! media-query-solver | Tom Golden <oss@tom.bio> (https://tom.bio) | @license MIT  */
/*! v0.1.3 */

/*
 * This file includes material copied from or derived from MapML.js
 * <https://github.com/Maps4HTML/MapML.js>.
 * Copyright 2015-2024 Canada Centre for Mapping and Earth Observation,
 * Natural Resources Canada, and the MapML.js contributors.
 * Licensed under the W3C Software and Document License
 * <http://www.w3.org/Consortium/Legal/2015/copyright-software-and-document>.
 * SPDX-License-Identifier: W3C-20150513
 *
 * Modified by Natural Resources Canada for @gcds-extensions/map.
 * See the NOTICE file in the root of this distribution for the full notice,
 * which must be retained in all copies and derivative works.
 */

const matchMedia = function (query) {
  // useful features for maps: prefers-color-scheme, prefers-lang, projection, zoom, extent
  const parsedQuery = parseMediaQueryList(query);

  // less obviously useful: aspect-ratio, orientation, (device) resolution, overflow-block, overflow-inline

  const map = this;
  const features = {
    'prefers-lang': {
      type: 'discrete',
      get values() {
        return [navigator.language.substring(0, 2)];
      }
    },
    'map-projection': {
      type: 'discrete',
      get values() {
        return [map.projection.toLowerCase()];
      }
    },
    'map-zoom': {
      type: 'range',
      valueType: 'integer',
      canBeNegative: false,
      canBeZero: true,
      get extraValues() {
        return {
          min: 0,
          max: map.zoom
        };
      }
    },
    'map-top-left-easting': {
      type: 'range',
      valueType: 'integer',
      canBeNegative: true,
      canBeZero: true,
      get values() {
        return [Math.trunc(map.extent.topLeft.pcrs.horizontal)];
      }
    },
    'map-top-left-northing': {
      type: 'range',
      valueType: 'integer',
      canBeNegative: true,
      canBeZero: true,
      get values() {
        return [Math.trunc(map.extent.topLeft.pcrs.vertical)];
      }
    },
    'map-bottom-right-easting': {
      type: 'range',
      valueType: 'integer',
      canBeNegative: true,
      canBeZero: true,
      get values() {
        return [Math.trunc(map.extent.bottomRight.pcrs.horizontal)];
      }
    },
    'map-bottom-right-northing': {
      type: 'range',
      valueType: 'integer',
      canBeNegative: true,
      canBeZero: true,
      get values() {
        return [Math.trunc(map.extent.bottomRight.pcrs.vertical)];
      }
    },
    'prefers-color-scheme': {
      type: 'discrete',
      get values() {
        return [
          window.matchMedia('(prefers-color-scheme: dark)').matches
            ? 'dark'
            : 'light'
        ];
      }
    },
    'prefers-map-content': {
      type: 'discrete',
      get values() {
        return M.options.contentPreference;
      }
    }
  };

  const solveUnknownFeature = (featureNode) => {
    let feature = featureNode.feature;
    let queryValue = featureNode.value.value;

    if (feature === 'prefers-lang') {
      return features['prefers-lang'].values.includes(queryValue).toString();
    } else if (
      feature === 'map-zoom' ||
      feature === 'map-top-left-easting' ||
      feature === 'map-top-left-northing' ||
      feature === 'map-bottom-right-easting' ||
      feature === 'map-bottom-right-northing'
    ) {
      return solveRangeFeature(featureNode);
    } else if (feature === 'map-projection') {
      return features['map-projection'].values
        .some((p) => p === queryValue)
        .toString();
    } else if (feature === 'prefers-color-scheme') {
      return features['prefers-color-scheme'].values
        .some((s) => s === queryValue)
        .toString();
    } else if (feature === 'prefers-map-content') {
      return features[feature].values
        .some((pref) => pref === queryValue)
        .toString();
    }
    return 'false';
  };
  let matches =
    solveMediaQueryList(parsedQuery, {
      features,
      solveUnknownFeature
    }) === 'true'
      ? true
      : false;

  function solveRangeFeature(featureNode) {
    const { context, feature, value, op } = featureNode;

    if (!feature.startsWith('map-')) {
      return 'unknown';
    }

    const currentValue = getMapFeatureValue(feature);

    if (currentValue === undefined) {
      return 'unknown';
    }

    if (context === 'value') {
      // Plain case: <mf-name>: <mf-value>
      // Example: (map-zoom: 15)
      return currentValue === value.value ? 'true' : 'false';
    }

    if (context === 'range') {
      // Range case: <mf-name> <mf-comparison> <mf-value>
      // Example: (0 <= map-zoom < 15)
      switch (op) {
        case '<':
          return currentValue < value.value ? 'true' : 'false';
        case '<=':
          return currentValue <= value.value ? 'true' : 'false';
        case '>':
          return currentValue > value.value ? 'true' : 'false';
        case '>=':
          return currentValue >= value.value ? 'true' : 'false';
        case '=':
          return currentValue === value.value ? 'true' : 'false';
        default:
          return 'unknown';
      }
    }

    return 'unknown'; // If the context is neither "value" nor "range"
  }

  function getMapFeatureValue(feature) {
    switch (feature) {
      case 'map-zoom':
        return map.zoom;
      case 'map-top-left-easting':
        return Math.trunc(map.extent.topLeft.pcrs.horizontal);
      case 'map-top-left-northing':
        return Math.trunc(map.extent.topLeft.pcrs.vertical);
      case 'map-bottom-right-easting':
        return Math.trunc(map.extent.bottomRight.pcrs.horizontal);
      case 'map-bottom-right-northing':
        return Math.trunc(map.extent.bottomRight.pcrs.vertical);
      default:
        return undefined; // Unsupported or unknown feature
    }
  }

  // Make mediaQueryList an EventTarget for dispatching events
  const mediaQueryList = Object.assign(new EventTarget(), {
    matches,
    media: query,
    listeners: [],
    // this is a client facing api
    addEventListener(event, listener) {
      if (event === 'change') {
        this.listeners.push(listener);

        // Start observing properties only if there is at least one listener
        if (this.listeners.length !== 0) {
          observeProperties();
        }
        EventTarget.prototype.addEventListener.call(this, event, listener);
      }
    },

    // this is a client facing api
    removeEventListener(event, listener) {
      if (event === 'change') {
        this.listeners = this.listeners.filter((l) => l !== listener);

        // Stop observing if there are no more listeners
        if (this.listeners.length === 0) {
          stopObserving();
        }
        EventTarget.prototype.removeEventListener.call(this, event, listener);
      }
    }
  });

  const observeProperties = () => {
    const notifyIfChanged = () => {
      const newMatches =
        solveMediaQueryList(parsedQuery, {
          features,
          solveUnknownFeature
        }) === 'true'
          ? true
          : false;
      if (newMatches !== mediaQueryList.matches) {
        mediaQueryList.matches = newMatches;

        // Dispatch a "change" event to notify listeners of the update
        mediaQueryList.dispatchEvent(new Event('change'));
      }
    };
    notifyIfChanged.bind(this);
    // Subscribe to internal events for changes in projection, zoom, and extent
    this.addEventListener('map-projectionchange', notifyIfChanged);
    this.addEventListener('map-moveend', notifyIfChanged);
    const colorSchemeQuery = window.matchMedia('(prefers-color-scheme: dark)');
    colorSchemeQuery.addEventListener('change', notifyIfChanged);

    // Stop observing function
    stopObserving = () => {
      this.removeEventListener('map-projectionchange', notifyIfChanged);
      this.removeEventListener('map-moveend', notifyIfChanged);
      colorSchemeQuery.removeEventListener('change', notifyIfChanged);
    };
  };

  let stopObserving; // Declare here so it can be assigned within observeProperties

  return mediaQueryList;
};

/*
 * This file includes material copied from or derived from MapML.js
 * <https://github.com/Maps4HTML/MapML.js>.
 * Copyright 2015-2024 Canada Centre for Mapping and Earth Observation,
 * Natural Resources Canada, and the MapML.js contributors.
 * Licensed under the W3C Software and Document License
 * <http://www.w3.org/Consortium/Legal/2015/copyright-software-and-document>.
 * SPDX-License-Identifier: W3C-20150513
 *
 * Modified by Natural Resources Canada for @gcds-extensions/map.
 * See the NOTICE file in the root of this distribution for the full notice,
 * which must be retained in all copies and derivative works.
 */

// Refactored LayerControl to remove global L dependency
var LayerControl = leafletSrcExports.Control.Layers.extend({
  options: {
    autoZIndex: false,
    sortLayers: true,
    sortFunction: function (layerA, layerB) {
      return layerA.options.zIndex < layerB.options.zIndex
        ? -1
        : layerA.options.zIndex > layerB.options.zIndex
        ? 1
        : 0;
    }
  },
  initialize: function (overlays, options) {
    leafletSrcExports.setOptions(this, options);

    // the _layers array contains objects like {layer: layer, name: "name", overlay: true}
    // the array index is the id of the layer returned by stamp(layer) which I guess is a unique hash
    this._layerControlInputs = [];
    this._layers = [];
    this._lastZIndex = 0;
    this._handlingClick = false;

    for (var i in overlays) {
      this._addLayer(overlays[i], i, true);
    }
  },
  onAdd: function () {
    this._initLayout();
    this._layersLink.title = this.options.mapEl.locale.btnLayers;
    this._container.dataset.testid = 'layer-control';
    // Leaflet's expand() fits the list to the map only as the control
    // opens; fit it again whenever the list's content or the map changes
    // size while it is open, e.g. when a layer's settings or legend opens.
    // A frame later, as fitting can itself resize what is observed (the
    // scrollbar narrows the list).
    this._fitObserver = new ResizeObserver(() => {
      cancelAnimationFrame(this._fitFrame);
      this._fitFrame = requestAnimationFrame(() => this._fitToMap());
    });
    this._fitObserver.observe(this._overlaysList);
    this._fitObserver.observe(this._map.getContainer());
    // Adding event on layer control button
    leafletSrcExports.DomEvent.on(
      this._container.getElementsByTagName('a')[0],
      'keydown',
      this._focusFirstLayer,
      this._container
    );
    // Suppress synthetic mouse events on touch-expand so the browser
    // can't retarget the ghost click to the settings gear button.
    leafletSrcExports.DomEvent.on(
      this._container.getElementsByTagName('a')[0],
      'touchend',
      this._expandOnTouch,
      this
    );
    // Collapse on any touch outside the control; movestart alone is
    // unreliable because a plain tap doesn't pan the map.
    this._outsideTouchHandler = (e) => {
      if (!this._container.contains(e.target)) {
        this._container._isExpanded = false;
        this.collapse(e);
      }
    };
    this._map
      .getContainer()
      .addEventListener('touchstart', this._outsideTouchHandler, {
        passive: true
      });
    leafletSrcExports.DomEvent.on(
      this._container,
      'contextmenu',
      this._preventDefaultContextMenu,
      this
    );
    this._update();
    if (this._layers.length < 1 && !this._map._showControls) {
      this._container.setAttribute('hidden', '');
    } else {
      this._map._showControls = true;
    }
    return this._container;
  },
  onRemove: function (map) {
    this._fitObserver.disconnect();
    cancelAnimationFrame(this._fitFrame);
    leafletSrcExports.DomEvent.off(
      this._container.getElementsByTagName('a')[0],
      'keydown',
      this._focusFirstLayer,
      this._container
    );
    leafletSrcExports.DomEvent.off(
      this._container.getElementsByTagName('a')[0],
      'touchend',
      this._expandOnTouch,
      this
    );
    if (this._outsideTouchHandler) {
      map
        .getContainer()
        .removeEventListener('touchstart', this._outsideTouchHandler);
      this._outsideTouchHandler = null;
    }
  },
  addOrUpdateOverlay: function (layer, name) {
    var alreadyThere = false;
    for (var i = 0; i < this._layers.length; i++) {
      if (this._layers[i].layer === layer) {
        alreadyThere = true;
        this._layers[i].name = name;
        // replace the controls with updated controls if necessary.
        break;
      }
    }
    if (!alreadyThere) {
      this.addOverlay(layer, name);
    }
    if (this._layers.length > 0) {
      this._container.removeAttribute('hidden');
      this._map._showControls = true;
    }
    return this._map ? this._update() : this;
  },
  removeLayer: function (layer) {
    leafletSrcExports.Control.Layers.prototype.removeLayer.call(this, layer);
    if (this._layers.length === 0) {
      this._container.setAttribute('hidden', '');
    }
  },

  _checkDisabledLayers: function () {},

  // focus the first layer in the layer control when enter is pressed
  _focusFirstLayer: function (e) {
    if (
      e.key === 'Enter' &&
      this.className ===
        'leaflet-control-layers leaflet-control leaflet-control-layers-expanded'
    ) {
      var elem =
        this.children[1].children[2].children[0].children[0].children[0]
          .children[0];
      if (elem) setTimeout(() => elem.focus(), 0);
    }
  },

  // imported from leaflet with slight modifications
  // for layerControl ordering based on zIndex
  _update: function () {
    if (!this._container) {
      return this;
    }

    leafletSrcExports.DomUtil.empty(this._baseLayersList);
    leafletSrcExports.DomUtil.empty(this._overlaysList);

    this._layerControlInputs = [];
    var baseLayersPresent,
      overlaysPresent,
      i,
      obj,
      baseLayersCount = 0;

    // <----------- MODIFICATION from the default _update method
    // sort the layercontrol layers object based on the zIndex
    // provided by MapLayer
    if (this.options.sortLayers) {
      this._layers.sort((a, b) =>
        this.options.sortFunction(a.layer, b.layer, a.name, b.name)
      );
    }

    for (i = 0; i < this._layers.length; i++) {
      obj = this._layers[i];
      this._addItem(obj);
      overlaysPresent = overlaysPresent || obj.overlay;
      baseLayersPresent = baseLayersPresent || !obj.overlay;
      baseLayersCount += !obj.overlay ? 1 : 0;
    }

    // Hide base layers section if there's only one layer.
    if (this.options.hideSingleBase) {
      baseLayersPresent = baseLayersPresent && baseLayersCount > 1;
      this._baseLayersList.style.display = baseLayersPresent ? '' : 'none';
    }

    this._separator.style.display =
      overlaysPresent && baseLayersPresent ? '' : 'none';

    return this;
  },

  _addItem: function (obj) {
    var layercontrols = obj.layer._layerEl._layerControlHTML;
    // the input is required by Leaflet...
    obj.input = layercontrols.querySelector(
      'input.leaflet-control-layers-selector'
    );

    this._layerControlInputs.push(obj.input);
    obj.input.layerId = leafletSrcExports.stamp(obj.layer);

    this._overlaysList.appendChild(layercontrols);
    return layercontrols;
  },

  // Leaflet's expand() sizing, for an open control: cap the list at the
  // map's height, less the control's offset and 50px, and let it scroll.
  // scrollHeight is the content's height whether the list is capped or not,
  // so unlike expand() this keeps the list's scroll position.
  _fitToMap: function () {
    if (
      !this._map ||
      !leafletSrcExports.DomUtil.hasClass(this._container, 'leaflet-control-layers-expanded')
    ) {
      return;
    }
    var section = this._section,
      acceptableHeight =
        this._map.getContainer().clientHeight -
        (this._container.offsetTop + 50);
    if (acceptableHeight < section.scrollHeight) {
      leafletSrcExports.DomUtil.addClass(section, 'leaflet-control-layers-scrollbar');
      section.style.height = acceptableHeight + 'px';
    } else {
      leafletSrcExports.DomUtil.removeClass(section, 'leaflet-control-layers-scrollbar');
      section.style.height = null;
    }
  },

  //overrides collapse and conditionally collapses the panel
  collapse: function (e) {
    // if layer control is not expanded, return
    if (!this._container.className.includes('expanded')) {
      return;
    }
    // return if layer contextmenu is still open
    if (
      !this._map.contextMenu._extentLayerMenu.hidden ||
      !this._map.contextMenu._layerMenu.hidden
    ) {
      return;
    }
    if (
      e.target.tagName === 'SELECT' ||
      (e.relatedTarget &&
        e.relatedTarget.parentElement &&
        (e.relatedTarget.className === 'mapml-contextmenu mapml-layer-menu' ||
          e.relatedTarget.parentElement.className ===
            'mapml-contextmenu mapml-layer-menu')) ||
      (this._map && this._map.contextMenu._layerMenu.style.display === 'block')
    )
      return this;

    leafletSrcExports.DomUtil.removeClass(this._container, 'leaflet-control-layers-expanded');
    if (e.originalEvent?.pointerType === 'touch') {
      this._container._isExpanded = false;
    }
    return this;
  },
  _expandOnTouch: function (e) {
    leafletSrcExports.DomEvent.preventDefault(e);
    this._container._isExpanded = true;
    this.expand();
  },
  _preventDefaultContextMenu: function (e) {
    let latlng = this._map.mouseEventToLatLng(e);
    let containerPoint = this._map.mouseEventToContainerPoint(e);
    e.preventDefault();
    // for touch devices, when the layer control is not expanded,
    // the layer context menu should not show on map
    if (!this._container._isExpanded && e.pointerType === 'touch') {
      this._container._isExpanded = true;
      return;
    }
    this._map.fire('contextmenu', {
      originalEvent: e,
      containerPoint: containerPoint,
      latlng: latlng
    });
  }
});
var layerControl = function (layers, options) {
  return new LayerControl(layers, options);
};

/*
 * This file includes material copied from or derived from MapML.js
 * <https://github.com/Maps4HTML/MapML.js>.
 * Copyright 2015-2024 Canada Centre for Mapping and Earth Observation,
 * Natural Resources Canada, and the MapML.js contributors.
 * Licensed under the W3C Software and Document License
 * <http://www.w3.org/Consortium/Legal/2015/copyright-software-and-document>.
 * SPDX-License-Identifier: W3C-20150513
 *
 * Modified by Natural Resources Canada for @gcds-extensions/map.
 * See the NOTICE file in the root of this distribution for the full notice,
 * which must be retained in all copies and derivative works.
 */

var ReloadButton = leafletSrcExports.Control.extend({
  options: {
    position: 'topleft'
  },
  _getLocale: function (map) {
    return map.options.mapEl && map.options.mapEl.locale
      ? map.options.mapEl.locale
      : M.options.locale;
  },
  onAdd: function (map) {
    let locale = this._getLocale(map);
    let container = leafletSrcExports.DomUtil.create('div', 'mapml-reload-button leaflet-bar');
    container.dataset.testid = 'reload-control';

    let link = leafletSrcExports.DomUtil.create('button', 'mapml-reload-button', container);
    link.innerHTML = "<span aria-hidden='true'>&#x021BA</span>";
    link.title = locale.cmReload;
    link.setAttribute('type', 'button');
    link.classList.add('mapml-button');
    link.setAttribute('aria-label', locale.cmReload);

    leafletSrcExports.DomEvent.disableClickPropagation(link);
    leafletSrcExports.DomEvent.on(link, 'click', leafletSrcExports.DomEvent.stop);
    leafletSrcExports.DomEvent.on(link, 'click', this._goReload, this);

    this._reloadButton = link;

    this._updateDisabled();
    map.on('moveend', this._updateDisabled, this);

    return container;
  },

  onRemove: function (map) {
    map.off('moveend', this._updateDisabled, this);
  },

  disable: function () {
    this._disabled = true;
    this._updateDisabled();
    return this;
  },

  enable: function () {
    this._disabled = false;
    this._updateDisabled();
    return this;
  },

  _goReload: function (e) {
    if (!this._disabled && this._map.options.mapEl._history.length > 1) {
      this._map.options.mapEl.reload();
    }
  },

  _updateDisabled: function () {
    setTimeout(() => {
      leafletSrcExports.DomUtil.removeClass(this._reloadButton, 'leaflet-disabled');
      this._reloadButton.setAttribute('aria-disabled', 'false');

      if (
        this._map &&
        (this._disabled || this._map.options.mapEl._history.length <= 1)
      ) {
        leafletSrcExports.DomUtil.addClass(this._reloadButton, 'leaflet-disabled');
        this._reloadButton.setAttribute('aria-disabled', 'true');
      }
    }, 0);
  }
});

var reloadButton = function (options) {
  return new ReloadButton(options);
};

/*
 * This file includes material copied from or derived from MapML.js
 * <https://github.com/Maps4HTML/MapML.js>.
 * Copyright 2015-2024 Canada Centre for Mapping and Earth Observation,
 * Natural Resources Canada, and the MapML.js contributors.
 * Licensed under the W3C Software and Document License
 * <http://www.w3.org/Consortium/Legal/2015/copyright-software-and-document>.
 * SPDX-License-Identifier: W3C-20150513
 *
 * Modified by Natural Resources Canada for @gcds-extensions/map.
 * See the NOTICE file in the root of this distribution for the full notice,
 * which must be retained in all copies and derivative works.
 */

var ScaleBar = leafletSrcExports.Control.Scale.extend({
  options: {
    maxWidth: 100,
    updateWhenIdle: true,
    position: 'bottomleft'
  },

  onAdd: function (map) {
    // create output tag for screenreader to read from
    let outputScale =
      "<output role='status' aria-live='polite' aria-atomic='true' class='mapml-screen-reader-output-scale'></output>";
    map._container.insertAdjacentHTML('beforeend', outputScale);

    // initialize _container
    this._container = leafletSrcExports.DomUtil.create('div', 'mapml-control-scale');
    this._container.dataset.testid = 'scale-control';
    let scaleControl = leafletSrcExports.Control.Scale.prototype.onAdd.call(this, map);
    this._container.appendChild(scaleControl);
    this._container.setAttribute('tabindex', 0);
    this._scaleControl = this;

    // run on load
    setTimeout(() => {
      this._updateOutput();
      this._focusOutput();
    }, 0);

    // update whenever map is zoomed or dragged
    map.on('zoomend moveend', this._updateOutput, this);

    // have screenreader read out everytime the map is focused
    this._map._container.addEventListener('focus', () => this._focusOutput());

    return this._container;
  },

  onRemove: function (map) {
    map.off('zoomend moveend', this._updateOutput, this);
  },

  getContainer: function () {
    return this._container;
  },

  _pixelsToDistance: function (px, units) {
    let dpi = window.devicePixelRatio * 96; // default dpi
    if (units === 'metric') {
      return (px / dpi) * 2.54; // inches to cm
    }
    return px / dpi;
  },

  _scaleLength: function (scale) {
    let scaleLength = scale.getAttribute('style');
    let finalLength = parseInt(scaleLength.match(/width:\s*(\d+)px/)[1]);

    return finalLength;
  },

  _focusOutput: function () {
    setTimeout(() => {
      let outputFocus = this._map._container.querySelector(
        '.mapml-screen-reader-output-scale'
      );
      outputFocus.textContent = '';
      setTimeout(() => {
        outputFocus.textContent = this._container.getAttribute('aria-label');
      }, 100);
    }, 0);
  },

  _updateOutput: function () {
    const locale = this._map.options.mapEl.locale;
    let output = '';
    let scaleLine = this._scaleControl
      .getContainer()
      .getElementsByClassName('leaflet-control-scale-line')[0];
    // Leaflet's scale text, such as "500 m", "2000 km", "500 ft" or "300 mi".
    const scaleText = scaleLine.textContent.trim().match(/^(\d+)\s*(\w+)$/);
    if (!scaleText) return;
    const [, ground, unit] = scaleText;
    const units = {
      m: locale.scaleMeters,
      km: locale.scaleKilometers,
      ft: locale.scaleFeet,
      mi: locale.scaleMiles
    };

    if (this.options.metric) {
      let distance = parseFloat(
        this._pixelsToDistance(this._scaleLength(scaleLine), 'metric').toFixed(
          1
        )
      );
      output = `${distance} ${locale.scaleCentimetersTo} ${ground} ${units[unit]}`;
    } else {
      let distance = parseFloat(
        this._pixelsToDistance(
          this._scaleLength(scaleLine),
          'imperial'
        ).toFixed(1)
      );
      output = `${distance} ${locale.scaleInchesTo} ${ground} ${units[unit]}`;
    }

    this._container.setAttribute('aria-label', output);
    this._map._container.querySelector(
      '.mapml-screen-reader-output-scale'
    ).textContent = output;
  }
});
var scaleBar = function (options) {
  return new ScaleBar(options);
};

/*! Version: 0.90.0
Copyright (c) 2016 Dominik Moritz */


/*!
Copyright (c) 2016 Dominik Moritz

This file is part of the leaflet locate control. It is licensed under the MIT license.
You can find the project at: https://github.com/domoritz/leaflet-locatecontrol
*/


const METERS_TO_FEET = 3.2808399;

/**
 * Add one or more CSS classes to an element.
 * @param {HTMLElement} el - The element to add classes to.
 * @param {string} names - Space-separated class names.
 */
function addClasses(el, names) {
  names.split(" ").forEach((className) => {
    el.classList.add(className);
  });
}

/**
 * Remove one or more CSS classes from an element.
 * @param {HTMLElement} el - The element to remove classes from.
 * @param {string} names - Space-separated class names.
 */
function removeClasses(el, names) {
  names.split(" ").forEach((className) => {
    el.classList.remove(className);
  });
}

/**
 * Create a DOM element with a class name and optionally append it to a parent.
 * @param {string} tag - The element tag name.
 * @param {string} [className] - Space-separated class names.
 * @param {HTMLElement} [parent] - Optional parent to append the element to.
 * @returns {HTMLElement}
 */
function createElement(tag, className, parent) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  parent?.append(el);
  return el;
}

/**
 * Shallow clone options to prevent prototype pollution.
 * Clones arrays and plain objects, keeps functions/classes as references.
 * @param {Object} options - The options object to clone.
 * @returns {Object} A shallow clone of the options object.
 */
function cloneOptions(options) {
  const cloned = {};
  for (const key in options) {
    const val = options[key];
    if (Array.isArray(val)) {
      cloned[key] = [...val];
    } else if (val?.constructor === Object) {
      cloned[key] = { ...val };
    } else {
      cloned[key] = val;
    }
  }
  return cloned;
}

/**
 * Compatible with Circle but a true marker instead of a path
 */
const LocationMarker = leafletSrcExports.Marker.extend({
  initialize(latlng, options) {
    leafletSrcExports.Util.setOptions(this, options);
    this._latlng = latlng;
    this.createIcon();
  },

  /**
   * Create a styled circle location marker
   */
  createIcon() {
    const opt = this.options;

    const style = [
      ["stroke", opt.color],
      ["stroke-width", opt.weight],
      ["fill", opt.fillColor],
      ["fill-opacity", opt.fillOpacity],
      ["opacity", opt.opacity]
    ]
      .filter(([, v]) => v !== undefined)
      .map(([k, v]) => `${k}="${v}"`)
      .join(" ");

    const icon = this._getIconSVG(opt, style);

    this._locationIcon = new leafletSrcExports.DivIcon({
      className: icon.className,
      html: icon.svg,
      iconSize: [icon.w, icon.h]
    });

    this.setIcon(this._locationIcon);
  },

  /**
   * Return the raw svg for the shape
   *
   * Split so can be easily overridden
   */
  _getIconSVG(options, style) {
    const r = options.radius;
    const w = options.weight;
    const s = r + w;
    const s2 = s * 2;
    const svg =
      `<svg xmlns="http://www.w3.org/2000/svg" width="${s2}" height="${s2}" version="1.1" viewBox="-${s} -${s} ${s2} ${s2}">` +
      `<circle r="${r}" ${style} /></svg>`;
    return {
      className: "leaflet-control-locate-location",
      svg,
      w: s2,
      h: s2
    };
  },

  setStyle(style) {
    leafletSrcExports.Util.setOptions(this, style);
    this.createIcon();
  }
});

const CompassMarker = LocationMarker.extend({
  initialize(latlng, heading, options) {
    leafletSrcExports.Util.setOptions(this, options);
    this._latlng = latlng;
    this._heading = heading;
    this.createIcon();
  },

  setHeading(heading) {
    this._heading = heading;
  },

  /**
   * Create a styled arrow compass marker
   */
  _getIconSVG(options, style) {
    const r = options.radius;
    const s = r + options.weight + options.depth;
    const s2 = s * 2;

    const path = this._arrowPoints(r, options.width, options.depth, this._heading);

    const svg =
      `<svg xmlns="http://www.w3.org/2000/svg" width="${s2}" height="${s2}" version="1.1" viewBox="-${s} -${s} ${s2} ${s2}">` +
      `<path d="${path}" ${style} /></svg>`;
    return {
      className: "leaflet-control-locate-heading",
      svg,
      w: s2,
      h: s2
    };
  },

  _arrowPoints(radius, width, depth, heading) {
    const φ = ((heading - 90) * Math.PI) / 180;
    const ux = Math.cos(φ);
    const uy = Math.sin(φ);
    const vx = -Math.sin(φ);
    const vy = Math.cos(φ);
    const h = width / 2;

    // Base center on circle
    const Cx = radius * ux;
    const Cy = radius * uy;

    // Base corners
    const B1x = Cx + h * vx;
    const B1y = Cy + h * vy;
    const B2x = Cx - h * vx;
    const B2y = Cy - h * vy;

    // Tip outward
    const Tx = Cx + depth * ux;
    const Ty = Cy + depth * uy;

    return `M ${B1x},${B1y} L ${B2x},${B2y} L ${Tx},${Ty} Z`;
  }
});

const LocateControl = leafletSrcExports.Control.extend({
  options: {
    /** Position of the control */
    position: "topleft",
    /** The layer that the user's location should be drawn on. By default creates a new layer. */
    layer: undefined,
    /**
     * Automatically sets the map view (zoom and pan) to the user's location as it updates.
     * While the map is following the user's location, the control is in the `following` state,
     * which changes the style of the control and the circle marker.
     *
     * Possible values:
     *  - false: never updates the map view when location changes.
     *  - 'once': set the view when the location is first determined
     *  - 'always': always updates the map view when location changes.
     *              The map view follows the user's location.
     *  - 'untilPan': like 'always', except stops updating the
     *                view if the user has manually panned the map.
     *                The map view follows the user's location until she pans.
     *  - 'untilPanOrZoom': (default) like 'always', except stops updating the
     *                view if the user has manually panned the map.
     *                The map view follows the user's location until she pans.
     */
    setView: "untilPanOrZoom",
    /**
     * Keep the current map zoom level when setting the view and only pan.
     * Can be set to:
     * - `true`: Always keep current zoom level
     * - `false`: Allow zooming (default)
     * - `[minZoom, maxZoom]`: Keep zoom only when current zoom is within the specified range
     */
    keepCurrentZoomLevel: false,
    /** After activating the plugin by clicking on the icon, zoom to the selected zoom level, even when keepCurrentZoomLevel is true. Set to 'false' to disable this feature. */
    initialZoomLevel: false,
    /**
     * This callback can be used to override the viewport tracking
     * This function should return a LatLngBounds object.
     *
     * For example to extend the viewport to ensure that a particular LatLng is visible:
     *
     * getLocationBounds: function(locationEvent) {
     *    return locationEvent.bounds.extend([-33.873085, 151.219273]);
     * },
     */
    getLocationBounds(locationEvent) {
      return locationEvent.bounds;
    },
    /** Smooth pan and zoom to the location of the marker. Only works in Leaflet 1.0+. */
    flyTo: false,
    /**
     * The user location can be inside and outside the current view when the user clicks on the
     * control that is already active. Both cases can be configures separately.
     * Possible values are:
     *  - 'setView': zoom and pan to the current location
     *  - 'stop': stop locating and remove the location marker
     */
    clickBehavior: {
      /** What should happen if the user clicks on the control while the location is within the current view. */
      inView: "stop",
      /** What should happen if the user clicks on the control while the location is outside the current view. */
      outOfView: "setView",
      /**
       * What should happen if the user clicks on the control while the location is within the current view
       * and we could be following but are not. Defaults to a special value which inherits from 'inView';
       */
      inViewNotFollowing: "inView"
    },
    /**
     * If set, save the map bounds just before centering to the user's
     * location. When control is disabled, set the view back to the
     * bounds that were saved.
     */
    returnToPrevBounds: false,
    /**
     * Keep a cache of the location after the user deactivates the control. If set to false, the user has to wait
     * until the locate API returns a new location before they see where they are again.
     */
    cacheLocation: true,
    /** If set, a circle that shows the location accuracy is drawn. */
    drawCircle: true,
    /** If set, the marker at the users' location is drawn. */
    drawMarker: true,
    /** If set and supported then show the compass heading */
    showCompass: true,
    /**
     * iOS-only compass accuracy threshold (degrees).
     * Show compass only when `webkitCompassAccuracy <= value`.
     * `-1` (uncalibrated) is always rejected.
     * Set to `false` to disable filtering. No effect on Android.
     */
    compassAccuracyThreshold: 45,
    /** The class to be used to create the marker. For example L.CircleMarker or L.Marker */
    markerClass: LocationMarker,
    /** The class us be used to create the compass bearing arrow */
    compassClass: CompassMarker,
    /** Accuracy circle style properties. NOTE these styles should match the css animations styles */
    circleStyle: {
      className: "leaflet-control-locate-circle",
      color: "#136AEC",
      fillColor: "#136AEC",
      fillOpacity: 0.15,
      weight: 0
    },
    /** Inner marker style properties. Only works if your marker class supports `setStyle`. */
    markerStyle: {
      className: "leaflet-control-locate-marker",
      color: "#fff",
      fillColor: "#2A93EE",
      fillOpacity: 1,
      weight: 3,
      opacity: 1,
      radius: 9
    },
    /** Compass */
    compassStyle: {
      fillColor: "#2A93EE",
      fillOpacity: 1,
      weight: 0,
      color: "#fff",
      opacity: 1,
      radius: 9, // How far is the arrow from the center of the marker
      width: 9, // Width of the arrow
      depth: 6 // Length of the arrow
    },
    /**
     * Changes to accuracy circle and inner marker while following.
     * It is only necessary to provide the properties that should change.
     */
    followCircleStyle: {},
    followMarkerStyle: {
      // color: '#FFA500',
      // fillColor: '#FFB000'
    },
    followCompassStyle: {},
    /** The CSS class for the icon. For example fa-location-arrow or fa-map-marker */
    icon: "leaflet-control-locate-location-arrow",
    iconLoading: "leaflet-control-locate-spinner",
    /** The element to be created for icons. For example span or i */
    iconElementTag: "span",
    /** The element to be created for the text. For example small or span */
    textElementTag: "small",
    /** Padding around the accuracy circle. */
    circlePadding: [0, 0],
    /** Use metric units. */
    metric: true,
    /**
     * This callback can be used in case you would like to override button creation behavior.
     * This is useful for DOM manipulation frameworks such as angular etc.
     * This function should return an object with HtmlElement for the button (link property) and the icon (icon property).
     */
    createButtonCallback(container, options) {
      const link = createElement("a", "leaflet-bar-part leaflet-bar-part-single", container);
      link.title = options.strings.title;
      link.href = "#";
      link.setAttribute("role", "button");
      link.setAttribute("aria-label", options.strings.title);
      const icon = createElement(options.iconElementTag, options.icon, link);
      // Add common class for all icons to enable color status changes
      icon.classList.add("leaflet-locate-icon");

      if (options.strings.text !== undefined) {
        const text = createElement(options.textElementTag, "leaflet-locate-text", link);
        text.textContent = options.strings.text;
        link.classList.add("leaflet-locate-text-active");
        link.parentNode.style.display = "flex";
      }

      return { link, icon };
    },
    /** This event is called in case of any location error that is not a time out error. */
    onLocationError(err) {
      alert(err.message);
    },
    /**
     * This event is called when the user's location is outside the bounds set on the map.
     * The event is called repeatedly when the location changes.
     */
    onLocationOutsideMapBounds(control) {
      control.stop();
      alert(control.options.strings.outsideMapBoundsMsg);
    },
    /** Display a pop-up when the user click on the inner marker. */
    showPopup: true,
    strings: {
      title: "Show me where I am",
      metersUnit: "meters",
      feetUnit: "feet",
      popup: "You are within {distance} {unit} from this point",
      outsideMapBoundsMsg: "You seem located outside the boundaries of the map"
    },
    /** The default options passed to leaflets locate method. */
    locateOptions: {
      maxZoom: Infinity,
      watch: true, // if you overwrite this, visualization cannot be updated
      setView: false // have to set this to false because we have to
      // do setView manually
    }
  },

  initialize(options = {}) {
    // Clone default options to prevent prototype pollution
    this.options = cloneOptions(this.options);

    // Merge user-provided options
    for (const key in options) {
      const userVal = options[key];
      const defaultVal = this.options[key];
      if (userVal?.constructor === Object && defaultVal?.constructor === Object) {
        Object.assign(defaultVal, userVal);
      } else {
        this.options[key] = userVal;
      }
    }

    // Follow styles inherit from base styles
    this.options.followMarkerStyle = { ...this.options.markerStyle, ...this.options.followMarkerStyle };
    this.options.followCircleStyle = { ...this.options.circleStyle, ...this.options.followCircleStyle };
    this.options.followCompassStyle = { ...this.options.compassStyle, ...this.options.followCompassStyle };
  },

  /**
   * Add control to map. Returns the container for the control.
   */
  onAdd(map) {
    const container = createElement("div", "leaflet-control-locate leaflet-bar leaflet-control");
    this._container = container;
    this._map = map;
    this._layer = this.options.layer || new leafletSrcExports.LayerGroup();
    this._layer.addTo(map);
    this._event = undefined;
    this._compassHeading = null;
    this._prevBounds = null;

    const linkAndIcon = this.options.createButtonCallback(container, this.options);
    this._link = linkAndIcon.link;
    this._icon = linkAndIcon.icon;

    this._linkClickHandler = (ev) => {
      ev.stopPropagation();
      ev.preventDefault();
      this._onClick();
    };
    this._linkDblClickHandler = (ev) => ev.stopPropagation();

    this._link.addEventListener("click", this._linkClickHandler);
    this._link.addEventListener("dblclick", this._linkDblClickHandler);

    this._resetVariables();

    this._map.on("unload", this._unload, this);

    return container;
  },

  /**
   * Called when control is removed from the map.
   */
  onRemove() {
    if (this._link && this._linkClickHandler) {
      this._link.removeEventListener("click", this._linkClickHandler);
    }
    if (this._link && this._linkDblClickHandler) {
      this._link.removeEventListener("dblclick", this._linkDblClickHandler);
    }
    if (this._map) {
      this._map.off("unload", this._unload, this);
    }

    this._linkClickHandler = null;
    this._linkDblClickHandler = null;

    this.stop();
  },

  /**
   * This method is called when the user clicks on the control.
   */
  _onClick() {
    this._justClicked = true;
    const wasFollowing = this._isFollowing();
    this._userPanned = false;
    this._userZoomed = false;

    if (this._active && !this._event) {
      // click while requesting
      this.stop();
    } else if (this._active) {
      const behaviors = this.options.clickBehavior;
      let behavior = behaviors.outOfView;
      if (this._map.getBounds().contains(this._event.latlng)) {
        behavior = wasFollowing ? behaviors.inView : behaviors.inViewNotFollowing;
      }

      // Allow inheriting from another behavior
      if (behaviors[behavior]) {
        behavior = behaviors[behavior];
      }

      switch (behavior) {
        case "setView":
          this.setView();
          break;
        case "stop":
          this.stop();
          if (this.options.returnToPrevBounds) {
            const f = this.options.flyTo ? this._map.flyToBounds : this._map.fitBounds;
            f.bind(this._map)(this._prevBounds);
          }
          break;
      }
    } else {
      if (this.options.returnToPrevBounds) {
        this._prevBounds = this._map.getBounds();
      }
      this.start();
    }

    this._updateContainerStyle();
  },

  /**
   * Starts the plugin:
   * - activates the engine
   * - draws the marker (if coordinates available)
   */
  start() {
    this._activate();

    if (this._event) {
      this._drawMarker(this._map);

      // if we already have a location but the user clicked on the control
      if (this.options.setView) {
        this.setView();
      }
    }
    this._updateContainerStyle();
  },

  /**
   * Stops the plugin:
   * - deactivates the engine
   * - reinitializes the button
   * - removes the marker
   */
  stop() {
    this._deactivate();

    this._cleanClasses();
    this._resetVariables();

    this._removeMarker();
  },

  /**
   * Keep the control active but stop following the location
   */
  stopFollowing() {
    this._userPanned = true;
    this._updateContainerStyle();
    this._drawMarker();
  },

  /**
   * This method launches the location engine.
   * It is called before the marker is updated,
   * event if it does not mean that the event will be ready.
   *
   * Override it if you want to add more functionalities.
   * It should set the this._active to true and do nothing if
   * this._active is true.
   */
  _activate() {
    if (this._active || !this._map) {
      return;
    }

    this._map.locate(this.options.locateOptions);
    this._map.fire("locateactivate", this);
    this._active = true;

    // bind event listeners
    this._map.on("locationfound", this._onLocationFound, this);
    this._map.on("locationerror", this._onLocationError, this);
    this._map.on("dragstart", this._onDrag, this);
    this._map.on("zoomstart", this._onZoom, this);
    this._map.on("zoomend", this._onZoomEnd, this);

    this._activateCompass();
  },

  /**
   * Request DeviceOrientation permission (if needed) and bind compass events.
   * Fails gracefully — geolocation continues without compass.
   */
  async _activateCompass() {
    if (!this.options.showCompass) {
      return;
    }

    const oriAbs = "ondeviceorientationabsolute" in window;
    if (!oriAbs && !("ondeviceorientation" in window)) {
      return;
    }

    const eventName = oriAbs ? "deviceorientationabsolute" : "deviceorientation";

    const deviceOrientationEvent = window.DeviceOrientationEvent;

    if (typeof deviceOrientationEvent !== "undefined" && typeof deviceOrientationEvent.requestPermission === "function") {
      try {
        const permissionState = await deviceOrientationEvent.requestPermission();
        if (permissionState !== "granted") {
          return;
        }
      } catch (err) {
        // Permission denied or not supported (e.g. iOS Chrome / WKWebView)
        // Compass will not be shown but geolocation continues normally
        console.warn("DeviceOrientation permission denied or unavailable:", err);
        return;
      }
    }

    this._compassEventName = eventName;
    leafletSrcExports.DomEvent.on(window, eventName, this._onDeviceOrientation, this);
  },

  /**
   * Called to stop the location engine.
   *
   * Override it to shutdown any functionalities you added on start.
   */
  _deactivate() {
    if (!this._active || !this._map) {
      return;
    }

    this._map.stopLocate();
    this._map.fire("locatedeactivate", this);
    this._active = false;

    if (!this.options.cacheLocation) {
      this._event = undefined;
    }

    // unbind event listeners
    this._map.off("locationfound", this._onLocationFound, this);
    this._map.off("locationerror", this._onLocationError, this);
    this._map.off("dragstart", this._onDrag, this);
    this._map.off("zoomstart", this._onZoom, this);
    this._map.off("zoomend", this._onZoomEnd, this);

    this._deactivateCompass();
  },

  /**
   * Remove compass event listener and reset compass heading state.
   * Symmetric counterpart to _activateCompass().
   */
  _deactivateCompass() {
    if (!this._compassEventName) {
      return;
    }

    this._compassHeading = null;
    leafletSrcExports.DomEvent.off(window, this._compassEventName, this._onDeviceOrientation, this);
    this._compassEventName = null;
  },

  /**
   * Check if the current zoom level should be kept based on keepCurrentZoomLevel option.
   * @returns {boolean} true if zoom should be kept, false otherwise
   */
  _shouldKeepCurrentZoom() {
    const option = this.options.keepCurrentZoomLevel;

    // If option is an array [minZoom, maxZoom], check if current zoom is within range
    if (Array.isArray(option) && option.length === 2) {
      const currentZoom = this._map.getZoom();
      const [minZoom, maxZoom] = option;
      return currentZoom >= minZoom && currentZoom <= maxZoom;
    }

    // Only return true if explicitly set to true
    return option === true;
  },

  /**
   * Pan and/or zoom the map to the current location.
   * Respects keepCurrentZoomLevel and initialZoomLevel options.
   */
  setView() {
    this._drawMarker();
    if (this._isOutsideMapBounds()) {
      this._event = undefined; // clear the current location so we can get back into the bounds
      this.options.onLocationOutsideMapBounds(this);
      return;
    }

    const { latlng } = this._event;
    const fly = this.options.flyTo;
    let method, args;

    if (this._justClicked && this.options.initialZoomLevel !== false) {
      method = fly ? "flyTo" : "setView";
      args = [latlng, this.options.initialZoomLevel];
    } else if (this._shouldKeepCurrentZoom()) {
      method = fly ? "flyTo" : "panTo";
      args = [latlng];
    } else {
      method = fly ? "flyToBounds" : "fitBounds";
      args = [
        this.options.getLocationBounds(this._event),
        {
          padding: this.options.circlePadding,
          maxZoom: this.options.locateOptions.maxZoom
        }
      ];
    }

    this._setViewIgnoringEvents(method, args);
  },

  /**
   * Execute a map view method while ignoring zoom/pan events to prevent breaking following mode.
   * @param {string} method - The map method name to call ('flyTo', 'setView', 'panTo', 'fitBounds', 'flyToBounds')
   * @param {Array} args - Arguments to pass to the method
   */
  _setViewIgnoringEvents(method, args) {
    this._ignoreEvent = true;
    this._map[method](...args);
    requestAnimationFrame(() => {
      // Wait until after the next animFrame because flyTo/flyToBounds can be async
      this._ignoreEvent = false;
    });
  },

  /**
   *
   */
  _drawCompass() {
    if (!this._event) {
      return;
    }

    const latlng = this._event.latlng;

    if (this.options.showCompass && latlng && this._compassHeading !== null) {
      const cStyle = this._isFollowing() ? this.options.followCompassStyle : this.options.compassStyle;
      if (!this._compass) {
        this._compass = new this.options.compassClass(latlng, this._compassHeading, cStyle).addTo(this._layer);
      } else {
        this._compass.setLatLng(latlng);
        this._compass.setHeading(this._compassHeading);
        // If the compassClass can be updated with setStyle, update it.
        if (this._compass.setStyle) {
          this._compass.setStyle(cStyle);
        }
      }
      //
    }
    if (this._compass && (!this.options.showCompass || this._compassHeading === null)) {
      this._compass.removeFrom(this._layer);
      this._compass = null;
    }
  },

  /**
   * Draw the marker and accuracy circle on the map.
   *
   * Uses the event retrieved from onLocationFound from the map.
   */
  _drawMarker() {
    if (!this._event) {
      return;
    }

    const latlng = this._event.latlng;
    const accuracy = this._event.accuracy ?? 0;
    const isFollowing = this._isFollowing();

    // Draw accuracy circle
    if (this.options.drawCircle) {
      const style = isFollowing ? this.options.followCircleStyle : this.options.circleStyle;

      if (this._circle) {
        this._circle.setLatLng(latlng).setRadius(accuracy).setStyle(style);
      } else {
        const options = { ...style, radius: accuracy };
        this._circle = new leafletSrcExports.Circle(latlng, options).addTo(this._layer);
      }
    }

    // Draw location marker
    if (this.options.drawMarker) {
      const style = isFollowing ? this.options.followMarkerStyle : this.options.markerStyle;

      if (this._marker) {
        this._marker.setLatLng(latlng);
        if (this._marker.setStyle) {
          this._marker.setStyle(style);
        }
      } else {
        this._marker = new this.options.markerClass(latlng, style).addTo(this._layer);
      }
    }

    // Draw compass
    this._drawCompass();

    // Bind popup to marker and compass
    this._bindPopup(latlng, accuracy);
  },

  /**
   * Bind popup with location information to marker and compass.
   * @param {L.LatLng} latlng - The location to bind the popup to.
   * @param {number} accuracy - The accuracy radius in meters.
   */
  _bindPopup(latlng, accuracy) {
    const t = this.options.strings.popup;
    if (!this.options.showPopup || !t) {
      return;
    }

    // Format distance for display
    let distance;
    let unit;
    let altitude;
    if (this.options.metric) {
      distance = accuracy.toFixed(0);
      unit = this.options.strings.metersUnit;
      altitude = this._event?.altitude != null ? this._event.altitude.toFixed(1) : "N/A";
    } else {
      distance = (accuracy * METERS_TO_FEET).toFixed(0);
      unit = this.options.strings.feetUnit;
      altitude = this._event?.altitude != null ? (this._event.altitude * METERS_TO_FEET).toFixed(1) : "N/A";
    }

    // Speed in m/s (raw value from Geolocation API), heading in degrees
    const speed = this._event?.speed != null ? this._event.speed.toFixed(2) : "N/A";
    const heading = this._event?.heading != null ? this._event.heading.toFixed(0) : "N/A";

    // Collect template data
    const data = {
      distance,
      unit,
      lat: latlng.lat.toFixed(6),
      lng: latlng.lng.toFixed(6),
      altitude,
      speed,
      heading
    };

    // Generate popup text
    let popupText;
    if (typeof t === "string") {
      popupText = leafletSrcExports.Util.template(t, data);
    } else if (typeof t === "function") {
      popupText = t(data);
    } else {
      popupText = t;
    }

    // Bind to marker and compass
    if (this._marker) {
      this._marker.bindPopup(popupText)._popup.setLatLng(latlng);
    }
    if (this._compass) {
      this._compass.bindPopup(popupText)._popup.setLatLng(latlng);
    }
  },

  /**
   * Remove the marker from map.
   */
  _removeMarker() {
    this._layer.clearLayers();
    this._marker = undefined;
    this._circle = undefined;
    this._compass = undefined;
  },

  /**
   * Unload the plugin and all event listeners.
   * Kind of the opposite of onAdd.
   */
  _unload() {
    this.stop();
    // May become undefined during HMR
    if (this._map) {
      this._map.off("unload", this._unload, this);
    }
  },

  /**
   * Sets the compass heading
   */
  _setCompassHeading(angle) {
    if (Number.isFinite(angle)) {
      this._compassHeading = Math.round(angle);
      requestAnimationFrame(() => this._drawCompass());
    } else {
      this._compassHeading = null;
      this._drawCompass();
    }
  },

  /**
   * If the compass fails calibration just fail safely and remove the compass
   */
  _onCompassNeedsCalibration() {
    this._setCompassHeading();
  },

  /**
   * Process and normalise compass events.
   *
   * On iOS, optionally filters out inaccurate readings based on `compassAccuracyThreshold`.
   * Android has no equivalent accuracy field and is therefore not filtered.
   */
  _onDeviceOrientation(e) {
    if (!this._active) {
      return;
    }

    if (e.webkitCompassHeading != null) {
      // iOS: webkitCompassHeading is relative to device top.
      const threshold = this.options.compassAccuracyThreshold;
      const filterEnabled = typeof threshold === "number" && e.webkitCompassAccuracy != null;
      // -1 means uncalibrated, always reject when filtering is on.
      const tooInaccurate = filterEnabled && (e.webkitCompassAccuracy < 0 || e.webkitCompassAccuracy > threshold);

      if (tooInaccurate) {
        this._setCompassHeading();
        return;
      }

      // Compensate using current screen orientation when available.
      const screenAngle = window.screen?.orientation?.angle ?? 0;
      this._setCompassHeading((e.webkitCompassHeading + screenAngle) % 360);
    } else if (e.alpha !== null) {
      // Android: no standardized accuracy field, reading is shown as-is.
      this._setCompassHeading(360 - e.alpha);
    }
  },

  /**
   * Calls deactivate and dispatches an error.
   */
  _onLocationError(err) {
    // Handle timeout errors in watch mode differently
    if (err.code === 3 && this.options.locateOptions.watch) {
      this._timeoutCount = (this._timeoutCount || 0) + 1;

      // Fire event for developers to handle timeouts
      this._map.fire("locationtimeout", {
        error: err,
        control: this,
        count: this._timeoutCount
      });

      // Visual feedback after repeated timeouts
      if (this._timeoutCount >= 3 && this._container) {
        addClasses(this._container, "locate-timeout");
      }

      return;
    }

    // Reset timeout counter for other errors
    this._timeoutCount = 0;
    this.stop();
    this.options.onLocationError(err, this);
  },

  /**
   * Stores the received event and updates the marker.
   */
  _onLocationFound(e) {
    // no need to do anything if the location has not changed
    if (this._event?.latlng?.lat === e.latlng.lat && this._event?.latlng?.lng === e.latlng.lng && this._event?.accuracy === e.accuracy) {
      return;
    }

    if (!this._active) {
      // we may have a stray event
      return;
    }

    // Reset timeout counter on successful location
    this._timeoutCount = 0;
    if (this._container) {
      removeClasses(this._container, "locate-timeout");
    }

    this._event = e;

    this._drawMarker();
    this._updateContainerStyle();

    // Fire event with location data and control reference
    this._map.fire("locatelocationfound", {
      ...e,
      control: this
    });

    switch (this.options.setView) {
      case "once":
        if (this._justClicked) {
          this.setView();
        }
        break;
      case "untilPan":
        if (!this._userPanned) {
          this.setView();
        }
        break;
      case "untilPanOrZoom":
        if (!this._userPanned && !this._userZoomed) {
          this.setView();
        }
        break;
      case "always":
        this.setView();
        break;
    }

    this._justClicked = false;
  },

  /**
   * When the user drags. Need a separate event so we can bind and unbind event listeners.
   */
  _onDrag() {
    // only react to drags once we have a location
    if (this._event && !this._ignoreEvent) {
      this._userPanned = true;
      this._updateContainerStyle();
      this._drawMarker();
    }
  },

  /**
   * When the user zooms. Need a separate event so we can bind and unbind event listeners.
   */
  _onZoom() {
    // only react to drags once we have a location
    if (this._event && !this._ignoreEvent) {
      this._userZoomed = true;
      this._updateContainerStyle();
      this._drawMarker();
    }
  },

  /**
   * After a zoom ends update the compass and handle sideways zooms
   */
  _onZoomEnd() {
    if (this._event) {
      this._drawCompass();
    }

    if (this._event && !this._ignoreEvent) {
      // If we have zoomed in and out and ended up sideways treat it as a pan
      if (this._marker && !this._map.getBounds().pad(-0.3).contains(this._marker.getLatLng())) {
        this._userPanned = true;
        this._updateContainerStyle();
        this._drawMarker();
      }
    }
  },

  /**
   * Compute whether the map is following the user location with pan and zoom.
   */
  _isFollowing() {
    if (!this._active) {
      return false;
    }

    if (this.options.setView === "always") {
      return true;
    } else if (this.options.setView === "untilPan") {
      return !this._userPanned;
    } else if (this.options.setView === "untilPanOrZoom") {
      return !this._userPanned && !this._userZoomed;
    }

    return false;
  },

  /**
   * Check if location is in map bounds
   */
  _isOutsideMapBounds() {
    if (this._event === undefined) {
      return false;
    }
    return this._map.options.maxBounds && !this._map.options.maxBounds.contains(this._event.latlng);
  },

  /**
   * Toggles button class between following and active.
   */
  _updateContainerStyle() {
    if (!this._container) {
      return;
    }

    if (this._active && !this._event) {
      // active but don't have a location yet
      this._setClasses("requesting");
    } else if (this._isFollowing()) {
      this._setClasses("following");
    } else if (this._active) {
      this._setClasses("active");
    } else {
      this._cleanClasses();
    }
  },

  /**
   * Sets the CSS classes for the state.
   */
  _setClasses(state) {
    switch (state) {
      case "requesting":
        removeClasses(this._container, "active following");
        addClasses(this._container, "requesting");
        removeClasses(this._icon, this.options.icon);
        addClasses(this._icon, this.options.iconLoading);
        break;

      case "active":
        removeClasses(this._container, "requesting following");
        addClasses(this._container, "active");
        removeClasses(this._icon, this.options.iconLoading);
        addClasses(this._icon, this.options.icon);
        break;

      case "following":
        removeClasses(this._container, "requesting");
        addClasses(this._container, "active following");
        removeClasses(this._icon, this.options.iconLoading);
        addClasses(this._icon, this.options.icon);
        break;
    }
  },

  /**
   * Removes all classes from button.
   */
  _cleanClasses() {
    removeClasses(this._container, "requesting active following");
    removeClasses(this._icon, this.options.iconLoading);
    addClasses(this._icon, this.options.icon);
  },

  /**
   * Reinitializes state variables.
   */
  _resetVariables() {
    // whether locate is active or not
    this._active = false;

    // true if the control was clicked for the first time
    // we need this so we can pan and zoom once we have the location
    this._justClicked = false;

    // timeout counter for visual feedback
    this._timeoutCount = 0;

    // remove timeout styling
    if (this._container) {
      removeClasses(this._container, "locate-timeout");
    }

    // true if the user has panned the map after clicking the control
    this._userPanned = false;

    // true if the user has zoomed the map after clicking the control
    this._userZoomed = false;
  }
});

function locate(options) {
  return new LocateControl(options);
}

/*
 * This file includes material copied from or derived from MapML.js
 * <https://github.com/Maps4HTML/MapML.js>.
 * Copyright 2015-2024 Canada Centre for Mapping and Earth Observation,
 * Natural Resources Canada, and the MapML.js contributors.
 * Licensed under the W3C Software and Document License
 * <http://www.w3.org/Consortium/Legal/2015/copyright-software-and-document>.
 * SPDX-License-Identifier: W3C-20150513
 *
 * Modified by Natural Resources Canada for @gcds-extensions/map.
 * See the NOTICE file in the root of this distribution for the full notice,
 * which must be retained in all copies and derivative works.
 */

var GeolocationButton = leafletSrcExports.Control.extend({
  options: {
    position: 'bottomright'
  },
  _getLocale: function (map) {
    return map.options.mapEl && map.options.mapEl.locale
      ? map.options.mapEl.locale
      : M.options.locale;
  },
  onAdd: function (map) {
    // customize locate control to focus map after start/stop, so that
    // featureIndexOverlay is correctly displayed
    leafletSrcExports.Control.CustomLocate = LocateControl.extend({
      start: function () {
        LocateControl.prototype.start.call(this);
        map.getContainer().focus();
      },
      stop: function () {
        LocateControl.prototype.stop.call(this);
        map.getContainer().focus();
      }
    });
    let locale = this._getLocale(map);

    this.locateControl = new leafletSrcExports.Control.CustomLocate({
      showPopup: false,
      strings: {
        title: locale.btnLocTrackOff
      },
      position: this.options.position,
      locateOptions: {
        maxZoom: 16
      }
    }).addTo(map);

    var container = this.locateControl._container;
    container.dataset.testid = 'locate-control';
    var button = this.locateControl;
    var observer = new MutationObserver(function (mutations) {
      if (
        container.classList.contains('active') &&
        container.classList.contains('following')
      ) {
        container.firstChild.title = locale.btnLocTrackOn;
        button._marker.bindTooltip(locale.btnMyLocTrackOn, {
          permanent: true
        });
      } else if (container.classList.contains('active')) {
        container.firstChild.title = locale.btnLocTrackLastKnown;
        button._marker.bindTooltip(locale.btnMyLastKnownLocTrackOn);
      } else {
        container.firstChild.title = locale.btnLocTrackOff;
      }
    });
    var observerConfig = { attributes: true, attributeFilter: ['class'] };
    observer.observe(container, observerConfig);

    return container;
  },

  stop: function () {
    return this.locateControl.stop();
  }
});

var geolocationButton = function (options) {
  return new GeolocationButton(options);
};

/*
 * This file includes material copied from or derived from MapML.js
 * <https://github.com/Maps4HTML/MapML.js>.
 * Copyright 2015-2024 Canada Centre for Mapping and Earth Observation,
 * Natural Resources Canada, and the MapML.js contributors.
 * Licensed under the W3C Software and Document License
 * <http://www.w3.org/Consortium/Legal/2015/copyright-software-and-document>.
 * SPDX-License-Identifier: W3C-20150513
 *
 * Modified by Natural Resources Canada for @gcds-extensions/map.
 * See the NOTICE file in the root of this distribution for the full notice,
 * which must be retained in all copies and derivative works.
 */

var FullscreenButton = leafletSrcExports.Control.extend({
  options: {
    position: 'topleft',
    title: {
      false: M.options.locale.btnFullScreen,
      true: M.options.locale.btnExitFullScreen
    }
  },
  _getLocale: function (map) {
    return map.options.mapEl && map.options.mapEl.locale
      ? map.options.mapEl.locale
      : M.options.locale;
  },
  onAdd: function (map) {
    let locale = this._getLocale(map);
    this.options.title = {
      false: locale.btnFullScreen,
      true: locale.btnExitFullScreen
    };
    var container = leafletSrcExports.DomUtil.create(
      'div',
      'leaflet-control-fullscreen leaflet-bar leaflet-control'
    );
    container.dataset.testid = 'fullscreen-control';

    this.link = leafletSrcExports.DomUtil.create(
      'a',
      'leaflet-control-fullscreen-button leaflet-bar-part',
      container
    );
    this.link.href = '#';
    this.link.setAttribute('role', 'button');

    this._map = map;
    this._map.on('fullscreenchange', this._toggleTitle, this);
    this._toggleTitle();

    leafletSrcExports.DomEvent.on(this.link, 'click', this._click, this);

    return container;
  },

  onRemove: function (map) {
    map.off('fullscreenchange', this._toggleTitle, this);
  },

  _click: function (e) {
    leafletSrcExports.DomEvent.stopPropagation(e);
    leafletSrcExports.DomEvent.preventDefault(e);
    this._map.toggleFullscreen(this.options);
  },

  _toggleTitle: function () {
    this.link.title = this.options.title[this._map.isFullscreen()];
  }
});

leafletSrcExports.Map.include({
  isFullscreen: function () {
    return this._isFullscreen || false;
  },

  toggleFullscreen: function (options) {
    // <gcds-ext-map> can contain a shadow root, so return it directly
    var mapEl = Util.getClosest(
      this.getContainer(),
      MAP_ELEMENT_SELECTOR
    );
    if (this.isFullscreen()) {
      if (options && options.pseudoFullscreen) {
        this._disablePseudoFullscreen(mapEl);
      } else if (document.exitFullscreen) {
        document.exitFullscreen();
      } else if (document.mozCancelFullScreen) {
        document.mozCancelFullScreen();
      } else if (document.webkitCancelFullScreen) {
        document.webkitCancelFullScreen();
      } else if (document.msExitFullscreen) {
        document.msExitFullscreen();
      } else {
        this._disablePseudoFullscreen(mapEl);
      }
    } else {
      if (options && options.pseudoFullscreen) {
        this._enablePseudoFullscreen(mapEl);
      } else if (mapEl.requestFullscreen) {
        mapEl.requestFullscreen();
      } else if (mapEl.mozRequestFullScreen) {
        mapEl.mozRequestFullScreen();
      } else if (mapEl.webkitRequestFullscreen) {
        mapEl.webkitRequestFullscreen(Element.ALLOW_KEYBOARD_INPUT);
      } else if (mapEl.msRequestFullscreen) {
        mapEl.msRequestFullscreen();
      } else {
        this._enablePseudoFullscreen(mapEl);
      }
    }
    this.getContainer().focus();
  },

  _enablePseudoFullscreen: function (container) {
    leafletSrcExports.DomUtil.addClass(container, 'leaflet-pseudo-fullscreen');
    this._setFullscreen(true);
    this.fire('fullscreenchange');
  },

  _disablePseudoFullscreen: function (container) {
    leafletSrcExports.DomUtil.removeClass(container, 'leaflet-pseudo-fullscreen');
    this._setFullscreen(false);
    this.fire('fullscreenchange');
  },

  _setFullscreen: function (fullscreen) {
    this._isFullscreen = fullscreen;
    var container = Util.getClosest(
      this.getContainer(),
      MAP_ELEMENT_SELECTOR
    );
    if (fullscreen) {
      leafletSrcExports.DomUtil.addClass(container, 'mapml-fullscreen-on');
    } else {
      leafletSrcExports.DomUtil.removeClass(container, 'mapml-fullscreen-on');
    }
    this.invalidateSize();
  },

  _onFullscreenChange: function (e) {
    var fullscreenElement = Util.getClosest(this.getContainer(), ':fullscreen'),
      mapEl = Util.getClosest(this.getContainer(), MAP_ELEMENT_SELECTOR);
    if (fullscreenElement === mapEl && !this._isFullscreen) {
      this._setFullscreen(true);
      this.fire('fullscreenchange');
    } else if (fullscreenElement !== mapEl && this._isFullscreen) {
      this._setFullscreen(false);
      this.fire('fullscreenchange');
    }
  }
});

leafletSrcExports.Map.mergeOptions({
  fullscreenControl: false
});

leafletSrcExports.Map.addInitHook(function () {
  if (this.options.fullscreenControl) {
    this.fullscreenControl = new FullscreenButton(
      this.options.fullscreenControl
    );
    this.addControl(this.fullscreenControl);
  }

  var fullscreenchange;

  if ('onfullscreenchange' in document) {
    fullscreenchange = 'fullscreenchange';
  } else if ('onmozfullscreenchange' in document) {
    fullscreenchange = 'mozfullscreenchange';
  } else if ('onwebkitfullscreenchange' in document) {
    fullscreenchange = 'webkitfullscreenchange';
  } else if ('onmsfullscreenchange' in document) {
    fullscreenchange = 'MSFullscreenChange';
  }

  if (fullscreenchange) {
    var onFullscreenChange = leafletSrcExports.Util.bind(this._onFullscreenChange, this);

    this.whenReady(function () {
      leafletSrcExports.DomEvent.on(document, fullscreenchange, onFullscreenChange);
    });

    this.on('unload', function () {
      leafletSrcExports.DomEvent.off(document, fullscreenchange, onFullscreenChange);
    });
  }
});

var fullscreenButton = function (options) {
  return new FullscreenButton(options);
};

/*
 * This file includes material copied from or derived from MapML.js
 * <https://github.com/Maps4HTML/MapML.js>.
 * Copyright 2015-2024 Canada Centre for Mapping and Earth Observation,
 * Natural Resources Canada, and the MapML.js contributors.
 * Licensed under the W3C Software and Document License
 * <http://www.w3.org/Consortium/Legal/2015/copyright-software-and-document>.
 * SPDX-License-Identifier: W3C-20150513
 *
 * Modified by Natural Resources Canada for @gcds-extensions/map.
 * See the NOTICE file in the root of this distribution for the full notice,
 * which must be retained in all copies and derivative works.
 */

var SearchButton = leafletSrcExports.Control.extend({
  options: {
    position: 'topleft'
  },
  _getLocale: function (map) {
    return map.options.mapEl && map.options.mapEl.locale
      ? map.options.mapEl.locale
      : M.options.locale;
  },
  onAdd: function (map) {
    let locale = this._getLocale(map);
    this._locale = locale;
    let container = leafletSrcExports.DomUtil.create('div', 'mapml-search-control leaflet-bar');
    container.dataset.testid = 'search-control';

    let button = leafletSrcExports.DomUtil.create(
      'button',
      'mapml-search-button mapml-button',
      container
    );
    button.setAttribute('type', 'button');
    button.setAttribute('aria-label', locale.btnSearch || 'Search');
    button.title = locale.btnSearch || 'Search';
    button.innerHTML =
      '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" height="24" width="24" viewBox="0 0 15 15" fill="currentColor">' +
      '<path d="M6 0C9.31 0 12 2.69 12 6C12 7.3 11.59 8.5 10.89 9.48L14.71 13.29C15.1 13.68 15.1 14.32 14.71 14.71C14.32 15.1 13.68 15.1 13.29 14.71L9.48 10.89C8.5 11.59 7.3 12 6 12C2.69 12 0 9.31 0 6C0 2.69 2.69 0 6 0ZM6 2C3.79 2 2 3.79 2 6C2 8.21 3.79 10 6 10C8.21 10 10 8.21 10 6C10 3.79 8.21 2 6 2Z"/>' +
      '</svg>';

    leafletSrcExports.DomEvent.disableClickPropagation(button);
    leafletSrcExports.DomEvent.on(button, 'click', leafletSrcExports.DomEvent.stop);
    leafletSrcExports.DomEvent.on(button, 'click', this._openPanel, this);
    leafletSrcExports.DomEvent.on(
      button,
      'keydown',
      function (e) {
        if (e.key === 'Enter') {
          leafletSrcExports.DomEvent.stop(e);
          this._openPanel();
        }
      },
      this
    );

    this._button = button;

    let panel = leafletSrcExports.DomUtil.create('div', 'mapml-search-panel');
    panel.setAttribute('hidden', '');
    map.getContainer().appendChild(panel);
    leafletSrcExports.DomEvent.disableClickPropagation(panel);
    leafletSrcExports.DomEvent.on(panel, 'mouseenter', function () {
      map.scrollWheelZoom.disable();
    });
    leafletSrcExports.DomEvent.on(panel, 'mouseleave', function () {
      map.scrollWheelZoom.enable();
    });
    leafletSrcExports.DomEvent.on(panel, 'wheel', leafletSrcExports.DomEvent.stopPropagation);

    let input = leafletSrcExports.DomUtil.create('input', 'mapml-search-input', panel);
    input.setAttribute('type', 'search');
    input.setAttribute('placeholder', locale.searchPlaceholder || 'Search...');
    input.setAttribute('aria-label', locale.btnSearch || 'Search');

    leafletSrcExports.DomEvent.disableClickPropagation(input);
    leafletSrcExports.DomEvent.on(
      input,
      'keydown',
      function (e) {
        if (e.key === 'Escape') {
          leafletSrcExports.DomEvent.stop(e);
          if (this._input.value) {
            this._input.value = '';
            this._results.innerHTML = '';
          } else {
            this._closePanel();
          }
        } else if (e.key === 'Enter') {
          leafletSrcExports.DomEvent.stop(e);
          if (this._debounceTimer) {
            clearTimeout(this._debounceTimer);
            this._debounceTimer = null;
          }
          this._doSearch(this._input.value.trim());
        } else if (e.key === 'ArrowDown' || e.key === 'Down') {
          leafletSrcExports.DomEvent.stop(e);
          let first = this._results.querySelector('.mapml-search-result');
          if (first) first.focus();
        }
      },
      this
    );

    // Debounced input handler for suggestions
    this._debounceTimer = null;
    this._abortController = null;
    // Track IME composition to avoid searching on intermediate input
    this._isComposing = false;
    leafletSrcExports.DomEvent.on(
      input,
      'compositionstart',
      function () {
        this._isComposing = true;
      },
      this
    );
    leafletSrcExports.DomEvent.on(
      input,
      'compositionend',
      function () {
        this._isComposing = false;
        // Trigger search after composition ends
        let query = this._input.value.trim();
        if (query.length < 2) {
          this._results.innerHTML = '';
          return;
        }
        if (this._debounceTimer) clearTimeout(this._debounceTimer);
        this._debounceTimer = setTimeout(() => {
          this._fetchSuggestions(query);
        }, 300);
      },
      this
    );
    leafletSrcExports.DomEvent.on(
      input,
      'input',
      function () {
        if (this._isComposing) return;
        if (this._debounceTimer) clearTimeout(this._debounceTimer);
        let query = this._input.value.trim();
        if (query.length < 2) {
          this._results.innerHTML = '';
          return;
        }
        this._debounceTimer = setTimeout(() => {
          this._fetchSuggestions(query);
        }, 300);
      },
      this
    );

    this._input = input;

    let results = leafletSrcExports.DomUtil.create('div', 'mapml-search-results', panel);
    this._results = results;

    let closeBtn = leafletSrcExports.DomUtil.create(
      'button',
      'mapml-search-close mapml-button',
      panel
    );
    closeBtn.setAttribute('type', 'button');
    closeBtn.setAttribute(
      'aria-label',
      locale.btnSearchClose || 'Close search'
    );
    closeBtn.title = locale.btnSearchClose || 'Close search';
    closeBtn.innerHTML =
      '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" height="18" width="18" viewBox="0 0 24 24" fill="currentColor">' +
      '<path d="M15.41 16.59L10.83 12l4.58-4.59L14 6l-6 6 6 6 1.41-1.41z"/>' +
      '</svg>';

    leafletSrcExports.DomEvent.disableClickPropagation(closeBtn);
    leafletSrcExports.DomEvent.on(closeBtn, 'click', leafletSrcExports.DomEvent.stop);
    leafletSrcExports.DomEvent.on(closeBtn, 'click', this._closePanel, this);

    this._closeBtn = closeBtn;
    this._panel = panel;

    this._mapEl = map.options.mapEl;

    // Set up layer observation for disabled state
    this._onLoadedMetadata = () => this._updateDisabled();
    this._layerObserver = new MutationObserver((mutations) => {
      this._updateDisabled();
      // When new layers are added, listen for their loadedmetadata
      for (let mutation of mutations) {
        for (let node of mutation.addedNodes) {
          if (
            node.nodeName &&
            (node.nodeName.toUpperCase() === 'MAP-LAYER' ||
              node.nodeName.toUpperCase() === 'LAYER-')
          ) {
            node.addEventListener('loadedmetadata', this._onLoadedMetadata);
          }
        }
      }
    });
    this._layerObserver.observe(this._mapEl, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['checked', 'rel']
    });
    // Attach loadedmetadata listener to existing layers
    this._mapEl
      .querySelectorAll('map-layer, layer-')
      .forEach((layer) =>
        layer.addEventListener('loadedmetadata', this._onLoadedMetadata)
      );

    this._updateDisabled();

    return container;
  },

  onRemove: function () {
    if (this._panel && this._panel.parentNode) {
      this._panel.parentNode.removeChild(this._panel);
    }
    if (this._layerObserver) {
      this._layerObserver.disconnect();
    }
    if (this._mapEl) {
      this._mapEl
        .querySelectorAll('map-layer, layer-')
        .forEach((layer) =>
          layer.removeEventListener('loadedmetadata', this._onLoadedMetadata)
        );
    }
    leafletSrcExports.DomEvent.off(this._button, 'click', this._openPanel, this);
    leafletSrcExports.DomEvent.off(this._closeBtn, 'click', this._closePanel, this);
  },

  _hasSearchLayers: function () {
    let layers = this._mapEl.querySelectorAll(
      'map-layer[checked], layer-[checked]'
    );
    for (let layer of layers) {
      let root = layer.src ? layer.shadowRoot : layer;
      if (root && root.querySelector('map-link[rel=search]')) {
        return true;
      }
    }
    return false;
  },

  _updateDisabled: function () {
    let hasSearch = this._hasSearchLayers();
    if (hasSearch) {
      this._button.setAttribute('aria-disabled', 'false');
    } else {
      this._button.setAttribute('aria-disabled', 'true');
      // If panel is open, close it
      if (!this._panel.hasAttribute('hidden')) {
        this._closePanel();
      }
    }
  },

  _openPanel: function () {
    if (this._button.getAttribute('aria-disabled') === 'true') return;
    this._panel.removeAttribute('hidden');
    this._input.value = '';
    this._results.innerHTML = '';
    setTimeout(() => {
      this._panel.classList.add('mapml-search-panel-open');
      this._input.focus();
    }, 0);
  },

  _closePanel: function () {
    this._panel.classList.remove('mapml-search-panel-open');
    if (this._abortController) {
      this._abortController.abort();
      this._abortController = null;
    }
    if (this._debounceTimer) {
      clearTimeout(this._debounceTimer);
      this._debounceTimer = null;
    }
    let onEnd = () => {
      this._panel.setAttribute('hidden', '');
      this._button.focus();
      this._panel.removeEventListener('transitionend', onEnd);
    };
    this._panel.addEventListener('transitionend', onEnd);
    setTimeout(onEnd, 300);
  },

  _getLinks: function (rel) {
    let results = [];
    let layers = this._mapEl.querySelectorAll(
      'map-layer[checked], layer-[checked]'
    );
    for (let layer of layers) {
      let root = layer.src ? layer.shadowRoot : layer;
      if (root) {
        let link = root.querySelector('map-link[rel=' + rel + ']');
        if (link) {
          results.push({ link: link, layer: layer });
        }
      }
    }
    return results;
  },

  _getSearchLinks: function () {
    return this._getLinks('search');
  },

  _getSuggestionsLinks: function () {
    return this._getLinks('suggestions');
  },

  _resolveUrl: function (link, query) {
    let tref = link.getAttribute('tref') || '';
    let url = tref.replace('{searchTerms}', encodeURIComponent(query));
    if (link.getBase) {
      try {
        return new URL(url, link.getBase()).href;
      } catch (e) {
        return url;
      }
    }
    return url;
  },

  _fetchSuggestions: function (query) {
    if (this._button.getAttribute('aria-disabled') === 'true') return;
    let suggestionsLinks = this._getSuggestionsLinks();
    if (suggestionsLinks.length === 0) return;

    if (this._abortController) this._abortController.abort();
    this._abortController = new AbortController();
    let signal = this._abortController.signal;

    let fetches = suggestionsLinks.map(({ link, layer }) => {
      let url = this._resolveUrl(link, query);
      return fetch(url, { signal })
        .then((r) => r.json())
        .then((data) => ({ data, link, layer }));
    });

    Promise.allSettled(fetches).then((settled) => {
      if (signal.aborted) return;
      let responses = settled
        .filter((s) => s.status === 'fulfilled')
        .map((s) => s.value);

      let event = new CustomEvent('mapsuggestions', {
        bubbles: true,
        cancelable: true,
        detail: {
          query,
          responses,
          setResults: this._setResults.bind(this)
        }
      });
      let cancelled = !this._mapEl.dispatchEvent(event);
      if (!cancelled) {
        this._defaultSuggestionsHandler({ query, responses });
      }
    });
  },

  _doSearch: function (query) {
    if (!query || this._button.getAttribute('aria-disabled') === 'true') return;
    let searchLinks = this._getSearchLinks();
    if (searchLinks.length === 0) return;

    if (this._abortController) this._abortController.abort();
    this._abortController = new AbortController();
    let signal = this._abortController.signal;

    let fetches = searchLinks.map(({ link, layer }) => {
      let url = this._resolveUrl(link, query);
      return fetch(url, { signal })
        .then((r) => r.json())
        .then((data) => ({ data, link, layer }));
    });

    Promise.allSettled(fetches).then((settled) => {
      if (signal.aborted) return;
      let responses = settled
        .filter((s) => s.status === 'fulfilled')
        .map((s) => s.value);

      let event = new CustomEvent('mapsearch', {
        bubbles: true,
        cancelable: true,
        detail: {
          query,
          responses,
          setResults: this._setResults.bind(this)
        }
      });
      let cancelled = !this._mapEl.dispatchEvent(event);
      if (!cancelled) {
        this._defaultSearchHandler({ query, responses });
      }
    });
  },

  _defaultSuggestionsHandler: function ({ query, responses }) {
    this._renderResults(responses);
  },

  _defaultSearchHandler: function ({ query, responses }) {
    this._renderResults(responses);
    // Navigate to the first result
    for (let { data } of responses) {
      if (!data || !data.features) continue;
      for (let feature of data.features) {
        this._navigateToFeature(feature);
        break;
      }
      break;
    }
    // Keep focus on the search input so the user can refine or review
    this._input.focus();
  },

  _navigateToFeature: function (feature) {
    let map = this._map;
    // Standard GeoJSON bbox
    let bbox = feature.bbox;
    // Photon stores extent in properties.extent [west, south, east, north]
    if (
      (!bbox || bbox.length !== 4) &&
      feature.properties &&
      feature.properties.extent &&
      feature.properties.extent.length === 4
    ) {
      bbox = feature.properties.extent;
    }
    if (bbox && bbox.length === 4) {
      let [west, south, east, north] = bbox;
      map.fitBounds(leafletSrcExports.latLngBounds([south, west], [north, east]));
    } else if (
      feature.geometry &&
      feature.geometry.coordinates &&
      feature.geometry.coordinates.length >= 2
    ) {
      let [lon, lat] = feature.geometry.coordinates;
      let zoom = (feature.properties && feature.properties.zoom) || 14;
      map.setView([lat, lon], zoom);
    }
  },

  _renderResults: function (responses) {
    this._results.innerHTML = '';
    for (let { data, layer } of responses) {
      if (!data || !data.features) continue;
      for (let feature of data.features) {
        let btn = document.createElement('button');
        btn.className = 'mapml-search-result';
        btn.setAttribute('type', 'button');
        btn.textContent = this._formatResultName(feature.properties);
        btn.addEventListener(
          'click',
          (
            (f, l) => () =>
              this._selectResult(f, l)
          )(feature, layer)
        );
        btn.addEventListener('keydown', this._resultKeydown.bind(this));
        this._results.appendChild(btn);
      }
    }
  },

  _resultKeydown: function (e) {
    let btn = e.target;
    let prev = btn.previousElementSibling;
    let next = btn.nextElementSibling;
    if (
      e.key === 'ArrowDown' ||
      e.key === 'ArrowRight' ||
      e.key === 'Down' ||
      e.key === 'Right'
    ) {
      leafletSrcExports.DomEvent.stop(e);
      if (next && next.classList.contains('mapml-search-result')) {
        next.focus();
      }
    } else if (
      e.key === 'ArrowUp' ||
      e.key === 'ArrowLeft' ||
      e.key === 'Up' ||
      e.key === 'Left'
    ) {
      leafletSrcExports.DomEvent.stop(e);
      if (prev && prev.classList.contains('mapml-search-result')) {
        prev.focus();
      } else {
        this._input.focus();
      }
    } else if (e.key === 'Escape') {
      leafletSrcExports.DomEvent.stop(e);
      this._input.focus();
    }
  },

  _formatResultName: function (props) {
    if (!props) return this._locale?.searchResultWithNoName || 'Unnamed';
    if (props.display_name) return props.display_name;
    let parts = [props.name];
    // Build context from common geocoder properties (Photon, etc.)
    for (let key of ['city', 'county', 'state', 'country']) {
      if (props[key] && props[key] !== props.name) parts.push(props[key]);
    }
    return (
      parts.filter(Boolean).join(', ') ||
      this._locale?.searchResultWithNoName ||
      'Unnamed'
    );
  },

  _selectResult: function (feature, layer) {
    // Use the suggestion's display name as a refined search query
    let name = this._formatResultName(feature.properties);
    this._input.value = name;
    this._doSearch(name);
  },

  /**
   * Public API for custom event handlers.
   * Renders items as buttons in the results dropdown.
   *
   * Item shape: { text, value?, lat?, lng?, bbox? }
   *   - text (required): display string
   *   - value: if present, clicking triggers _doSearch(value)
   *   - lat/lng/bbox: if present and value is absent, clicking navigates
   */
  _setResults: function (items) {
    this._results.innerHTML = '';
    if (!items || !Array.isArray(items)) return;
    for (let item of items) {
      let btn = document.createElement('button');
      btn.className = 'mapml-search-result';
      btn.setAttribute('type', 'button');
      btn.textContent = item.text || '';
      btn.addEventListener(
        'click',
        ((it) => () => {
          if (it.value != null) {
            // Suggestion mode: refine the search
            this._input.value = it.value;
            this._doSearch(it.value);
          } else {
            // Result mode: navigate to location
            this._navigateToItem(it);
          }
        })(item)
      );
      btn.addEventListener('keydown', this._resultKeydown.bind(this));
      this._results.appendChild(btn);
    }
  },

  _navigateToItem: function (item) {
    let map = this._map;
    if (item.bbox && item.bbox.length === 4) {
      let [west, south, east, north] = item.bbox;
      map.fitBounds(leafletSrcExports.latLngBounds([south, west], [north, east]));
    } else if (item.lat != null && item.lng != null) {
      map.setView([item.lat, item.lng], 14);
    }
  }
});

var searchButton = function (options) {
  return new SearchButton(options);
};

/*
 * This file includes material copied from or derived from MapML.js
 * <https://github.com/Maps4HTML/MapML.js>.
 * Copyright 2015-2024 Canada Centre for Mapping and Earth Observation,
 * Natural Resources Canada, and the MapML.js contributors.
 * Licensed under the W3C Software and Document License
 * <http://www.w3.org/Consortium/Legal/2015/copyright-software-and-document>.
 * SPDX-License-Identifier: W3C-20150513
 *
 * Modified by Natural Resources Canada for @gcds-extensions/map.
 * See the NOTICE file in the root of this distribution for the full notice,
 * which must be retained in all copies and derivative works.
 */

// Material Symbols `lock` (static ON — map interaction is frozen).
const LOCK_SVG =
  '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" height="24" width="24" viewBox="0 -960 960 960" fill="currentColor">' +
  '<path d="M240-80q-33 0-56.5-23.5T160-160v-400q0-33 23.5-56.5T240-640h40v-80q0-83 58.5-141.5T480-920q83 0 141.5 58.5T680-720v80h40q33 0 56.5 23.5T800-560v400q0 33-23.5 56.5T720-80H240Zm0-80h480v-400H240v400Zm296.5-143.5Q560-327 560-360t-23.5-56.5Q513-440 480-440t-56.5 23.5Q400-393 400-360t23.5 56.5Q447-280 480-280t56.5-23.5ZM360-640h240v-80q0-50-35-85t-85-35q-50 0-85 35t-35 85v80ZM240-160v-400 400Z"/>' +
  '</svg>';

// Material Symbols `lock_open` (static OFF — map is interactive).
const LOCK_OPEN_SVG =
  '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" height="24" width="24" viewBox="0 -960 960 960" fill="currentColor">' +
  '<path d="M240-160h480v-400H240v400Zm296.5-143.5Q560-327 560-360t-23.5-56.5Q513-440 480-440t-56.5 23.5Q400-393 400-360t23.5 56.5Q447-280 480-280t56.5-23.5ZM240-160v-400 400Zm0 80q-33 0-56.5-23.5T160-160v-400q0-33 23.5-56.5T240-640h280v-80q0-83 58.5-141.5T720-920q83 0 141.5 58.5T920-720h-80q0-50-35-85t-85-35q-50 0-85 35t-35 85v80h120q33 0 56.5 23.5T800-560v400q0 33-23.5 56.5T720-80H240Z"/>' +
  '</svg>';

var StaticButton = leafletSrcExports.Control.extend({
  options: {
    position: 'topright'
  },
  _getLocale: function (map) {
    return map.options.mapEl && map.options.mapEl.locale
      ? map.options.mapEl.locale
      : M.options.locale;
  },
  onAdd: function (map) {
    this._mapEl = map.options.mapEl;
    this._locale = this._getLocale(map);
    let container = leafletSrcExports.DomUtil.create('div', 'mapml-static-control leaflet-bar');
    container.dataset.testid = 'static-control';

    let button = leafletSrcExports.DomUtil.create(
      'button',
      'mapml-static-button mapml-button',
      container
    );
    button.setAttribute('type', 'button');
    this._button = button;

    leafletSrcExports.DomEvent.disableClickPropagation(button);
    leafletSrcExports.DomEvent.on(button, 'click', leafletSrcExports.DomEvent.stop);
    leafletSrcExports.DomEvent.on(button, 'click', this._toggleStatic, this);

    // Reflect programmatic / attribute-driven changes to the viewer's
    // `static` attribute back onto the button.
    this._staticObserver = new MutationObserver(() => this._updateButton());
    this._staticObserver.observe(this._mapEl, {
      attributes: true,
      attributeFilter: ['static']
    });

    this._updateButton();

    return container;
  },

  onRemove: function (map) {
    if (this._staticObserver) {
      this._staticObserver.disconnect();
      delete this._staticObserver;
    }
  },

  // Drive the viewer through its public `static` setter; the viewer's
  // attribute observer owns disabling the interaction handlers + zoom control.
  _toggleStatic: function () {
    this._mapEl.static = !this._mapEl.static;
  },

  _updateButton: function () {
    let isStatic = this._mapEl.hasAttribute('static');
    let label = this._locale.btnStatic || 'Toggle static map';
    this._button.title = label;
    this._button.setAttribute('aria-label', label);
    this._button.setAttribute('aria-pressed', String(isStatic));
    this._button.innerHTML = isStatic ? LOCK_SVG : LOCK_OPEN_SVG;
  }
});

var staticButton = function (options) {
  return new StaticButton(options);
};

/*
 * This file includes material copied from or derived from MapML.js
 * <https://github.com/Maps4HTML/MapML.js>.
 * Copyright 2015-2024 Canada Centre for Mapping and Earth Observation,
 * Natural Resources Canada, and the MapML.js contributors.
 * Licensed under the W3C Software and Document License
 * <http://www.w3.org/Consortium/Legal/2015/copyright-software-and-document>.
 * SPDX-License-Identifier: W3C-20150513
 *
 * Modified by Natural Resources Canada for @gcds-extensions/map.
 * See the NOTICE file in the root of this distribution for the full notice,
 * which must be retained in all copies and derivative works.
 */

var DebugOverlay = leafletSrcExports.Layer.extend({
  onAdd: function (map) {
    let mapSize = map.getSize();

    //conditionally show container for debug panel/banner only when the map has enough space for it
    if (mapSize.x > 400 || mapSize.y > 300) {
      this._container = leafletSrcExports.DomUtil.create('table', 'mapml-debug', map._container);

      this._panel = debugPanel({
        className: 'mapml-debug-panel',
        pane: this._container
      });
      map.addLayer(this._panel);
    }

    this._grid = debugGrid({
      className: 'mapml-debug-grid',
      pane: map._panes.mapPane,
      zIndex: 400,
      tileSize: map.options.crs.options.crs.tile.bounds.max.x
    });
    map.addLayer(this._grid);

    this._vectors = debugVectors({
      className: 'mapml-debug-vectors',
      pane: map._panes.mapPane,
      toolPane: this._container
    });
    map.addLayer(this._vectors);
  },

  onRemove: function (map) {
    map.removeLayer(this._grid);
    map.removeLayer(this._vectors);
    if (this._panel) {
      //conditionally remove the panel, as it's not always added
      map.removeLayer(this._panel);
      leafletSrcExports.DomUtil.remove(this._container);
    }
  }
});

var debugOverlay = function () {
  return new DebugOverlay();
};

var DebugPanel = leafletSrcExports.Layer.extend({
  initialize: function (options) {
    leafletSrcExports.setOptions(this, options);
  },

  onAdd: function (map) {
    this._title = leafletSrcExports.DomUtil.create(
      'caption',
      'mapml-debug-banner',
      this.options.pane
    );
    this._title.innerHTML = 'Debug mode';

    map.debug = {};
    map.debug._infoContainer = this._debugContainer = leafletSrcExports.DomUtil.create(
      'tbody',
      'mapml-debug-panel',
      this.options.pane
    );

    let infoContainer = map.debug._infoContainer;

    map.debug._tileCoord = leafletSrcExports.DomUtil.create(
      'tr',
      'mapml-debug-coordinates',
      infoContainer
    );
    map.debug._tileMatrixCoord = leafletSrcExports.DomUtil.create(
      'tr',
      'mapml-debug-coordinates',
      infoContainer
    );
    map.debug._mapCoord = leafletSrcExports.DomUtil.create(
      'tr',
      'mapml-debug-coordinates',
      infoContainer
    );
    map.debug._tcrsCoord = leafletSrcExports.DomUtil.create(
      'tr',
      'mapml-debug-coordinates',
      infoContainer
    );
    map.debug._pcrsCoord = leafletSrcExports.DomUtil.create(
      'tr',
      'mapml-debug-coordinates',
      infoContainer
    );
    map.debug._gcrsCoord = leafletSrcExports.DomUtil.create(
      'tr',
      'mapml-debug-coordinates',
      infoContainer
    );

    this._map.on('mousemove', this._updateCoords);
  },
  onRemove: function () {
    leafletSrcExports.DomUtil.remove(this._title);
    if (this._debugContainer) {
      leafletSrcExports.DomUtil.remove(this._debugContainer);
      this._map.off('mousemove', this._updateCoords);
    }
  },
  _updateCoords: function (e) {
    if (this.contextMenu._visible) return;
    let mapEl = this.options.mapEl,
      pointCoords = mapEl._map.project(e.latlng),
      scale = mapEl._map.options.crs.scale(+mapEl.zoom),
      pcrs = mapEl._map.options.crs.transformation.untransform(
        pointCoords,
        scale
      ),
      tileSize = mapEl._map.options.crs.options.crs.tile.bounds.max.x,
      pointI = pointCoords.x % tileSize,
      pointJ = pointCoords.y % tileSize;

    if (pointI < 0) pointI += tileSize;
    if (pointJ < 0) pointJ += tileSize;

    this.debug._tileCoord.innerHTML = `
      <th scope="row">tile: </th>
      <td>i: ${Math.trunc(pointI)}, </td>
      <td>j: ${Math.trunc(pointJ)}</td>
      `;
    this.debug._mapCoord.innerHTML = `
      <th scope="row">map: </th>
      <td>i: ${Math.trunc(e.containerPoint.x)}, </td>
      <td>j: ${Math.trunc(e.containerPoint.y)}</td>
      `;
    this.debug._gcrsCoord.innerHTML = `
      <th scope="row">gcrs: </th>
      <td>lon: ${e.latlng.lng.toFixed(6)}, </td>
      <td>lat: ${e.latlng.lat.toFixed(6)}</td>
      `;
    this.debug._tcrsCoord.innerHTML = `
      <th scope="row">tcrs: </th>
      <td>x: ${Math.trunc(pointCoords.x)}, </td>
      <td>y: ${Math.trunc(pointCoords.y)}</td>
      `;
    this.debug._tileMatrixCoord.innerHTML = `
      <th scope="row">tilematrix: </th>
      <td>column: ${Math.trunc(pointCoords.x / tileSize)}, </td>
      <td>row: ${Math.trunc(pointCoords.y / tileSize)}</td>
      `;
    this.debug._pcrsCoord.innerHTML = `
      <th scope="row">pcrs: </th>
      <td>easting: ${pcrs.x.toFixed(2)}, </td>
      <td>northing: ${pcrs.y.toFixed(2)}</td>
      `;
  }
});

var debugPanel = function (options) {
  return new DebugPanel(options);
};

var DebugGrid = leafletSrcExports.GridLayer.extend({
  initialize: function (options) {
    leafletSrcExports.setOptions(this, options);
    leafletSrcExports.GridLayer.prototype.initialize.call(this, this._map);
  },

  createTile: function (coords) {
    let tile = leafletSrcExports.DomUtil.create('div', 'mapml-debug-tile');
    tile.setAttribute('col', coords.x);
    tile.setAttribute('row', coords.y);
    tile.setAttribute('zoom', coords.z);
    tile.innerHTML = [
      `col: ${coords.x}`,
      `row: ${coords.y}`,
      `zoom: ${coords.z}`
    ].join(', ');

    tile.style.outline = '1px dashed red';
    return tile;
  }
});

var debugGrid = function (options) {
  return new DebugGrid(options);
};

var DebugVectors = leafletSrcExports.LayerGroup.extend({
  initialize: function (options) {
    leafletSrcExports.setOptions(this, options);
    leafletSrcExports.LayerGroup.prototype.initialize.call(this, this._map, options);
  },
  onAdd: function (map) {
    map.on('overlayremove', this._mapLayerUpdate, this);
    map.on('overlayadd', this._mapLayerUpdate, this);
    let center = map.options.crs.transformation.transform(
      leafletSrcExports.point(0, 0),
      map.options.crs.scale(0)
    );
    this._centerVector = leafletSrcExports.circle(map.options.crs.pointToLatLng(center, 0), {
      radius: 250,
      className: 'mapml-debug-vectors projection-centre'
    });
    this._centerVector.bindTooltip('Projection Center');

    this._addBounds(map);
  },
  onRemove: function (map) {
    this.clearLayers();
  },

  _addBounds: function (map) {
    // to delay the addBounds to wait for the layer.extentbounds / layer.layerbounds to be ready when the map-layer checked attribute is changed
    setTimeout(() => {
      let id = Object.keys(map._layers),
        layers = map._layers,
        colors = ['#FF5733', '#8DFF33', '#3397FF', '#E433FF', '#F3FF33'],
        j = 0;

      this.addLayer(this._centerVector);

      for (let i of id) {
        if (layers[i].layerBounds || layers[i].extentBounds) {
          let boundsArray;
          if (layers[i].layerBounds) {
            boundsArray = [
              layers[i].layerBounds.min,
              leafletSrcExports.point(layers[i].layerBounds.max.x, layers[i].layerBounds.min.y),
              layers[i].layerBounds.max,
              leafletSrcExports.point(layers[i].layerBounds.min.x, layers[i].layerBounds.max.y)
            ];
          } else {
            boundsArray = [
              layers[i].extentBounds.min,
              leafletSrcExports.point(layers[i].extentBounds.max.x, layers[i].extentBounds.min.y),
              layers[i].extentBounds.max,
              leafletSrcExports.point(layers[i].extentBounds.min.x, layers[i].extentBounds.max.y)
            ];
          }

          // boundsTestTag adds the value of from the <map-layer@data-testid> element
          // if it exists. this simplifies debugging because the svg path will be
          // tagged with the layer it came from
          let boundsTestTag =
            layers[i].extentBounds &&
            layers[i].options.linkEl.getLayerEl().hasAttribute('data-testid')
              ? layers[i].options.linkEl
                  .getLayerEl()
                  .getAttribute('data-testid')
              : layers[i].layerBounds &&
                layers[i].options?._leafletLayer?._layerEl?.hasAttribute(
                  'data-testid'
                )
              ? layers[i].options._leafletLayer._layerEl.getAttribute(
                  'data-testid'
                )
              : '';
          let boundsRect = projectedExtent(boundsArray, {
            className: this.options.className.concat(' ', boundsTestTag),
            color: colors[j % colors.length],
            weight: 2,
            opacity: 1,
            fillOpacity: 0.01,
            fill: true
          });
          if (layers[i].options._leafletLayer)
            boundsRect.bindTooltip(layers[i].options._leafletLayer._title, {
              sticky: true
            });
          this.addLayer(boundsRect);
          j++;
        }
      }

      if (map.totalLayerBounds) {
        let totalBoundsArray = [
          map.totalLayerBounds.min,
          leafletSrcExports.point(map.totalLayerBounds.max.x, map.totalLayerBounds.min.y),
          map.totalLayerBounds.max,
          leafletSrcExports.point(map.totalLayerBounds.min.x, map.totalLayerBounds.max.y)
        ];

        let totalBounds = projectedExtent(totalBoundsArray, {
          className: 'mapml-debug-vectors mapml-total-bounds',
          color: '#808080',
          weight: 5,
          opacity: 0.5,
          fill: false
        });
        this.addLayer(totalBounds);
      }
    }, 0);
  },

  _mapLayerUpdate: function (e) {
    this.clearLayers();
    this._addBounds(e.target);
  }
});

var debugVectors = function (options) {
  return new DebugVectors(options);
};

var ProjectedExtent = leafletSrcExports.Path.extend({
  getCenter: function (round) {
    let crs = this._map.options.crs;
    return crs.unproject(leafletSrcExports.bounds(this._locations).getCenter());
  },

  options: {
    className: 'mapml-debug-extent'
  },
  initialize: function (locations, options) {
    //locations passed in as pcrs coordinates
    this._locations = locations;
    leafletSrcExports.setOptions(this, options);
  },

  _project: function () {
    this._rings = [];
    let scale = this._map.options.crs.scale(this._map.getZoom()),
      map = this._map;
    for (let i = 0; i < this._locations.length; i++) {
      let pt0 = map.options.crs.transformation.transform(
        this._locations[i],
        scale
      );
      //substract the pixel origin from the pixel coordinates to get the location relative to map viewport
      this._rings.push(leafletSrcExports.point(pt0.x, pt0.y)._subtract(map.getPixelOrigin()));
    }
    //leaflet SVG renderer looks for and array of arrays to build polygons,
    //in this case it only deals with a rectangle so one closed array or points
    this._parts = [this._rings];
  },

  _update: function () {
    if (!this._map) return;
    this._renderer._updatePoly(this, true); //passing true creates a closed path i.e. a rectangle
  }
});

var projectedExtent = function (locations, options) {
  return new ProjectedExtent(locations, options);
};

/*
 * This file includes material copied from or derived from MapML.js
 * <https://github.com/Maps4HTML/MapML.js>.
 * Copyright 2015-2024 Canada Centre for Mapping and Earth Observation,
 * Natural Resources Canada, and the MapML.js contributors.
 * Licensed under the W3C Software and Document License
 * <http://www.w3.org/Consortium/Legal/2015/copyright-software-and-document>.
 * SPDX-License-Identifier: W3C-20150513
 *
 * Modified by Natural Resources Canada for @gcds-extensions/map.
 * See the NOTICE file in the root of this distribution for the full notice,
 * which must be retained in all copies and derivative works.
 */

var Crosshair = leafletSrcExports.Layer.extend({
  onAdd: function (map) {
    // SVG crosshair design from https://github.com/xguaita/Leaflet.MapCenterCoord/blob/master/src/icons/MapCenterCoordIcon1.svg?short_path=81a5c76
    // Optimized with SVGOMG: https://jakearchibald.github.io/svgomg/
    let svgInnerHTML = `<svg xmlns="http://www.w3.org/2000/svg" xml:space="preserve" viewBox="0 0 100 100"><g stroke="var(--gcds-color-white, #ffffff)" stroke-linecap="round" stroke-linejoin="round"><circle cx="50.028" cy="50.219" r="3.923" stroke-width="2" color="currentColor" overflow="visible"/><path stroke-width="3" d="M4.973 54.424h31.768a4.204 4.204 0 1 0 0-8.409H4.973A4.203 4.203 0 0 0 .77 50.22a4.203 4.203 0 0 0 4.204 4.205z" color="currentColor" overflow="visible"/><path stroke-width="3" d="M54.232 5.165a4.204 4.204 0 1 0-8.408 0v31.767a4.204 4.204 0 1 0 8.408 0V5.165z"/><path stroke-width="3" d="M99.288 50.22a4.204 4.204 0 0 0-4.204-4.205H63.317a4.204 4.204 0 1 0 0 8.409h31.767a4.205 4.205 0 0 0 4.204-4.205zM45.823 95.274a4.204 4.204 0 1 0 8.409 0V63.506a4.204 4.204 0 1 0-8.409 0v31.768z" color="currentColor" overflow="visible"/></g></svg>`;

    this._container = leafletSrcExports.DomUtil.create('div', 'mapml-crosshair', map._container);
    this._container.innerHTML = svgInnerHTML;
    map.isFocused = false;
    this._isQueryable = false;

    map.on(
      'layerchange layeradd layerremove overlayremove',
      this._toggleEvents,
      this
    );
    map.on('popupopen', this._isMapFocused, this);
    leafletSrcExports.DomEvent.on(
      map._container,
      'keydown keyup mousedown',
      this._isMapFocused,
      this
    );
    // Focus that a mouse press didn't cause (Tab, or a script) shows the
    // crosshair too. The press is noted in the capture phase, before
    // anything focuses the container in response to it.
    this._mousePressed = false;
    this._onMouseDownCapture = () => {
      this._mousePressed = true;
      setTimeout(() => (this._mousePressed = false), 0);
    };
    map._container.addEventListener(
      'mousedown',
      this._onMouseDownCapture,
      true
    );
    leafletSrcExports.DomEvent.on(map._container, 'focus', this._onFocus, this);

    this._addOrRemoveCrosshair();
  },

  onRemove: function (map) {
    map.off(
      'layerchange layeradd layerremove overlayremove',
      this._toggleEvents
    );
    map.off('popupopen', this._isMapFocused);
    leafletSrcExports.DomEvent.off(map._container, 'keydown keyup mousedown', this._isMapFocused);
    map._container.removeEventListener(
      'mousedown',
      this._onMouseDownCapture,
      true
    );
    leafletSrcExports.DomEvent.off(map._container, 'focus', this._onFocus, this);
  },

  _toggleEvents: function () {
    if (this._hasQueryableLayer()) {
      this._map.on('viewreset move moveend', this._addOrRemoveCrosshair, this);
    } else {
      this._map.off('viewreset move moveend', this._addOrRemoveCrosshair, this);
    }
    this._addOrRemoveCrosshair();
  },

  _addOrRemoveCrosshair: function (e) {
    if (this._hasQueryableLayer()) {
      this._container.removeAttribute('hidden');
    } else {
      this._container.setAttribute('hidden', '');
    }
  },

  _addOrRemoveMapOutline: function (e) {
    let mapContainer = this._map._container;
    if (this._map.isFocused && !this._outline) {
      this._outline = leafletSrcExports.DomUtil.create('div', 'mapml-outline', mapContainer);
    } else if (!this._map.isFocused && this._outline) {
      leafletSrcExports.DomUtil.remove(this._outline);
      delete this._outline;
    }
  },

  _hasQueryableLayer: function () {
    let layers = this._map.options.mapEl.layers;
    if (this._map.isFocused) {
      for (let layer of layers) {
        if (layer.queryable && layer.queryable()) {
          return true;
        }
      }
    }
    return false;
  },

  // Only the crosshair: the map's outline still waits for a key.
  _onFocus: function () {
    if (this._mousePressed) return;
    this._map.isFocused = true;
    this._addOrRemoveCrosshair();
  },

  // TODO: should be merged with the 'mapfocused' event emitted by mapml-viewer and map, not trivial
  _isMapFocused: function (e) {
    //set this._map.isFocused = true if arrow buttons are used
    if (!this._map._container.parentNode.activeElement) {
      this._map.isFocused = false;
      return;
    }
    let isLeafletContainer =
      this._map._container.parentNode.activeElement.classList.contains(
        'leaflet-container'
      );
    if (
      isLeafletContainer &&
      ['keydown'].includes(e.type) &&
      e.shiftKey &&
      e.keyCode === 9
    ) {
      this._map.isFocused = false;
    } else
      this._map.isFocused =
        isLeafletContainer && ['keyup', 'keydown'].includes(e.type);

    if (this._map.isFocused) this._map.fire('mapkeyboardfocused');
    this._addOrRemoveMapOutline();
    this._addOrRemoveCrosshair();
  }
});

var crosshair = function (options) {
  return new Crosshair(options);
};

/*
 * This file includes material copied from or derived from MapML.js
 * <https://github.com/Maps4HTML/MapML.js>.
 * Copyright 2015-2024 Canada Centre for Mapping and Earth Observation,
 * Natural Resources Canada, and the MapML.js contributors.
 * Licensed under the W3C Software and Document License
 * <http://www.w3.org/Consortium/Legal/2015/copyright-software-and-document>.
 * SPDX-License-Identifier: W3C-20150513
 *
 * Modified by Natural Resources Canada for @gcds-extensions/map.
 * See the NOTICE file in the root of this distribution for the full notice,
 * which must be retained in all copies and derivative works.
 */

var FeatureIndexOverlay = leafletSrcExports.Layer.extend({
  onAdd: function (map) {
    let svgInnerHTML = `<svg xmlns="http://www.w3.org/2000/svg" xml:space="preserve" viewBox="0 0 100 100"><path fill="none" stroke="var(--gcds-color-black, #000000)" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M0 0h100v100H0z" color="var(--gcds-color-black, #000000)" overflow="visible"/></svg>`;

    this._container = leafletSrcExports.DomUtil.create(
      'div',
      'mapml-feature-index-box',
      map._container
    );
    this._container.innerHTML = svgInnerHTML;

    this._output = leafletSrcExports.DomUtil.create(
      'output',
      'mapml-feature-index',
      map._container
    );
    this._output.setAttribute('role', 'status');
    this._output.setAttribute('aria-live', 'polite');
    this._output.setAttribute('aria-atomic', 'true');
    this._body = leafletSrcExports.DomUtil.create(
      'span',
      'mapml-feature-index-content',
      this._output
    );
    this._body.index = 0;
    this._output.initialFocus = false;
    this._addOrRemoveFeatureIndex();
  },

  onRemove: function (map) {
    this.disable();
    leafletSrcExports.DomUtil.remove(this._container);
    leafletSrcExports.DomUtil.remove(this._output);
  },

  // The overlay stays on the map, hidden, while disabled, so that it can be
  // switched on and off (the viewer's featureIndex property / featureindex
  // attribute, and its feature index control) without being rebuilt.
  enable: function () {
    if (this._enabled) return this;
    this._enabled = true;
    let map = this._map;
    map.on('focus blur popupclose', this._addOrRemoveFeatureIndex, this);
    map.on('moveend focus templatedfeatureslayeradd', this._checkOverlap, this);
    map.on('keydown', this._onKeyDown, this);
    // Switched on while the map has focus (e.g. by the feature index control,
    // which hands focus back to the map): show the overlay now.
    if (map.getContainer().matches(':focus')) {
      this._checkOverlap({ type: 'focus' });
      this._addOrRemoveFeatureIndex({ type: 'focus' });
    }
    return this;
  },

  disable: function () {
    if (!this._enabled) return this;
    this._enabled = false;
    let map = this._map;
    map.off('focus blur popupclose', this._addOrRemoveFeatureIndex, this);
    map.off(
      'moveend focus templatedfeatureslayeradd',
      this._checkOverlap,
      this
    );
    map.off('keydown', this._onKeyDown, this);
    this._output.initialFocus = false;
    this._output.popupClosed = false;
    this._body.innerHTML = '';
    this._body.index = 0;
    this._body.allFeatures = [];
    this._addOrRemoveFeatureIndex();
    return this;
  },

  _calculateReticleBounds: function () {
    let bnds = this._map.getPixelBounds();
    let center = bnds.getCenter();
    let wRatio =
      Math.abs(bnds.min.x - bnds.max.x) / this._map.options.mapEl.width;
    let hRatio =
      Math.abs(bnds.min.y - bnds.max.y) / this._map.options.mapEl.height;

    let reticleDimension = getComputedStyle(this._container).width.replace(
      /[^\d.]/g,
      ''
    );
    if (getComputedStyle(this._container).width.slice(-1) === '%') {
      reticleDimension =
        (reticleDimension * this._map.options.mapEl.width) / 100;
    }
    let w = (wRatio * reticleDimension) / 2;
    let h = (hRatio * reticleDimension) / 2;
    let minPoint = leafletSrcExports.point(center.x - w, center.y + h);
    let maxPoint = leafletSrcExports.point(center.x + w, center.y - h);
    let b = leafletSrcExports.bounds(minPoint, maxPoint);
    return Util.pixelToPCRSBounds(
      b,
      this._map.getZoom(),
      this._map.options.projection
    );
  },

  _checkOverlap: function (e) {
    if (e.type === 'focus') this._output.initialFocus = true;
    if (!this._output.initialFocus) return;
    if (this._output.popupClosed) {
      this._output.popupClosed = false;
      return;
    }

    this._map.fire('mapkeyboardfocused');

    let featureIndexBounds = this._calculateReticleBounds();
    let features = this._map.featureIndex.inBoundFeatures;
    let index = 1;
    let keys = Object.keys(features);
    let body = this._body;
    let noFeaturesMessage = document.createElement('span');
    noFeaturesMessage.innerHTML =
      this._map.options.mapEl.locale.fIndexNoFeatures;

    body.innerHTML = '';
    body.index = 0;

    body.allFeatures = [];
    keys.forEach((i) => {
      let layer = features[i].layer;
      let layers = features[i].layer._layers;
      let b = leafletSrcExports.bounds();

      if (features[i].bounds) {
        b = features[i].bounds;
      } else if (layers) {
        let keys = Object.keys(layers);
        keys.forEach((j) => {
          if (!b)
            b = leafletSrcExports.bounds(
              layer._layers[j]._bounds.min,
              layer._layers[j]._bounds.max
            );
          b.extend(layer._layers[j]._bounds.min);
          b.extend(layer._layers[j]._bounds.max);
        });
      } else if (layer._bounds) {
        b = leafletSrcExports.bounds(layer._bounds.min, layer._bounds.max);
      }

      if (featureIndexBounds.overlaps(b)) {
        let label = features[i].path.getAttribute('aria-label');

        if (index < 8) {
          body.appendChild(this._updateOutput(label, index, index));
        }
        if (index % 7 === 0 || index === 1) {
          body.allFeatures.push([]);
        }
        body.allFeatures[Math.floor((index - 1) / 7)].push({
          label,
          index,
          layer,
          path: features[i].path
        });
        if (body.allFeatures[1] && body.allFeatures[1].length === 1) {
          body.appendChild(this._updateOutput('More results', 0, 9));
        }
        index += 1;
      }
    });
    this._addToggleKeys();
    if (index === 1) {
      body.appendChild(noFeaturesMessage);
    }
  },

  _updateOutput: function (label, index, key) {
    let span = document.createElement('span');
    span.setAttribute('data-index', index);
    //", " adds a brief auditory pause when a screen reader is reading through the feature index
    //also prevents names with numbers + key from being combined when read
    span.innerHTML = `<kbd>${key}</kbd>` + ' ' + label + '<span>, </span>';
    return span;
  },

  _addToggleKeys: function () {
    let allFeatures = this._body.allFeatures;
    for (let i = 0; i < allFeatures.length; i++) {
      if (allFeatures[i].length === 0) return;
      if (allFeatures[i - 1]) {
        let label = 'Previous results';
        allFeatures[i].push({ label });
      }

      if (allFeatures[i + 1] && allFeatures[i + 1].length > 0) {
        let label = 'More results';
        allFeatures[i].push({ label });
      }
    }
  },

  _onKeyDown: function (e) {
    let body = this._body;
    let key = e.originalEvent.keyCode;
    if (key >= 49 && key <= 55) {
      if (!body.allFeatures[body.index]) return;
      let feature = body.allFeatures[body.index][key - 49];
      if (!feature) return;
      let layer = feature.layer;
      if (layer) {
        this._map.featureIndex.currentIndex = feature.index - 1;
        if (layer._popup) {
          this._map.closePopup();
          layer.openPopup();
        } else {
          // a feature without a popup (a linked one) is focused: the open
          // popup, another feature's, closes
          this._map.closePopup();
          // an area has no group: its stop is its path
          (layer.options.group ?? feature.path).focus();
        }
      }
    } else if (key === 56) {
      this._newContent(body, -1);
    } else if (key === 57) {
      this._newContent(body, 1);
    }
  },

  _newContent: function (body, direction) {
    let index = body.firstChild.getAttribute('data-index');
    let newContent = body.allFeatures[Math.floor((index - 1) / 7 + direction)];
    if (newContent && newContent.length > 0) {
      body.innerHTML = '';
      body.index += direction;
      for (let i = 0; i < newContent.length; i++) {
        let feature = newContent[i];
        let index = feature.index ? feature.index : 0;
        let key = i + 1;
        if (feature.label === 'More results') key = 9;
        if (feature.label === 'Previous results') key = 8;
        body.appendChild(this._updateOutput(feature.label, index, key));
      }
    }
  },

  _addOrRemoveFeatureIndex: function (e) {
    //Toggle aria-hidden attribute so screen reader rereads the feature index on focus
    if (!this._output.initialFocus) {
      this._output.setAttribute('aria-hidden', 'true');
    } else if (this._output.hasAttribute('aria-hidden')) {
      let obj = this;
      setTimeout(function () {
        obj._output.removeAttribute('aria-hidden');
      }, 100);
    }

    if (e && e.type === 'popupclose') {
      this._output.setAttribute('aria-hidden', 'true');
      this._output.popupClosed = true;
    } else if (e && e.type === 'focus') {
      this._container.removeAttribute('hidden');
      this._output.classList.remove('mapml-screen-reader-output');
      // this is a very subtle branch.  The event that gets handled below is a blur
      // event, which happens to have the e.target._popup property
      // when there will be a popup.  Because blur gets handled here, it doesn't
      // get handled in the next else if block, which would hide both the reticle
      // and the index menu, and then recursively call this method with no event
      // argument, which manipulates the aria-hidden attribute on the output
      // in order to have the screenreader read its contents when the focus returns
      // to (what exactly???).
    } else if (e && e.target._popup) {
      this._container.setAttribute('hidden', '');
    } else if (e && e.type === 'blur') {
      this._container.setAttribute('hidden', '');
      this._output.classList.add('mapml-screen-reader-output');
      this._output.initialFocus = false;
      this._addOrRemoveFeatureIndex();
    } else {
      // this is the default block, called when no event is passed (recursive call)
      this._container.setAttribute('hidden', '');
      this._output.classList.add('mapml-screen-reader-output');
    }
  }
});

// The user's (or user agent's) feature index preference, from
// M.options.featureIndexOverlayOption: 'on' or 'off' force the overlay's state,
// which the map can't then change; undefined (the default, false) leaves it to
// the viewer's featureindex attribute and featureIndex property. The
// mapml-extension sets the legacy boolean true, which means 'on'.
function featureIndexPreference() {
  const option = M.options.featureIndexOverlayOption;
  if (option === true || option === 'on') return 'on';
  if (option === 'off') return 'off';
  return undefined;
}

var featureIndexOverlay = function (options) {
  return new FeatureIndexOverlay(options);
};

/*
 * This file includes material copied from or derived from MapML.js
 * <https://github.com/Maps4HTML/MapML.js>.
 * Copyright 2015-2024 Canada Centre for Mapping and Earth Observation,
 * Natural Resources Canada, and the MapML.js contributors.
 * Licensed under the W3C Software and Document License
 * <http://www.w3.org/Consortium/Legal/2015/copyright-software-and-document>.
 * SPDX-License-Identifier: W3C-20150513
 *
 * Modified by Natural Resources Canada for @gcds-extensions/map.
 * See the NOTICE file in the root of this distribution for the full notice,
 * which must be retained in all copies and derivative works.
 */

// Material Symbols `campaign` (megaphone): the index is on.
const CAMPAIGN_PATH =
  'M720-440v-80h160v80H720Zm48 280-128-96 48-64 128 96-48 64Zm-80-480-48-64 128-96 48 64-128 96ZM200-200v-160h-40q-33 0-56.5-23.5T80-440v-80q0-33 23.5-56.5T160-600h160l200-120v480L320-360h-40v160h-80Zm240-182v-196l-98 58H160v80h182l98 58Zm120 36v-268q27 24 43.5 58.5T620-480q0 41-16.5 75.5T560-346ZM300-480Z';
// The Material Symbols `*_off` slash, cut out of the megaphone: the index is off.
const SLASH_PATH = 'M792-56 56-792l56-56 736 736-56 56Z';
const SVG_OPEN =
  '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" height="24" width="24" viewBox="0 -960 960 960" fill="currentColor">';
const CAMPAIGN_SVG = `${SVG_OPEN}<path d="${CAMPAIGN_PATH}"/></svg>`;
const CAMPAIGN_OFF_SVG =
  SVG_OPEN +
  '<mask id="mapml-feature-index-off" maskUnits="userSpaceOnUse" x="0" y="-960" width="960" height="960">' +
  '<rect x="0" y="-960" width="960" height="960" fill="#fff"/>' +
  `<path d="${SLASH_PATH}" stroke="#000" stroke-width="80"/></mask>` +
  `<path d="${CAMPAIGN_PATH}" mask="url(#mapml-feature-index-off)"/>` +
  `<path d="${SLASH_PATH}"/></svg>`;

// Toggles the feature index overlay (the reticle and its numbered list of the
// features under it). Opt-in with controlslist="featureindex"; ported from
// MapML-MapLibre / MapML-OpenLayers. The button drives the viewer's public
// featureIndex property and follows its mapml:featureindexchanged event; its
// icon shows the state, as the static button's lock does (a megaphone when the
// index is on, crossed out when it is off). When
// M.options.featureIndexOverlayOption forces the state, the button shows that
// state but is aria-disabled and ignores clicks: a user's accessibility
// preference can't be overridden from the map.
var FeatureIndexControl = leafletSrcExports.Control.extend({
  options: {
    position: 'topright'
  },
  _getLocale: function (map) {
    return map.options.mapEl && map.options.mapEl.locale
      ? map.options.mapEl.locale
      : M.options.locale;
  },
  onAdd: function (map) {
    this._mapEl = map.options.mapEl;
    this._locale = this._getLocale(map);
    let container = leafletSrcExports.DomUtil.create(
      'div',
      'mapml-feature-index-control leaflet-bar'
    );
    container.dataset.testid = 'feature-index-control';

    let button = leafletSrcExports.DomUtil.create(
      'button',
      'mapml-feature-index-button mapml-button',
      container
    );
    button.setAttribute('type', 'button');
    this._button = button;

    leafletSrcExports.DomEvent.disableClickPropagation(button);
    leafletSrcExports.DomEvent.on(button, 'click', leafletSrcExports.DomEvent.stop);
    leafletSrcExports.DomEvent.on(button, 'click', this._toggleFeatureIndex, this);

    this._onFeatureIndexChanged = () => this._updateButton();
    this._mapEl.addEventListener(
      'mapml:featureindexchanged',
      this._onFeatureIndexChanged
    );

    this._updateButton();

    return container;
  },

  onRemove: function (map) {
    this._mapEl.removeEventListener(
      'mapml:featureindexchanged',
      this._onFeatureIndexChanged
    );
  },

  _toggleFeatureIndex: function () {
    if (featureIndexPreference() !== undefined) return;
    this._mapEl.featureIndex = !this._mapEl.featureIndex;
    // The overlay shows only while the map has focus, so hand it back, as
    // the geolocation button does.
    this._map.getContainer().focus({ preventScroll: true });
  },

  _updateButton: function () {
    let forced = featureIndexPreference() !== undefined;
    let on = this._mapEl.featureIndex;
    let label = this._locale.btnFeatureIndex || 'Feature index';
    this._button.title = label;
    this._button.setAttribute('aria-label', label);
    this._button.setAttribute('aria-pressed', String(on));
    this._button.innerHTML = on ? CAMPAIGN_SVG : CAMPAIGN_OFF_SVG;
    // aria-disabled, not disabled: a natively disabled button gets no mouse
    // events, so a click on it would focus the map around it instead.
    if (forced) this._button.setAttribute('aria-disabled', 'true');
    else this._button.removeAttribute('aria-disabled');
  }
});

var featureIndexControl = function (options) {
  return new FeatureIndexControl(options);
};

/*
 * This file includes material copied from or derived from MapML.js
 * <https://github.com/Maps4HTML/MapML.js>.
 * Copyright 2015-2024 Canada Centre for Mapping and Earth Observation,
 * Natural Resources Canada, and the MapML.js contributors.
 * Licensed under the W3C Software and Document License
 * <http://www.w3.org/Consortium/Legal/2015/copyright-software-and-document>.
 * SPDX-License-Identifier: W3C-20150513
 *
 * Modified by Natural Resources Canada for @gcds-extensions/map.
 * See the NOTICE file in the root of this distribution for the full notice,
 * which must be retained in all copies and derivative works.
 */

var AttributionButton = leafletSrcExports.Control.Attribution.extend({
  _getLocale: function () {
    return this.options.mapEl && this.options.mapEl.locale
      ? this.options.mapEl.locale
      : M.options.locale;
  },
  onAdd: function (map) {
    map.attributionControl = this;
    this._container = leafletSrcExports.DomUtil.create('details', 'leaflet-control-attribution');
    this._container.dataset.testid = 'attribution-control';
    leafletSrcExports.DomEvent.disableClickPropagation(this._container);

    for (var i in map._layers) {
      if (map._layers[i].getAttribution) {
        this.addAttribution(map._layers[i].getAttribution());
      }
    }

    this._update();

    map.on('layeradd', this._addAttribution, this);

    let dialog = document.createElement('dialog');
    dialog.setAttribute('class', 'shortcuts-dialog');
    dialog.setAttribute('autofocus', '');
    dialog.onclick = function (e) {
      e.stopPropagation();
    };
    let locale = this._getLocale();
    dialog.innerHTML =
      `<b>${locale.kbdShortcuts} </b><button aria-label="${locale.btnClose}" onclick='this.parentElement.close()'><span aria-hidden="true">&#10005;</span></button>` +
      `<ul><b>${locale.kbdMovement}</b><li><kbd>&#8593</kbd> ${locale.kbdPanUp}</li><li><kbd>&#8595</kbd> ${locale.kbdPanDown}</li><li><kbd>&#8592</kbd> ${locale.kbdPanLeft}</li><li><kbd>&#8594</kbd> ${locale.kbdPanRight}</li><li><kbd>+</kbd> ${locale.btnZoomIn}</li><li><kbd>-</kbd> ${locale.btnZoomOut}</li><li><kbd>shift</kbd> + <kbd>&#8592/&#8593/&#8594/&#8595</kbd> 3x ${locale.kbdPanIncrement}</li><li><kbd>ctrl</kbd> + <kbd>&#8592/&#8593/&#8594/&#8595</kbd> 0.2x ${locale.kbdPanIncrement}</li><li><kbd>shift</kbd> + <kbd>+/-</kbd> ${locale.kbdZoom}</li></ul>` +
      `<ul><b>${locale.kbdFeature}</b><li><kbd>&#8592/&#8593</kbd> ${locale.kbdPrevFeature}</li><li><kbd>&#8594/&#8595</kbd> ${locale.kbdNextFeature}</li></ul>`;
    map._container.appendChild(dialog);

    return this._container;
  },

  _update: function () {
    if (!this._map) {
      return;
    }

    var attribs = [];

    for (var i in this._attributions) {
      if (this._attributions[i]) {
        attribs.push(i);
      }
    }

    var prefixAndAttribs = [];

    if (this.options.prefix) {
      prefixAndAttribs.push(this.options.prefix);
    }
    if (attribs.length) {
      prefixAndAttribs.push(attribs.join(', '));
    }
    let locale = this._getLocale();
    this._container.innerHTML =
      `<summary title="${locale.btnAttribution}" aria-label="${locale.btnAttribution}"><gcds-icon name="info-circle" aria-hidden="true" size="h2"></gcds-icon></summary>` +
      '<div class="mapml-attribution-container">' +
      `<button onclick="this.closest(\'.leaflet-container\').querySelector(\'.shortcuts-dialog\').showModal()" class="shortcuts-button mapml-button">${locale.kbdShortcuts}</button> | ` +
      prefixAndAttribs.join(' <span aria-hidden="true">|</span> ') +
      '</div>';
    this._container.setAttribute('role', 'group');
    this._container.setAttribute('aria-label', `${locale.btnAttribution}`);
  }
});

leafletSrcExports.Map.mergeOptions({
  attributionControl: false,
  toggleableAttributionControl: true
});

leafletSrcExports.Map.addInitHook(function () {
  if (this.options.toggleableAttributionControl) {
    attributionButton({ mapEl: this.options.mapEl }).addTo(this);
  }
});

var attributionButton = function (opts) {
  // Inline the Canada flag icon as data URL to avoid asset path resolution issues
  const flagIcon = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIxMiIgdmlld0JveD0iMCAwIDE1NS4zOCA3NS4wMSI+PHBhdGggZD0iTTAsMCAzNi44NCwwIDM2Ljg0LDc1LjAxIDAsNzUuMDF6IE0xMTguNTQsMCAxNTUuMzgsMCAxNTUuMzgsNzUuMDEgMTE4LjU0LDc1LjAxeiBNNzIuNTgsMTUuNjEsNzcuODQsNC45bDUuMjIsMTAuMzJjLjY1LDEuMDksMS4xOCwxLDIuMjIuNDhsNC40OS0yLjIyTDg2Ljg1LDI3Ljg5Yy0uNjEsMi44MywxLDMuNjYsMi43NSwxLjc0TDk2LDIyLjc5bDEuNywzLjg3Yy41NywxLjE3LDEuNDMsMSwyLjU3Ljc5bDYuNjEtMS4zOS0yLjIyLDguMzUsMCwuMThjLS4yNiwxLjA5LS43OCwyLC40NCwyLjUzbDIuMzUsMS4xN0w5My43Nyw0OS44MmMtMS4zOSwxLjQzLS45MSwxLjg3LS4zOSwzLjQ4bDEuMjYsMy44Ny0xMi43MS0yLjNjLTEuNTctLjM5LTIuNjYtLjM5LTIuNy44N2wuNTIsMTQuNThINzUuOTNsLjUyLTE0LjU0YzAtMS40My0xLjA5LTEuMzktMy42Ni0uODZMNjEsNTcuMThsMS41Mi0zLjg3Yy41Mi0xLjQ4LjY2LTIuNDgtLjUyLTMuNDhMNDguMTEsMzguNDZsMi41Ny0xLjU3Yy43NC0uNTcuNzgtMS4xNy4zOS0yLjQ0TDQ4LjQ2LDI2bDYuNywxLjQzYzEuODcuNDQsMi4zOSwwLDIuODctMWwxLjg3LTMuODNMNjYuNTIsMzBjMS4xNywxLjM5LDIuODMuNDgsMi4zMS0xLjUyTDY1LjY1LDEyLjg2bDQuOTIsMi44M2MuNzguNDgsMS42MS42MSwyLjA5LS4zIiBmaWxsPSIjRUIyRDM3Ii8+PC9zdmc+';
  const isFr = opts.mapEl && opts.mapEl.closest && opts.mapEl.closest(':lang(fr)') === opts.mapEl;
  const gcdsHref = isFr
    ? 'https://gcds-extensions.github.io/map/fr/'
    : 'https://gcds-extensions.github.io/map/en/';
  const gcdsLabel = isFr
    ? 'Système de design GC - Cartes'
    : 'GC Design System - Maps';
  const gcdsAlt = isFr
    ? 'Système de design du gouvernement du Canada - Cartes'
    : 'Government of Canada Design System - Maps';
  const options = Object.assign(opts, {
    prefix: `<img src="${flagIcon}" style="position: relative; top: 2px" alt="${gcdsAlt}"> <a href="${gcdsHref}">${gcdsLabel}</a> `
  });
  return new AttributionButton(options);
};

const gcdsExtMapCss = () => `       .leaflet-pane,  .leaflet-tile,  .leaflet-marker-icon,  .leaflet-marker-shadow,  .leaflet-tile-container,  .leaflet-pane > svg,  .leaflet-pane > canvas,  .leaflet-zoom-box,  .leaflet-image-layer,  .leaflet-layer {   position: absolute;   left: 0;   top: 0;   }  .leaflet-container {   overflow: hidden;   }  .leaflet-tile,  .leaflet-marker-icon,  .leaflet-marker-shadow {   -webkit-user-select: none;      -moz-user-select: none;           user-select: none;     -webkit-user-drag: none;   }    .leaflet-tile::selection {   background: transparent;  }    .leaflet-safari .leaflet-tile {   image-rendering: -webkit-optimize-contrast;   }    .leaflet-safari .leaflet-tile-container {   width: 1600px;   height: 1600px;   -webkit-transform-origin: 0 0;   }  .leaflet-marker-icon,  .leaflet-marker-shadow {   display: block;   }      .leaflet-container .leaflet-overlay-pane svg {   max-width: none !important;   max-height: none !important;   }  .leaflet-container .leaflet-marker-pane img,  .leaflet-container .leaflet-shadow-pane img,  .leaflet-container .leaflet-tile-pane img,  .leaflet-container img.leaflet-image-layer,  .leaflet-container .leaflet-tile {   max-width: none !important;   max-height: none !important;   width: auto;   padding: 0;   }    .leaflet-container img.leaflet-tile {      mix-blend-mode: plus-lighter;  }    .leaflet-container.leaflet-touch-zoom {   -ms-touch-action: pan-x pan-y;   touch-action: pan-x pan-y;   }  .leaflet-container.leaflet-touch-drag {   -ms-touch-action: pinch-zoom;      touch-action: none;   touch-action: pinch-zoom;  }  .leaflet-container.leaflet-touch-drag.leaflet-touch-zoom {   -ms-touch-action: none;   touch-action: none;  }  .leaflet-container {   -webkit-tap-highlight-color: transparent;  }  .leaflet-container a {   -webkit-tap-highlight-color: rgba(51, 181, 229, 0.4);  }  .leaflet-tile {   filter: inherit;   visibility: hidden;   }  .leaflet-tile-loaded {   visibility: inherit;   }  .leaflet-zoom-box {   width: 0;   height: 0;   -moz-box-sizing: border-box;        box-sizing: border-box;   z-index: 800;   }    .leaflet-overlay-pane svg {   -moz-user-select: none;   }    .leaflet-pane         { z-index: 400; }    .leaflet-tile-pane    { z-index: 200; }  .leaflet-overlay-pane { z-index: 400; }  .leaflet-shadow-pane  { z-index: 500; }  .leaflet-marker-pane  { z-index: 600; }  .leaflet-tooltip-pane   { z-index: 650; }  .leaflet-popup-pane   { z-index: 700; }    .leaflet-map-pane canvas { z-index: 100; }  .leaflet-map-pane svg    { z-index: 200; }    .leaflet-vml-shape {   width: 1px;   height: 1px;   }  .lvml {   behavior: url(#default#VML);   display: inline-block;   position: absolute;   }          .leaflet-control {   position: relative;   z-index: 800;   pointer-events: visiblePainted;    pointer-events: auto;   }  .leaflet-top,  .leaflet-bottom {   position: absolute;   z-index: 1000;   pointer-events: none;   }  .leaflet-top {   top: 0;   }  .leaflet-right {   right: 0;   }  .leaflet-bottom {   bottom: 0;   }  .leaflet-left {   left: 0;   }  .leaflet-control {   float: left;   clear: both;   }  .leaflet-right .leaflet-control {   float: right;   }  .leaflet-top .leaflet-control {   margin-top: 10px;   }  .leaflet-bottom .leaflet-control {   margin-bottom: 10px;   }  .leaflet-left .leaflet-control {   margin-left: 10px;   }  .leaflet-right .leaflet-control {   margin-right: 10px;   }          .leaflet-fade-anim .leaflet-popup {   opacity: 0;   -webkit-transition: opacity 0.2s linear;      -moz-transition: opacity 0.2s linear;           transition: opacity 0.2s linear;   }  .leaflet-fade-anim .leaflet-map-pane .leaflet-popup {   opacity: 1;   }  .leaflet-zoom-animated {   -webkit-transform-origin: 0 0;       -ms-transform-origin: 0 0;           transform-origin: 0 0;   }  svg.leaflet-zoom-animated {   will-change: transform;  }    .leaflet-zoom-anim .leaflet-zoom-animated {   -webkit-transition: -webkit-transform 0.25s cubic-bezier(0,0,0.25,1);      -moz-transition:    -moz-transform 0.25s cubic-bezier(0,0,0.25,1);           transition:         transform 0.25s cubic-bezier(0,0,0.25,1);   }  .leaflet-zoom-anim .leaflet-tile,  .leaflet-pan-anim .leaflet-tile {   -webkit-transition: none;      -moz-transition: none;           transition: none;   }    .leaflet-zoom-anim .leaflet-zoom-hide {   visibility: hidden;   }          .leaflet-interactive {   cursor: pointer;   }  .leaflet-grab {   cursor: -webkit-grab;   cursor:    -moz-grab;   cursor:         grab;   }  .leaflet-crosshair,  .leaflet-crosshair .leaflet-interactive {   cursor: crosshair;   }  .leaflet-popup-pane,  .leaflet-control {   cursor: auto;   }  .leaflet-dragging .leaflet-grab,  .leaflet-dragging .leaflet-grab .leaflet-interactive,  .leaflet-dragging .leaflet-marker-draggable {   cursor: move;   cursor: -webkit-grabbing;   cursor:    -moz-grabbing;   cursor:         grabbing;   }      .leaflet-marker-icon,  .leaflet-marker-shadow,  .leaflet-image-layer,  .leaflet-pane > svg path,  .leaflet-tile-container {   pointer-events: none;   }    .leaflet-marker-icon.leaflet-interactive,  .leaflet-image-layer.leaflet-interactive,  .leaflet-pane > svg path.leaflet-interactive,  svg.leaflet-image-layer.leaflet-interactive path {   pointer-events: visiblePainted;    pointer-events: auto;   }        .leaflet-container {   background: #ddd;   outline-offset: 1px;   }  .leaflet-container a {   color: #0078A8;   }  .leaflet-zoom-box {   border: 2px dotted #38f;   background: rgba(255,255,255,0.5);   }        .leaflet-container {   font-family: "Helvetica Neue", Arial, Helvetica, sans-serif;   font-size: 12px;   font-size: 0.75rem;   line-height: 1.5;   }          .leaflet-bar {   box-shadow: 0 1px 5px rgba(0,0,0,0.65);   border-radius: 4px;   }  .leaflet-bar a {   background-color: #fff;   border-bottom: 1px solid #ccc;   width: 26px;   height: 26px;   line-height: 26px;   display: block;   text-align: center;   text-decoration: none;   color: black;   }  .leaflet-bar a,  .leaflet-control-layers-toggle {   background-position: 50% 50%;   background-repeat: no-repeat;   display: block;   }  .leaflet-bar a:hover,  .leaflet-bar a:focus {   background-color: #f4f4f4;   }  .leaflet-bar a:first-child {   border-top-left-radius: 4px;   border-top-right-radius: 4px;   }  .leaflet-bar a:last-child {   border-bottom-left-radius: 4px;   border-bottom-right-radius: 4px;   border-bottom: none;   }  .leaflet-bar a.leaflet-disabled {   cursor: default;   background-color: #f4f4f4;   color: #bbb;   }    .leaflet-touch .leaflet-bar a {   width: 30px;   height: 30px;   line-height: 30px;   }  .leaflet-touch .leaflet-bar a:first-child {   border-top-left-radius: 2px;   border-top-right-radius: 2px;   }  .leaflet-touch .leaflet-bar a:last-child {   border-bottom-left-radius: 2px;   border-bottom-right-radius: 2px;   }        .leaflet-control-zoom-in,  .leaflet-control-zoom-out {   font: bold 18px 'Lucida Console', Monaco, monospace;   text-indent: 1px;   }    .leaflet-touch .leaflet-control-zoom-in, .leaflet-touch .leaflet-control-zoom-out  {   font-size: 22px;   }          .leaflet-control-layers {   box-shadow: 0 1px 5px rgba(0,0,0,0.4);   background: #fff;   border-radius: 5px;   }  .leaflet-control-layers-toggle {   background-image: url(images/layers.png);   width: 36px;   height: 36px;   }  .leaflet-retina .leaflet-control-layers-toggle {   background-image: url(images/layers-2x.png);   background-size: 26px 26px;   }  .leaflet-touch .leaflet-control-layers-toggle {   width: 44px;   height: 44px;   }  .leaflet-control-layers .leaflet-control-layers-list,  .leaflet-control-layers-expanded .leaflet-control-layers-toggle {   display: none;   }  .leaflet-control-layers-expanded .leaflet-control-layers-list {   display: block;   position: relative;   }  .leaflet-control-layers-expanded {   padding: 6px 10px 6px 6px;   color: #333;   background: #fff;   }  .leaflet-control-layers-scrollbar {   overflow-y: scroll;   overflow-x: hidden;   padding-right: 5px;   }  .leaflet-control-layers-selector {   margin-top: 2px;   position: relative;   top: 1px;   }  .leaflet-control-layers label {   display: block;   font-size: 13px;   font-size: 1.08333em;   }  .leaflet-control-layers-separator {   height: 0;   border-top: 1px solid #ddd;   margin: 5px -10px 5px -6px;   }      .leaflet-default-icon-path {    background-image: url(images/marker-icon.png);   }          .leaflet-container .leaflet-control-attribution {   background: #fff;   background: rgba(255, 255, 255, 0.8);   margin: 0;   }  .leaflet-control-attribution,  .leaflet-control-scale-line {   padding: 0 5px;   color: #333;   line-height: 1.4;   }  .leaflet-control-attribution a {   text-decoration: none;   }  .leaflet-control-attribution a:hover,  .leaflet-control-attribution a:focus {   text-decoration: underline;   }  .leaflet-attribution-flag {   display: inline !important;   vertical-align: baseline !important;   width: 1em;   height: 0.6669em;   }  .leaflet-left .leaflet-control-scale {   margin-left: 5px;   }  .leaflet-bottom .leaflet-control-scale {   margin-bottom: 5px;   }  .leaflet-control-scale-line {   border: 2px solid #777;   border-top: none;   line-height: 1.1;   padding: 2px 5px 1px;   white-space: nowrap;   -moz-box-sizing: border-box;        box-sizing: border-box;   background: rgba(255, 255, 255, 0.8);   text-shadow: 1px 1px #fff;   }  .leaflet-control-scale-line:not(:first-child) {   border-top: 2px solid #777;   border-bottom: none;   margin-top: -2px;   }  .leaflet-control-scale-line:not(:first-child):not(:last-child) {   border-bottom: 2px solid #777;   }    .leaflet-touch .leaflet-control-attribution,  .leaflet-touch .leaflet-control-layers,  .leaflet-touch .leaflet-bar {   box-shadow: none;   }  .leaflet-touch .leaflet-control-layers,  .leaflet-touch .leaflet-bar {   border: 2px solid rgba(0,0,0,0.2);   background-clip: padding-box;   }          .leaflet-popup {   position: absolute;   text-align: center;   margin-bottom: 20px;   }  .leaflet-popup-content-wrapper {   padding: 1px;   text-align: left;   border-radius: 12px;   }  .leaflet-popup-content {   margin: 13px 24px 13px 20px;   line-height: 1.3;   font-size: 13px;   font-size: 1.08333em;   min-height: 1px;   }  .leaflet-popup-content p {   margin: 17px 0;   margin: 1.3em 0;   }  .leaflet-popup-tip-container {   width: 40px;   height: 20px;   position: absolute;   left: 50%;   margin-top: -1px;   margin-left: -20px;   overflow: hidden;   pointer-events: none;   }  .leaflet-popup-tip {   width: 17px;   height: 17px;   padding: 1px;     margin: -10px auto 0;   pointer-events: auto;     -webkit-transform: rotate(45deg);      -moz-transform: rotate(45deg);       -ms-transform: rotate(45deg);           transform: rotate(45deg);   }  .leaflet-popup-content-wrapper,  .leaflet-popup-tip {   background: white;   color: #333;   box-shadow: 0 3px 14px rgba(0,0,0,0.4);   }  .leaflet-container a.leaflet-popup-close-button {   position: absolute;   top: 0;   right: 0;   border: none;   text-align: center;   width: 24px;   height: 24px;   font: 16px/24px Tahoma, Verdana, sans-serif;   color: #757575;   text-decoration: none;   background: transparent;   }  .leaflet-container a.leaflet-popup-close-button:hover,  .leaflet-container a.leaflet-popup-close-button:focus {   color: #585858;   }  .leaflet-popup-scrolled {   overflow: auto;   }    .leaflet-oldie .leaflet-popup-content-wrapper {   -ms-zoom: 1;   }  .leaflet-oldie .leaflet-popup-tip {   width: 24px;   margin: 0 auto;     -ms-filter: "progid:DXImageTransform.Microsoft.Matrix(M11=0.70710678, M12=0.70710678, M21=-0.70710678, M22=0.70710678)";   filter: progid:DXImageTransform.Microsoft.Matrix(M11=0.70710678, M12=0.70710678, M21=-0.70710678, M22=0.70710678);   }    .leaflet-oldie .leaflet-control-zoom,  .leaflet-oldie .leaflet-control-layers,  .leaflet-oldie .leaflet-popup-content-wrapper,  .leaflet-oldie .leaflet-popup-tip {   border: 1px solid #999;   }          .leaflet-div-icon {   background: #fff;   border: 1px solid #666;   }          .leaflet-tooltip {   position: absolute;   padding: 6px;   background-color: #fff;   border: 1px solid #fff;   border-radius: 3px;   color: #222;   white-space: nowrap;   -webkit-user-select: none;   -moz-user-select: none;   -ms-user-select: none;   user-select: none;   pointer-events: none;   box-shadow: 0 1px 3px rgba(0,0,0,0.4);   }  .leaflet-tooltip.leaflet-interactive {   cursor: pointer;   pointer-events: auto;   }  .leaflet-tooltip-top:before,  .leaflet-tooltip-bottom:before,  .leaflet-tooltip-left:before,  .leaflet-tooltip-right:before {   position: absolute;   pointer-events: none;   border: 6px solid transparent;   background: transparent;   content: "";   }        .leaflet-tooltip-bottom {   margin-top: 6px;  }  .leaflet-tooltip-top {   margin-top: -6px;  }  .leaflet-tooltip-bottom:before,  .leaflet-tooltip-top:before {   left: 50%;   margin-left: -6px;   }  .leaflet-tooltip-top:before {   bottom: 0;   margin-bottom: -12px;   border-top-color: #fff;   }  .leaflet-tooltip-bottom:before {   top: 0;   margin-top: -12px;   margin-left: -6px;   border-bottom-color: #fff;   }  .leaflet-tooltip-left {   margin-left: -6px;  }  .leaflet-tooltip-right {   margin-left: 6px;  }  .leaflet-tooltip-left:before,  .leaflet-tooltip-right:before {   top: 50%;   margin-top: -6px;   }  .leaflet-tooltip-left:before {   right: 0;   margin-right: -12px;   border-left-color: #fff;   }  .leaflet-tooltip-right:before {   left: 0;   margin-left: -12px;   border-right-color: #fff;   }        @media print {      .leaflet-control {    -webkit-print-color-adjust: exact;    print-color-adjust: exact;    }   }     .leaflet-control-locate {   --locate-control-icon-color: black;   --locate-control-active-color: #2074b6;   --locate-control-following-color: #fc8428; }  .leaflet-control-locate a .leaflet-control-locate-location-arrow {   background-color: var(--locate-control-icon-color);   width: 16px;   height: 16px;   margin: 7px;   display: inline-block;   -webkit-mask-position: center;   mask-position: center;   -webkit-mask-repeat: no-repeat;   mask-repeat: no-repeat; }  .leaflet-control-locate a .leaflet-control-locate-spinner {   background-color: var(--locate-control-icon-color);   width: 16px;   height: 16px;   margin: 7px;   display: inline-block;   -webkit-mask-position: center;   mask-position: center;   -webkit-mask-repeat: no-repeat;   mask-repeat: no-repeat; }  .leaflet-control-locate a .leaflet-locate-icon {   color: var(--locate-control-icon-color); }  .leaflet-control-locate a .leaflet-control-locate-location-arrow {   -webkit-mask-image: url("data:image/svg+xml;charset=UTF-8,<svg xmlns=\\"http://www.w3.org/2000/svg\\" viewBox=\\"0 0 512 512\\"><path d=\\"M445 4 29 195c-48 23-32 93 19 93h176v176c0 51 70 67 93 19L508 67c16-38-25-79-63-63z\\"/></svg>");   mask-image: url("data:image/svg+xml;charset=UTF-8,<svg xmlns=\\"http://www.w3.org/2000/svg\\" viewBox=\\"0 0 512 512\\"><path d=\\"M445 4 29 195c-48 23-32 93 19 93h176v176c0 51 70 67 93 19L508 67c16-38-25-79-63-63z\\"/></svg>"); }  .leaflet-control-locate a .leaflet-control-locate-spinner {   animation: 2s linear infinite leaflet-control-locate-spin;   -webkit-mask-image: url("data:image/svg+xml;charset=UTF-8,<svg xmlns=\\"http://www.w3.org/2000/svg\\" viewBox=\\"0 0 512 512\\"><path d=\\"M304 48a48 48 0 1 1-96 0 48 48 0 0 1 96 0zm-48 368a48 48 0 1 0 0 96 48 48 0 0 0 0-96zm208-208a48 48 0 1 0 0 96 48 48 0 0 0 0-96zM96 256a48 48 0 1 0-96 0 48 48 0 0 0 96 0zm13 99a48 48 0 1 0 0 96 48 48 0 0 0 0-96zm294 0a48 48 0 1 0 0 96 48 48 0 0 0 0-96zM109 61a48 48 0 1 0 0 96 48 48 0 0 0 0-96z\\"/></svg>");   mask-image: url("data:image/svg+xml;charset=UTF-8,<svg xmlns=\\"http://www.w3.org/2000/svg\\" viewBox=\\"0 0 512 512\\"><path d=\\"M304 48a48 48 0 1 1-96 0 48 48 0 0 1 96 0zm-48 368a48 48 0 1 0 0 96 48 48 0 0 0 0-96zm208-208a48 48 0 1 0 0 96 48 48 0 0 0 0-96zM96 256a48 48 0 1 0-96 0 48 48 0 0 0 96 0zm13 99a48 48 0 1 0 0 96 48 48 0 0 0 0-96zm294 0a48 48 0 1 0 0 96 48 48 0 0 0 0-96zM109 61a48 48 0 1 0 0 96 48 48 0 0 0 0-96z\\"/></svg>"); }  .leaflet-control-locate.active a .leaflet-control-locate-location-arrow {   background-color: var(--locate-control-active-color); }  .leaflet-control-locate.active a .leaflet-locate-icon {   color: var(--locate-control-active-color); }  .leaflet-control-locate.following a .leaflet-control-locate-location-arrow {   background-color: var(--locate-control-following-color); }  .leaflet-control-locate.following a .leaflet-locate-icon {   color: var(--locate-control-following-color); }  .leaflet-control-locate.locate-timeout a .leaflet-control-locate-spinner {   background-color: #f39c12; }  .leaflet-bar .leaflet-locate-text-active {   text-overflow: ellipsis;   white-space: nowrap;   align-items: center;   width: auto;   max-width: 200px;   padding: 0 10px;   display: flex;   overflow: hidden; }  .leaflet-bar .leaflet-locate-text-active .leaflet-locate-icon {   padding: 0 5px 0 0; }  .leaflet-touch .leaflet-bar .leaflet-locate-text-active {   width: 100%; }  .leaflet-control-locate-location circle {   animation: 4s infinite leaflet-control-locate-throb; }  @keyframes leaflet-control-locate-throb {   0% {     stroke-width: 1px;   }    50% {     stroke-width: 3px;     transform: scale(.8);   }    100% {     stroke-width: 1px;   } }  @keyframes leaflet-control-locate-spin {   0% {     transform: rotate(0);   }    100% {     transform: rotate(360deg);   } }      @font-face {   font-family: 'Lato';   src:     url('fonts/lato/gcds-lato.woff2') format('woff2'),     url('fonts/lato/gcds-lato.woff') format('woff');   font-weight: 700;   font-style: normal; }  @font-face {   font-family: 'Lato';   src:     url('fonts/lato/gcds-lato-italic.woff2') format('woff2'),     url('fonts/lato/gcds-lato-italic.woff') format('woff');   font-weight: 700;   font-style: italic; }   @font-face {   font-family: 'Noto Sans';   src:     url('fonts/noto-sans/gcds-noto-sans-light.woff2') format('woff2'),     url('fonts/noto-sans/gcds-noto-sans-light.woff') format('woff');   font-weight: 300;   font-style: normal; }  @font-face {   font-family: 'Noto Sans';   src:     url('fonts/noto-sans/gcds-noto-sans-light-italic.woff2') format('woff2'),     url('fonts/noto-sans/gcds-noto-sans-light-italic.woff') format('woff');   font-weight: 300;   font-style: italic; }  @font-face {   font-family: 'Noto Sans';   src:     url('fonts/noto-sans/gcds-noto-sans-regular.woff2') format('woff2'),     url('fonts/noto-sans/gcds-noto-sans-regular.woff') format('woff');   font-weight: 400;   font-style: normal; }  @font-face {   font-family: 'Noto Sans';   src:     url('fonts/noto-sans/gcds-noto-sans-regular-italic.woff2') format('woff2'),     url('fonts/noto-sans/gcds-noto-sans-regular-italic.woff') format('woff');   font-weight: 400;   font-style: italic; }  @font-face {   font-family: 'Noto Sans';   src:     url('fonts/noto-sans/gcds-noto-sans-medium.woff2') format('woff2'),     url('fonts/noto-sans/gcds-noto-sans-medium.woff') format('woff');   font-weight: 500;   font-style: normal; }  @font-face {   font-family: 'Noto Sans';   src:     url('fonts/noto-sans/gcds-noto-sans-medium-italic.woff2') format('woff2'),     url('fonts/noto-sans/gcds-noto-sans-medium-italic.woff') format('woff');   font-weight: 500;   font-style: italic; }  @font-face {   font-family: 'Noto Sans';   src:     url('fonts/noto-sans/gcds-noto-sans-semibold.woff2') format('woff2'),     url('fonts/noto-sans/gcds-noto-sans-semibold.woff') format('woff');   font-weight: 600;   font-style: normal; }  @font-face {   font-family: 'Noto Sans';   src:     url('fonts/noto-sans/gcds-noto-sans-semibold-italic.woff2') format('woff2'),     url('fonts/noto-sans/gcds-noto-sans-semibold-italic.woff') format('woff');   font-weight: 600;   font-style: italic; }  @font-face {   font-family: 'Noto Sans';   src:     url('fonts/noto-sans/gcds-noto-sans-bold.woff2') format('woff2'),     url('fonts/noto-sans/gcds-noto-sans-bold.woff') format('woff');   font-weight: 700;   font-style: normal; }  @font-face {   font-family: 'Noto Sans';   src:     url('fonts/noto-sans/gcds-noto-sans-bold-italic.woff2') format('woff2'),     url('fonts/noto-sans/gcds-noto-sans-bold-italic.woff') format('woff');   font-weight: 700;   font-style: italic; }   @font-face {   font-family: 'Noto Sans Mono';   src:     url('fonts/noto-sans-mono/gcds-noto-sans-mono.woff2') format('woff2'),     url('fonts/noto-sans-mono/gcds-noto-sans-mono.woff') format('woff');   font-weight: 400;   font-style: normal; }    :host {   --mapml-control-font-size: var(--gcds-font-sizes-text-small, 1.125rem);   --mapml-control-shadow: 0 0.0625rem 0.25rem -0.0625rem rgb(0 0 0 / 30%);   --mapml-panel-shadow: 0.125rem 0 0.3125rem rgb(0 0 0 / 20%);   --mapml-panel-tab-shadow: 0.125rem 0 0.1875rem rgb(0 0 0 / 10%); }  @media only screen and (width < 48em) {   :host {     --mapml-control-font-size: var(--gcds-font-sizes-text-small-mobile, 1rem);   } }    .leaflet-container {      background-color: transparent;      font-family: var(--gcds-font-families-body, 'Noto Sans', sans-serif);   max-height: 100%;   max-width: 100%;   min-height: 100%;   min-width: 100%;   width: 100% !important;   height: 100% !important; }   .leaflet-tile img {   position: absolute;   left: 0;   top: 0; }  .leaflet-fade-anim .leaflet-image-layer {   will-change: opacity; }  .leaflet-image-layer {   visibility: hidden; } .leaflet-image-loaded {   visibility: inherit; }   .leaflet-control-scale-line, .leaflet-container .leaflet-control-scale {   font-size: var(--mapml-control-font-size); } .leaflet-container .leaflet-control-attribution {   font-size: var(--mapml-control-font-size); }   .leaflet-container {   container: leafletmap / size; }  .mapml-control-scale {   inset-block-end: var(--gcds-spacing-100, 0.5rem);    inset-inline-start: 0; } @container leafletmap (max-height: 250px) {   .mapml-control-scale {     inset-inline-start: var(--gcds-spacing-600, 3rem);    } }   .leaflet-control-layers-overlays fieldset:disabled span.mapml-layer-item-name {   font-style: italic; }   .mapml-button {   background-color: transparent;   border: none;   border-radius: 0;   color: inherit;   font: inherit;   line-height: inherit;   margin: 0;   padding: 0;   overflow: hidden;   text-align: inherit;   text-transform: none;   -webkit-appearance: none;   -moz-appearance: none;   appearance: none; }   .leaflet-container a {   color: revert; }  .mapml-reload-button, .leaflet-control-container a, .leaflet-container a.leaflet-popup-close-button, .leaflet-container a.leaflet-popup-close-button:hover {   color: var(--gcds-color-black, #000); }  .mapml-layer-item-name a {   color: revert; }  .mapml-layer-item-legend-link {   display: inline-block;   margin-block-start: .25rem; }  .mapml-layer-item-legend-image {   display: block;   max-width: min(100%, 16rem);   height: auto;   border: 1px solid #e3e3e3;   border-radius: 2px; }  .leaflet-top .leaflet-control {   margin-block-start: var(--gcds-spacing-50, 0.25rem); }  .leaflet-left .leaflet-control {   margin-inline-start: var(--gcds-spacing-50, 0.25rem); }  .leaflet-bar a, .mapml-reload-button {   background-color: var(--gcds-color-white, #fff);   box-sizing: border-box;      width: var(--gcds-spacing-550, 2.75rem) !important;   height: var(--gcds-spacing-550, 2.75rem) !important;   line-height: var(--gcds-spacing-550, 2.75rem) !important;   font-size: var(--gcds-icon-font-size-h2-mobile, 2.1875rem) !important;    font-weight: var(--gcds-font-weights-bold, 700);   text-align: center; }  .mapml-reload-button:hover, .mapml-reload-button[aria-disabled='true'] {   background-color: var(--gcds-bg-light, #f2f2f2); }  .mapml-reload-button[aria-disabled='true'] {   cursor: default; }  button.mapml-button:disabled, .mapml-button[aria-disabled='true'] {   color: var(--gcds-disabled-text, #808080); }  button.mapml-contextmenu-item:disabled {   opacity: 0.3; }  .leaflet-control-layers-toggle {      width: var(--gcds-spacing-550, 2.75rem) !important;   height: var(--gcds-spacing-550, 2.75rem) !important; }  .leaflet-bar a, .leaflet-control-layers, .mapml-reload-button {   border-color: var(--gcds-color-grayscale-100, #e6e6e6) !important; }  .leaflet-control-layers, .mapml-reload-button {   border-radius: var(--gcds-border-radius-md, 0.375rem) !important; } .leaflet-touch .leaflet-bar a:last-child {   border-end-start-radius: var(--gcds-border-radius-md, 0.375rem) !important;   border-end-end-radius: var(--gcds-border-radius-md, 0.375rem) !important; } .leaflet-touch .leaflet-bar a:first-child {   border-start-start-radius: var(--gcds-border-radius-md, 0.375rem) !important;   border-start-end-radius: var(--gcds-border-radius-md, 0.375rem) !important; } .leaflet-touch .leaflet-control-layers, .leaflet-touch .leaflet-bar {   border-style: inherit; }   .mapml-contextmenu, .mapml-debug, .leaflet-bar, .leaflet-control-layers, .leaflet-popup-content-wrapper, .leaflet-tooltip-pane .leaflet-tooltip, .leaflet-touch .leaflet-control-layers, .leaflet-touch .leaflet-bar, .leaflet-popup-tip, .leaflet-container .leaflet-control-attribution {   box-shadow: var(--mapml-control-shadow); }   .leaflet-control-attribution a {   color: var(--gcds-link-default);   text-decoration: revert;    @media (hover: hover) {     &:hover {       text-decoration-thickness: var(--gcds-link-hover-decoration-thickness);       color: var(--gcds-link-hover);     }   }    &:visited:not(:focus) {     color: var(--gcds-link-visited);   }    &:focus {     background-color: var(--gcds-link-focus-background);     color: var(--gcds-link-focus-text);     border-radius: var(--gcds-link-focus-border-radius);     box-shadow: var(--gcds-link-focus-box-shadow);     outline: var(--gcds-link-focus-outline-width) solid var(--gcds-link-focus-background);     outline-offset: var(--gcds-link-focus-outline-offset);     text-decoration: none;   } }    .leaflet-container .leaflet-control-attribution {   --mapml-attribution-toggle-size: var(--gcds-icon-font-size-h2, 2.4375rem);   background-color: var(--gcds-bg-white, #fff);   border-radius: var(--gcds-spacing-300, 1.5rem);    color: currentColor;   margin: var(--gcds-spacing-50, 0.25rem);    min-height: var(--mapml-attribution-toggle-size);   min-width: var(--mapml-attribution-toggle-size);    padding: 0; }   @media only screen and (width < 48em) {   .leaflet-container .leaflet-control-attribution {     --mapml-attribution-toggle-size: var(--gcds-icon-font-size-h2-mobile, 2.1875rem);   } }  .leaflet-control-attribution summary {   -webkit-appearance: none;   appearance: none;   background: transparent;   border: 0;   display: flex;   align-items: center;   justify-content: center;   list-style: none;   margin: 0;   padding: 0;   border-radius: 100%;   position: absolute;   inset-block-end: 0;   inset-inline-end: 0;   width: var(--mapml-attribution-toggle-size);   height: var(--mapml-attribution-toggle-size); }  .leaflet-control-attribution summary::-webkit-details-marker {   display: none; }  .leaflet-control-attribution summary::marker {   content: ''; }  .leaflet-control-attribution summary gcds-icon {   display: block;   line-height: var(--gcds-base-line-height); }  .mapml-attribution-container {   padding-block: var(--gcds-spacing-50, 0.25rem);   padding-inline-end: calc(var(--mapml-attribution-toggle-size) + var(--gcds-spacing-50, 0.25rem));   padding-inline-start: var(--gcds-spacing-125, 0.625rem); }    .leaflet-control-zoom-in, .leaflet-control-zoom-out {   text-indent: unset; }    .leaflet-control-fullscreen a {   background-image: url("data:image/svg+xml,%0A%3Csvg width='26' height='52' xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink'%3E%3Cg transform='translate(0 -1000.4)'%3E%3Cuse transform='translate(0 26)' width='100%25' height='100%25' xlink:href='%23a'/%3E%3Cuse transform='translate(0 26)' width='100%25' height='100%25' xlink:href='%23b'/%3E%3Cuse transform='translate(0 26)' width='100%25' height='100%25' xlink:href='%23c'/%3E%3Cuse transform='translate(0 26)' width='100%25' height='100%25' xlink:href='%23d'/%3E%3Cpath id='a' transform='translate(0 1000.4)' d='M5 15v6h6v-2H7v-4z' color='%23000' fill='%23000'/%3E%3Cpath id='b' transform='translate(0 1000.4)' d='M21 15v6h-6v-2h4v-4z' color='%23000' fill='%23000'/%3E%3Cpath d='M10 1037.4v4l1 1h4l1-1v-4l-1-1h-4z' color='%23000' fill='%23000'/%3E%3Cpath id='d' d='M5 1011.4v-6h6v2H7v4z' color='%23000' fill='%23000'/%3E%3Cpath id='c' d='M21 1011.4v-6h-6v2h4v4z' color='%23000' fill='%23000'/%3E%3C/g%3E%3C/svg%3E");   background-repeat: no-repeat;   background-size: 2.375rem 4.75rem;    background-position: 0.1875rem 0.1875rem;  }   :host(:fullscreen) .leaflet-control-fullscreen a {   background-position: 0.1875rem -2.1875rem;  }  :host(:-webkit-full-screen) {   width: 100% !important;   height: 100% !important; }  :host(.leaflet-pseudo-fullscreen) {   position: fixed !important;   width: 100% !important;   height: 100% !important;   inset-block-start: 0 !important;   inset-inline-start: 0 !important;   z-index: 99999; }    .leaflet-control-layers.leaflet-control {   margin-inline: var(--gcds-spacing-50, 0.25rem);   padding: 0;   font-size: var(--mapml-control-font-size); }  .leaflet-control-layers-list {   padding: 0; }  .leaflet-control-layers fieldset {   margin: 0;   padding: 0;      border: 0;   min-height: var(--gcds-spacing-550, 2.75rem); }  .leaflet-control-layers label {   display: inline; }  .mapml-control-layers > :not(summary) {   display: block;   margin-block-start: var(--gcds-spacing-50, 0.25rem);   margin-inline-start: var(--gcds-spacing-175, 0.875rem);   width: calc(100% - var(--gcds-spacing-175, 0.875rem)); }  .mapml-layer-item-style > div {   display: flex; }  .mapml-layer-item-style input {   margin-inline-start: 0; }  .leaflet-control .leaflet-control-layers-toggle {   background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' height='24' width='24'%3E%3Cpath d='M0 0h24v24H0V0z' fill='none'/%3E%3Cpath d='m11.99 18.54-7.37-5.73L3 14.07l9 7 9-7-1.63-1.27zM12 16l7.36-5.73L21 9l-9-7-9 7 1.63 1.27L12 16zm0-11.47L17.74 9 12 13.47 6.26 9 12 4.53z'/%3E%3C/svg%3E");   background-size: var(--gcds-spacing-450, 2.25rem);  }   .leaflet-control-layers-selector {   margin-block-start: revert;   position: revert; }    .mapml-contextmenu {   border-radius: var(--gcds-border-radius-md, 0.375rem);   padding: var(--gcds-spacing-50, 0.25rem) 0;   background-color: var(--gcds-bg-white, #fff);   cursor: default;   position: absolute;   width: fit-content;   display: inline-block;   z-index: 10001; }  .mapml-contextmenu button.mapml-contextmenu-item {   color: var(--gcds-text-primary, #333);   font-size: var(--mapml-control-font-size);   line-height: var(--gcds-base-line-height, 1.6);   text-decoration: none;   padding: 0 var(--gcds-spacing-150, 0.75rem);   border-block-start: var(--gcds-border-width-sm, 0.0625rem) solid transparent;   border-block-end: var(--gcds-border-width-sm, 0.0625rem) solid transparent;   cursor: default;   width: 100%;   display: block; }  .mapml-contextmenu button.mapml-contextmenu-item.over {   background-color: var(--gcds-bg-light, #f2f2f2);   border-block-start: var(--gcds-border-width-sm, 0.0625rem) solid var(--gcds-bg-light, #f2f2f2);   border-block-end: var(--gcds-border-width-sm, 0.0625rem) solid var(--gcds-bg-light, #f2f2f2); }  .mapml-contextmenu-separator {   border-block-end: var(--gcds-border-width-sm, 0.0625rem) solid var(--gcds-color-grayscale-100, #e6e6e6);   margin: var(--gcds-spacing-50, 0.25rem) 0; }  .mapml-contextmenu.mapml-submenu {   width: 5rem;    margin-block-end: calc(-1 * var(--gcds-spacing-400, 2rem));   width: fit-content; }  @supports (contain: layout) {   .mapml-contextmenu {     position: fixed;   }   .mapml-contextmenu.mapml-submenu {     position: absolute;   } }  .mapml-contextmenu-item[aria-controls] span::after {   content: '>'; } @supports (list-style-type: disclosure-open) {   .mapml-contextmenu-item[aria-controls] span {     display: inline-block;   }   .mapml-contextmenu-item[aria-controls] span::after {     content: '';     display: list-item;     list-style-type: disclosure-closed;     margin-inline-start: var(--gcds-spacing-250, 1.25rem);   } }    .mapml-debug {   contain: content;   max-height: 100%;   max-width: 100%;   border-radius: var(--gcds-border-radius-md, 0.375rem);   padding-block: var(--gcds-spacing-50, 0.25rem);   padding-inline: var(--gcds-spacing-125, 0.625rem);   background-color: var(--gcds-bg-white, #fff);   cursor: default;   z-index: 1000;   position: absolute;   display: block;   inset-block-start: auto;   inset-inline-end: var(--gcds-spacing-50, 0.25rem);   inset-block-end: var(--gcds-spacing-50, 0.25rem);   inset-inline-start: var(--gcds-spacing-50, 0.25rem);   width: -webkit-fit-content;   width: -moz-fit-content;   width: fit-content;   font: inherit; }  .mapml-debug-banner {   font-weight: var(--gcds-font-weights-bold, 700);   text-transform: uppercase;   display: inline-block;   text-align: start;   line-height: var(--gcds-line-heights-text-small, 155%); }  .mapml-debug-panel, .mapml-debug-grid {   font-family: var(--gcds-font-families-monospace, 'Noto Sans Mono', monospace); }  .mapml-debug-tile {   text-indent: var(--gcds-spacing-75, 0.375rem);   line-height: var(--gcds-line-heights-text-small, 155%); }  .mapml-debug-coordinates {   padding-inline-start: var(--gcds-spacing-50, 0.25rem);   padding-inline-end: var(--gcds-spacing-50, 0.25rem); }  .mapml-debug, .mapml-debug * {   border-collapse: collapse;   border-spacing: 0; }  .mapml-debug-coordinates:empty {   display: none; }  .mapml-debug-coordinates > * {   display: inline; }  :host(.mapml-fullscreen-on) .mapml-debug-grid {   color: var(--gcds-color-white, #fff);      text-shadow:     0.0625rem 0.0625rem 0.0625rem var(--gcds-color-black, #000),     0.0625rem 0.0625rem 0.0625rem var(--gcds-color-black, #000); }    :host(.leaflet-drag-target) .leaflet-grab {   cursor: move;   cursor: -webkit-grabbing;   cursor: -moz-grabbing;   cursor: grabbing; }   :host(.leaflet-drag-target) .leaflet-control {   pointer-events: none; }   .mapml-popup-button, .leaflet-popup-close-button, .leaflet-control :not([draggable='true']), .mapml-contextmenu :not([draggable='true']) {   -webkit-user-drag: none; }   .leaflet-control, .mapml-contextmenu, .mapml-debug, .mapml-focus-buttons, .mapml-layer-item-settings summary {   -webkit-user-select: none;   -moz-user-select: none;   -ms-user-select: none;   user-select: none; }   .leaflet-control a::selection, .leaflet-popup-close-button::selection, .leaflet-control-attribution::selection {   background-color: transparent; }   .mapml-feature-index-box, .leaflet-tooltip, .leaflet-crosshair *, .mapml-layer-item-settings .mapml-control-layers summary label, .mapml-contextmenu-item > *, .mapml-link-preview {   pointer-events: none !important; }   .leaflet-container :focus {   outline-color: -webkit-focus-ring-color !important;   outline-style: auto !important;   outline-width: thin !important;   outline: revert !important; }  .leaflet-active:not(:focus) {   outline: unset !important; } .leaflet-container:not(:focus-within) .mapml-outline {   outline: 0; } .leaflet-container:not(:focus-within) .mapml-crosshair {   display: none; }   .leaflet-control a {   -webkit-tap-highlight-color: initial; }   .leaflet-zoom-box {   border: thin dotted;   background-color: rgba(255, 255, 255, 0.33);  }  label, input, button, summary {   cursor: pointer; }  .mapml-draggable, .mapml-draggable * {   cursor: row-resize; }  .leaflet-crosshair {   cursor: crosshair; }  [hidden] {   display: none !important; }     .leaflet-container .mapml-contextmenu, .leaflet-container .leaflet-control-container {   visibility: unset !important; }  .mapml-crosshair {   margin-block-start: calc(var(--gcds-spacing-450, 2.25rem) * -1);   margin-inline-start: calc(var(--gcds-spacing-450, 2.25rem) * -1);   width: var(--gcds-spacing-900, 4.5rem);   height: var(--gcds-spacing-900, 4.5rem);   inset-inline-start: 50%;   inset-block-start: 50%;   position: absolute;   z-index: 10000; }  .mapml-popup-button {   padding-block: 0;   padding-inline: var(--gcds-spacing-50, 0.25rem);   border: none;   text-align: center;   font-size: var(--gcds-icon-font-size-text-small-mobile, 1rem);    color: inherit;   text-decoration: none;   font-weight: var(--gcds-font-weights-bold, 700);   background: transparent;   white-space: nowrap;   box-sizing: border-box;      width: var(--gcds-spacing-550, 2.75rem);   height: var(--gcds-spacing-550, 2.75rem);   line-height: var(--gcds-spacing-550, 2.75rem); }  .mapml-zoom-link {   display: block;   text-align: center;   font-size: var(--mapml-control-font-size); }  .mapml-focus-buttons {   white-space: nowrap; }  .mapml-feature-count {   display: inline;   white-space: nowrap;   text-align: center;   padding: var(--gcds-spacing-25, 0.125rem);   font-size: var(--mapml-control-font-size); }  .mapml-focus-buttons button, .leaflet-container a.leaflet-popup-close-button {      width: var(--gcds-spacing-550, 2.75rem);   height: var(--gcds-spacing-550, 2.75rem);   min-width: var(--gcds-spacing-550, 2.75rem);   min-height: var(--gcds-spacing-550, 2.75rem);   line-height: var(--gcds-spacing-550, 2.75rem); } .leaflet-popup-content {   margin: 0;   min-width: min-content;   scrollbar-width: thin;   font-size: var(--mapml-control-font-size); } .mapml-popup-content {   padding-block-start: var(--gcds-spacing-550, 2.75rem);  } .mapml-focus-buttons {   display: block;   text-align: center; } .mapml-focus-buttons button {   display: inline-block;   padding: 0; } .leaflet-container a.leaflet-popup-close-button {   padding: 0;   font-size: 0;  } .leaflet-container a.leaflet-popup-close-button::before {   content: '\\2715';    font-size: var(--gcds-icon-font-size-text-small, 1.125rem);  } .leaflet-popup-content .mapml-feature-count {   margin: 0;   padding: 0 var(--gcds-spacing-50, 0.25rem);   line-height: var(--gcds-spacing-550, 2.75rem);  } .mapml-popup-content hr:last-of-type {   margin-block-end: 0;   border-block-end: 0;   border-block-start: var(--gcds-border-width-sm, 0.0625rem) solid var(--gcds-color-grayscale-100, #e6e6e6); } .mapml-popup-content :first-child {   margin-block-start: 0;   padding-block-start: 0; } .mapml-popup-content > :not(.mapml-focus-buttons) {   padding: 0 var(--gcds-spacing-200, 1rem); } .leaflet-popup-tip-container {   margin-block-start: -0.0625rem; }  .mapml-outline {   outline-style: auto;   outline-offset: -0.125rem;   z-index: 1000;   pointer-events: none;   position: absolute;   height: 100%;   width: 100%;   color: initial; }   @media print {   .leaflet-control {     -webkit-print-color-adjust: exact;     print-color-adjust: exact;   } }  .leaflet-pane > svg g.leaflet-interactive, svg.leaflet-image-layer.leaflet-interactive g {   pointer-events: visiblePainted;    pointer-events: auto; }  .mapml-link-preview {   position: absolute;   inset-inline-start: 0;   inset-block-end: 0;   background-color: var(--gcds-color-grayscale-100, #e6e6e6);   border-start-end-radius: var(--gcds-border-radius-md, 0.375rem);   z-index: 1050;   max-width: 60%; }  .mapml-link-preview > p {   margin-block-start: var(--gcds-spacing-50, 0.25rem);   margin-inline-end: var(--gcds-spacing-50, 0.25rem);   margin-block-end: var(--gcds-spacing-25, 0.125rem);   margin-inline-start: var(--gcds-spacing-50, 0.25rem);   color: var(--gcds-text-secondary, #595959);   text-overflow: ellipsis;   overflow-x: hidden;   white-space: nowrap; }    .mapml-button-icon {   pointer-events: none; }  .mapml-button-icon svg {   fill: currentColor; }  .mapml-layer-item, .mapml-layer-item * {   box-sizing: border-box; }  .mapml-layer-item, .mapml-layer-grouped-extents, .mapml-layer-extent {   background-color: var(--gcds-bg-white, #fff);   border: var(--gcds-border-width-sm, 0.0625rem) solid var(--gcds-bg-white, #fff);   margin: 0;   padding: 0; }  .mapml-layer-item:not(:last-of-type) {   border-block-end: var(--gcds-border-width-sm, 0.0625rem) solid var(--gcds-color-grayscale-100, #e6e6e6); } .mapml-layer-item[aria-grabbed='true'], .mapml-layer-extent[aria-grabbed='true'] {   border: var(--gcds-border-width-sm, 0.0625rem) solid var(--gcds-color-grayscale-100, #e6e6e6);   border-radius: 0; } .mapml-layer-item:first-of-type, .mapml-layer-extent:first-of-type {   border-start-start-radius: var(--gcds-border-radius-md, 0.375rem);   border-start-end-radius: var(--gcds-border-radius-md, 0.375rem); } .mapml-layer-item:last-of-type, .mapml-layer-extent:last-of-type {   border-end-start-radius: var(--gcds-border-radius-md, 0.375rem);   border-end-end-radius: var(--gcds-border-radius-md, 0.375rem); }  .mapml-layer-item-properties {   align-items: center;   display: flex;   justify-content: space-between;   padding-inline-start: var(--gcds-spacing-100, 0.5rem); } .mapml-layer-item-controls {   margin-inline-start: auto; }  .mapml-layer-item-controls button span {   font-size: var(--gcds-icon-font-size-text-small, 1.125rem);       font-weight: var(--gcds-font-weights-bold, 700);   vertical-align: middle; }  .mapml-layer-item-controls button svg {   vertical-align: text-bottom; }  .mapml-layer-item-controls, .mapml-layer-item-remove-control, .mapml-layer-item-settings-control {   align-items: center;   display: flex;   justify-content: center; }  .mapml-layer-item-remove-control, .mapml-layer-item-settings-control {      min-height: var(--gcds-spacing-550, 2.75rem);   min-width: var(--gcds-spacing-550, 2.75rem);   height: var(--gcds-spacing-550, 2.75rem);   width: var(--gcds-spacing-550, 2.75rem); }  label.mapml-layer-item-toggle {   display: inline-flex;   align-items: center;   width: 100%;    min-height: var(--gcds-spacing-550, 2.75rem);  }  .mapml-layer-item-name {   word-break: break-word;   padding-block-start: var(--gcds-spacing-50, 0.25rem);   padding-block-end: var(--gcds-spacing-50, 0.25rem);   padding-inline-start: var(--gcds-spacing-50, 0.25rem);   padding-inline-end: var(--gcds-spacing-200, 1rem); }  .mapml-layer-item-settings > * {   display: block;   padding-block-start: var(--gcds-spacing-50, 0.25rem);   padding-block-end: var(--gcds-spacing-50, 0.25rem);   padding-inline-start: var(--gcds-spacing-400, 2rem);   padding-inline-end: var(--gcds-spacing-200, 1rem); }  .mapml-screen-reader-output {   clip: rect(0 0 0 0);   clip-path: inset(50%);   height: 0.0625rem;   overflow: hidden;   position: absolute;   white-space: nowrap;   width: 0.0625rem; }  .mapml-screen-reader-output-scale {   clip: rect(0 0 0 0);   clip-path: inset(50%);   height: 0.0625rem;   overflow: hidden;   position: absolute;   white-space: nowrap;   width: 0.0625rem; }   .mapml-vector-container   svg   :is(     [role='link']:focus,     [role='link']:hover,     [role='link']:focus path,     [role='link']:hover path,     [role='link'] path:focus,     [role='link'] path:hover,     [role='button']:focus,     [role='button']:hover,     [role='button']:focus path,     [role='button']:hover path,     [role='button'] path:focus,     [role='button'] path:hover,     path[tabindex='0']:focus   ) {   stroke: var(--gcds-link-default, #1f497a);   stroke: LinkText; } .mapml-vector-container   svg   :is(     [role='link']:focus:not(:focus-visible),     [role='link']:focus:not(:focus-visible) path,     [role='link'] path:focus:not(:focus-visible),     [role='button']:focus:not(:focus-visible),     [role='button']:focus:not(:focus-visible) path,     [role='button'] path:focus:not(:focus-visible),     path[tabindex='0']:focus:not(:focus-visible)   ) {   outline: 0 !important; }    .mapml-layer-item-settings .mapml-layer-extent {   padding-inline-start: var(--gcds-spacing-350, 1.75rem); }  .mapml-layer-item-settings .mapml-layer-extent .mapml-layer-item-properties {   padding-inline-start: 0; }  .mapml-layer-item-settings .mapml-layer-extent .mapml-layer-item-details {   padding-inline-start: var(--gcds-spacing-300, 1.5rem); }   .mapml-feature-index-box {   margin-block-start: -8%;   margin-inline-start: -8%;   width: 16%;   inset-inline-start: 50%;   inset-block-start: 50%;   position: absolute;   z-index: 10000;   outline: var(--gcds-border-width-md, 0.125rem) solid var(--gcds-bg-white, #fff); }  .mapml-feature-index-box:after {   display: block;   content: '';   padding-block-start: 100%; }  .mapml-feature-index-box > svg {   position: absolute;   width: 100%;   height: 100%; }  .mapml-feature-index {   outline: var(--gcds-border-width-sm, 0.0625rem) solid var(--gcds-color-black, #000);   contain: content;   border-radius: var(--gcds-border-radius-md, 0.375rem);   background-color: var(--gcds-bg-white, #fff);   cursor: default;   z-index: 1000;   position: absolute;   inset-block-start: auto;   inset-inline: 0;   margin-inline: auto;   inset-block-end: var(--gcds-spacing-350, 1.75rem);   padding-block-start: var(--gcds-spacing-50, 0.25rem);   height: var(--gcds-spacing-1150, 5.75rem);   width: 28.125rem;   font-size: var(--mapml-control-font-size); } @container leafletmap (max-width: 650px ) {   .mapml-feature-index {     width: 70cqw;   } } @container leafletmap (max-width: 390px ) {   .mapml-feature-index {     inset-block-end: var(--gcds-spacing-1250, 6.25rem);   } } .mapml-feature-index-content > span {   width: 8.75rem;   white-space: nowrap;   overflow: hidden;   text-overflow: ellipsis;   display: inline-block;   padding-inline-start: var(--gcds-spacing-50, 0.25rem);   padding-inline-end: var(--gcds-spacing-50, 0.25rem); }  .shortcuts-dialog > ul > li > kbd, .mapml-feature-index-content > span > kbd {   background-color: var(--gcds-color-grayscale-150, #d9d9d9);   padding-inline-end: var(--gcds-spacing-50, 0.25rem);   padding-inline-start: var(--gcds-spacing-50, 0.25rem);   border-radius: var(--gcds-border-radius-md, 0.375rem); }  .mapml-feature-index-content > span > span {   clip: rect(0 0 0 0);   clip-path: inset(50%);   height: 0.0625rem;   overflow: hidden;   position: absolute;   white-space: pre;   width: 0.0625rem; }  .shortcuts-dialog > button {   position: absolute;   inset-inline-end: var(--gcds-spacing-100, 0.5rem);   inset-block-start: var(--gcds-spacing-100, 0.5rem);   display: inline-flex;   align-items: center;   justify-content: center;   font-size: var(--gcds-icon-font-size-text-small, 1.125rem);    padding: var(--gcds-spacing-50, 0.25rem);   line-height: 1; }  .shortcuts-dialog {   position: relative;   font-size: var(--mapml-control-font-size); }  .shortcuts-dialog > ul {   padding: 0;   list-style-type: none; }  .mapml-tile-group > svg {   overflow: visible; }  :host {      all: initial;       display: inline-block;   background-color: var(--gcds-bg-white, #fff);      height: 9.375rem;   width: 18.75rem;   contain: layout size;   border-width: var(--gcds-border-width-md, 0.125rem);   border-style: inset;  }   :host([frameborder='0']) {   border-width: 0; }   :host(.mapml-fullscreen-on) {   background-color: var(--gcds-bg-white, #fff); }  .mapml-map-container {   width: 100%;   height: 100%;   display: block; }   @layer reset, default, display, size, variant, hover, visited, focus;  @layer reset {   :host {          position: relative;           aspect-ratio: var(--map-aspect, auto);   } }  @layer default {   :host {          border: var(--gcds-border-width-md, 0.125rem) inset;     cursor: pointer;     transition: all 0.35s;    }       :host([hidden]) {     display: none !important;   } }      .mapml-search-control {   z-index: 1000; } .mapml-search-button {      width: var(--gcds-spacing-550, 2.75rem);   height: var(--gcds-spacing-550, 2.75rem);   line-height: var(--gcds-spacing-550, 2.75rem);   display: flex;   align-items: center;   justify-content: center;   cursor: pointer;   background: var(--gcds-bg-white, #fff);   border: none;   border-radius: var(--gcds-border-radius-md, 0.375rem);   padding: 0; } .mapml-search-button:hover {   background: var(--gcds-bg-light, #f2f2f2); } .mapml-search-button[aria-disabled='true'] {   cursor: default; } .mapml-search-button[aria-disabled='true']:hover {   background: var(--gcds-bg-white, #fff); } .mapml-search-panel[hidden] {   display: none !important; } .mapml-search-panel {   position: absolute;   inset-block-start: 0;   inset-inline-start: 0;   width: 15.625rem;    height: 100%;   background: var(--gcds-bg-white, #fff);   box-shadow: var(--mapml-panel-shadow);   display: flex;   flex-direction: column;   --mapml-search-panel-offset: -100%;   transform: translateX(var(--mapml-search-panel-offset));   transition: transform 0.2s ease-in-out;    z-index: 10000; } .mapml-search-panel:dir(rtl) {   --mapml-search-panel-offset: 100%; } .mapml-search-panel.mapml-search-panel-open {   --mapml-search-panel-offset: 0; } .mapml-search-input {   width: calc(100% - 2 * var(--gcds-spacing-100, 0.5rem));    margin: var(--gcds-spacing-100, 0.5rem);   padding-block: var(--gcds-spacing-75, 0.375rem);   padding-inline: var(--gcds-spacing-100, 0.5rem);   border: var(--gcds-border-width-sm, 0.0625rem) solid var(--gcds-color-grayscale-200, #ccc);   border-radius: var(--gcds-border-radius-md, 0.375rem);   font-family: inherit;   font-size: var(--mapml-control-font-size);   box-sizing: border-box; } .mapml-search-input:focus {   outline: var(--gcds-border-width-md, 0.125rem) solid var(--gcds-input-focus-border, #1354ec);   border-color: var(--gcds-input-focus-border, #1354ec); } .mapml-search-results {   flex: 1;   overflow-y: auto;   padding-block-start: 0;   padding-inline: var(--gcds-spacing-100, 0.5rem);   padding-block-end: var(--gcds-spacing-100, 0.5rem); } .mapml-search-result {   display: block;   width: 100%;   padding: var(--gcds-spacing-100, 0.5rem);   border: none;   border-block-end: var(--gcds-border-width-sm, 0.0625rem) solid var(--gcds-color-grayscale-100, #e6e6e6);   background: var(--gcds-bg-white, #fff);   text-align: start;   font-family: inherit;   font-size: var(--mapml-control-font-size);   cursor: pointer;   white-space: nowrap;   overflow: hidden;   text-overflow: ellipsis; } .mapml-search-result:hover {   background: var(--gcds-bg-light, #f2f2f2); } .mapml-search-result:focus {   outline: var(--gcds-border-width-md, 0.125rem) solid var(--gcds-focus-border, #1354ec);   outline-offset: calc(-1 * var(--gcds-border-width-md, 0.125rem)); } .mapml-search-close {   position: absolute;   inset-inline-end: calc(var(--gcds-spacing-300, 1.5rem) * -1);    inset-block-start: 50%;   transform: translateY(-50%);   width: var(--gcds-spacing-300, 1.5rem);    height: var(--gcds-spacing-450, 2.25rem);    display: flex;   align-items: center;   justify-content: center;   cursor: pointer;   background: var(--gcds-bg-white, #fff);   border: var(--gcds-border-width-sm, 0.0625rem) solid var(--gcds-color-grayscale-200, #ccc);   border-inline-start: none;   border-start-start-radius: 0;   border-start-end-radius: var(--gcds-border-radius-md, 0.375rem);   border-end-end-radius: var(--gcds-border-radius-md, 0.375rem);   border-end-start-radius: 0;   box-shadow: var(--mapml-panel-tab-shadow);   visibility: hidden; } .mapml-search-panel-open .mapml-search-close {   visibility: visible; }   .mapml-static-control.leaflet-control {   margin-inline-end: var(--gcds-spacing-50, 0.25rem); } button.mapml-static-button {      width: var(--gcds-spacing-550, 2.75rem);   height: var(--gcds-spacing-550, 2.75rem);   line-height: var(--gcds-spacing-550, 2.75rem);   display: flex;   align-items: center;   justify-content: center;   cursor: pointer;   background: var(--gcds-bg-white, #fff);   border: none;   border-radius: var(--gcds-border-radius-md, 0.375rem);   padding: 0;   color: var(--gcds-text-primary, #333); } button.mapml-static-button:hover {   background: var(--gcds-bg-light, #f2f2f2); }   .mapml-feature-index-control.leaflet-control {   margin-inline-end: var(--gcds-spacing-50, 0.25rem); } button.mapml-feature-index-button {      width: var(--gcds-spacing-550, 2.75rem);   height: var(--gcds-spacing-550, 2.75rem);   line-height: var(--gcds-spacing-550, 2.75rem);   display: flex;   align-items: center;   justify-content: center;   cursor: pointer;   background: var(--gcds-bg-white, #fff);   border: none;   border-radius: var(--gcds-border-radius-md, 0.375rem);   padding: 0;   color: var(--gcds-text-primary, #333); } button.mapml-feature-index-button:hover {   background: var(--gcds-bg-light, #f2f2f2); }  button.mapml-feature-index-button[aria-disabled='true'], button.mapml-feature-index-button[aria-disabled='true']:hover {   cursor: not-allowed;   background: var(--gcds-bg-light, #f2f2f2); } `;

const GcdsExtMap = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
    }
    get el() { return getElement(this); }
    // Mirror the observedAttributes as Stencil props
    // lat, lon and zoom are numbers read from their attributes, which setting
    // them writes at once, as MapML.js's mapml-viewer.js (accessor props, as
    // map-layer's opacity). Neither moves the map: zoomTo() does.
    get lat() {
        return +(this.el.hasAttribute('lat') ? this.el.getAttribute('lat') : 0);
    }
    set lat(val) {
        if (val && this.el.getAttribute('lat') !== String(val)) {
            this.el.setAttribute('lat', String(val));
        }
    }
    get lon() {
        return +(this.el.hasAttribute('lon') ? this.el.getAttribute('lon') : 0);
    }
    set lon(val) {
        if (val && this.el.getAttribute('lon') !== String(val)) {
            this.el.setAttribute('lon', String(val));
        }
    }
    get zoom() {
        return +(this.el.hasAttribute('zoom') ? this.el.getAttribute('zoom') : 0);
    }
    set zoom(val) {
        const parsed = parseInt(String(val), 10);
        if (!isNaN(parsed) &&
            parsed >= 0 &&
            parsed <= 25 &&
            this.el.getAttribute('zoom') !== String(parsed)) {
            this.el.setAttribute('zoom', String(parsed));
        }
    }
    projection = 'OSMTILE';
    // Note: width/height are NOT Stencil props - they're managed via custom properties and MutationObserver
    // @Prop() width?: string;
    // @Prop() height?: string;
    controls = false;
    static = false;
    _controlslist;
    // The featureindex attribute; the element's featureIndex property is
    // bridged onto it in connectedCallback (it doesn't add the attribute).
    _featureindex;
    locale;
    _controlsList;
    _source;
    _history = [];
    _historyIndex = -1;
    _traversalCall = false;
    // Private properties that mirror the original (will be set in componentDidLoad)
    _map;
    // private locale: any; // TODO: Use when implementing locale support
    _container;
    mapCaptionObserver;
    _featureIndexOverlay;
    _featureIndexActive;
    _relayMapFocus;
    _zoomControl;
    _layerControl;
    _reloadButton;
    _fullScreenControl;
    _geolocationButton;
    _scaleBar;
    _searchButton;
    _staticButton;
    _featureIndexControl;
    _sizeStyleSheet;
    _hideElementsStyle;
    _isInitialized = false;
    _debug;
    _restoringProjection = false;
    // @ts-ignore 
    _crosshair;
    _boundDropHandler;
    _boundDragoverHandler;
    _boundKeydownHandler;
    _boundFullscreenChangeHandler;
    // see comments below regarding attributeChangedCallback vs. getter/setter
    // usage.  Effectively, the user of the element must use the property, not
    // the getAttribute/setAttribute/removeAttribute DOM API, because the latter
    // calls don't result in the getter/setter being called (so you have to use
    // the getter/setter directly)
    controlsChanged(newValue) {
        // Mirror original controls setter logic
        if (this._map) {
            if (newValue) {
                this._showControls();
            }
            else {
                this._hideControls();
            }
        }
    }
    controlsListChanged(newValue) {
        if (this._controlsList) {
            this._controlsList.value = newValue;
            // Re-toggle controls to apply the new controlslist filtering
            if (this._map) {
                this._toggleControls();
            }
        }
    }
    featureIndexAttributeChanged(newValue) {
        if (this._map && featureIndexPreference() === undefined) {
            this._setFeatureIndex(newValue !== null && newValue !== undefined);
        }
    }
    // Whether the feature index overlay is on. The featureindex attribute turns
    // it on; setting this property doesn't add the attribute, but setting it to
    // false removes it. A user's M.options.featureIndexOverlayOption wins over
    // both.
    get featureIndex() {
        return Boolean(this._featureIndexActive);
    }
    set featureIndex(value) {
        if (featureIndexPreference() !== undefined)
            return;
        const on = Boolean(value);
        this._setFeatureIndex(on);
        if (!on && this.el.hasAttribute('featureindex')) {
            this.el.removeAttribute('featureindex');
        }
    }
    get controlsList() {
        return this._controlsList;
    }
    set controlsList(value) {
        if (this._controlsList && (typeof value === 'string' || value === null)) {
            if (value) {
                this.el.setAttribute('controlslist', value);
            }
            else {
                this.el.removeAttribute('controlslist');
            }
            // DOMTokenList automatically reflects the attribute change
            // Re-toggle controls based on new attribute value
            if (this._map) {
                this._toggleControls();
            }
        }
    }
    // Note: width/height watchers removed - handled via MutationObserver instead
    // since they're not Stencil @Prop() anymore
    // Note: lat, lon, and zoom are NOT watched because in mapml-viewer, changing these
    // attributes does not change the map position/zoom. These attributes are only 
    // updated by map events to reflect the current state for external observers.
    async projectionChanged(newValue, oldValue) {
        if (this._restoringProjection)
            return;
        // As MapML.js's projection setter: the projection only changes, and is
        // reflected to the attribute, once it is defined; until then the
        // property keeps its value, and a name that is never defined throws.
        if (newValue && !window.M[newValue]) {
            this._restoringProjection = true;
            this.projection = oldValue;
            this._restoringProjection = false;
            try {
                await this.whenProjectionDefined(newValue);
            }
            catch {
                throw new Error('Undefined projection: ' + newValue);
            }
            this.projection = newValue;
            return;
        }
        if (newValue && this.el.getAttribute('projection') !== newValue) {
            this.el.setAttribute('projection', newValue);
        }
        if (newValue && this._map && this._map.options.projection !== newValue) {
            const reconnectLayers = () => {
                // save map location, and the zoom in the new CRS that keeps the scale
                let lat = this.lat;
                let lon = this.lon;
                let zoom = Util.nearestScaleZoom(this._map.options.crs, this.zoom, window.M[newValue]);
                // saving the lat, lon and zoom is necessary because Leaflet seems
                // to try to compensate for the change in the scales for each zoom
                // level in the crs by changing the zoom level of the map when
                // you set the map crs. So, we save the current view for use below
                // when all the layers' reconnections have settled.
                // leaflet doesn't like this: https://github.com/Leaflet/Leaflet/issues/2553
                this._map.options.crs = window.M[newValue];
                this._map.options.projection = newValue;
                let layersReady = [];
                this._map.announceMovement?.disable();
                // Get all map-layer and layer- elements and reconnect them
                const layers = this.el.querySelectorAll('map-layer,layer-');
                for (let layer of Array.from(layers)) {
                    layer.removeAttribute('disabled');
                    let reAttach = this.el.removeChild(layer);
                    this.el.appendChild(reAttach);
                    if (reAttach.whenReady) {
                        layersReady.push(reAttach.whenReady());
                    }
                }
                return Promise.allSettled(layersReady).then(() => {
                    // use the saved map location to ensure it is correct after
                    // changing the map CRS. Specifically affects projection
                    // upgrades, e.g. https://maps4html.org/experiments/custom-projections/BNG/
                    // see leaflet bug: https://github.com/Leaflet/Leaflet/issues/2553
                    // Skip restoration if there's only one layer - link traversal case where layer.zoomTo() should control zoom
                    const layers = this.el.layers;
                    if (layers.length === 1) {
                        const layer = layers[0];
                        if (layer.extent) {
                            this._map.setMinZoom(layer.extent.zoom.minZoom);
                            this._map.setMaxZoom(layer.extent.zoom.maxZoom);
                        }
                    }
                    this.zoomTo(lat, lon, zoom);
                    if (window.M.options.announceMovement)
                        this._map.announceMovement?.enable();
                    // required to delay until map-extent.disabled is correctly set
                    // which happens as a result of map-layer._validateDisabled()
                    // which happens so much we have to delay until the calls are
                    // completed
                    setTimeout(() => {
                        this.el.dispatchEvent(new CustomEvent('map-projectionchange'));
                    }, 0);
                });
            };
            const connect = reconnectLayers.bind(this);
            try {
                await this.whenProjectionDefined(newValue);
                await connect();
                if (this._map && this._map.options.projection !== oldValue) {
                    // this doesn't completely work either
                    this._resetHistory();
                }
                if (this._debug) {
                    // Toggle debug twice to refresh it with new projection
                    for (let i = 0; i < 2; i++)
                        this.toggleDebug();
                }
            }
            catch {
                throw new Error('Undefined projection: ' + newValue);
            }
        }
    }
    // Note: zoom is NOT watched because in mapml-viewer, changing the zoom attribute
    // does not change the map zoom. The zoom attribute is only updated by map events
    // to reflect the current state for external observers.
    // Note: instead of layers getter here, gcds-ext-map.layers property is exposed via Object.defineProperty in componentDidLoad
    get extent() {
        let map = this._map, pcrsBounds = Util.pixelToPCRSBounds(map.getPixelBounds(), map.getZoom(), map.options.projection);
        let formattedExtent = Util._convertAndFormatPCRS(pcrsBounds, map.options.crs, this.projection);
        // get min/max zoom from layers at this moment
        let minZoom = Infinity, maxZoom = -Infinity;
        const layers = this.el.layers;
        for (let i = 0; i < layers.length; i++) {
            if (layers[i].extent) {
                if (layers[i].extent.zoom.minZoom < minZoom)
                    minZoom = layers[i].extent.zoom.minZoom;
                if (layers[i].extent.zoom.maxZoom > maxZoom)
                    maxZoom = layers[i].extent.zoom.maxZoom;
            }
        }
        formattedExtent.zoom = {
            minZoom: minZoom !== Infinity ? minZoom : map.getMinZoom(),
            maxZoom: maxZoom !== -Infinity ? maxZoom : map.getMaxZoom()
        };
        return formattedExtent;
    }
    // Width and height getters return computed CSS values (not attribute values)
    // This allows CSS to dominate over HTML attributes, matching mapml-viewer behavior
    getWidth() {
        return +window.getComputedStyle(this.el).width.replace('px', '');
    }
    getHeight() {
        return +window.getComputedStyle(this.el).height.replace('px', '');
    }
    staticChanged() {
        if (this._map) {
            this._toggleStatic();
        }
    }
    // Note: Stencil handles constructor automatically, but we can use componentWillLoad for initialization
    componentWillLoad() {
        // Mirror the original constructor logic
        this._source = this.el.outerHTML;
        // create an array to track the history of the map and the current index
        this._history = [];
        this._historyIndex = -1;
        this._traversalCall = false;
    }
    // Mirror the connectedCallback logic in componentDidLoad
    async connectedCallback() {
        try {
            // Set the host role up front so a map-caption-reflected aria-label is
            // always valid, even for maps whose layout/creation is deferred or never
            // completes (e.g. hidden in a tab). https://github.com/Maps4HTML/MapML.js/issues/274
            this.el.setAttribute('role', 'application');
            // Sync initial history state to element for MapML controls
            this.el._history = this._history;
            this.el._historyIndex = this._historyIndex;
            // Publish width/height getters/setters to match mapml-viewer API
            // These return computed style (CSS wins over attributes)
            Object.defineProperty(this.el, 'width', {
                get: () => {
                    return +window.getComputedStyle(this.el).width.replace('px', '');
                },
                set: (val) => {
                    // Set attribute only, don't override CSS with inline styles
                    this.el.setAttribute('width', val);
                },
                enumerable: true,
                configurable: true
            });
            Object.defineProperty(this.el, 'height', {
                get: () => {
                    return +window.getComputedStyle(this.el).height.replace('px', '');
                },
                set: (val) => {
                    // Set attribute only, don't override CSS with inline styles  
                    this.el.setAttribute('height', val);
                },
                enumerable: true,
                configurable: true
            });
            // As MapML.js, whose projection property reads the attribute: the map
            // starts in the attribute's projection, and a property set before the
            // viewer loaded changes it (keeping the scale) once the map exists.
            const requestedProjection = this.projection;
            const initialProjection = this.el.getAttribute('projection') || 'OSMTILE';
            if (requestedProjection !== initialProjection) {
                this._restoringProjection = true;
                this.projection = initialProjection;
                this._restoringProjection = false;
            }
            await this.whenProjectionDefined(this.projection);
            this._setLocale();
            this._initShadowRoot();
            this._controlsList = new CustomDOMTokenList(this.el.getAttribute('controlslist'), this.el, 'controlslist', [
                'noreload',
                'nofullscreen',
                'nozoom',
                'nolayer',
                'noscale',
                'geolocation',
                'search',
                'static',
                'featureindex'
            ]);
            // Defer map creation until element is laid out with valid dimensions
            // WebKit can return percentage values from getComputedStyle before layout
            const initMapWhenLayoutComplete = () => {
                var s = window.getComputedStyle(this.el), wpx = s.width, hpx = s.height;
                // Wait until we have valid pixel dimensions
                if (!wpx.endsWith('px') || !hpx.endsWith('px')) {
                    requestAnimationFrame(initMapWhenLayoutComplete);
                    return;
                }
                var w = this.el.hasAttribute('width')
                    ? this.el.getAttribute('width')
                    : parseInt(wpx.replace('px', '')), h = this.el.hasAttribute('height')
                    ? this.el.getAttribute('height')
                    : parseInt(hpx.replace('px', ''));
                this._changeWidth(w);
                this._changeHeight(h);
                this._createMap();
                // Mark as initialized so watchers can now run
                this._isInitialized = true;
                if (requestedProjection !== this.projection) {
                    this.projection = requestedProjection;
                }
                // Watch for attribute changes to width/height after initialization
                // This handles setAttribute() calls which don't trigger custom property setters
                const attributeObserver = new MutationObserver((mutations) => {
                    mutations.forEach((mutation) => {
                        if (mutation.type === 'attributes' && mutation.attributeName) {
                            const newValue = this.el.getAttribute(mutation.attributeName);
                            if (mutation.attributeName === 'width' && newValue) {
                                this._changeWidth(newValue);
                            }
                            else if (mutation.attributeName === 'height' && newValue) {
                                this._changeHeight(newValue);
                            }
                        }
                    });
                });
                attributeObserver.observe(this.el, {
                    attributes: true,
                    attributeFilter: ['width', 'height']
                });
                // Store observer for cleanup
                this.el._attributeObserver = attributeObserver;
                this._toggleStatic();
                /*
              1. only deletes aria-label when the last (only remaining) map caption is removed
              2. only deletes aria-label if the aria-label was defined by the map caption element itself
              */
                let mapcaption = this.el.querySelector('map-caption');
                if (mapcaption !== null) {
                    // <map-caption> is lazily loaded, and sets the aria-label a tick
                    // after it connects: wait for it to be ready, so that a map created
                    // sooner doesn't look before it has.
                    customElements
                        .whenDefined('map-caption')
                        .then(() => mapcaption.componentOnReady?.())
                        .then(() => setTimeout(() => {
                        let ariaupdate = this.el.getAttribute('aria-label');
                        if (ariaupdate === mapcaption.innerHTML) {
                            this.mapCaptionObserver = new MutationObserver((_m) => {
                                let mapcaptionupdate = this.el.querySelector('map-caption');
                                if (mapcaptionupdate !== mapcaption) {
                                    this.el.removeAttribute('aria-label');
                                }
                            });
                            this.mapCaptionObserver.observe(this.el, {
                                childList: true
                            });
                        }
                    }, 0));
                }
            };
            initMapWhenLayoutComplete();
        }
        catch (e) {
            console.log(e);
            throw new Error('Error: ' + e);
        }
    }
    _setLocale() {
        // Priority order (matching mapml-viewer behavior):
        // 1. :lang(fr) attribute in ancestry (Canadian French context)
        // 2. :lang(en) attribute in ancestry (Canadian English context)
        // 3. <map-options> locale in document head (browser/custom locale)
        if (this.el.closest(':lang(fr)') === this.el) {
            this.locale = localeFr;
        }
        else if (this.el.closest(':lang(en)') === this.el) {
            this.locale = locale;
        }
        else {
            // Check if there's a <map-options> element in the document head
            // that was placed there by the browser extension or test harness
            const mapOptions = document.head.querySelector('map-options');
            if (mapOptions && mapOptions.textContent) {
                try {
                    const options = JSON.parse(mapOptions.textContent);
                    if (options.locale) {
                        // a message the page's locale lacks keeps its English one
                        this.locale = Object.assign({}, locale, options.locale);
                        return;
                    }
                }
                catch (e) {
                    console.warn('Failed to parse map-options:', e);
                }
            }
            // Default to English locale if no other locale specified
            this.locale = locale;
        }
    }
    _initShadowRoot() {
        let shadowRoot = this.el.shadowRoot;
        if (shadowRoot.querySelector('[role="region"]'))
            return;
        // Width/height attributes are applied via a dedicated constructable stylesheet
        // appended LAST to adoptedStyleSheets. Stencil applies gcds-ext-map.css (which
        // carries the :host default 300x150 size) via adoptedStyleSheets, and adopted
        // sheets cascade AFTER (win over) tree <style> elements, so a <style> cannot
        // override the default size. Appending our own adopted sheet last lets it win
        // over the default while still yielding to author light-DOM CSS. _changeWidth /
        // _changeHeight mutate this sheet's :host rule.
        this._sizeStyleSheet = new CSSStyleSheet();
        this._sizeStyleSheet.replaceSync(':host {}');
        shadowRoot.adoptedStyleSheets = [
            ...shadowRoot.adoptedStyleSheets,
            this._sizeStyleSheet
        ];
        this._container = document.createElement('div');
        let output = "<output role='status' aria-live='polite' aria-atomic='true' class='mapml-screen-reader-output'></output>";
        this._container.insertAdjacentHTML('beforeend', output);
        // Make the Leaflet container element programmatically identifiable
        // (https://github.com/Leaflet/Leaflet/issues/7193).
        // Use the map-caption text when present so multiple maps on a page have
        // unique landmark names (fixes axe landmark-unique).
        const mapCaption = this.el.querySelector('map-caption');
        const regionLabel = mapCaption && mapCaption.textContent.trim()
            ? mapCaption.textContent.trim()
            : this.locale.dfMap;
        this._container.setAttribute('role', 'region');
        this._container.setAttribute('aria-label', regionLabel);
        shadowRoot.appendChild(this._container);
        // Expose _container on DOM element for test access and MapML compatibility
        this.el._container = this._container;
        // Hide all (light DOM) children of the map element (equivalent to hideElementsCSS)
        let hideElementsCSS = document.createElement('style');
        hideElementsCSS.innerHTML = `${this.el.localName} > * { display: none!important; }`;
        this.el.appendChild(hideElementsCSS);
        this._hideElementsStyle = hideElementsCSS;
    }
    _createMap() {
        if (!this._map) {
            this._map = leafletSrcExports.map(this._container, {
                center: new leafletSrcExports.LatLng(this.lat, this.lon),
                minZoom: 0,
                maxZoom: window.M[this.projection].options.resolutions.length - 1,
                projection: this.projection,
                query: true,
                contextMenu: true,
                announceMovement: window.M.options.announceMovement,
                featureIndex: true,
                mapEl: this.el,
                crs: window.M[this.projection],
                zoom: this.zoom,
                zoomControl: false
            });
            // Make map accessible for debugging
            this.el._map = this._map;
            window._debugMap = this._map;
            // Expose component history properties on element for MapML control compatibility
            this.el._history = this._history;
            this.el._historyIndex = this._historyIndex;
            // Expose controlsList API on element for MapML control compatibility
            // Follow standard HTML DOMTokenList behavior (like video.controlsList)
            Object.defineProperty(this.el, 'controlsList', {
                get: () => this._controlsList,
                set: (value) => {
                    // Standard behavior: property assignment updates DOMTokenList value
                    // but does NOT update HTML attribute (unlike component setter)
                    if (this._controlsList && (typeof value === 'string' || value === null)) {
                        this._controlsList.value = value || '';
                        // Trigger control visibility updates without changing HTML attribute
                        if (this._map) {
                            this._toggleControls();
                        }
                    }
                },
                configurable: true,
                enumerable: true
            });
            // Expose layers getter on element for MapML control compatibility
            Object.defineProperty(this.el, 'featureIndex', {
                get: () => this.featureIndex,
                set: (value) => {
                    this.featureIndex = value;
                },
                configurable: true,
                enumerable: true
            });
            Object.defineProperty(this.el, 'layers', {
                get: () => this.el.getElementsByTagName('map-layer'),
                configurable: true,
                enumerable: true
            });
            // Expose locale property on element for MapML control compatibility
            Object.defineProperty(this.el, 'locale', {
                get: () => this.locale,
                configurable: true,
                enumerable: true
            });
            // Expose extent property on element for MapML compatibility
            Object.defineProperty(this.el, 'extent', {
                get: () => this.extent,
                configurable: true,
                enumerable: true
            });
            // Expose width/height getters that return computed CSS values (not attributes)
            // This allows CSS to dominate over HTML attributes, matching mapml-viewer behavior
            Object.defineProperty(this.el, 'width', {
                get: () => this.getWidth(),
                set: (val) => {
                    // Setter changes the attribute AND applies the change immediately
                    this.el.setAttribute('width', val);
                    if (this._isInitialized) {
                        this._changeWidth(val);
                    }
                },
                configurable: true,
                enumerable: true
            });
            Object.defineProperty(this.el, 'height', {
                get: () => this.getHeight(),
                set: (val) => {
                    // Setter changes the attribute AND applies the change immediately
                    this.el.setAttribute('height', val);
                    if (this._isInitialized) {
                        this._changeHeight(val);
                    }
                },
                configurable: true,
                enumerable: true
            });
            // Expose public synchronous methods on element for MapML compatibility
            Object.defineProperty(this.el, 'zoomTo', {
                value: (lat, lon, zoom) => this.zoomTo(lat, lon, zoom),
                writable: true,
                configurable: true
            });
            Object.defineProperty(this.el, 'zoomToExtent', {
                value: (west, south, east, north) => this.zoomToExtent(west, south, east, north),
                writable: true,
                configurable: true
            });
            Object.defineProperty(this.el, 'back', {
                value: () => this.back(),
                writable: true,
                configurable: true
            });
            Object.defineProperty(this.el, 'forward', {
                value: () => this.forward(),
                writable: true,
                configurable: true
            });
            Object.defineProperty(this.el, 'reload', {
                value: () => this.reload(),
                writable: true,
                configurable: true
            });
            Object.defineProperty(this.el, 'toggleDebug', {
                value: () => this.toggleDebug(),
                writable: true,
                configurable: true
            });
            Object.defineProperty(this.el, 'viewSource', {
                value: () => this.viewSource(),
                writable: true,
                configurable: true
            });
            // Expose matchMedia method with proper 'this' binding
            // This ensures 'this' always refers to the custom element when called
            Object.defineProperty(this.el, 'matchMedia', {
                value: (...args) => matchMedia.apply(this.el, args),
                writable: true,
                configurable: true
            });
            // Expose geojson2mapml method
            Object.defineProperty(this.el, 'geojson2mapml', {
                value: (json, options) => this.geojson2mapml(json, options),
                writable: true,
                configurable: true
            });
            // defineCustomProjection is on the element class (mapml-globals.js).
            // Expose internal methods needed by MapML controls and context menu items
            this.el._toggleFullScreen = () => this._toggleFullScreen();
            this.el._toggleControls = () => this._toggleControls();
            this._addToHistory();
            const preference = featureIndexPreference();
            this._featureIndexActive =
                preference === 'on' ||
                    (preference === undefined && this.el.hasAttribute('featureindex'));
            this._createControls();
            this._toggleControls();
            this._crosshair = crosshair().addTo(this._map);
            this._featureIndexOverlay = featureIndexOverlay().addTo(this._map);
            if (this._featureIndexActive)
                this._featureIndexOverlay.enable();
            this._setUpEvents();
        }
    }
    disconnectedCallback() {
        this._removeEvents();
        // Clean up attribute observer
        if (this.el._attributeObserver) {
            this.el._attributeObserver.disconnect();
            delete this.el._attributeObserver;
        }
        // As MapML.js, which empties its shadow root: take out what
        // _initShadowRoot put in, so that connecting again builds a new map in a
        // new container (Leaflet won't create a map in the old one).
        this._container?.remove();
        this._container = undefined;
        this.el._container = undefined;
        const shadowRoot = this.el.shadowRoot;
        if (shadowRoot && this._sizeStyleSheet) {
            shadowRoot.adoptedStyleSheets = shadowRoot.adoptedStyleSheets.filter((sheet) => sheet !== this._sizeStyleSheet);
            this._sizeStyleSheet = undefined;
        }
        this._hideElementsStyle?.remove();
        this._hideElementsStyle = undefined;
        delete this._map;
        delete this._featureIndexOverlay;
        this._deleteControls();
    }
    // Helper methods that mirror the original
    // Creates All map controls and adds them to the map, when created.
    _createControls() {
        let mapSize = this._map.getSize().y, totalSize = 0;
        this._layerControl = layerControl(null, {
            collapsed: true,
            mapEl: this.el
        }).addTo(this._map);
        this._map.on('movestart', this._layerControl.collapse, this._layerControl);
        // Expose on element for MapML compatibility
        this.el._layerControl = this._layerControl;
        let scaleValue = window.M.options.announceScale;
        if (scaleValue === 'metric') {
            scaleValue = { metric: true, imperial: false };
        }
        if (scaleValue === 'imperial') {
            scaleValue = { metric: false, imperial: true };
        }
        if (!this._scaleBar) {
            this._scaleBar = scaleBar(scaleValue).addTo(this._map);
            // Expose on element for MapML compatibility
            this.el._scaleBar = this._scaleBar;
        }
        // Only add controls if there is enough top left vertical space
        if (!this._zoomControl && totalSize + 93 <= mapSize) {
            totalSize += 93;
            this._zoomControl = leafletSrcExports.control
                .zoom({
                zoomInTitle: this.locale.btnZoomIn,
                zoomOutTitle: this.locale.btnZoomOut
            })
                .addTo(this._map);
            this._zoomControl._container.dataset.testid = 'zoom-control';
            this._zoomControl._zoomInButton.dataset.testid = 'zoom-in-button';
            this._zoomControl._zoomOutButton.dataset.testid = 'zoom-out-button';
            // Expose on element for MapML compatibility
            this.el._zoomControl = this._zoomControl;
        }
        if (!this._searchButton) {
            // Note: search is opt-in (default hidden) so it occupies no
            // vertical space until enabled by controlslist="search"; do not
            // charge it against the mapSize budget here.
            this._searchButton = searchButton({ mapEl: this.el }).addTo(this._map);
            // Expose on element for MapML compatibility
            this.el._searchButton = this._searchButton;
        }
        if (!this._reloadButton && totalSize + 49 <= mapSize) {
            totalSize += 49;
            this._reloadButton = reloadButton().addTo(this._map);
            // Expose on element for MapML compatibility
            this.el._reloadButton = this._reloadButton;
        }
        if (!this._fullScreenControl && totalSize + 49 <= mapSize) {
            totalSize += 49;
            this._fullScreenControl = fullscreenButton().addTo(this._map);
            // Expose on element for MapML compatibility
            this.el._fullScreenControl = this._fullScreenControl;
        }
        if (!this._geolocationButton) {
            this._geolocationButton = geolocationButton().addTo(this._map);
            // Expose on element for MapML compatibility
            this.el._geolocationButton = this._geolocationButton;
        }
        if (!this._staticButton) {
            this._staticButton = staticButton().addTo(this._map);
            // Expose on element for MapML compatibility
            this.el._staticButton = this._staticButton;
        }
        if (!this._featureIndexControl) {
            this._featureIndexControl = featureIndexControl().addTo(this._map);
            // Expose on element for MapML compatibility
            this.el._featureIndexControl = this._featureIndexControl;
        }
        // Expose locate method on element for MapML compatibility
        this.el.locate = this.locate.bind(this);
    }
    // Switch the feature index overlay on or off, and tell its control.
    _setFeatureIndex(on) {
        if (on === this.featureIndex)
            return;
        this._featureIndexActive = on;
        if (this._featureIndexOverlay) {
            if (on)
                this._featureIndexOverlay.enable();
            else
                this._featureIndexOverlay.disable();
        }
        this.el.dispatchEvent(new CustomEvent('mapml:featureindexchanged'));
    }
    // Sets controls by hiding/unhiding them based on the map attribute
    _toggleControls() {
        if (this.controls === false) {
            this._hideControls();
            this._map.contextMenu.toggleContextMenuItem('Controls', 'disabled');
        }
        else {
            this._showControls();
            this._map.contextMenu.toggleContextMenuItem('Controls', 'enabled');
        }
    }
    _hideControls() {
        this._setControlsVisibility('search', true);
        this._setControlsVisibility('fullscreen', true);
        this._setControlsVisibility('layercontrol', true);
        this._setControlsVisibility('reload', true);
        this._setControlsVisibility('zoom', true);
        this._setControlsVisibility('geolocation', true);
        this._setControlsVisibility('scale', true);
        this._setControlsVisibility('static', true);
        this._setControlsVisibility('featureindex', true);
    }
    _showControls() {
        this._setControlsVisibility('search', true);
        this._setControlsVisibility('fullscreen', false);
        this._setControlsVisibility('layercontrol', false);
        this._setControlsVisibility('reload', false);
        this._setControlsVisibility('zoom', false);
        this._setControlsVisibility('geolocation', true);
        this._setControlsVisibility('scale', false);
        this._setControlsVisibility('static', true);
        this._setControlsVisibility('featureindex', true);
        // prune the controls shown if necessary
        // this logic could be embedded in _showControls
        // but would require being able to iterate the domain of supported tokens
        // for the controlslist
        if (this._controlsList) {
            this._controlsList.forEach((value) => {
                switch (value.toLowerCase()) {
                    case 'nofullscreen':
                        this._setControlsVisibility('fullscreen', true);
                        break;
                    case 'nolayer':
                        this._setControlsVisibility('layercontrol', true);
                        break;
                    case 'noreload':
                        this._setControlsVisibility('reload', true);
                        break;
                    case 'nozoom':
                        this._setControlsVisibility('zoom', true);
                        break;
                    case 'geolocation':
                        this._setControlsVisibility('geolocation', false);
                        break;
                    case 'search':
                        this._setControlsVisibility('search', false);
                        break;
                    case 'noscale':
                        this._setControlsVisibility('scale', true);
                        break;
                    case 'static':
                        this._setControlsVisibility('static', false);
                        break;
                    case 'featureindex':
                        this._setControlsVisibility('featureindex', false);
                        break;
                }
            });
        }
        // Hide layer control if no layers (will be uncommented when layer control is implemented)
        if (this._layerControl && this._layerControl._layers.length === 0) {
            this._layerControl._container.setAttribute('hidden', '');
        }
    }
    // delete the map controls that are private properties of this custom element
    _deleteControls() {
        delete this._searchButton;
        delete this._layerControl;
        delete this._zoomControl;
        delete this._reloadButton;
        delete this._fullScreenControl;
        delete this._geolocationButton;
        delete this._scaleBar;
        delete this._staticButton;
        delete this._featureIndexControl;
    }
    // Sets the control's visibility AND all its childrens visibility,
    // for the control element based on the Boolean hide parameter
    _setControlsVisibility(control, hide) {
        let container;
        switch (control) {
            case 'search':
                if (this._searchButton) {
                    container = this._searchButton._container;
                }
                break;
            case 'zoom':
                if (this._zoomControl) {
                    container = this._zoomControl._container;
                }
                break;
            case 'reload':
                if (this._reloadButton) {
                    container = this._reloadButton._container;
                }
                break;
            case 'fullscreen':
                if (this._fullScreenControl) {
                    container = this._fullScreenControl._container;
                }
                break;
            case 'layercontrol':
                if (this._layerControl) {
                    container = this._layerControl._container;
                }
                break;
            case 'geolocation':
                if (this._geolocationButton) {
                    container = this._geolocationButton._container;
                }
                break;
            case 'scale':
                if (this._scaleBar) {
                    container = this._scaleBar._container;
                }
                break;
            case 'static':
                if (this._staticButton) {
                    container = this._staticButton._container;
                }
                break;
            case 'featureindex':
                if (this._featureIndexControl) {
                    container = this._featureIndexControl._container;
                }
                break;
        }
        if (container) {
            if (hide) {
                // setting the visibility for all the children of the element
                [...container.children].forEach((childEl) => {
                    childEl.setAttribute('hidden', '');
                });
                container.setAttribute('hidden', '');
            }
            else {
                // setting the visibility for all the children of the element
                [...container.children].forEach((childEl) => {
                    childEl.removeAttribute('hidden');
                });
                container.removeAttribute('hidden');
            }
        }
    }
    _toggleStatic() {
        // Mirror the original mapml-viewer _toggleStatic behavior
        if (this._map) {
            // Leaflet's keyboard handler is what fires the map's focus and blur
            // events, so while it is off, fire them here: a static map can't be
            // moved, but what happens on focus (the feature index) still should.
            this._relayMapFocus =
                this._relayMapFocus ?? ((e) => this._map?.fire(e.type));
            const container = this._map.getContainer();
            for (const type of ['focus', 'blur']) {
                if (this.static)
                    container.addEventListener(type, this._relayMapFocus);
                else
                    container.removeEventListener(type, this._relayMapFocus);
            }
            if (this.static) {
                this._map.dragging.disable();
                this._map.touchZoom.disable();
                this._map.doubleClickZoom.disable();
                this._map.scrollWheelZoom.disable();
                this._map.boxZoom.disable();
                this._map.keyboard.disable();
                this._zoomControl.disable();
            }
            else {
                this._map.dragging.enable();
                this._map.touchZoom.enable();
                this._map.doubleClickZoom.enable();
                this._map.scrollWheelZoom.enable();
                this._map.boxZoom.enable();
                this._map.keyboard.enable();
                this._zoomControl.enable();
            }
        }
    }
    _removeEvents() {
        if (this._map) {
            this._map.off();
        }
        if (this._boundDropHandler) {
            this.el.removeEventListener('drop', this._boundDropHandler, false);
        }
        if (this._boundDragoverHandler) {
            this.el.removeEventListener('dragover', this._boundDragoverHandler, false);
        }
        // (a viewer connected again sets them up again)
        if (this._boundKeydownHandler) {
            this.el.removeEventListener('keydown', this._boundKeydownHandler);
        }
        if (this._boundFullscreenChangeHandler) {
            this.el.removeEventListener('fullscreenchange', this._boundFullscreenChangeHandler);
        }
    }
    _setUpEvents() {
        // Store bound handlers for cleanup
        this._boundDropHandler = this._dropHandler.bind(this);
        this._boundDragoverHandler = this._dragoverHandler.bind(this);
        // Set up drag and drop handlers for layers, geojson, and mapml URLs
        this.el.addEventListener('drop', this._boundDropHandler, false);
        this.el.addEventListener('dragover', this._boundDragoverHandler, false);
        // Set up map event handlers to sync with component props
        this._map.on('moveend', function () {
            this._updateMapCenter();
            this._addToHistory();
            this.el.dispatchEvent(new CustomEvent('map-moveend', { detail: { target: this } }));
        }, this);
        this._map.on('zoom', function () {
            this.el.dispatchEvent(new CustomEvent('map-zoom', { detail: { target: this } }));
        }, this);
        this._map.on('zoomend', function () {
            this._updateMapCenter();
            this.el.dispatchEvent(new CustomEvent('zoomend', { detail: { target: this } }));
        }, this);
        // Forward geolocation events from Leaflet to custom events
        this._map.on('locationfound', function (e) {
            this.el.dispatchEvent(new CustomEvent('maplocationfound', {
                detail: { latlng: e.latlng, accuracy: e.accuracy }
            }));
        }, this);
        this._map.on('locationerror', function (e) {
            this.el.dispatchEvent(new CustomEvent('locationerror', { detail: { error: e.message } }));
        }, this);
        // Set up zoom bounds management based on layer extents:
        // whenLayersReady() gives the map its layers' zoom range
        const setMapMinAndMaxZoom = ((e) => {
            if (e && e.layer._layerEl)
                this.whenLayersReady();
        }).bind(this);
        this.whenLayersReady().then(() => {
            this._map.on('layeradd layerremove', setMapMinAndMaxZoom, this);
        });
        // As MapML.js: the context menu's fullscreen item says what it will do.
        this._boundFullscreenChangeHandler = () => {
            this._map?.contextMenu?.setViewFullScreenInnerHTML(this.el.matches(':fullscreen') ? 'exit' : 'view');
        };
        this.el.addEventListener('fullscreenchange', this._boundFullscreenChangeHandler);
        // Handle Ctrl+V paste for layers, links and geojson
        this._boundKeydownHandler = (e) => {
            // As MapML.js: while the map itself has focus, Ctrl+R reloads the map
            // (not the page), and Alt+Right / Alt+Left go forward and back.
            if (this.el.getRootNode().activeElement === this.el) {
                if (e.ctrlKey && e.keyCode === 82) {
                    e.preventDefault();
                    this.reload();
                }
                else if (e.altKey && e.keyCode === 39) {
                    e.preventDefault();
                    this.forward();
                }
                else if (e.altKey && e.keyCode === 37) {
                    e.preventDefault();
                    this.back();
                }
            }
            if (e.keyCode === 86 && e.ctrlKey) {
                navigator.clipboard.readText().then((layer) => {
                    Util._pasteLayer(this.el, layer);
                });
            }
            else if (e.keyCode === 32 &&
                this.el.shadowRoot.activeElement?.nodeName !== 'INPUT') {
                // Prevent default spacebar event on map
                e.preventDefault();
                this._map.fire('keypress', { originalEvent: e });
            }
        };
        this.el.addEventListener('keydown', this._boundKeydownHandler);
    }
    _dropHandler(event) {
        event.preventDefault();
        let text = event.dataTransfer.getData('text');
        Util._pasteLayer(this.el, text);
    }
    _dragoverHandler(event) {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'copy';
    }
    /**
     * Toggle debug overlay on the map
     */
    toggleDebug() {
        if (this._debug) {
            this._debug.remove();
            this._debug = undefined;
        }
        else {
            this._debug = debugOverlay().addTo(this._map);
        }
    }
    locate(options) {
        //options: https://leafletjs.com/reference.html#locate-options
        if (this._geolocationButton) {
            this._geolocationButton.stop();
        }
        if (options) {
            if (options.zoomTo) {
                options.setView = options.zoomTo;
                delete options.zoomTo;
            }
            this._map.locate(options);
        }
        else {
            this._map.locate({ setView: true, maxZoom: 16 });
        }
    }
    _changeWidth(width) {
        // Modify the :host rule in our dedicated adopted stylesheet so it overrides
        // the component's default size while still allowing author light-DOM CSS to win.
        if (this._sizeStyleSheet) {
            this._sizeStyleSheet.cssRules[0].style.width = width + 'px';
        }
        // Also record it on the container inline style (visually overridden by
        // .leaflet-container width:100%, but read back by tests/consumers).
        if (this._container) {
            this._container.style.width = width + 'px';
        }
        if (this._map) {
            this._map.invalidateSize(false);
        }
    }
    _changeHeight(height) {
        // Modify the :host rule in our dedicated adopted stylesheet so it overrides
        // the component's default size while still allowing author light-DOM CSS to win.
        if (this._sizeStyleSheet) {
            this._sizeStyleSheet.cssRules[0].style.height = height + 'px';
        }
        // Also record it on the container inline style (visually overridden by
        // .leaflet-container height:100%, but read back by tests/consumers).
        if (this._container) {
            this._container.style.height = height + 'px';
        }
        if (this._map) {
            this._map.invalidateSize(false);
        }
    }
    _updateMapCenter() {
        // The attributes follow the map once it moves (lat, lon and zoom read
        // them).
        if (this._map) {
            const center = this._map.getCenter();
            this.el.setAttribute('lat', String(center.lat));
            this.el.setAttribute('lon', String(center.lng));
            this.el.setAttribute('zoom', String(this._map.getZoom()));
        }
    }
    _resetHistory() {
        this._history = [];
        this._historyIndex = -1;
        this._traversalCall = false;
        // weird but ok (original comment)
        this._addToHistory();
    }
    _addToHistory() {
        // this._traversalCall tracks how many consecutive moveends to ignore from history
        // Check if we should ignore this moveend event due to programmatic navigation
        if (this._traversalCall && this._traversalCall > 0) {
            this._traversalCall--;
            return; // Don't add to history during back/forward/reload operations
        }
        let mapLocation = this._map.getPixelBounds().getCenter();
        let location = {
            zoom: this._map.getZoom(),
            x: mapLocation.x,
            y: mapLocation.y
        };
        this._historyIndex++;
        this._history.splice(this._historyIndex, 0, location);
        // Remove future history when adding new location while in middle of history
        if (this._historyIndex + 1 !== this._history.length) {
            this._history.length = this._historyIndex + 1;
        }
        // Update context menu button states based on history position
        this._updateNavigationControls();
        // Sync updated history properties to element for MapML controls
        this.el._history = this._history;
        this.el._historyIndex = this._historyIndex;
    }
    _updateNavigationControls() {
        // Centralize navigation control state management
        const canGoBack = this._historyIndex > 0;
        const canGoForward = this._historyIndex < this._history.length - 1;
        const canReload = this._historyIndex > 0;
        // Update context menu items
        this._map.contextMenu.toggleContextMenuItem('Back', canGoBack ? 'enabled' : 'disabled');
        this._map.contextMenu.toggleContextMenuItem('Forward', canGoForward ? 'enabled' : 'disabled');
        this._map.contextMenu.toggleContextMenuItem('Reload', canReload ? 'enabled' : 'disabled');
        // Update reload button
        if (canReload) {
            this._reloadButton?.enable();
        }
        else {
            this._reloadButton?.disable();
        }
    }
    /**
     * Navigate back in map history
     */
    back() {
        if (this._historyIndex <= 0)
            return;
        let curr = this._history[this._historyIndex];
        this._historyIndex--;
        let prev = this._history[this._historyIndex];
        // Set traversal call count based on operations needed
        if (prev.zoom !== curr.zoom) {
            this._traversalCall = 2; // panBy + setZoom
            let currScale = this._map.options.crs.scale(curr.zoom);
            let prevScale = this._map.options.crs.scale(prev.zoom);
            let scale = currScale / prevScale;
            this._map.panBy([prev.x * scale - curr.x, prev.y * scale - curr.y], { animate: false });
            this._map.setZoom(prev.zoom);
        }
        else {
            this._traversalCall = 1; // panBy only
            this._map.panBy([prev.x - curr.x, prev.y - curr.y]);
        }
        // Update controls immediately (don't wait for moveend)
        this._updateNavigationControls();
        // Sync to element
        this.el._historyIndex = this._historyIndex;
    }
    /**
     * Allows user to move forward in history
     */
    forward() {
        let history = this._history;
        let curr = history[this._historyIndex];
        if (this._historyIndex < history.length - 1) {
            this._map.contextMenu.toggleContextMenuItem('Back', 'enabled');
            this._historyIndex++;
            let next = history[this._historyIndex];
            // Disable forward contextmenu item when at the end of history
            if (this._historyIndex === history.length - 1) {
                this._map.contextMenu.toggleContextMenuItem('Forward', 'disabled');
            }
            if (next.zoom !== curr.zoom) {
                this._traversalCall = 2;
                let currScale = this._map.options.crs.scale(curr.zoom);
                let nextScale = this._map.options.crs.scale(next.zoom);
                let scale = currScale / nextScale;
                this._map.panBy([next.x * scale - curr.x, next.y * scale - curr.y], { animate: false });
                this._map.setZoom(next.zoom);
            }
            else {
                this._traversalCall = 1;
                this._map.panBy([next.x - curr.x, next.y - curr.y]);
            }
            // Update controls immediately (don't wait for moveend)
            this._updateNavigationControls();
            // Sync to element
            this.el._historyIndex = this._historyIndex;
        }
    }
    /**
     * Allows the user to reload/reset the map's location to its initial location
     * and reset the history to the initial state
     */
    reload() {
        if (this._history.length === 0)
            return;
        let initialLocation = this._history[0]; // Get initial location
        let curr = {
            zoom: this._map.getZoom(),
            x: this._map.getPixelBounds().getCenter().x,
            y: this._map.getPixelBounds().getCenter().y
        };
        // Reset history completely - this is the key change
        this._history = [initialLocation]; // Keep only the initial location
        this._historyIndex = 0; // Set to the only remaining entry
        // Set traversal call count based on operations needed
        if (initialLocation.zoom !== curr.zoom) {
            this._traversalCall = 2; // panBy + setZoom
            let currScale = this._map.options.crs.scale(curr.zoom);
            let initScale = this._map.options.crs.scale(initialLocation.zoom);
            let scale = currScale / initScale;
            this._map.panBy([initialLocation.x * scale - curr.x, initialLocation.y * scale - curr.y], { animate: false });
            this._map.setZoom(initialLocation.zoom);
        }
        else {
            this._traversalCall = 1; // panBy only
            this._map.panBy([initialLocation.x - curr.x, initialLocation.y - curr.y]);
        }
        // Update controls immediately - now with reset history state
        this._updateNavigationControls();
        // Sync reset history to element
        this.el._history = this._history;
        this.el._historyIndex = this._historyIndex;
        this._map.getContainer().focus();
    }
    /**
     * Internal method to toggle fullscreen (used by MapML context menu)
     */
    _toggleFullScreen() {
        this._map.toggleFullscreen();
    }
    /**
     * Open the map source in a new window
     */
    viewSource() {
        let blob = new Blob([this._source], { type: 'text/plain' }), url = URL.createObjectURL(blob);
        window.open(url);
        URL.revokeObjectURL(url);
    }
    /**
     * Zoom the map to a specific location and zoom level
     * @param lat - Latitude coordinate
     * @param lon - Longitude coordinate
     * @param zoom - Zoom level (optional, defaults to current zoom)
     */
    zoomToExtent(west, south, east, north) {
        if (!this._map) {
            console.warn('Map is not initialized. Cannot zoom to extent.');
            return;
        }
        this._map.fitBounds(leafletSrcExports.latLngBounds([+south, +west], [+north, +east]));
        this._updateMapCenter();
    }
    zoomTo(lat, lon, zoom) {
        // Ensure map is initialized before attempting to zoom
        if (!this._map) {
            console.warn('Map is not initialized. Cannot zoom to location.');
            return;
        }
        // Convert zoom to number if provided, otherwise use current zoom
        const targetZoom = (zoom !== undefined && Number.isInteger(+zoom)) ? +zoom : this.zoom;
        // Create LatLng object for the target location
        const location = new leafletSrcExports.LatLng(+lat, +lon);
        // Set the map view to the new location and zoom
        this._map.setView(location, targetZoom);
        // Update the component properties to reflect the new state
        // This matches the behavior in the original mapml-viewer.js
        // this.zoom = targetZoom;
        // this.lat = location.lat;
        // this.lon = location.lng;
        // The moveend event will fire automatically and:
        // 1. Call _updateMapCenter() to sync lat/lon/zoom props
        // 2. Call _addToHistory() to update the history stack
        // 3. Update context menu button states
    }
    async whenProjectionDefined(projection) {
        // As MapML.js: wait (up to 5 seconds) for a projection that a script may
        // define after the viewer has been parsed.
        return new Promise((resolve, reject) => {
            let interval, failureTimer;
            if (window.M[projection]) {
                resolve();
            }
            else {
                interval = setInterval(testForProjection, 200, projection);
                failureTimer = setTimeout(projectionNotDefined, 5000);
            }
            function testForProjection(p) {
                if (window.M[p]) {
                    clearInterval(interval);
                    clearTimeout(failureTimer);
                    resolve();
                }
            }
            function projectionNotDefined() {
                clearInterval(interval);
                clearTimeout(failureTimer);
                reject('Timeout reached waiting for projection to be defined');
            }
        });
    }
    defineCustomProjection(jsonTemplate) {
        return window.M.defineCustomProjection(jsonTemplate);
    }
    /**
     * Promise-based method to wait until map is ready
     * Returns a promise that resolves when the map is fully initialized
     */
    async whenReady() {
        return new Promise((resolve, reject) => {
            let interval, failureTimer;
            if (this.el._map) {
                resolve();
            }
            else {
                let viewer = this.el;
                interval = setInterval(testForMap, 200, viewer);
                failureTimer = setTimeout(mapNotDefined, 5000);
            }
            function testForMap(viewer) {
                if (viewer._map) {
                    clearInterval(interval);
                    clearTimeout(failureTimer);
                    resolve();
                }
            }
            function mapNotDefined() {
                clearInterval(interval);
                clearTimeout(failureTimer);
                reject('Timeout reached waiting for map to be ready');
            }
        });
    }
    /**
     * Promise-based method to wait until all layers are ready
     * Returns a promise that resolves when all child layers are fully initialized
     */
    async whenLayersReady() {
        let layersReady = [];
        // Get all map-layer child elements
        const layers = this.el.querySelectorAll('map-layer');
        for (let i = 0; i < layers.length; i++) {
            const layer = layers[i];
            if (layer.whenReady) {
                layersReady.push(layer.whenReady());
            }
        }
        // The map's zoom range is its layers': set it before whoever waits for
        // them goes on. Each whenReady() settles on its own, so a page's wait
        // could otherwise end before the map has the range, and a zoomToExtent()
        // or zoomTo() then went past the layers' zooms.
        const results = await Promise.allSettled(layersReady);
        this._setMapMinAndMaxZoom();
        return results;
    }
    _setMapMinAndMaxZoom() {
        if (!this._map)
            return;
        this._map.setMaxZoom(this.extent.zoom.maxZoom);
        this._map.setMinZoom(this.extent.zoom.minZoom);
    }
    /**
     * Convert GeoJSON to MapML and append as a layer
     * @param json - GeoJSON object (FeatureCollection, Feature, or Geometry)
     * @param options - Conversion options:
     *   - label: Layer label (defaults to json.name, json.title, or locale default)
     *   - projection: Target projection (defaults to map's projection)
     *   - caption: Feature caption property name or function
     *   - properties: Custom properties handling (function, string, or HTMLElement)
     *   - geometryFunction: Custom geometry processing function
     * @returns The created map-layer element
     */
    geojson2mapml(json, options = {}) {
        // Use current map projection if not specified
        if (options.projection === undefined) {
            options.projection = this.projection;
        }
        // Call Util.geojson2mapml to create the layer element
        let geojsonLayer = Util.geojson2mapml(json, options);
        // Append the layer to the map
        this.el.appendChild(geojsonLayer);
        return geojsonLayer;
    }
    render() {
        return null;
    }
    static get watchers() { return {
        "controls": [{
                "controlsChanged": 0
            }],
        "_controlslist": [{
                "controlsListChanged": 0
            }],
        "_featureindex": [{
                "featureIndexAttributeChanged": 0
            }],
        "projection": [{
                "projectionChanged": 0
            }],
        "static": [{
                "staticChanged": 0
            }]
    }; }
};
GcdsExtMap.style = gcdsExtMapCss();

export { GcdsExtMap as gcds_ext_map };
//# sourceMappingURL=gcds-ext-map.entry.esm.js.map

//# sourceMappingURL=gcds-ext-map.entry.js.map