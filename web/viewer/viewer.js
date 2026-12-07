/*!
Interactive Render, MIT.
Copyright (c) 2026 Interactive Render contributors.
Adapted algorithms: Holo Card
MIT License

Copyright (c) 2026 Holo Card contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
/*! fflate, MIT.
MIT License

Copyright (c) 2026 Arjun Barrett

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.*/
// node_modules/fflate/esm/browser.js
var e = Uint8Array, t = Uint16Array, n = Int32Array, r = new e([
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	1,
	1,
	1,
	1,
	2,
	2,
	2,
	2,
	3,
	3,
	3,
	3,
	4,
	4,
	4,
	4,
	5,
	5,
	5,
	5,
	0,
	0,
	0,
	0
]), i = new e([
	0,
	0,
	0,
	0,
	1,
	1,
	2,
	2,
	3,
	3,
	4,
	4,
	5,
	5,
	6,
	6,
	7,
	7,
	8,
	8,
	9,
	9,
	10,
	10,
	11,
	11,
	12,
	12,
	13,
	13,
	0,
	0
]), a = new e([
	16,
	17,
	18,
	0,
	8,
	7,
	9,
	6,
	10,
	5,
	11,
	4,
	12,
	3,
	13,
	2,
	14,
	1,
	15
]), o = function(e, r) {
	for (var i = new t(31), a = 0; a < 31; ++a) i[a] = r += 1 << e[a - 1];
	for (var o = new n(i[30]), a = 1; a < 30; ++a) for (var s = i[a]; s < i[a + 1]; ++s) o[s] = s - i[a] << 5 | a;
	return {
		b: i,
		r: o
	};
}, s = o(r, 2), c = s.b, l = s.r;
c[28] = 258, l[258] = 28;
var u = o(i, 0), d = u.b;
u.r;
for (var f = new t(32768), p = 0; p < 32768; ++p) {
	var m = (p & 43690) >> 1 | (p & 21845) << 1;
	m = (m & 52428) >> 2 | (m & 13107) << 2, m = (m & 61680) >> 4 | (m & 3855) << 4, f[p] = ((m & 65280) >> 8 | (m & 255) << 8) >> 1;
}
for (var h = (function(e, n, r) {
	for (var i = e.length, a = 0, o = new t(n); a < i; ++a) e[a] && ++o[e[a] - 1];
	var s = new t(n);
	for (a = 1; a < n; ++a) s[a] = s[a - 1] + o[a - 1] << 1;
	var c;
	if (r) {
		c = new t(1 << n);
		var l = 15 - n;
		for (a = 0; a < i; ++a) if (e[a]) for (var u = a << 4 | e[a], d = n - e[a], p = s[e[a] - 1]++ << d, m = p | (1 << d) - 1; p <= m; ++p) c[f[p] >> l] = u;
	} else for (c = new t(i), a = 0; a < i; ++a) e[a] && (c[a] = f[s[e[a] - 1]++] >> 15 - e[a]);
	return c;
}), g = new e(288), p = 0; p < 144; ++p) g[p] = 8;
for (var p = 144; p < 256; ++p) g[p] = 9;
for (var p = 256; p < 280; ++p) g[p] = 7;
for (var p = 280; p < 288; ++p) g[p] = 8;
for (var _ = new e(32), p = 0; p < 32; ++p) _[p] = 5;
var v = /*#__PURE__*/ h(g, 9, 1), y = /*#__PURE__*/ h(_, 5, 1), b = function(e) {
	for (var t = e[0], n = 1; n < e.length; ++n) e[n] > t && (t = e[n]);
	return t;
}, x = function(e, t, n) {
	var r = t / 8 | 0;
	return (e[r] | e[r + 1] << 8) >> (t & 7) & n;
}, S = function(e, t) {
	var n = t / 8 | 0;
	return (e[n] | e[n + 1] << 8 | e[n + 2] << 16) >> (t & 7);
}, C = function(e) {
	return (e + 7) / 8 | 0;
}, w = function(t, n, r) {
	return (n == null || n < 0) && (n = 0), (r == null || r > t.length) && (r = t.length), new e(t.subarray(n, r));
}, T = [
	"unexpected EOF",
	"invalid block type",
	"invalid length/literal",
	"invalid distance",
	"stream finished",
	"no stream handler",
	,
	"no callback",
	"invalid UTF-8 data",
	"extra field too long",
	"date not in range 1980-2099",
	"filename too long",
	"stream finishing",
	"invalid zip data"
], E = function(e, t, n) {
	var r = Error(t || T[e]);
	if (r.code = e, Error.captureStackTrace && Error.captureStackTrace(r, E), !n) throw r;
	return r;
}, D = function(t, n, o, s) {
	var l = t.length, u = s ? s.length : 0;
	if (!l || n.f && !n.l) return o || new e(0);
	var f = !o, p = f || n.i != 2, m = n.i;
	f && (o = new e(l * 3));
	var g = function(t) {
		var n = o.length;
		if (t > n) {
			var r = new e(Math.max(n * 2, t));
			r.set(o), o = r;
		}
	}, _ = n.f || 0, T = n.p || 0, D = n.b || 0, O = n.l, k = n.d, A = n.m, j = n.n, M = l * 8;
	do {
		if (!O) {
			_ = x(t, T, 1);
			var N = x(t, T + 1, 3);
			if (T += 3, !N) {
				var P = C(T) + 4, F = t[P - 4] | t[P - 3] << 8, I = P + F;
				if (I > l) {
					m && E(0);
					break;
				}
				p && g(D + F), o.set(t.subarray(P, I), D), n.b = D += F, n.p = T = I * 8, n.f = _;
				continue;
			}
			if (N == 1) O = v, k = y, A = 9, j = 5;
			else if (N == 2) {
				var L = x(t, T, 31) + 257, R = x(t, T + 10, 15) + 4, z = L + x(t, T + 5, 31) + 1;
				T += 14;
				for (var B = new e(z), V = new e(19), H = 0; H < R; ++H) V[a[H]] = x(t, T + H * 3, 7);
				T += R * 3;
				for (var U = b(V), W = (1 << U) - 1, G = h(V, U, 1), H = 0; H < z;) {
					var K = G[x(t, T, W)];
					T += K & 15;
					var P = K >> 4;
					if (P < 16) B[H++] = P;
					else {
						var q = 0, J = 0;
						for (P == 16 ? (J = 3 + x(t, T, 3), T += 2, q = B[H - 1]) : P == 17 ? (J = 3 + x(t, T, 7), T += 3) : P == 18 && (J = 11 + x(t, T, 127), T += 7); J--;) B[H++] = q;
					}
				}
				var ee = B.subarray(0, L), Y = B.subarray(L);
				A = b(ee), j = b(Y), O = h(ee, A, 1), k = h(Y, j, 1);
			} else E(1);
			if (T > M) {
				m && E(0);
				break;
			}
		}
		p && g(D + 131072);
		for (var X = (1 << A) - 1, te = (1 << j) - 1, ne = T;; ne = T) {
			var q = O[S(t, T) & X], Z = q >> 4;
			if (T += q & 15, T > M) {
				m && E(0);
				break;
			}
			if (q || E(2), Z < 256) o[D++] = Z;
			else if (Z == 256) {
				ne = T, O = null;
				break;
			} else {
				var re = Z - 254;
				if (Z > 264) {
					var H = Z - 257, Q = r[H];
					re = x(t, T, (1 << Q) - 1) + c[H], T += Q;
				}
				var $ = k[S(t, T) & te], ie = $ >> 4;
				$ || E(3), T += $ & 15;
				var Y = d[ie];
				if (ie > 3) {
					var Q = i[ie];
					Y += S(t, T) & (1 << Q) - 1, T += Q;
				}
				if (T > M) {
					m && E(0);
					break;
				}
				p && g(D + 131072);
				var ae = D + re;
				if (D < Y) {
					var oe = u - Y, se = Math.min(Y, ae);
					for (oe + D < 0 && E(3); D < se; ++D) o[D] = s[oe + D];
				}
				for (; D < ae; ++D) o[D] = o[D - Y];
			}
		}
		n.l = O, n.p = ne, n.b = D, n.f = _, O && (_ = 1, n.m = A, n.d = k, n.n = j);
	} while (!_);
	return D != o.length && f ? w(o, 0, D) : o.subarray(0, D);
}, O = /*#__PURE__*/ new e(0), k = function(e, t) {
	return e[t] | e[t + 1] << 8;
}, A = function(e, t) {
	return (e[t] | e[t + 1] << 8 | e[t + 2] << 16 | e[t + 3] << 24) >>> 0;
}, j = function(e, t) {
	return A(e, t) + A(e, t + 4) * 4294967296;
};
function M(e, t) {
	return D(e, { i: 2 }, t && t.out, t && t.dictionary);
}
var N = typeof TextDecoder < "u" && /*#__PURE__*/ new TextDecoder();
try {
	N.decode(O, { stream: !0 });
} catch {}
var P = function(e) {
	for (var t = "", n = 0;;) {
		var r = e[n++], i = (r > 127) + (r > 223) + (r > 239);
		if (n + i > e.length) return {
			s: t,
			r: w(e, n - 1)
		};
		i ? i == 3 ? (r = ((r & 15) << 18 | (e[n++] & 63) << 12 | (e[n++] & 63) << 6 | e[n++] & 63) - 65536, t += String.fromCharCode(55296 | r >> 10, 56320 | r & 1023)) : i & 1 ? t += String.fromCharCode((r & 31) << 6 | e[n++] & 63) : t += String.fromCharCode((r & 15) << 12 | (e[n++] & 63) << 6 | e[n++] & 63) : t += String.fromCharCode(r);
	}
};
function F(e, t) {
	if (t) {
		for (var n = "", r = 0; r < e.length; r += 16384) n += String.fromCharCode.apply(null, e.subarray(r, r + 16384));
		return n;
	}
	if (N) return N.decode(e);
	var i = P(e), a = i.s, n = i.r;
	return n.length && E(8), a;
}
var I = function(e, t) {
	return t + 30 + k(e, t + 26) + k(e, t + 28);
}, L = function(e, t, n) {
	var r = k(e, t + 28), i = k(e, t + 30), a = F(e.subarray(t + 46, t + 46 + r), !(k(e, t + 8) & 2048)), o = t + 46 + r, s = R(e, o, i, n, A(e, t + 20), A(e, t + 24), A(e, t + 42)), c = s[0], l = s[1], u = s[2];
	return [
		k(e, t + 10),
		c,
		l,
		a,
		o + i + k(e, t + 32),
		u
	];
}, R = function(e, t, n, r, i, a, o) {
	var s = i == 0xffffffff, c = a == 0xffffffff, l = o == 0xffffffff, u = t + n, d = s + c + l;
	if (r && d) {
		for (; t + 4 < u; t += 4 + k(e, t + 2)) if (k(e, t) == 1) return [
			s ? j(e, t + 4 + 8 * c) : i,
			c ? j(e, t + 4) : a,
			l ? j(e, t + 4 + 8 * (c + s)) : o,
			1
		];
		r < 2 && E(13);
	}
	return [
		i,
		a,
		o,
		0
	];
};
function z(t, n) {
	for (var r = {}, i = t.length - 22; A(t, i) != 0x6054b50; --i) (!i || t.length - i > 65558) && E(13);
	var a = k(t, i + 8);
	if (!a) return {};
	var o = A(t, i + 16), s = A(t, i - 20) == 0x7064b50;
	if (s) {
		var c = A(t, i - 12);
		s = A(t, c) == 0x6064b50, s && (a = A(t, c + 32), o = A(t, c + 48));
	}
	for (var l = n && n.filter, u = 0; u < a; ++u) {
		var d = L(t, o, s), f = d[0], p = d[1], m = d[2], h = d[3], g = d[4], _ = I(t, d[5]);
		o = g, (!l || l({
			name: h,
			size: p,
			originalSize: m,
			compression: f
		})) && (f ? f == 8 ? r[h] = M(t.subarray(_, _ + p), { out: new e(m) }) : E(14, "unknown compression type " + f) : r[h] = w(t, _, _ + p));
	}
	return r;
}
// sdk/src/build-id.ts
var B = "8575f03850f7fc4ed46cfd0fc3ce4c5ac6bf9d62bb3b4a55b154e1724c4ff882", V = J, H = {
	type: "object",
	properties: {
		id: {
			type: "string",
			pattern: "^[A-Za-z0-9_-]+$",
			maxLength: 80
		},
		source: { oneOf: [{
			type: "object",
			properties: {
				type: { const: "image" },
				path: {
					type: "string",
					pattern: "^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$",
					maxLength: 240
				}
			},
			required: ["type", "path"],
			additionalProperties: !1
		}, {
			type: "object",
			properties: {
				type: { const: "sequence" },
				frames: {
					type: "array",
					items: {
						type: "string",
						pattern: "^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$",
						maxLength: 240
					},
					minItems: 1,
					maxItems: 256
				}
			},
			required: ["type", "frames"],
			additionalProperties: !1
		}] },
		transform: {
			type: "object",
			properties: {
				position: {
					type: "array",
					items: {
						type: "number",
						minimum: -1e6,
						maximum: 1e6
					},
					minItems: 2,
					maxItems: 2
				},
				anchor: {
					type: "array",
					items: {
						type: "number",
						minimum: 0,
						maximum: 1
					},
					minItems: 2,
					maxItems: 2
				},
				scale: {
					type: "array",
					items: {
						type: "number",
						minimum: .001,
						maximum: 100
					},
					minItems: 2,
					maxItems: 2
				},
				rotation: {
					type: "number",
					minimum: -36e3,
					maximum: 36e3
				},
				z: {
					type: "number",
					minimum: -32768,
					maximum: 32768
				}
			},
			required: [],
			additionalProperties: !1
		},
		opacity: {
			type: "number",
			minimum: 0,
			maximum: 1
		},
		blendMode: { enum: [
			"normal",
			"add",
			"multiply",
			"screen"
		] },
		behaviors: {
			type: "array",
			maxItems: 16,
			items: { oneOf: [
				{
					type: "object",
					properties: {
						type: { const: "parallax" },
						strength: {
							type: "number",
							minimum: -3,
							maximum: 3
						}
					},
					required: ["type", "strength"],
					additionalProperties: !1
				},
				{
					type: "object",
					properties: {
						type: { const: "lenticular" },
						axis: { enum: ["yaw", "pitch"] },
						angleRange: {
							type: "array",
							items: {
								type: "number",
								minimum: -180,
								maximum: 180
							},
							minItems: 2,
							maxItems: 2
						},
						transition: {
							type: "object",
							properties: {
								type: { enum: [
									"flip",
									"crossfade",
									"stripe"
								] },
								widthDegrees: {
									type: "number",
									minimum: .01,
									maximum: 180
								},
								lensDensity: {
									type: "number",
									minimum: 1,
									maximum: 1e3
								}
							},
							required: ["type"],
							additionalProperties: !1
						}
					},
					required: [
						"type",
						"axis",
						"angleRange",
						"transition"
					],
					additionalProperties: !1
				},
				{
					type: "object",
					properties: {
						type: { const: "animation" },
						fps: {
							type: "number",
							minimum: .1,
							maximum: 120
						},
						loop: { type: "boolean" }
					},
					required: ["type", "fps"],
					additionalProperties: !1
				}
			] }
		},
		material: {
			type: "object",
			properties: {
				holographicMask: {
					type: "string",
					pattern: "^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$",
					maxLength: 240
				},
				emissionMask: {
					type: "string",
					pattern: "^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$",
					maxLength: 240
				},
				holographicChannel: { enum: [
					"coverage",
					"alpha",
					"luminance"
				] },
				emissionChannel: { enum: [
					"coverage",
					"alpha",
					"luminance"
				] },
				emissionFrames: {
					type: "array",
					items: {
						type: "string",
						pattern: "^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$",
						maxLength: 240
					},
					minItems: 1,
					maxItems: 256
				},
				holographicFrames: {
					type: "array",
					items: {
						type: "string",
						pattern: "^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$",
						maxLength: 240
					},
					minItems: 1,
					maxItems: 256
				}
			},
			required: [],
			additionalProperties: !1
		},
		effects: {
			type: "array",
			maxItems: 2,
			items: { oneOf: [
				{
					type: "object",
					properties: {
						type: { const: "holographic" },
						intensity: {
							type: "number",
							minimum: 0,
							maximum: 3
						},
						foil: {
							type: "number",
							minimum: 0,
							maximum: 3
						},
						glitter: {
							type: "number",
							minimum: 0,
							maximum: 3
						},
						stars: {
							type: "number",
							minimum: 0,
							maximum: 3
						},
						glare: {
							type: "number",
							minimum: 0,
							maximum: 3
						}
					},
					required: ["type", "intensity"],
					additionalProperties: !1
				},
				{
					type: "object",
					properties: {
						type: { const: "contourGlow" },
						intensity: {
							type: "number",
							minimum: 0,
							maximum: 3
						}
					},
					required: ["type", "intensity"],
					additionalProperties: !1
				},
				{
					type: "object",
					properties: {
						type: { const: "shadow" },
						intensity: {
							type: "number",
							minimum: 0,
							maximum: 1
						},
						softness: {
							type: "number",
							minimum: 0,
							maximum: 128
						}
					},
					required: ["type", "intensity"],
					additionalProperties: !1
				}
			] }
		},
		overflow: { enum: ["transparent", "clamp"] },
		clipToCard: { type: "boolean" }
	},
	required: ["id", "source"],
	additionalProperties: !1
}, U = ((e) => {
	let t = 0;
	for (let n of e) t++;
	return t;
}), W = Object.prototype.hasOwnProperty, G = /* @__PURE__ */ RegExp("^#[0-9a-fA-F]{6}([0-9a-fA-F]{2})?$", "u"), K = /* @__PURE__ */ RegExp("^[A-Za-z0-9_-]+$", "u"), q = /* @__PURE__ */ RegExp("^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$", "u");
function J(e, { instancePath: t = "", parentData: n, parentDataProperty: r, rootData: i = e } = {}) {
	let a = null, o = 0;
	if (e && typeof e == "object" && !Array.isArray(e)) {
		if (e.version === void 0) {
			let e = {
				instancePath: t,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "version" },
				message: "must have required property 'version'"
			};
			a === null ? a = [e] : a.push(e), o++;
		}
		if (e.name === void 0) {
			let e = {
				instancePath: t,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "name" },
				message: "must have required property 'name'"
			};
			a === null ? a = [e] : a.push(e), o++;
		}
		if (e.canvas === void 0) {
			let e = {
				instancePath: t,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "canvas" },
				message: "must have required property 'canvas'"
			};
			a === null ? a = [e] : a.push(e), o++;
		}
		if (e.layers === void 0) {
			let e = {
				instancePath: t,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "layers" },
				message: "must have required property 'layers'"
			};
			a === null ? a = [e] : a.push(e), o++;
		}
		for (let n in e) if (n !== "version" && n !== "name" && n !== "canvas" && n !== "layers" && n !== "postEffects" && n !== "presentation" && n !== "clipMask" && n !== "camera") {
			let e = {
				instancePath: t,
				schemaPath: "#/additionalProperties",
				keyword: "additionalProperties",
				params: { additionalProperty: n },
				message: "must NOT have additional properties"
			};
			a === null ? a = [e] : a.push(e), o++;
		}
		if (e.version !== void 0 && e.version !== "1.0") {
			let e = {
				instancePath: t + "/version",
				schemaPath: "#/properties/version/const",
				keyword: "const",
				params: { allowedValue: "1.0" },
				message: "must be equal to constant"
			};
			a === null ? a = [e] : a.push(e), o++;
		}
		if (e.name !== void 0) {
			let n = e.name;
			if (typeof n == "string") {
				if (U(n) > 200) {
					let e = {
						instancePath: t + "/name",
						schemaPath: "#/properties/name/maxLength",
						keyword: "maxLength",
						params: { limit: 200 },
						message: "must NOT have more than 200 characters"
					};
					a === null ? a = [e] : a.push(e), o++;
				}
			} else {
				let e = {
					instancePath: t + "/name",
					schemaPath: "#/properties/name/type",
					keyword: "type",
					params: { type: "string" },
					message: "must be string"
				};
				a === null ? a = [e] : a.push(e), o++;
			}
		}
		if (e.canvas !== void 0) {
			let n = e.canvas;
			if (n && typeof n == "object" && !Array.isArray(n)) {
				if (n.width === void 0) {
					let e = {
						instancePath: t + "/canvas",
						schemaPath: "#/properties/canvas/required",
						keyword: "required",
						params: { missingProperty: "width" },
						message: "must have required property 'width'"
					};
					a === null ? a = [e] : a.push(e), o++;
				}
				if (n.height === void 0) {
					let e = {
						instancePath: t + "/canvas",
						schemaPath: "#/properties/canvas/required",
						keyword: "required",
						params: { missingProperty: "height" },
						message: "must have required property 'height'"
					};
					a === null ? a = [e] : a.push(e), o++;
				}
				for (let e in n) if (e !== "width" && e !== "height" && e !== "background") {
					let n = {
						instancePath: t + "/canvas",
						schemaPath: "#/properties/canvas/additionalProperties",
						keyword: "additionalProperties",
						params: { additionalProperty: e },
						message: "must NOT have additional properties"
					};
					a === null ? a = [n] : a.push(n), o++;
				}
				if (n.width !== void 0) {
					let e = n.width;
					if (typeof e != "number" || e % 1 || isNaN(e) || !isFinite(e)) {
						let e = {
							instancePath: t + "/canvas/width",
							schemaPath: "#/properties/canvas/properties/width/type",
							keyword: "type",
							params: { type: "integer" },
							message: "must be integer"
						};
						a === null ? a = [e] : a.push(e), o++;
					}
					if (typeof e == "number" && isFinite(e)) {
						if (e > 8192 || isNaN(e)) {
							let e = {
								instancePath: t + "/canvas/width",
								schemaPath: "#/properties/canvas/properties/width/maximum",
								keyword: "maximum",
								params: {
									comparison: "<=",
									limit: 8192
								},
								message: "must be <= 8192"
							};
							a === null ? a = [e] : a.push(e), o++;
						}
						if (e < 1 || isNaN(e)) {
							let e = {
								instancePath: t + "/canvas/width",
								schemaPath: "#/properties/canvas/properties/width/minimum",
								keyword: "minimum",
								params: {
									comparison: ">=",
									limit: 1
								},
								message: "must be >= 1"
							};
							a === null ? a = [e] : a.push(e), o++;
						}
					}
				}
				if (n.height !== void 0) {
					let e = n.height;
					if (typeof e != "number" || e % 1 || isNaN(e) || !isFinite(e)) {
						let e = {
							instancePath: t + "/canvas/height",
							schemaPath: "#/properties/canvas/properties/height/type",
							keyword: "type",
							params: { type: "integer" },
							message: "must be integer"
						};
						a === null ? a = [e] : a.push(e), o++;
					}
					if (typeof e == "number" && isFinite(e)) {
						if (e > 8192 || isNaN(e)) {
							let e = {
								instancePath: t + "/canvas/height",
								schemaPath: "#/properties/canvas/properties/height/maximum",
								keyword: "maximum",
								params: {
									comparison: "<=",
									limit: 8192
								},
								message: "must be <= 8192"
							};
							a === null ? a = [e] : a.push(e), o++;
						}
						if (e < 1 || isNaN(e)) {
							let e = {
								instancePath: t + "/canvas/height",
								schemaPath: "#/properties/canvas/properties/height/minimum",
								keyword: "minimum",
								params: {
									comparison: ">=",
									limit: 1
								},
								message: "must be >= 1"
							};
							a === null ? a = [e] : a.push(e), o++;
						}
					}
				}
				if (n.background !== void 0) {
					let e = n.background;
					if (typeof e == "string") {
						if (!G.test(e)) {
							let e = {
								instancePath: t + "/canvas/background",
								schemaPath: "#/properties/canvas/properties/background/pattern",
								keyword: "pattern",
								params: { pattern: "^#[0-9a-fA-F]{6}([0-9a-fA-F]{2})?$" },
								message: "must match pattern \"^#[0-9a-fA-F]{6}([0-9a-fA-F]{2})?$\""
							};
							a === null ? a = [e] : a.push(e), o++;
						}
					} else {
						let e = {
							instancePath: t + "/canvas/background",
							schemaPath: "#/properties/canvas/properties/background/type",
							keyword: "type",
							params: { type: "string" },
							message: "must be string"
						};
						a === null ? a = [e] : a.push(e), o++;
					}
				}
			} else {
				let e = {
					instancePath: t + "/canvas",
					schemaPath: "#/properties/canvas/type",
					keyword: "type",
					params: { type: "object" },
					message: "must be object"
				};
				a === null ? a = [e] : a.push(e), o++;
			}
		}
		if (e.layers !== void 0) {
			let n = e.layers;
			if (Array.isArray(n)) {
				if (n.length > 256) {
					let e = {
						instancePath: t + "/layers",
						schemaPath: "#/properties/layers/maxItems",
						keyword: "maxItems",
						params: { limit: 256 },
						message: "must NOT have more than 256 items"
					};
					a === null ? a = [e] : a.push(e), o++;
				}
				if (n.length < 1) {
					let e = {
						instancePath: t + "/layers",
						schemaPath: "#/properties/layers/minItems",
						keyword: "minItems",
						params: { limit: 1 },
						message: "must NOT have fewer than 1 items"
					};
					a === null ? a = [e] : a.push(e), o++;
				}
				let e = n.length;
				for (let r = 0; r < e; r++) {
					let e = n[r];
					if (e && typeof e == "object" && !Array.isArray(e)) {
						if (e.id === void 0) {
							let e = {
								instancePath: t + "/layers/" + r,
								schemaPath: "#/$defs/layer/required",
								keyword: "required",
								params: { missingProperty: "id" },
								message: "must have required property 'id'"
							};
							a === null ? a = [e] : a.push(e), o++;
						}
						if (e.source === void 0) {
							let e = {
								instancePath: t + "/layers/" + r,
								schemaPath: "#/$defs/layer/required",
								keyword: "required",
								params: { missingProperty: "source" },
								message: "must have required property 'source'"
							};
							a === null ? a = [e] : a.push(e), o++;
						}
						for (let n in e) if (!W.call(H.properties, n)) {
							let e = {
								instancePath: t + "/layers/" + r,
								schemaPath: "#/$defs/layer/additionalProperties",
								keyword: "additionalProperties",
								params: { additionalProperty: n },
								message: "must NOT have additional properties"
							};
							a === null ? a = [e] : a.push(e), o++;
						}
						if (e.id !== void 0) {
							let n = e.id;
							if (typeof n == "string") {
								if (U(n) > 80) {
									let e = {
										instancePath: t + "/layers/" + r + "/id",
										schemaPath: "#/$defs/layer/properties/id/maxLength",
										keyword: "maxLength",
										params: { limit: 80 },
										message: "must NOT have more than 80 characters"
									};
									a === null ? a = [e] : a.push(e), o++;
								}
								if (!K.test(n)) {
									let e = {
										instancePath: t + "/layers/" + r + "/id",
										schemaPath: "#/$defs/layer/properties/id/pattern",
										keyword: "pattern",
										params: { pattern: "^[A-Za-z0-9_-]+$" },
										message: "must match pattern \"^[A-Za-z0-9_-]+$\""
									};
									a === null ? a = [e] : a.push(e), o++;
								}
							} else {
								let e = {
									instancePath: t + "/layers/" + r + "/id",
									schemaPath: "#/$defs/layer/properties/id/type",
									keyword: "type",
									params: { type: "string" },
									message: "must be string"
								};
								a === null ? a = [e] : a.push(e), o++;
							}
						}
						if (e.source !== void 0) {
							let n = e.source, i = o, c = !1, l = null, u = o;
							if (n && typeof n == "object" && !Array.isArray(n)) {
								if (n.type === void 0) {
									let e = {
										instancePath: t + "/layers/" + r + "/source",
										schemaPath: "#/$defs/layer/properties/source/oneOf/0/required",
										keyword: "required",
										params: { missingProperty: "type" },
										message: "must have required property 'type'"
									};
									a === null ? a = [e] : a.push(e), o++;
								}
								if (n.path === void 0) {
									let e = {
										instancePath: t + "/layers/" + r + "/source",
										schemaPath: "#/$defs/layer/properties/source/oneOf/0/required",
										keyword: "required",
										params: { missingProperty: "path" },
										message: "must have required property 'path'"
									};
									a === null ? a = [e] : a.push(e), o++;
								}
								for (let e in n) if (e !== "type" && e !== "path") {
									let n = {
										instancePath: t + "/layers/" + r + "/source",
										schemaPath: "#/$defs/layer/properties/source/oneOf/0/additionalProperties",
										keyword: "additionalProperties",
										params: { additionalProperty: e },
										message: "must NOT have additional properties"
									};
									a === null ? a = [n] : a.push(n), o++;
								}
								if (n.type !== void 0 && n.type !== "image") {
									let e = {
										instancePath: t + "/layers/" + r + "/source/type",
										schemaPath: "#/$defs/layer/properties/source/oneOf/0/properties/type/const",
										keyword: "const",
										params: { allowedValue: "image" },
										message: "must be equal to constant"
									};
									a === null ? a = [e] : a.push(e), o++;
								}
								if (n.path !== void 0) {
									let e = n.path;
									if (typeof e == "string") {
										if (U(e) > 240) {
											let e = {
												instancePath: t + "/layers/" + r + "/source/path",
												schemaPath: "#/$defs/layer/properties/source/oneOf/0/properties/path/maxLength",
												keyword: "maxLength",
												params: { limit: 240 },
												message: "must NOT have more than 240 characters"
											};
											a === null ? a = [e] : a.push(e), o++;
										}
										if (!q.test(e)) {
											let e = {
												instancePath: t + "/layers/" + r + "/source/path",
												schemaPath: "#/$defs/layer/properties/source/oneOf/0/properties/path/pattern",
												keyword: "pattern",
												params: { pattern: "^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$" },
												message: "must match pattern \"^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$\""
											};
											a === null ? a = [e] : a.push(e), o++;
										}
									} else {
										let e = {
											instancePath: t + "/layers/" + r + "/source/path",
											schemaPath: "#/$defs/layer/properties/source/oneOf/0/properties/path/type",
											keyword: "type",
											params: { type: "string" },
											message: "must be string"
										};
										a === null ? a = [e] : a.push(e), o++;
									}
								}
							} else {
								let e = {
									instancePath: t + "/layers/" + r + "/source",
									schemaPath: "#/$defs/layer/properties/source/oneOf/0/type",
									keyword: "type",
									params: { type: "object" },
									message: "must be object"
								};
								a === null ? a = [e] : a.push(e), o++;
							}
							var s = u === o;
							s && (c = !0, l = 0);
							let d = o;
							if (n && typeof n == "object" && !Array.isArray(n)) {
								if (n.type === void 0) {
									let e = {
										instancePath: t + "/layers/" + r + "/source",
										schemaPath: "#/$defs/layer/properties/source/oneOf/1/required",
										keyword: "required",
										params: { missingProperty: "type" },
										message: "must have required property 'type'"
									};
									a === null ? a = [e] : a.push(e), o++;
								}
								if (n.frames === void 0) {
									let e = {
										instancePath: t + "/layers/" + r + "/source",
										schemaPath: "#/$defs/layer/properties/source/oneOf/1/required",
										keyword: "required",
										params: { missingProperty: "frames" },
										message: "must have required property 'frames'"
									};
									a === null ? a = [e] : a.push(e), o++;
								}
								for (let e in n) if (e !== "type" && e !== "frames") {
									let n = {
										instancePath: t + "/layers/" + r + "/source",
										schemaPath: "#/$defs/layer/properties/source/oneOf/1/additionalProperties",
										keyword: "additionalProperties",
										params: { additionalProperty: e },
										message: "must NOT have additional properties"
									};
									a === null ? a = [n] : a.push(n), o++;
								}
								if (n.type !== void 0 && n.type !== "sequence") {
									let e = {
										instancePath: t + "/layers/" + r + "/source/type",
										schemaPath: "#/$defs/layer/properties/source/oneOf/1/properties/type/const",
										keyword: "const",
										params: { allowedValue: "sequence" },
										message: "must be equal to constant"
									};
									a === null ? a = [e] : a.push(e), o++;
								}
								if (n.frames !== void 0) {
									let e = n.frames;
									if (Array.isArray(e)) {
										if (e.length > 256) {
											let e = {
												instancePath: t + "/layers/" + r + "/source/frames",
												schemaPath: "#/$defs/layer/properties/source/oneOf/1/properties/frames/maxItems",
												keyword: "maxItems",
												params: { limit: 256 },
												message: "must NOT have more than 256 items"
											};
											a === null ? a = [e] : a.push(e), o++;
										}
										if (e.length < 1) {
											let e = {
												instancePath: t + "/layers/" + r + "/source/frames",
												schemaPath: "#/$defs/layer/properties/source/oneOf/1/properties/frames/minItems",
												keyword: "minItems",
												params: { limit: 1 },
												message: "must NOT have fewer than 1 items"
											};
											a === null ? a = [e] : a.push(e), o++;
										}
										let n = e.length;
										for (let i = 0; i < n; i++) {
											let n = e[i];
											if (typeof n == "string") {
												if (U(n) > 240) {
													let e = {
														instancePath: t + "/layers/" + r + "/source/frames/" + i,
														schemaPath: "#/$defs/layer/properties/source/oneOf/1/properties/frames/items/maxLength",
														keyword: "maxLength",
														params: { limit: 240 },
														message: "must NOT have more than 240 characters"
													};
													a === null ? a = [e] : a.push(e), o++;
												}
												if (!q.test(n)) {
													let e = {
														instancePath: t + "/layers/" + r + "/source/frames/" + i,
														schemaPath: "#/$defs/layer/properties/source/oneOf/1/properties/frames/items/pattern",
														keyword: "pattern",
														params: { pattern: "^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$" },
														message: "must match pattern \"^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$\""
													};
													a === null ? a = [e] : a.push(e), o++;
												}
											} else {
												let e = {
													instancePath: t + "/layers/" + r + "/source/frames/" + i,
													schemaPath: "#/$defs/layer/properties/source/oneOf/1/properties/frames/items/type",
													keyword: "type",
													params: { type: "string" },
													message: "must be string"
												};
												a === null ? a = [e] : a.push(e), o++;
											}
										}
									} else {
										let e = {
											instancePath: t + "/layers/" + r + "/source/frames",
											schemaPath: "#/$defs/layer/properties/source/oneOf/1/properties/frames/type",
											keyword: "type",
											params: { type: "array" },
											message: "must be array"
										};
										a === null ? a = [e] : a.push(e), o++;
									}
								}
							} else {
								let e = {
									instancePath: t + "/layers/" + r + "/source",
									schemaPath: "#/$defs/layer/properties/source/oneOf/1/type",
									keyword: "type",
									params: { type: "object" },
									message: "must be object"
								};
								a === null ? a = [e] : a.push(e), o++;
							}
							var s = d === o;
							if (s && c ? (c = !1, l = [l, 1]) : s && (c = !0, l = 1), c) o = i, a !== null && (i ? a.length = i : a = null);
							else {
								let e = {
									instancePath: t + "/layers/" + r + "/source",
									schemaPath: "#/$defs/layer/properties/source/oneOf",
									keyword: "oneOf",
									params: { passingSchemas: l },
									message: "must match exactly one schema in oneOf"
								};
								a === null ? a = [e] : a.push(e), o++;
							}
						}
						if (e.transform !== void 0) {
							let n = e.transform;
							if (n && typeof n == "object" && !Array.isArray(n)) {
								for (let e in n) if (e !== "position" && e !== "anchor" && e !== "scale" && e !== "rotation" && e !== "z") {
									let n = {
										instancePath: t + "/layers/" + r + "/transform",
										schemaPath: "#/$defs/layer/properties/transform/additionalProperties",
										keyword: "additionalProperties",
										params: { additionalProperty: e },
										message: "must NOT have additional properties"
									};
									a === null ? a = [n] : a.push(n), o++;
								}
								if (n.position !== void 0) {
									let e = n.position;
									if (Array.isArray(e)) {
										if (e.length > 2) {
											let e = {
												instancePath: t + "/layers/" + r + "/transform/position",
												schemaPath: "#/$defs/layer/properties/transform/properties/position/maxItems",
												keyword: "maxItems",
												params: { limit: 2 },
												message: "must NOT have more than 2 items"
											};
											a === null ? a = [e] : a.push(e), o++;
										}
										if (e.length < 2) {
											let e = {
												instancePath: t + "/layers/" + r + "/transform/position",
												schemaPath: "#/$defs/layer/properties/transform/properties/position/minItems",
												keyword: "minItems",
												params: { limit: 2 },
												message: "must NOT have fewer than 2 items"
											};
											a === null ? a = [e] : a.push(e), o++;
										}
										let n = e.length;
										for (let i = 0; i < n; i++) {
											let n = e[i];
											if (typeof n == "number" && isFinite(n)) {
												if (n > 1e6 || isNaN(n)) {
													let e = {
														instancePath: t + "/layers/" + r + "/transform/position/" + i,
														schemaPath: "#/$defs/layer/properties/transform/properties/position/items/maximum",
														keyword: "maximum",
														params: {
															comparison: "<=",
															limit: 1e6
														},
														message: "must be <= 1000000"
													};
													a === null ? a = [e] : a.push(e), o++;
												}
												if (n < -1e6 || isNaN(n)) {
													let e = {
														instancePath: t + "/layers/" + r + "/transform/position/" + i,
														schemaPath: "#/$defs/layer/properties/transform/properties/position/items/minimum",
														keyword: "minimum",
														params: {
															comparison: ">=",
															limit: -1e6
														},
														message: "must be >= -1000000"
													};
													a === null ? a = [e] : a.push(e), o++;
												}
											} else {
												let e = {
													instancePath: t + "/layers/" + r + "/transform/position/" + i,
													schemaPath: "#/$defs/layer/properties/transform/properties/position/items/type",
													keyword: "type",
													params: { type: "number" },
													message: "must be number"
												};
												a === null ? a = [e] : a.push(e), o++;
											}
										}
									} else {
										let e = {
											instancePath: t + "/layers/" + r + "/transform/position",
											schemaPath: "#/$defs/layer/properties/transform/properties/position/type",
											keyword: "type",
											params: { type: "array" },
											message: "must be array"
										};
										a === null ? a = [e] : a.push(e), o++;
									}
								}
								if (n.anchor !== void 0) {
									let e = n.anchor;
									if (Array.isArray(e)) {
										if (e.length > 2) {
											let e = {
												instancePath: t + "/layers/" + r + "/transform/anchor",
												schemaPath: "#/$defs/layer/properties/transform/properties/anchor/maxItems",
												keyword: "maxItems",
												params: { limit: 2 },
												message: "must NOT have more than 2 items"
											};
											a === null ? a = [e] : a.push(e), o++;
										}
										if (e.length < 2) {
											let e = {
												instancePath: t + "/layers/" + r + "/transform/anchor",
												schemaPath: "#/$defs/layer/properties/transform/properties/anchor/minItems",
												keyword: "minItems",
												params: { limit: 2 },
												message: "must NOT have fewer than 2 items"
											};
											a === null ? a = [e] : a.push(e), o++;
										}
										let n = e.length;
										for (let i = 0; i < n; i++) {
											let n = e[i];
											if (typeof n == "number" && isFinite(n)) {
												if (n > 1 || isNaN(n)) {
													let e = {
														instancePath: t + "/layers/" + r + "/transform/anchor/" + i,
														schemaPath: "#/$defs/layer/properties/transform/properties/anchor/items/maximum",
														keyword: "maximum",
														params: {
															comparison: "<=",
															limit: 1
														},
														message: "must be <= 1"
													};
													a === null ? a = [e] : a.push(e), o++;
												}
												if (n < 0 || isNaN(n)) {
													let e = {
														instancePath: t + "/layers/" + r + "/transform/anchor/" + i,
														schemaPath: "#/$defs/layer/properties/transform/properties/anchor/items/minimum",
														keyword: "minimum",
														params: {
															comparison: ">=",
															limit: 0
														},
														message: "must be >= 0"
													};
													a === null ? a = [e] : a.push(e), o++;
												}
											} else {
												let e = {
													instancePath: t + "/layers/" + r + "/transform/anchor/" + i,
													schemaPath: "#/$defs/layer/properties/transform/properties/anchor/items/type",
													keyword: "type",
													params: { type: "number" },
													message: "must be number"
												};
												a === null ? a = [e] : a.push(e), o++;
											}
										}
									} else {
										let e = {
											instancePath: t + "/layers/" + r + "/transform/anchor",
											schemaPath: "#/$defs/layer/properties/transform/properties/anchor/type",
											keyword: "type",
											params: { type: "array" },
											message: "must be array"
										};
										a === null ? a = [e] : a.push(e), o++;
									}
								}
								if (n.scale !== void 0) {
									let e = n.scale;
									if (Array.isArray(e)) {
										if (e.length > 2) {
											let e = {
												instancePath: t + "/layers/" + r + "/transform/scale",
												schemaPath: "#/$defs/layer/properties/transform/properties/scale/maxItems",
												keyword: "maxItems",
												params: { limit: 2 },
												message: "must NOT have more than 2 items"
											};
											a === null ? a = [e] : a.push(e), o++;
										}
										if (e.length < 2) {
											let e = {
												instancePath: t + "/layers/" + r + "/transform/scale",
												schemaPath: "#/$defs/layer/properties/transform/properties/scale/minItems",
												keyword: "minItems",
												params: { limit: 2 },
												message: "must NOT have fewer than 2 items"
											};
											a === null ? a = [e] : a.push(e), o++;
										}
										let n = e.length;
										for (let i = 0; i < n; i++) {
											let n = e[i];
											if (typeof n == "number" && isFinite(n)) {
												if (n > 100 || isNaN(n)) {
													let e = {
														instancePath: t + "/layers/" + r + "/transform/scale/" + i,
														schemaPath: "#/$defs/layer/properties/transform/properties/scale/items/maximum",
														keyword: "maximum",
														params: {
															comparison: "<=",
															limit: 100
														},
														message: "must be <= 100"
													};
													a === null ? a = [e] : a.push(e), o++;
												}
												if (n < .001 || isNaN(n)) {
													let e = {
														instancePath: t + "/layers/" + r + "/transform/scale/" + i,
														schemaPath: "#/$defs/layer/properties/transform/properties/scale/items/minimum",
														keyword: "minimum",
														params: {
															comparison: ">=",
															limit: .001
														},
														message: "must be >= 0.001"
													};
													a === null ? a = [e] : a.push(e), o++;
												}
											} else {
												let e = {
													instancePath: t + "/layers/" + r + "/transform/scale/" + i,
													schemaPath: "#/$defs/layer/properties/transform/properties/scale/items/type",
													keyword: "type",
													params: { type: "number" },
													message: "must be number"
												};
												a === null ? a = [e] : a.push(e), o++;
											}
										}
									} else {
										let e = {
											instancePath: t + "/layers/" + r + "/transform/scale",
											schemaPath: "#/$defs/layer/properties/transform/properties/scale/type",
											keyword: "type",
											params: { type: "array" },
											message: "must be array"
										};
										a === null ? a = [e] : a.push(e), o++;
									}
								}
								if (n.rotation !== void 0) {
									let e = n.rotation;
									if (typeof e == "number" && isFinite(e)) {
										if (e > 36e3 || isNaN(e)) {
											let e = {
												instancePath: t + "/layers/" + r + "/transform/rotation",
												schemaPath: "#/$defs/layer/properties/transform/properties/rotation/maximum",
												keyword: "maximum",
												params: {
													comparison: "<=",
													limit: 36e3
												},
												message: "must be <= 36000"
											};
											a === null ? a = [e] : a.push(e), o++;
										}
										if (e < -36e3 || isNaN(e)) {
											let e = {
												instancePath: t + "/layers/" + r + "/transform/rotation",
												schemaPath: "#/$defs/layer/properties/transform/properties/rotation/minimum",
												keyword: "minimum",
												params: {
													comparison: ">=",
													limit: -36e3
												},
												message: "must be >= -36000"
											};
											a === null ? a = [e] : a.push(e), o++;
										}
									} else {
										let e = {
											instancePath: t + "/layers/" + r + "/transform/rotation",
											schemaPath: "#/$defs/layer/properties/transform/properties/rotation/type",
											keyword: "type",
											params: { type: "number" },
											message: "must be number"
										};
										a === null ? a = [e] : a.push(e), o++;
									}
								}
								if (n.z !== void 0) {
									let e = n.z;
									if (typeof e == "number" && isFinite(e)) {
										if (e > 32768 || isNaN(e)) {
											let e = {
												instancePath: t + "/layers/" + r + "/transform/z",
												schemaPath: "#/$defs/layer/properties/transform/properties/z/maximum",
												keyword: "maximum",
												params: {
													comparison: "<=",
													limit: 32768
												},
												message: "must be <= 32768"
											};
											a === null ? a = [e] : a.push(e), o++;
										}
										if (e < -32768 || isNaN(e)) {
											let e = {
												instancePath: t + "/layers/" + r + "/transform/z",
												schemaPath: "#/$defs/layer/properties/transform/properties/z/minimum",
												keyword: "minimum",
												params: {
													comparison: ">=",
													limit: -32768
												},
												message: "must be >= -32768"
											};
											a === null ? a = [e] : a.push(e), o++;
										}
									} else {
										let e = {
											instancePath: t + "/layers/" + r + "/transform/z",
											schemaPath: "#/$defs/layer/properties/transform/properties/z/type",
											keyword: "type",
											params: { type: "number" },
											message: "must be number"
										};
										a === null ? a = [e] : a.push(e), o++;
									}
								}
							} else {
								let e = {
									instancePath: t + "/layers/" + r + "/transform",
									schemaPath: "#/$defs/layer/properties/transform/type",
									keyword: "type",
									params: { type: "object" },
									message: "must be object"
								};
								a === null ? a = [e] : a.push(e), o++;
							}
						}
						if (e.opacity !== void 0) {
							let n = e.opacity;
							if (typeof n == "number" && isFinite(n)) {
								if (n > 1 || isNaN(n)) {
									let e = {
										instancePath: t + "/layers/" + r + "/opacity",
										schemaPath: "#/$defs/layer/properties/opacity/maximum",
										keyword: "maximum",
										params: {
											comparison: "<=",
											limit: 1
										},
										message: "must be <= 1"
									};
									a === null ? a = [e] : a.push(e), o++;
								}
								if (n < 0 || isNaN(n)) {
									let e = {
										instancePath: t + "/layers/" + r + "/opacity",
										schemaPath: "#/$defs/layer/properties/opacity/minimum",
										keyword: "minimum",
										params: {
											comparison: ">=",
											limit: 0
										},
										message: "must be >= 0"
									};
									a === null ? a = [e] : a.push(e), o++;
								}
							} else {
								let e = {
									instancePath: t + "/layers/" + r + "/opacity",
									schemaPath: "#/$defs/layer/properties/opacity/type",
									keyword: "type",
									params: { type: "number" },
									message: "must be number"
								};
								a === null ? a = [e] : a.push(e), o++;
							}
						}
						if (e.blendMode !== void 0) {
							let n = e.blendMode;
							if (n !== "normal" && n !== "add" && n !== "multiply" && n !== "screen") {
								let e = {
									instancePath: t + "/layers/" + r + "/blendMode",
									schemaPath: "#/$defs/layer/properties/blendMode/enum",
									keyword: "enum",
									params: { allowedValues: H.properties.blendMode.enum },
									message: "must be equal to one of the allowed values"
								};
								a === null ? a = [e] : a.push(e), o++;
							}
						}
						if (e.behaviors !== void 0) {
							let n = e.behaviors;
							if (Array.isArray(n)) {
								if (n.length > 16) {
									let e = {
										instancePath: t + "/layers/" + r + "/behaviors",
										schemaPath: "#/$defs/layer/properties/behaviors/maxItems",
										keyword: "maxItems",
										params: { limit: 16 },
										message: "must NOT have more than 16 items"
									};
									a === null ? a = [e] : a.push(e), o++;
								}
								let e = n.length;
								for (let i = 0; i < e; i++) {
									let e = n[i], s = o, l = !1, u = null, d = o;
									if (e && typeof e == "object" && !Array.isArray(e)) {
										if (e.type === void 0) {
											let e = {
												instancePath: t + "/layers/" + r + "/behaviors/" + i,
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/0/required",
												keyword: "required",
												params: { missingProperty: "type" },
												message: "must have required property 'type'"
											};
											a === null ? a = [e] : a.push(e), o++;
										}
										if (e.strength === void 0) {
											let e = {
												instancePath: t + "/layers/" + r + "/behaviors/" + i,
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/0/required",
												keyword: "required",
												params: { missingProperty: "strength" },
												message: "must have required property 'strength'"
											};
											a === null ? a = [e] : a.push(e), o++;
										}
										for (let n in e) if (n !== "type" && n !== "strength") {
											let e = {
												instancePath: t + "/layers/" + r + "/behaviors/" + i,
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/0/additionalProperties",
												keyword: "additionalProperties",
												params: { additionalProperty: n },
												message: "must NOT have additional properties"
											};
											a === null ? a = [e] : a.push(e), o++;
										}
										if (e.type !== void 0 && e.type !== "parallax") {
											let e = {
												instancePath: t + "/layers/" + r + "/behaviors/" + i + "/type",
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/0/properties/type/const",
												keyword: "const",
												params: { allowedValue: "parallax" },
												message: "must be equal to constant"
											};
											a === null ? a = [e] : a.push(e), o++;
										}
										if (e.strength !== void 0) {
											let n = e.strength;
											if (typeof n == "number" && isFinite(n)) {
												if (n > 3 || isNaN(n)) {
													let e = {
														instancePath: t + "/layers/" + r + "/behaviors/" + i + "/strength",
														schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/0/properties/strength/maximum",
														keyword: "maximum",
														params: {
															comparison: "<=",
															limit: 3
														},
														message: "must be <= 3"
													};
													a === null ? a = [e] : a.push(e), o++;
												}
												if (n < -3 || isNaN(n)) {
													let e = {
														instancePath: t + "/layers/" + r + "/behaviors/" + i + "/strength",
														schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/0/properties/strength/minimum",
														keyword: "minimum",
														params: {
															comparison: ">=",
															limit: -3
														},
														message: "must be >= -3"
													};
													a === null ? a = [e] : a.push(e), o++;
												}
											} else {
												let e = {
													instancePath: t + "/layers/" + r + "/behaviors/" + i + "/strength",
													schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/0/properties/strength/type",
													keyword: "type",
													params: { type: "number" },
													message: "must be number"
												};
												a === null ? a = [e] : a.push(e), o++;
											}
										}
									} else {
										let e = {
											instancePath: t + "/layers/" + r + "/behaviors/" + i,
											schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/0/type",
											keyword: "type",
											params: { type: "object" },
											message: "must be object"
										};
										a === null ? a = [e] : a.push(e), o++;
									}
									var c = d === o;
									c && (l = !0, u = 0);
									let f = o;
									if (e && typeof e == "object" && !Array.isArray(e)) {
										if (e.type === void 0) {
											let e = {
												instancePath: t + "/layers/" + r + "/behaviors/" + i,
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/required",
												keyword: "required",
												params: { missingProperty: "type" },
												message: "must have required property 'type'"
											};
											a === null ? a = [e] : a.push(e), o++;
										}
										if (e.axis === void 0) {
											let e = {
												instancePath: t + "/layers/" + r + "/behaviors/" + i,
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/required",
												keyword: "required",
												params: { missingProperty: "axis" },
												message: "must have required property 'axis'"
											};
											a === null ? a = [e] : a.push(e), o++;
										}
										if (e.angleRange === void 0) {
											let e = {
												instancePath: t + "/layers/" + r + "/behaviors/" + i,
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/required",
												keyword: "required",
												params: { missingProperty: "angleRange" },
												message: "must have required property 'angleRange'"
											};
											a === null ? a = [e] : a.push(e), o++;
										}
										if (e.transition === void 0) {
											let e = {
												instancePath: t + "/layers/" + r + "/behaviors/" + i,
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/required",
												keyword: "required",
												params: { missingProperty: "transition" },
												message: "must have required property 'transition'"
											};
											a === null ? a = [e] : a.push(e), o++;
										}
										for (let n in e) if (n !== "type" && n !== "axis" && n !== "angleRange" && n !== "transition") {
											let e = {
												instancePath: t + "/layers/" + r + "/behaviors/" + i,
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/additionalProperties",
												keyword: "additionalProperties",
												params: { additionalProperty: n },
												message: "must NOT have additional properties"
											};
											a === null ? a = [e] : a.push(e), o++;
										}
										if (e.type !== void 0 && e.type !== "lenticular") {
											let e = {
												instancePath: t + "/layers/" + r + "/behaviors/" + i + "/type",
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/type/const",
												keyword: "const",
												params: { allowedValue: "lenticular" },
												message: "must be equal to constant"
											};
											a === null ? a = [e] : a.push(e), o++;
										}
										if (e.axis !== void 0) {
											let n = e.axis;
											if (n !== "yaw" && n !== "pitch") {
												let e = {
													instancePath: t + "/layers/" + r + "/behaviors/" + i + "/axis",
													schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/axis/enum",
													keyword: "enum",
													params: { allowedValues: H.properties.behaviors.items.oneOf[1].properties.axis.enum },
													message: "must be equal to one of the allowed values"
												};
												a === null ? a = [e] : a.push(e), o++;
											}
										}
										if (e.angleRange !== void 0) {
											let n = e.angleRange;
											if (Array.isArray(n)) {
												if (n.length > 2) {
													let e = {
														instancePath: t + "/layers/" + r + "/behaviors/" + i + "/angleRange",
														schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/angleRange/maxItems",
														keyword: "maxItems",
														params: { limit: 2 },
														message: "must NOT have more than 2 items"
													};
													a === null ? a = [e] : a.push(e), o++;
												}
												if (n.length < 2) {
													let e = {
														instancePath: t + "/layers/" + r + "/behaviors/" + i + "/angleRange",
														schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/angleRange/minItems",
														keyword: "minItems",
														params: { limit: 2 },
														message: "must NOT have fewer than 2 items"
													};
													a === null ? a = [e] : a.push(e), o++;
												}
												let e = n.length;
												for (let s = 0; s < e; s++) {
													let e = n[s];
													if (typeof e == "number" && isFinite(e)) {
														if (e > 180 || isNaN(e)) {
															let e = {
																instancePath: t + "/layers/" + r + "/behaviors/" + i + "/angleRange/" + s,
																schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/angleRange/items/maximum",
																keyword: "maximum",
																params: {
																	comparison: "<=",
																	limit: 180
																},
																message: "must be <= 180"
															};
															a === null ? a = [e] : a.push(e), o++;
														}
														if (e < -180 || isNaN(e)) {
															let e = {
																instancePath: t + "/layers/" + r + "/behaviors/" + i + "/angleRange/" + s,
																schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/angleRange/items/minimum",
																keyword: "minimum",
																params: {
																	comparison: ">=",
																	limit: -180
																},
																message: "must be >= -180"
															};
															a === null ? a = [e] : a.push(e), o++;
														}
													} else {
														let e = {
															instancePath: t + "/layers/" + r + "/behaviors/" + i + "/angleRange/" + s,
															schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/angleRange/items/type",
															keyword: "type",
															params: { type: "number" },
															message: "must be number"
														};
														a === null ? a = [e] : a.push(e), o++;
													}
												}
											} else {
												let e = {
													instancePath: t + "/layers/" + r + "/behaviors/" + i + "/angleRange",
													schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/angleRange/type",
													keyword: "type",
													params: { type: "array" },
													message: "must be array"
												};
												a === null ? a = [e] : a.push(e), o++;
											}
										}
										if (e.transition !== void 0) {
											let n = e.transition;
											if (n && typeof n == "object" && !Array.isArray(n)) {
												if (n.type === void 0) {
													let e = {
														instancePath: t + "/layers/" + r + "/behaviors/" + i + "/transition",
														schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/transition/required",
														keyword: "required",
														params: { missingProperty: "type" },
														message: "must have required property 'type'"
													};
													a === null ? a = [e] : a.push(e), o++;
												}
												for (let e in n) if (e !== "type" && e !== "widthDegrees" && e !== "lensDensity") {
													let n = {
														instancePath: t + "/layers/" + r + "/behaviors/" + i + "/transition",
														schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/transition/additionalProperties",
														keyword: "additionalProperties",
														params: { additionalProperty: e },
														message: "must NOT have additional properties"
													};
													a === null ? a = [n] : a.push(n), o++;
												}
												if (n.type !== void 0) {
													let e = n.type;
													if (e !== "flip" && e !== "crossfade" && e !== "stripe") {
														let e = {
															instancePath: t + "/layers/" + r + "/behaviors/" + i + "/transition/type",
															schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/transition/properties/type/enum",
															keyword: "enum",
															params: { allowedValues: H.properties.behaviors.items.oneOf[1].properties.transition.properties.type.enum },
															message: "must be equal to one of the allowed values"
														};
														a === null ? a = [e] : a.push(e), o++;
													}
												}
												if (n.widthDegrees !== void 0) {
													let e = n.widthDegrees;
													if (typeof e == "number" && isFinite(e)) {
														if (e > 180 || isNaN(e)) {
															let e = {
																instancePath: t + "/layers/" + r + "/behaviors/" + i + "/transition/widthDegrees",
																schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/transition/properties/widthDegrees/maximum",
																keyword: "maximum",
																params: {
																	comparison: "<=",
																	limit: 180
																},
																message: "must be <= 180"
															};
															a === null ? a = [e] : a.push(e), o++;
														}
														if (e < .01 || isNaN(e)) {
															let e = {
																instancePath: t + "/layers/" + r + "/behaviors/" + i + "/transition/widthDegrees",
																schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/transition/properties/widthDegrees/minimum",
																keyword: "minimum",
																params: {
																	comparison: ">=",
																	limit: .01
																},
																message: "must be >= 0.01"
															};
															a === null ? a = [e] : a.push(e), o++;
														}
													} else {
														let e = {
															instancePath: t + "/layers/" + r + "/behaviors/" + i + "/transition/widthDegrees",
															schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/transition/properties/widthDegrees/type",
															keyword: "type",
															params: { type: "number" },
															message: "must be number"
														};
														a === null ? a = [e] : a.push(e), o++;
													}
												}
												if (n.lensDensity !== void 0) {
													let e = n.lensDensity;
													if (typeof e == "number" && isFinite(e)) {
														if (e > 1e3 || isNaN(e)) {
															let e = {
																instancePath: t + "/layers/" + r + "/behaviors/" + i + "/transition/lensDensity",
																schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/transition/properties/lensDensity/maximum",
																keyword: "maximum",
																params: {
																	comparison: "<=",
																	limit: 1e3
																},
																message: "must be <= 1000"
															};
															a === null ? a = [e] : a.push(e), o++;
														}
														if (e < 1 || isNaN(e)) {
															let e = {
																instancePath: t + "/layers/" + r + "/behaviors/" + i + "/transition/lensDensity",
																schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/transition/properties/lensDensity/minimum",
																keyword: "minimum",
																params: {
																	comparison: ">=",
																	limit: 1
																},
																message: "must be >= 1"
															};
															a === null ? a = [e] : a.push(e), o++;
														}
													} else {
														let e = {
															instancePath: t + "/layers/" + r + "/behaviors/" + i + "/transition/lensDensity",
															schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/transition/properties/lensDensity/type",
															keyword: "type",
															params: { type: "number" },
															message: "must be number"
														};
														a === null ? a = [e] : a.push(e), o++;
													}
												}
											} else {
												let e = {
													instancePath: t + "/layers/" + r + "/behaviors/" + i + "/transition",
													schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/transition/type",
													keyword: "type",
													params: { type: "object" },
													message: "must be object"
												};
												a === null ? a = [e] : a.push(e), o++;
											}
										}
									} else {
										let e = {
											instancePath: t + "/layers/" + r + "/behaviors/" + i,
											schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/type",
											keyword: "type",
											params: { type: "object" },
											message: "must be object"
										};
										a === null ? a = [e] : a.push(e), o++;
									}
									var c = f === o;
									if (c && l) l = !1, u = [u, 1];
									else {
										c && (l = !0, u = 1);
										let n = o;
										if (e && typeof e == "object" && !Array.isArray(e)) {
											if (e.type === void 0) {
												let e = {
													instancePath: t + "/layers/" + r + "/behaviors/" + i,
													schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/2/required",
													keyword: "required",
													params: { missingProperty: "type" },
													message: "must have required property 'type'"
												};
												a === null ? a = [e] : a.push(e), o++;
											}
											if (e.fps === void 0) {
												let e = {
													instancePath: t + "/layers/" + r + "/behaviors/" + i,
													schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/2/required",
													keyword: "required",
													params: { missingProperty: "fps" },
													message: "must have required property 'fps'"
												};
												a === null ? a = [e] : a.push(e), o++;
											}
											for (let n in e) if (n !== "type" && n !== "fps" && n !== "loop") {
												let e = {
													instancePath: t + "/layers/" + r + "/behaviors/" + i,
													schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/2/additionalProperties",
													keyword: "additionalProperties",
													params: { additionalProperty: n },
													message: "must NOT have additional properties"
												};
												a === null ? a = [e] : a.push(e), o++;
											}
											if (e.type !== void 0 && e.type !== "animation") {
												let e = {
													instancePath: t + "/layers/" + r + "/behaviors/" + i + "/type",
													schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/2/properties/type/const",
													keyword: "const",
													params: { allowedValue: "animation" },
													message: "must be equal to constant"
												};
												a === null ? a = [e] : a.push(e), o++;
											}
											if (e.fps !== void 0) {
												let n = e.fps;
												if (typeof n == "number" && isFinite(n)) {
													if (n > 120 || isNaN(n)) {
														let e = {
															instancePath: t + "/layers/" + r + "/behaviors/" + i + "/fps",
															schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/2/properties/fps/maximum",
															keyword: "maximum",
															params: {
																comparison: "<=",
																limit: 120
															},
															message: "must be <= 120"
														};
														a === null ? a = [e] : a.push(e), o++;
													}
													if (n < .1 || isNaN(n)) {
														let e = {
															instancePath: t + "/layers/" + r + "/behaviors/" + i + "/fps",
															schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/2/properties/fps/minimum",
															keyword: "minimum",
															params: {
																comparison: ">=",
																limit: .1
															},
															message: "must be >= 0.1"
														};
														a === null ? a = [e] : a.push(e), o++;
													}
												} else {
													let e = {
														instancePath: t + "/layers/" + r + "/behaviors/" + i + "/fps",
														schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/2/properties/fps/type",
														keyword: "type",
														params: { type: "number" },
														message: "must be number"
													};
													a === null ? a = [e] : a.push(e), o++;
												}
											}
											if (e.loop !== void 0 && typeof e.loop != "boolean") {
												let e = {
													instancePath: t + "/layers/" + r + "/behaviors/" + i + "/loop",
													schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/2/properties/loop/type",
													keyword: "type",
													params: { type: "boolean" },
													message: "must be boolean"
												};
												a === null ? a = [e] : a.push(e), o++;
											}
										} else {
											let e = {
												instancePath: t + "/layers/" + r + "/behaviors/" + i,
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/2/type",
												keyword: "type",
												params: { type: "object" },
												message: "must be object"
											};
											a === null ? a = [e] : a.push(e), o++;
										}
										var c = n === o;
										c && l ? (l = !1, u = [u, 2]) : c && (l = !0, u = 2);
									}
									if (l) o = s, a !== null && (s ? a.length = s : a = null);
									else {
										let e = {
											instancePath: t + "/layers/" + r + "/behaviors/" + i,
											schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf",
											keyword: "oneOf",
											params: { passingSchemas: u },
											message: "must match exactly one schema in oneOf"
										};
										a === null ? a = [e] : a.push(e), o++;
									}
								}
							} else {
								let e = {
									instancePath: t + "/layers/" + r + "/behaviors",
									schemaPath: "#/$defs/layer/properties/behaviors/type",
									keyword: "type",
									params: { type: "array" },
									message: "must be array"
								};
								a === null ? a = [e] : a.push(e), o++;
							}
						}
						if (e.material !== void 0) {
							let n = e.material;
							if (n && typeof n == "object" && !Array.isArray(n)) {
								for (let e in n) if (e !== "holographicMask" && e !== "emissionMask" && e !== "holographicChannel" && e !== "emissionChannel" && e !== "emissionFrames" && e !== "holographicFrames") {
									let n = {
										instancePath: t + "/layers/" + r + "/material",
										schemaPath: "#/$defs/layer/properties/material/additionalProperties",
										keyword: "additionalProperties",
										params: { additionalProperty: e },
										message: "must NOT have additional properties"
									};
									a === null ? a = [n] : a.push(n), o++;
								}
								if (n.holographicMask !== void 0) {
									let e = n.holographicMask;
									if (typeof e == "string") {
										if (U(e) > 240) {
											let e = {
												instancePath: t + "/layers/" + r + "/material/holographicMask",
												schemaPath: "#/$defs/layer/properties/material/properties/holographicMask/maxLength",
												keyword: "maxLength",
												params: { limit: 240 },
												message: "must NOT have more than 240 characters"
											};
											a === null ? a = [e] : a.push(e), o++;
										}
										if (!q.test(e)) {
											let e = {
												instancePath: t + "/layers/" + r + "/material/holographicMask",
												schemaPath: "#/$defs/layer/properties/material/properties/holographicMask/pattern",
												keyword: "pattern",
												params: { pattern: "^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$" },
												message: "must match pattern \"^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$\""
											};
											a === null ? a = [e] : a.push(e), o++;
										}
									} else {
										let e = {
											instancePath: t + "/layers/" + r + "/material/holographicMask",
											schemaPath: "#/$defs/layer/properties/material/properties/holographicMask/type",
											keyword: "type",
											params: { type: "string" },
											message: "must be string"
										};
										a === null ? a = [e] : a.push(e), o++;
									}
								}
								if (n.emissionMask !== void 0) {
									let e = n.emissionMask;
									if (typeof e == "string") {
										if (U(e) > 240) {
											let e = {
												instancePath: t + "/layers/" + r + "/material/emissionMask",
												schemaPath: "#/$defs/layer/properties/material/properties/emissionMask/maxLength",
												keyword: "maxLength",
												params: { limit: 240 },
												message: "must NOT have more than 240 characters"
											};
											a === null ? a = [e] : a.push(e), o++;
										}
										if (!q.test(e)) {
											let e = {
												instancePath: t + "/layers/" + r + "/material/emissionMask",
												schemaPath: "#/$defs/layer/properties/material/properties/emissionMask/pattern",
												keyword: "pattern",
												params: { pattern: "^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$" },
												message: "must match pattern \"^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$\""
											};
											a === null ? a = [e] : a.push(e), o++;
										}
									} else {
										let e = {
											instancePath: t + "/layers/" + r + "/material/emissionMask",
											schemaPath: "#/$defs/layer/properties/material/properties/emissionMask/type",
											keyword: "type",
											params: { type: "string" },
											message: "must be string"
										};
										a === null ? a = [e] : a.push(e), o++;
									}
								}
								if (n.holographicChannel !== void 0) {
									let e = n.holographicChannel;
									if (e !== "coverage" && e !== "alpha" && e !== "luminance") {
										let e = {
											instancePath: t + "/layers/" + r + "/material/holographicChannel",
											schemaPath: "#/$defs/layer/properties/material/properties/holographicChannel/enum",
											keyword: "enum",
											params: { allowedValues: H.properties.material.properties.holographicChannel.enum },
											message: "must be equal to one of the allowed values"
										};
										a === null ? a = [e] : a.push(e), o++;
									}
								}
								if (n.emissionChannel !== void 0) {
									let e = n.emissionChannel;
									if (e !== "coverage" && e !== "alpha" && e !== "luminance") {
										let e = {
											instancePath: t + "/layers/" + r + "/material/emissionChannel",
											schemaPath: "#/$defs/layer/properties/material/properties/emissionChannel/enum",
											keyword: "enum",
											params: { allowedValues: H.properties.material.properties.emissionChannel.enum },
											message: "must be equal to one of the allowed values"
										};
										a === null ? a = [e] : a.push(e), o++;
									}
								}
								if (n.emissionFrames !== void 0) {
									let e = n.emissionFrames;
									if (Array.isArray(e)) {
										if (e.length > 256) {
											let e = {
												instancePath: t + "/layers/" + r + "/material/emissionFrames",
												schemaPath: "#/$defs/layer/properties/material/properties/emissionFrames/maxItems",
												keyword: "maxItems",
												params: { limit: 256 },
												message: "must NOT have more than 256 items"
											};
											a === null ? a = [e] : a.push(e), o++;
										}
										if (e.length < 1) {
											let e = {
												instancePath: t + "/layers/" + r + "/material/emissionFrames",
												schemaPath: "#/$defs/layer/properties/material/properties/emissionFrames/minItems",
												keyword: "minItems",
												params: { limit: 1 },
												message: "must NOT have fewer than 1 items"
											};
											a === null ? a = [e] : a.push(e), o++;
										}
										let n = e.length;
										for (let i = 0; i < n; i++) {
											let n = e[i];
											if (typeof n == "string") {
												if (U(n) > 240) {
													let e = {
														instancePath: t + "/layers/" + r + "/material/emissionFrames/" + i,
														schemaPath: "#/$defs/layer/properties/material/properties/emissionFrames/items/maxLength",
														keyword: "maxLength",
														params: { limit: 240 },
														message: "must NOT have more than 240 characters"
													};
													a === null ? a = [e] : a.push(e), o++;
												}
												if (!q.test(n)) {
													let e = {
														instancePath: t + "/layers/" + r + "/material/emissionFrames/" + i,
														schemaPath: "#/$defs/layer/properties/material/properties/emissionFrames/items/pattern",
														keyword: "pattern",
														params: { pattern: "^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$" },
														message: "must match pattern \"^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$\""
													};
													a === null ? a = [e] : a.push(e), o++;
												}
											} else {
												let e = {
													instancePath: t + "/layers/" + r + "/material/emissionFrames/" + i,
													schemaPath: "#/$defs/layer/properties/material/properties/emissionFrames/items/type",
													keyword: "type",
													params: { type: "string" },
													message: "must be string"
												};
												a === null ? a = [e] : a.push(e), o++;
											}
										}
									} else {
										let e = {
											instancePath: t + "/layers/" + r + "/material/emissionFrames",
											schemaPath: "#/$defs/layer/properties/material/properties/emissionFrames/type",
											keyword: "type",
											params: { type: "array" },
											message: "must be array"
										};
										a === null ? a = [e] : a.push(e), o++;
									}
								}
								if (n.holographicFrames !== void 0) {
									let e = n.holographicFrames;
									if (Array.isArray(e)) {
										if (e.length > 256) {
											let e = {
												instancePath: t + "/layers/" + r + "/material/holographicFrames",
												schemaPath: "#/$defs/layer/properties/material/properties/holographicFrames/maxItems",
												keyword: "maxItems",
												params: { limit: 256 },
												message: "must NOT have more than 256 items"
											};
											a === null ? a = [e] : a.push(e), o++;
										}
										if (e.length < 1) {
											let e = {
												instancePath: t + "/layers/" + r + "/material/holographicFrames",
												schemaPath: "#/$defs/layer/properties/material/properties/holographicFrames/minItems",
												keyword: "minItems",
												params: { limit: 1 },
												message: "must NOT have fewer than 1 items"
											};
											a === null ? a = [e] : a.push(e), o++;
										}
										let n = e.length;
										for (let i = 0; i < n; i++) {
											let n = e[i];
											if (typeof n == "string") {
												if (U(n) > 240) {
													let e = {
														instancePath: t + "/layers/" + r + "/material/holographicFrames/" + i,
														schemaPath: "#/$defs/layer/properties/material/properties/holographicFrames/items/maxLength",
														keyword: "maxLength",
														params: { limit: 240 },
														message: "must NOT have more than 240 characters"
													};
													a === null ? a = [e] : a.push(e), o++;
												}
												if (!q.test(n)) {
													let e = {
														instancePath: t + "/layers/" + r + "/material/holographicFrames/" + i,
														schemaPath: "#/$defs/layer/properties/material/properties/holographicFrames/items/pattern",
														keyword: "pattern",
														params: { pattern: "^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$" },
														message: "must match pattern \"^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$\""
													};
													a === null ? a = [e] : a.push(e), o++;
												}
											} else {
												let e = {
													instancePath: t + "/layers/" + r + "/material/holographicFrames/" + i,
													schemaPath: "#/$defs/layer/properties/material/properties/holographicFrames/items/type",
													keyword: "type",
													params: { type: "string" },
													message: "must be string"
												};
												a === null ? a = [e] : a.push(e), o++;
											}
										}
									} else {
										let e = {
											instancePath: t + "/layers/" + r + "/material/holographicFrames",
											schemaPath: "#/$defs/layer/properties/material/properties/holographicFrames/type",
											keyword: "type",
											params: { type: "array" },
											message: "must be array"
										};
										a === null ? a = [e] : a.push(e), o++;
									}
								}
							} else {
								let e = {
									instancePath: t + "/layers/" + r + "/material",
									schemaPath: "#/$defs/layer/properties/material/type",
									keyword: "type",
									params: { type: "object" },
									message: "must be object"
								};
								a === null ? a = [e] : a.push(e), o++;
							}
						}
						if (e.effects !== void 0) {
							let n = e.effects;
							if (Array.isArray(n)) {
								if (n.length > 2) {
									let e = {
										instancePath: t + "/layers/" + r + "/effects",
										schemaPath: "#/$defs/layer/properties/effects/maxItems",
										keyword: "maxItems",
										params: { limit: 2 },
										message: "must NOT have more than 2 items"
									};
									a === null ? a = [e] : a.push(e), o++;
								}
								let e = n.length;
								for (let i = 0; i < e; i++) {
									let e = n[i], s = o, c = !1, u = null, d = o;
									if (e && typeof e == "object" && !Array.isArray(e)) {
										if (e.type === void 0) {
											let e = {
												instancePath: t + "/layers/" + r + "/effects/" + i,
												schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/required",
												keyword: "required",
												params: { missingProperty: "type" },
												message: "must have required property 'type'"
											};
											a === null ? a = [e] : a.push(e), o++;
										}
										if (e.intensity === void 0) {
											let e = {
												instancePath: t + "/layers/" + r + "/effects/" + i,
												schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/required",
												keyword: "required",
												params: { missingProperty: "intensity" },
												message: "must have required property 'intensity'"
											};
											a === null ? a = [e] : a.push(e), o++;
										}
										for (let n in e) if (n !== "type" && n !== "intensity" && n !== "foil" && n !== "glitter" && n !== "stars" && n !== "glare") {
											let e = {
												instancePath: t + "/layers/" + r + "/effects/" + i,
												schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/additionalProperties",
												keyword: "additionalProperties",
												params: { additionalProperty: n },
												message: "must NOT have additional properties"
											};
											a === null ? a = [e] : a.push(e), o++;
										}
										if (e.type !== void 0 && e.type !== "holographic") {
											let e = {
												instancePath: t + "/layers/" + r + "/effects/" + i + "/type",
												schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/properties/type/const",
												keyword: "const",
												params: { allowedValue: "holographic" },
												message: "must be equal to constant"
											};
											a === null ? a = [e] : a.push(e), o++;
										}
										if (e.intensity !== void 0) {
											let n = e.intensity;
											if (typeof n == "number" && isFinite(n)) {
												if (n > 3 || isNaN(n)) {
													let e = {
														instancePath: t + "/layers/" + r + "/effects/" + i + "/intensity",
														schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/properties/intensity/maximum",
														keyword: "maximum",
														params: {
															comparison: "<=",
															limit: 3
														},
														message: "must be <= 3"
													};
													a === null ? a = [e] : a.push(e), o++;
												}
												if (n < 0 || isNaN(n)) {
													let e = {
														instancePath: t + "/layers/" + r + "/effects/" + i + "/intensity",
														schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/properties/intensity/minimum",
														keyword: "minimum",
														params: {
															comparison: ">=",
															limit: 0
														},
														message: "must be >= 0"
													};
													a === null ? a = [e] : a.push(e), o++;
												}
											} else {
												let e = {
													instancePath: t + "/layers/" + r + "/effects/" + i + "/intensity",
													schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/properties/intensity/type",
													keyword: "type",
													params: { type: "number" },
													message: "must be number"
												};
												a === null ? a = [e] : a.push(e), o++;
											}
										}
										if (e.foil !== void 0) {
											let n = e.foil;
											if (typeof n == "number" && isFinite(n)) {
												if (n > 3 || isNaN(n)) {
													let e = {
														instancePath: t + "/layers/" + r + "/effects/" + i + "/foil",
														schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/properties/foil/maximum",
														keyword: "maximum",
														params: {
															comparison: "<=",
															limit: 3
														},
														message: "must be <= 3"
													};
													a === null ? a = [e] : a.push(e), o++;
												}
												if (n < 0 || isNaN(n)) {
													let e = {
														instancePath: t + "/layers/" + r + "/effects/" + i + "/foil",
														schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/properties/foil/minimum",
														keyword: "minimum",
														params: {
															comparison: ">=",
															limit: 0
														},
														message: "must be >= 0"
													};
													a === null ? a = [e] : a.push(e), o++;
												}
											} else {
												let e = {
													instancePath: t + "/layers/" + r + "/effects/" + i + "/foil",
													schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/properties/foil/type",
													keyword: "type",
													params: { type: "number" },
													message: "must be number"
												};
												a === null ? a = [e] : a.push(e), o++;
											}
										}
										if (e.glitter !== void 0) {
											let n = e.glitter;
											if (typeof n == "number" && isFinite(n)) {
												if (n > 3 || isNaN(n)) {
													let e = {
														instancePath: t + "/layers/" + r + "/effects/" + i + "/glitter",
														schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/properties/glitter/maximum",
														keyword: "maximum",
														params: {
															comparison: "<=",
															limit: 3
														},
														message: "must be <= 3"
													};
													a === null ? a = [e] : a.push(e), o++;
												}
												if (n < 0 || isNaN(n)) {
													let e = {
														instancePath: t + "/layers/" + r + "/effects/" + i + "/glitter",
														schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/properties/glitter/minimum",
														keyword: "minimum",
														params: {
															comparison: ">=",
															limit: 0
														},
														message: "must be >= 0"
													};
													a === null ? a = [e] : a.push(e), o++;
												}
											} else {
												let e = {
													instancePath: t + "/layers/" + r + "/effects/" + i + "/glitter",
													schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/properties/glitter/type",
													keyword: "type",
													params: { type: "number" },
													message: "must be number"
												};
												a === null ? a = [e] : a.push(e), o++;
											}
										}
										if (e.stars !== void 0) {
											let n = e.stars;
											if (typeof n == "number" && isFinite(n)) {
												if (n > 3 || isNaN(n)) {
													let e = {
														instancePath: t + "/layers/" + r + "/effects/" + i + "/stars",
														schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/properties/stars/maximum",
														keyword: "maximum",
														params: {
															comparison: "<=",
															limit: 3
														},
														message: "must be <= 3"
													};
													a === null ? a = [e] : a.push(e), o++;
												}
												if (n < 0 || isNaN(n)) {
													let e = {
														instancePath: t + "/layers/" + r + "/effects/" + i + "/stars",
														schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/properties/stars/minimum",
														keyword: "minimum",
														params: {
															comparison: ">=",
															limit: 0
														},
														message: "must be >= 0"
													};
													a === null ? a = [e] : a.push(e), o++;
												}
											} else {
												let e = {
													instancePath: t + "/layers/" + r + "/effects/" + i + "/stars",
													schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/properties/stars/type",
													keyword: "type",
													params: { type: "number" },
													message: "must be number"
												};
												a === null ? a = [e] : a.push(e), o++;
											}
										}
										if (e.glare !== void 0) {
											let n = e.glare;
											if (typeof n == "number" && isFinite(n)) {
												if (n > 3 || isNaN(n)) {
													let e = {
														instancePath: t + "/layers/" + r + "/effects/" + i + "/glare",
														schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/properties/glare/maximum",
														keyword: "maximum",
														params: {
															comparison: "<=",
															limit: 3
														},
														message: "must be <= 3"
													};
													a === null ? a = [e] : a.push(e), o++;
												}
												if (n < 0 || isNaN(n)) {
													let e = {
														instancePath: t + "/layers/" + r + "/effects/" + i + "/glare",
														schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/properties/glare/minimum",
														keyword: "minimum",
														params: {
															comparison: ">=",
															limit: 0
														},
														message: "must be >= 0"
													};
													a === null ? a = [e] : a.push(e), o++;
												}
											} else {
												let e = {
													instancePath: t + "/layers/" + r + "/effects/" + i + "/glare",
													schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/properties/glare/type",
													keyword: "type",
													params: { type: "number" },
													message: "must be number"
												};
												a === null ? a = [e] : a.push(e), o++;
											}
										}
									} else {
										let e = {
											instancePath: t + "/layers/" + r + "/effects/" + i,
											schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/type",
											keyword: "type",
											params: { type: "object" },
											message: "must be object"
										};
										a === null ? a = [e] : a.push(e), o++;
									}
									var l = d === o;
									l && (c = !0, u = 0);
									let f = o;
									if (e && typeof e == "object" && !Array.isArray(e)) {
										if (e.type === void 0) {
											let e = {
												instancePath: t + "/layers/" + r + "/effects/" + i,
												schemaPath: "#/$defs/layer/properties/effects/items/oneOf/1/required",
												keyword: "required",
												params: { missingProperty: "type" },
												message: "must have required property 'type'"
											};
											a === null ? a = [e] : a.push(e), o++;
										}
										if (e.intensity === void 0) {
											let e = {
												instancePath: t + "/layers/" + r + "/effects/" + i,
												schemaPath: "#/$defs/layer/properties/effects/items/oneOf/1/required",
												keyword: "required",
												params: { missingProperty: "intensity" },
												message: "must have required property 'intensity'"
											};
											a === null ? a = [e] : a.push(e), o++;
										}
										for (let n in e) if (n !== "type" && n !== "intensity") {
											let e = {
												instancePath: t + "/layers/" + r + "/effects/" + i,
												schemaPath: "#/$defs/layer/properties/effects/items/oneOf/1/additionalProperties",
												keyword: "additionalProperties",
												params: { additionalProperty: n },
												message: "must NOT have additional properties"
											};
											a === null ? a = [e] : a.push(e), o++;
										}
										if (e.type !== void 0 && e.type !== "contourGlow") {
											let e = {
												instancePath: t + "/layers/" + r + "/effects/" + i + "/type",
												schemaPath: "#/$defs/layer/properties/effects/items/oneOf/1/properties/type/const",
												keyword: "const",
												params: { allowedValue: "contourGlow" },
												message: "must be equal to constant"
											};
											a === null ? a = [e] : a.push(e), o++;
										}
										if (e.intensity !== void 0) {
											let n = e.intensity;
											if (typeof n == "number" && isFinite(n)) {
												if (n > 3 || isNaN(n)) {
													let e = {
														instancePath: t + "/layers/" + r + "/effects/" + i + "/intensity",
														schemaPath: "#/$defs/layer/properties/effects/items/oneOf/1/properties/intensity/maximum",
														keyword: "maximum",
														params: {
															comparison: "<=",
															limit: 3
														},
														message: "must be <= 3"
													};
													a === null ? a = [e] : a.push(e), o++;
												}
												if (n < 0 || isNaN(n)) {
													let e = {
														instancePath: t + "/layers/" + r + "/effects/" + i + "/intensity",
														schemaPath: "#/$defs/layer/properties/effects/items/oneOf/1/properties/intensity/minimum",
														keyword: "minimum",
														params: {
															comparison: ">=",
															limit: 0
														},
														message: "must be >= 0"
													};
													a === null ? a = [e] : a.push(e), o++;
												}
											} else {
												let e = {
													instancePath: t + "/layers/" + r + "/effects/" + i + "/intensity",
													schemaPath: "#/$defs/layer/properties/effects/items/oneOf/1/properties/intensity/type",
													keyword: "type",
													params: { type: "number" },
													message: "must be number"
												};
												a === null ? a = [e] : a.push(e), o++;
											}
										}
									} else {
										let e = {
											instancePath: t + "/layers/" + r + "/effects/" + i,
											schemaPath: "#/$defs/layer/properties/effects/items/oneOf/1/type",
											keyword: "type",
											params: { type: "object" },
											message: "must be object"
										};
										a === null ? a = [e] : a.push(e), o++;
									}
									var l = f === o;
									if (l && c) c = !1, u = [u, 1];
									else {
										l && (c = !0, u = 1);
										let n = o;
										if (e && typeof e == "object" && !Array.isArray(e)) {
											if (e.type === void 0) {
												let e = {
													instancePath: t + "/layers/" + r + "/effects/" + i,
													schemaPath: "#/$defs/layer/properties/effects/items/oneOf/2/required",
													keyword: "required",
													params: { missingProperty: "type" },
													message: "must have required property 'type'"
												};
												a === null ? a = [e] : a.push(e), o++;
											}
											if (e.intensity === void 0) {
												let e = {
													instancePath: t + "/layers/" + r + "/effects/" + i,
													schemaPath: "#/$defs/layer/properties/effects/items/oneOf/2/required",
													keyword: "required",
													params: { missingProperty: "intensity" },
													message: "must have required property 'intensity'"
												};
												a === null ? a = [e] : a.push(e), o++;
											}
											for (let n in e) if (n !== "type" && n !== "intensity" && n !== "softness") {
												let e = {
													instancePath: t + "/layers/" + r + "/effects/" + i,
													schemaPath: "#/$defs/layer/properties/effects/items/oneOf/2/additionalProperties",
													keyword: "additionalProperties",
													params: { additionalProperty: n },
													message: "must NOT have additional properties"
												};
												a === null ? a = [e] : a.push(e), o++;
											}
											if (e.type !== void 0 && e.type !== "shadow") {
												let e = {
													instancePath: t + "/layers/" + r + "/effects/" + i + "/type",
													schemaPath: "#/$defs/layer/properties/effects/items/oneOf/2/properties/type/const",
													keyword: "const",
													params: { allowedValue: "shadow" },
													message: "must be equal to constant"
												};
												a === null ? a = [e] : a.push(e), o++;
											}
											if (e.intensity !== void 0) {
												let n = e.intensity;
												if (typeof n == "number" && isFinite(n)) {
													if (n > 1 || isNaN(n)) {
														let e = {
															instancePath: t + "/layers/" + r + "/effects/" + i + "/intensity",
															schemaPath: "#/$defs/layer/properties/effects/items/oneOf/2/properties/intensity/maximum",
															keyword: "maximum",
															params: {
																comparison: "<=",
																limit: 1
															},
															message: "must be <= 1"
														};
														a === null ? a = [e] : a.push(e), o++;
													}
													if (n < 0 || isNaN(n)) {
														let e = {
															instancePath: t + "/layers/" + r + "/effects/" + i + "/intensity",
															schemaPath: "#/$defs/layer/properties/effects/items/oneOf/2/properties/intensity/minimum",
															keyword: "minimum",
															params: {
																comparison: ">=",
																limit: 0
															},
															message: "must be >= 0"
														};
														a === null ? a = [e] : a.push(e), o++;
													}
												} else {
													let e = {
														instancePath: t + "/layers/" + r + "/effects/" + i + "/intensity",
														schemaPath: "#/$defs/layer/properties/effects/items/oneOf/2/properties/intensity/type",
														keyword: "type",
														params: { type: "number" },
														message: "must be number"
													};
													a === null ? a = [e] : a.push(e), o++;
												}
											}
											if (e.softness !== void 0) {
												let n = e.softness;
												if (typeof n == "number" && isFinite(n)) {
													if (n > 128 || isNaN(n)) {
														let e = {
															instancePath: t + "/layers/" + r + "/effects/" + i + "/softness",
															schemaPath: "#/$defs/layer/properties/effects/items/oneOf/2/properties/softness/maximum",
															keyword: "maximum",
															params: {
																comparison: "<=",
																limit: 128
															},
															message: "must be <= 128"
														};
														a === null ? a = [e] : a.push(e), o++;
													}
													if (n < 0 || isNaN(n)) {
														let e = {
															instancePath: t + "/layers/" + r + "/effects/" + i + "/softness",
															schemaPath: "#/$defs/layer/properties/effects/items/oneOf/2/properties/softness/minimum",
															keyword: "minimum",
															params: {
																comparison: ">=",
																limit: 0
															},
															message: "must be >= 0"
														};
														a === null ? a = [e] : a.push(e), o++;
													}
												} else {
													let e = {
														instancePath: t + "/layers/" + r + "/effects/" + i + "/softness",
														schemaPath: "#/$defs/layer/properties/effects/items/oneOf/2/properties/softness/type",
														keyword: "type",
														params: { type: "number" },
														message: "must be number"
													};
													a === null ? a = [e] : a.push(e), o++;
												}
											}
										} else {
											let e = {
												instancePath: t + "/layers/" + r + "/effects/" + i,
												schemaPath: "#/$defs/layer/properties/effects/items/oneOf/2/type",
												keyword: "type",
												params: { type: "object" },
												message: "must be object"
											};
											a === null ? a = [e] : a.push(e), o++;
										}
										var l = n === o;
										l && c ? (c = !1, u = [u, 2]) : l && (c = !0, u = 2);
									}
									if (c) o = s, a !== null && (s ? a.length = s : a = null);
									else {
										let e = {
											instancePath: t + "/layers/" + r + "/effects/" + i,
											schemaPath: "#/$defs/layer/properties/effects/items/oneOf",
											keyword: "oneOf",
											params: { passingSchemas: u },
											message: "must match exactly one schema in oneOf"
										};
										a === null ? a = [e] : a.push(e), o++;
									}
								}
							} else {
								let e = {
									instancePath: t + "/layers/" + r + "/effects",
									schemaPath: "#/$defs/layer/properties/effects/type",
									keyword: "type",
									params: { type: "array" },
									message: "must be array"
								};
								a === null ? a = [e] : a.push(e), o++;
							}
						}
						if (e.overflow !== void 0) {
							let n = e.overflow;
							if (n !== "transparent" && n !== "clamp") {
								let e = {
									instancePath: t + "/layers/" + r + "/overflow",
									schemaPath: "#/$defs/layer/properties/overflow/enum",
									keyword: "enum",
									params: { allowedValues: H.properties.overflow.enum },
									message: "must be equal to one of the allowed values"
								};
								a === null ? a = [e] : a.push(e), o++;
							}
						}
						if (e.clipToCard !== void 0 && typeof e.clipToCard != "boolean") {
							let e = {
								instancePath: t + "/layers/" + r + "/clipToCard",
								schemaPath: "#/$defs/layer/properties/clipToCard/type",
								keyword: "type",
								params: { type: "boolean" },
								message: "must be boolean"
							};
							a === null ? a = [e] : a.push(e), o++;
						}
					} else {
						let e = {
							instancePath: t + "/layers/" + r,
							schemaPath: "#/$defs/layer/type",
							keyword: "type",
							params: { type: "object" },
							message: "must be object"
						};
						a === null ? a = [e] : a.push(e), o++;
					}
				}
			} else {
				let e = {
					instancePath: t + "/layers",
					schemaPath: "#/properties/layers/type",
					keyword: "type",
					params: { type: "array" },
					message: "must be array"
				};
				a === null ? a = [e] : a.push(e), o++;
			}
		}
		if (e.postEffects !== void 0) {
			let n = e.postEffects;
			if (Array.isArray(n)) {
				if (n.length > 1) {
					let e = {
						instancePath: t + "/postEffects",
						schemaPath: "#/properties/postEffects/maxItems",
						keyword: "maxItems",
						params: { limit: 1 },
						message: "must NOT have more than 1 items"
					};
					a === null ? a = [e] : a.push(e), o++;
				}
				let e = n.length;
				for (let r = 0; r < e; r++) {
					let e = n[r];
					if (e && typeof e == "object" && !Array.isArray(e)) {
						if (e.type === void 0) {
							let e = {
								instancePath: t + "/postEffects/" + r,
								schemaPath: "#/properties/postEffects/items/required",
								keyword: "required",
								params: { missingProperty: "type" },
								message: "must have required property 'type'"
							};
							a === null ? a = [e] : a.push(e), o++;
						}
						if (e.intensity === void 0) {
							let e = {
								instancePath: t + "/postEffects/" + r,
								schemaPath: "#/properties/postEffects/items/required",
								keyword: "required",
								params: { missingProperty: "intensity" },
								message: "must have required property 'intensity'"
							};
							a === null ? a = [e] : a.push(e), o++;
						}
						for (let n in e) if (n !== "type" && n !== "intensity") {
							let e = {
								instancePath: t + "/postEffects/" + r,
								schemaPath: "#/properties/postEffects/items/additionalProperties",
								keyword: "additionalProperties",
								params: { additionalProperty: n },
								message: "must NOT have additional properties"
							};
							a === null ? a = [e] : a.push(e), o++;
						}
						if (e.type !== void 0 && e.type !== "bloom") {
							let e = {
								instancePath: t + "/postEffects/" + r + "/type",
								schemaPath: "#/properties/postEffects/items/properties/type/const",
								keyword: "const",
								params: { allowedValue: "bloom" },
								message: "must be equal to constant"
							};
							a === null ? a = [e] : a.push(e), o++;
						}
						if (e.intensity !== void 0) {
							let n = e.intensity;
							if (typeof n == "number" && isFinite(n)) {
								if (n > 3 || isNaN(n)) {
									let e = {
										instancePath: t + "/postEffects/" + r + "/intensity",
										schemaPath: "#/properties/postEffects/items/properties/intensity/maximum",
										keyword: "maximum",
										params: {
											comparison: "<=",
											limit: 3
										},
										message: "must be <= 3"
									};
									a === null ? a = [e] : a.push(e), o++;
								}
								if (n < 0 || isNaN(n)) {
									let e = {
										instancePath: t + "/postEffects/" + r + "/intensity",
										schemaPath: "#/properties/postEffects/items/properties/intensity/minimum",
										keyword: "minimum",
										params: {
											comparison: ">=",
											limit: 0
										},
										message: "must be >= 0"
									};
									a === null ? a = [e] : a.push(e), o++;
								}
							} else {
								let e = {
									instancePath: t + "/postEffects/" + r + "/intensity",
									schemaPath: "#/properties/postEffects/items/properties/intensity/type",
									keyword: "type",
									params: { type: "number" },
									message: "must be number"
								};
								a === null ? a = [e] : a.push(e), o++;
							}
						}
					} else {
						let e = {
							instancePath: t + "/postEffects/" + r,
							schemaPath: "#/properties/postEffects/items/type",
							keyword: "type",
							params: { type: "object" },
							message: "must be object"
						};
						a === null ? a = [e] : a.push(e), o++;
					}
				}
			} else {
				let e = {
					instancePath: t + "/postEffects",
					schemaPath: "#/properties/postEffects/type",
					keyword: "type",
					params: { type: "array" },
					message: "must be array"
				};
				a === null ? a = [e] : a.push(e), o++;
			}
		}
		if (e.presentation !== void 0) {
			let n = e.presentation;
			if (n && typeof n == "object" && !Array.isArray(n)) {
				if (n.type === void 0) {
					let e = {
						instancePath: t + "/presentation",
						schemaPath: "#/properties/presentation/required",
						keyword: "required",
						params: { missingProperty: "type" },
						message: "must have required property 'type'"
					};
					a === null ? a = [e] : a.push(e), o++;
				}
				for (let e in n) if (e !== "type" && e !== "cornerRadius" && e !== "maxRotation" && e !== "back") {
					let n = {
						instancePath: t + "/presentation",
						schemaPath: "#/properties/presentation/additionalProperties",
						keyword: "additionalProperties",
						params: { additionalProperty: e },
						message: "must NOT have additional properties"
					};
					a === null ? a = [n] : a.push(n), o++;
				}
				if (n.type !== void 0 && n.type !== "card") {
					let e = {
						instancePath: t + "/presentation/type",
						schemaPath: "#/properties/presentation/properties/type/const",
						keyword: "const",
						params: { allowedValue: "card" },
						message: "must be equal to constant"
					};
					a === null ? a = [e] : a.push(e), o++;
				}
				if (n.cornerRadius !== void 0) {
					let e = n.cornerRadius;
					if (typeof e == "number" && isFinite(e)) {
						if (e > 4096 || isNaN(e)) {
							let e = {
								instancePath: t + "/presentation/cornerRadius",
								schemaPath: "#/properties/presentation/properties/cornerRadius/maximum",
								keyword: "maximum",
								params: {
									comparison: "<=",
									limit: 4096
								},
								message: "must be <= 4096"
							};
							a === null ? a = [e] : a.push(e), o++;
						}
						if (e < 0 || isNaN(e)) {
							let e = {
								instancePath: t + "/presentation/cornerRadius",
								schemaPath: "#/properties/presentation/properties/cornerRadius/minimum",
								keyword: "minimum",
								params: {
									comparison: ">=",
									limit: 0
								},
								message: "must be >= 0"
							};
							a === null ? a = [e] : a.push(e), o++;
						}
					} else {
						let e = {
							instancePath: t + "/presentation/cornerRadius",
							schemaPath: "#/properties/presentation/properties/cornerRadius/type",
							keyword: "type",
							params: { type: "number" },
							message: "must be number"
						};
						a === null ? a = [e] : a.push(e), o++;
					}
				}
				if (n.maxRotation !== void 0) {
					let e = n.maxRotation;
					if (typeof e == "number" && isFinite(e)) {
						if (e > 60 || isNaN(e)) {
							let e = {
								instancePath: t + "/presentation/maxRotation",
								schemaPath: "#/properties/presentation/properties/maxRotation/maximum",
								keyword: "maximum",
								params: {
									comparison: "<=",
									limit: 60
								},
								message: "must be <= 60"
							};
							a === null ? a = [e] : a.push(e), o++;
						}
						if (e < 0 || isNaN(e)) {
							let e = {
								instancePath: t + "/presentation/maxRotation",
								schemaPath: "#/properties/presentation/properties/maxRotation/minimum",
								keyword: "minimum",
								params: {
									comparison: ">=",
									limit: 0
								},
								message: "must be >= 0"
							};
							a === null ? a = [e] : a.push(e), o++;
						}
					} else {
						let e = {
							instancePath: t + "/presentation/maxRotation",
							schemaPath: "#/properties/presentation/properties/maxRotation/type",
							keyword: "type",
							params: { type: "number" },
							message: "must be number"
						};
						a === null ? a = [e] : a.push(e), o++;
					}
				}
				if (n.back !== void 0) {
					let e = n.back;
					if (typeof e == "string") {
						if (U(e) > 240) {
							let e = {
								instancePath: t + "/presentation/back",
								schemaPath: "#/properties/presentation/properties/back/maxLength",
								keyword: "maxLength",
								params: { limit: 240 },
								message: "must NOT have more than 240 characters"
							};
							a === null ? a = [e] : a.push(e), o++;
						}
						if (!q.test(e)) {
							let e = {
								instancePath: t + "/presentation/back",
								schemaPath: "#/properties/presentation/properties/back/pattern",
								keyword: "pattern",
								params: { pattern: "^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$" },
								message: "must match pattern \"^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$\""
							};
							a === null ? a = [e] : a.push(e), o++;
						}
					} else {
						let e = {
							instancePath: t + "/presentation/back",
							schemaPath: "#/properties/presentation/properties/back/type",
							keyword: "type",
							params: { type: "string" },
							message: "must be string"
						};
						a === null ? a = [e] : a.push(e), o++;
					}
				}
			} else {
				let e = {
					instancePath: t + "/presentation",
					schemaPath: "#/properties/presentation/type",
					keyword: "type",
					params: { type: "object" },
					message: "must be object"
				};
				a === null ? a = [e] : a.push(e), o++;
			}
		}
		if (e.clipMask !== void 0) {
			let n = e.clipMask;
			if (typeof n == "string") {
				if (U(n) > 240) {
					let e = {
						instancePath: t + "/clipMask",
						schemaPath: "#/properties/clipMask/maxLength",
						keyword: "maxLength",
						params: { limit: 240 },
						message: "must NOT have more than 240 characters"
					};
					a === null ? a = [e] : a.push(e), o++;
				}
				if (!q.test(n)) {
					let e = {
						instancePath: t + "/clipMask",
						schemaPath: "#/properties/clipMask/pattern",
						keyword: "pattern",
						params: { pattern: "^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$" },
						message: "must match pattern \"^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$\""
					};
					a === null ? a = [e] : a.push(e), o++;
				}
			} else {
				let e = {
					instancePath: t + "/clipMask",
					schemaPath: "#/properties/clipMask/type",
					keyword: "type",
					params: { type: "string" },
					message: "must be string"
				};
				a === null ? a = [e] : a.push(e), o++;
			}
		}
		if (e.camera !== void 0) {
			let n = e.camera;
			if (n && typeof n == "object" && !Array.isArray(n)) {
				if (n.type === void 0) {
					let e = {
						instancePath: t + "/camera",
						schemaPath: "#/properties/camera/required",
						keyword: "required",
						params: { missingProperty: "type" },
						message: "must have required property 'type'"
					};
					a === null ? a = [e] : a.push(e), o++;
				}
				for (let e in n) if (e !== "type" && e !== "distance" && e !== "framing") {
					let n = {
						instancePath: t + "/camera",
						schemaPath: "#/properties/camera/additionalProperties",
						keyword: "additionalProperties",
						params: { additionalProperty: e },
						message: "must NOT have additional properties"
					};
					a === null ? a = [n] : a.push(n), o++;
				}
				if (n.type !== void 0 && n.type !== "perspective") {
					let e = {
						instancePath: t + "/camera/type",
						schemaPath: "#/properties/camera/properties/type/const",
						keyword: "const",
						params: { allowedValue: "perspective" },
						message: "must be equal to constant"
					};
					a === null ? a = [e] : a.push(e), o++;
				}
				if (n.distance !== void 0) {
					let e = n.distance;
					if (typeof e == "number" && isFinite(e)) {
						if (e > 100 || isNaN(e)) {
							let e = {
								instancePath: t + "/camera/distance",
								schemaPath: "#/properties/camera/properties/distance/maximum",
								keyword: "maximum",
								params: {
									comparison: "<=",
									limit: 100
								},
								message: "must be <= 100"
							};
							a === null ? a = [e] : a.push(e), o++;
						}
						if (e < 2 || isNaN(e)) {
							let e = {
								instancePath: t + "/camera/distance",
								schemaPath: "#/properties/camera/properties/distance/minimum",
								keyword: "minimum",
								params: {
									comparison: ">=",
									limit: 2
								},
								message: "must be >= 2"
							};
							a === null ? a = [e] : a.push(e), o++;
						}
					} else {
						let e = {
							instancePath: t + "/camera/distance",
							schemaPath: "#/properties/camera/properties/distance/type",
							keyword: "type",
							params: { type: "number" },
							message: "must be number"
						};
						a === null ? a = [e] : a.push(e), o++;
					}
				}
				if (n.framing !== void 0) {
					let e = n.framing;
					if (typeof e == "number" && isFinite(e)) {
						if (e > 3 || isNaN(e)) {
							let e = {
								instancePath: t + "/camera/framing",
								schemaPath: "#/properties/camera/properties/framing/maximum",
								keyword: "maximum",
								params: {
									comparison: "<=",
									limit: 3
								},
								message: "must be <= 3"
							};
							a === null ? a = [e] : a.push(e), o++;
						}
						if (e < 1 || isNaN(e)) {
							let e = {
								instancePath: t + "/camera/framing",
								schemaPath: "#/properties/camera/properties/framing/minimum",
								keyword: "minimum",
								params: {
									comparison: ">=",
									limit: 1
								},
								message: "must be >= 1"
							};
							a === null ? a = [e] : a.push(e), o++;
						}
					} else {
						let e = {
							instancePath: t + "/camera/framing",
							schemaPath: "#/properties/camera/properties/framing/type",
							keyword: "type",
							params: { type: "number" },
							message: "must be number"
						};
						a === null ? a = [e] : a.push(e), o++;
					}
				}
			} else {
				let e = {
					instancePath: t + "/camera",
					schemaPath: "#/properties/camera/type",
					keyword: "type",
					params: { type: "object" },
					message: "must be object"
				};
				a === null ? a = [e] : a.push(e), o++;
			}
		}
	} else {
		let e = {
			instancePath: t,
			schemaPath: "#/type",
			keyword: "type",
			params: { type: "object" },
			message: "must be object"
		};
		a === null ? a = [e] : a.push(e), o++;
	}
	return J.errors = a, o === 0;
}
// sdk/src/scene.ts
function ee(e) {
	if (!V(e)) throw Error("Invalid scene: " + JSON.stringify(V.errors));
	let t = e, n = /* @__PURE__ */ new Set();
	for (let e of t.layers) {
		if (n.has(e.id)) throw Error("Duplicate layer id: " + e.id);
		n.add(e.id);
		let t = (e.effects ?? []).map((e) => e.type);
		if (new Set(t).size !== t.length) throw Error("Duplicate effect: " + e.id);
		if (t.includes("shadow") && t.length !== 1) throw Error("Shadow requires a dedicated layer");
		let r = (e.behaviors ?? []).filter((e) => e.type !== "parallax");
		if (r.length > 1) throw Error("Only one frame driver per layer: " + e.id);
		if (r.length && e.source.type !== "sequence") throw Error("Frame driver requires sequence");
		for (let e of r) if (e.type === "lenticular" && e.angleRange[0] >= e.angleRange[1]) throw Error("Invalid angleRange");
		for (let t of [e.material?.emissionFrames, e.material?.holographicFrames]) if (t && (e.source.type !== "sequence" || t.length !== e.source.frames.length)) throw Error("Auxiliary frame count mismatch");
	}
}
function Y(e) {
	return [.../* @__PURE__ */ new Set([
		...e.layers.flatMap((e) => [...e.source.type === "image" ? [e.source.path] : e.source.frames, ...X(e.material)]),
		...e.presentation?.back ? [e.presentation.back] : [],
		...e.clipMask ? [e.clipMask] : []
	])];
}
function X(e) {
	return [
		e?.holographicMask,
		e?.emissionMask,
		...e?.holographicFrames ?? [],
		...e?.emissionFrames ?? []
	].filter((e) => e !== void 0);
}
// sdk/src/behavior.ts
function te(e, t, n, r) {
	if (!Number.isInteger(r) || r < 1) throw Error("Invalid frame count");
	if (![
		e,
		t,
		n
	].every(Number.isFinite) || n <= t) throw Error("Invalid angle range");
	let i = Math.max(0, Math.min(1, (e - t) / (n - t))) * (r - 1), a = Math.floor(i);
	return {
		currentFrame: a,
		nextFrame: Math.min(a + 1, r - 1),
		progress: i - a
	};
}
function ne(e, t, n) {
	let r = e.transform, i = r?.position?.[0] ?? t.canvas.width / 2, a = r?.position?.[1] ?? t.canvas.height / 2, o = 0, s = 0, c = 0, l = 0, u = e.source.type === "sequence" ? e.source.frames.length : 1;
	for (let r of e.behaviors ?? []) {
		if (r.type === "parallax" && (i += Math.sin(n.yaw % 360 * Math.PI / 180) * r.strength * t.canvas.width, a += Math.sin(n.pitch % 360 * Math.PI / 180) * r.strength * t.canvas.height), r.type === "animation") {
			let e = Math.max(0, n.time);
			o = r.loop === !1 ? Math.min(Math.floor(e * r.fps), u - 1) : Math.floor(e % (u / r.fps) * r.fps) % u, s = o;
		}
		if (r.type === "lenticular" && u > 1) {
			let [e, t] = r.angleRange, i = te(n[r.axis], e, t, u), a = i.currentFrame + i.progress;
			if (r.transition.type === "flip") o = Math.min(u - 1, Math.floor(a + .5)), s = o;
			else {
				o = i.currentFrame, s = i.nextFrame;
				let n = (t - e) / (u - 1), a = Math.min(n, r.transition.widthDegrees ?? 6);
				c = Math.max(0, Math.min(1, (i.progress - .5) * n / a + .5)), l = r.transition.type === "stripe" ? r.transition.lensDensity ?? 120 : 0;
			}
		}
	}
	return {
		x: i,
		y: a,
		anchor: r?.anchor ?? [.5, .5],
		scale: r?.scale ?? [1, 1],
		rotation: (r?.rotation ?? 0) * Math.PI / 180,
		opacity: e.opacity ?? 1,
		frameIndex: o,
		nextFrame: s,
		mix: c,
		stripeDensity: l
	};
}
// sdk/src/projection.ts
function Z(e, t) {
	let n = /* @__PURE__ */ new Float32Array(16);
	for (let r = 0; r < 4; r++) for (let i = 0; i < 4; i++) {
		let a = 0;
		for (let n = 0; n < 4; n++) a += e[n * 4 + i] * t[r * 4 + n];
		n[r * 4 + i] = a;
	}
	return n;
}
function re(e, t, n) {
	let r = -t.pitch * Math.PI / 180, i = t.yaw * Math.PI / 180, a = Math.sin(r), o = Math.cos(r), s = Math.sin(i), c = Math.cos(i), l = [
		1,
		0,
		0,
		0,
		0,
		o,
		a,
		0,
		0,
		-a,
		o,
		0,
		0,
		0,
		0,
		1
	], u = [
		c,
		0,
		-s,
		0,
		0,
		1,
		0,
		0,
		s,
		0,
		c,
		0,
		0,
		0,
		0,
		1
	], d = e.camera?.distance ?? 6, f = .1, p = Math.max(30, d * 5), m = d / (e.canvas.height / e.canvas.width * (e.camera?.framing ?? 1.12));
	return {
		matrix: Z([
			m / n,
			0,
			0,
			0,
			0,
			m,
			0,
			0,
			0,
			0,
			(p + f) / (f - p),
			-1,
			0,
			0,
			2 * p * f / (f - p),
			0
		], Z([
			1,
			0,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			-d,
			1
		], Z(l, u))),
		front: o * c >= 0,
		view: [-s * o, a]
	};
}
function Q(e) {
	let [t, n, r, i, a, o, s, c, l] = e, u = a * l - c * o, d = s * o - i * l, f = i * c - s * a, p = c * r - n * l, m = t * l - s * r, h = s * n - t * c, g = n * o - a * r, _ = i * r - t * o, v = t * a - i * n, y = t * u + i * p + s * g;
	if (!(Math.abs(y) < 1e-12)) return new Float32Array([
		u,
		p,
		g,
		d,
		m,
		_,
		f,
		h,
		v
	].map((e) => e / y));
}
function $(e, t, n, r, i) {
	let a = Math.cos(n.rotation), o = Math.sin(n.rotation), s = t.canvas.width / 2, c = (c, l) => {
		let u = (c - n.anchor[0]) * r * n.scale[0], d = (l - n.anchor[1]) * i * n.scale[1], f = (n.x + a * u - o * d - s) / s, p = -(n.y + o * u + a * d - t.canvas.height / 2) / s, m = (n.z ?? 0) / s, h = e[0] * f + e[4] * p + e[8] * m + e[12], g = e[1] * f + e[5] * p + e[9] * m + e[13], _ = e[3] * f + e[7] * p + e[11] * m + e[15];
		return [
			(h + _) * .5,
			(g + _) * .5,
			_
		];
	}, l = c(0, 0), u = c(1, 0), d = c(0, 1);
	if (!(Math.max(l[2], u[2], d[2]) <= 0)) return Q([
		...u.map((e, t) => e - l[t]),
		...d.map((e, t) => e - l[t]),
		...l
	]);
}
// sdk/src/shaders.ts
var ie = "#version 300 es\nout vec2 uv;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);uv=p;gl_Position=vec4(p*2.-1.,0,1);}", ae = "#version 300 es\nprecision highp float;in vec2 uv;layout(location=0) out vec4 color;layout(location=1) out vec4 emitted;\nuniform sampler2D image,nextImage,previous,holoMask,emissionMask,nextHoloMask,nextEmissionMask;uniform vec2 canvasSize,imageSize,position,anchor,scale,view;uniform float angle,opacity,holographic,contour,hasHoloMask,hasEmissionMask,frameMix,stripeDensity;uniform int blendMode;\nuniform mat3 screenToLayer;uniform float projected,clampOutside;\nuniform float foilStrength,glitterStrength,starsStrength,glareStrength;\nuniform sampler2D previousEmission;uniform float emissionEnabled;\nuniform int holoChannel,emissionChannel;\nuniform float shadowOpacity,shadowSoftness;\nfloat maskCoverage(vec4 mask,int channel){return channel==1?mask.a:channel==2?dot(mask.rgb,vec3(.2126,.7152,.0722))*mask.a:mask.r*mask.a;}\nuniform sampler2D aperture;uniform mat3 screenToCard;uniform float applyCardClip,hasAperture,cornerRadius,cardAspect;\nfloat cardCoverage(){vec3 card=screenToCard*vec3(uv,1);vec2 q=card.xy/card.z;vec2 e=abs((q-.5)*vec2(1.,cardAspect))-(vec2(.5,cardAspect*.5)-vec2(cornerRadius));float distance=length(max(e,0.))+min(max(e.x,e.y),0.)-cornerRadius;float aa=max(fwidth(distance),.000001);return hasAperture>.5?texture(aperture,q).a*step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.):1.-smoothstep(-aa*.5,aa*.5,distance);}\nvec3 linearize(vec3 c){return mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(vec3(.04045),c));}\nvec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(max(c,vec3(0)),vec3(1./2.4))-.055,step(vec3(.0031308),c));}\nvec4 texel(sampler2D source,ivec2 p){vec4 c=texelFetch(source,clamp(p,ivec2(0),ivec2(imageSize)-1),0);return vec4(linearize(c.rgb)*c.a,c.a);}\nvec4 sampleLinear(sampler2D source,vec2 q){vec2 p=q*imageSize-.5;ivec2 b=ivec2(floor(p));vec2 f=fract(p);return mix(mix(texel(source,b),texel(source,b+ivec2(1,0)),f.x),mix(texel(source,b+ivec2(0,1)),texel(source,b+ivec2(1,1)),f.x),f.y);}\nfloat sampleAlpha(vec2 q,float fm){return fm<=0.?texture(image,q).a:mix(texture(image,q).a,texture(nextImage,q).a,fm);}\nfloat alphaAt(vec2 p,float fm){return sampleAlpha(p,fm)*step(0.,p.x)*step(p.x,1.)*step(0.,p.y)*step(p.y,1.);}\nvec3 rainbow(float t){return .52+.48*cos(6.28318*(t+vec3(0.,.33,.67)));}\nfloat hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\n// Integrate the periodic lens coverage over a pixel footprint, including\n// both sides of the wrap. At subpixel frequency this converges to frameMix.\nfloat stripeIntegral(float x,float duty){return floor(x)*duty+min(fract(x),duty);}\nfloat stripeCoverage(float phase,float duty){float footprint=max(fwidth(phase),.00001);return clamp((stripeIntegral(phase+footprint*.5,duty)-stripeIntegral(phase-footprint*.5,duty))/footprint,0.,1.);}\nvoid main(){vec2 p=vec2(uv.x,1.-uv.y)*canvasSize-position;float c=cos(angle),s=sin(angle);p=mat2(c,-s,s,c)*p;vec2 q=p/(imageSize*scale)+anchor;if(projected>.5){vec3 local=screenToLayer*vec3(uv,1);q=local.xy/local.z;}vec2 lensUV=vec2(uv.x,1.-uv.y);if(projected>.5){vec3 lens=screenToCard*vec3(uv,1);lensUV=lens.xy/lens.z;}float lensPhase=lensUV.x*stripeDensity;float fm=frameMix<=0.?0.:frameMix>=1.?1.:stripeDensity>0.?stripeCoverage(lensPhase,frameMix):frameMix;vec4 src;\n if(shadowOpacity>=0.){vec2 r=shadowSoftness/imageSize;float a=(alphaAt(q,fm)*4.+alphaAt(q+vec2(r.x,0.),fm)*2.+alphaAt(q-vec2(r.x,0.),fm)*2.+alphaAt(q+vec2(0.,r.y),fm)*2.+alphaAt(q-vec2(0.,r.y),fm)*2.+alphaAt(q+r,fm)+alphaAt(q-r,fm)+alphaAt(q+vec2(r.x,-r.y),fm)+alphaAt(q+vec2(-r.x,r.y),fm))/16.;src=vec4(0.,0.,0.,a*shadowOpacity);}\n else{src=sampleLinear(image,q);if(fm>0.)src=mix(src,sampleLinear(nextImage,q),fm);}\n// Small cylindrical reflection on the shared card surface. Filter it out\n// when individual lenses are subpixel; keep both transition endpoints pure.\nif(stripeDensity>0.&&frameMix>0.&&frameMix<1.&&shadowOpacity<0.){float resolveLens=1.-smoothstep(.25,1.,fwidth(lensPhase));float highlight=pow(.5+.5*cos(6.2831853*lensPhase),8.)*.018*sin(3.14159265*frameMix)*resolveLens;src.rgb+=vec3(highlight)*src.a;}\nif(clampOutside<.5&&(any(lessThan(q,vec2(0)))||any(greaterThan(q,vec2(1)))))src=vec4(0);\n vec3 sourceEmission=vec3(0);float sourceLine=0.;\n if(applyCardClip>.5)src*=cardCoverage();\n if(src.a>0.&&(holographic>0.||contour>0.)){\n  vec2 optical=projected>.5?vec2(q.x,1.-q.y):q;\n  float phase=optical.x*.62+optical.y*.36+view.x*1.9+view.y*.8;\n  vec3 spectrum=rainbow(phase*2.2);\n  float bandPhase=optical.x*.65+optical.y*.4+view.x*1.9+view.y*.85;\n  float band=pow(max(0.,1.-abs(fract(bandPhase+.16)-.5)*2.),3.);\n  if(holographic>0.){\n   float coverage=1.;\n   if(hasHoloMask>.5){coverage=maskCoverage(texture(holoMask,q),holoChannel);if(fm>0.)coverage=mix(coverage,maskCoverage(texture(nextHoloMask,q),holoChannel),fm);}\n   // Reference optics modulate artwork in display color, before the\n   // independently composed linear HDR light. Do not tint linear texels.\n   vec3 base=srgb(src.rgb/max(src.a,.000001));\n   base=mix(base,base*(.64+spectrum*.7)+spectrum*.07,band*.48*holographic*coverage*foilStrength);\n   float micro=pow(hash(floor(optical*vec2(620.,868.))),28.);\n   vec2 cell=fract(optical*vec2(24.,34.))-.5;\n   float seed=hash(floor(optical*vec2(24.,34.)));\n   float star=pow(max(0.,1.-abs(cell.x)*18.),14.)*pow(max(0.,1.-abs(cell.y)*2.),6.)+pow(max(0.,1.-abs(cell.y)*18.),14.)*pow(max(0.,1.-abs(cell.x)*2.),6.);\n   base+=spectrum*(star*step(.965,seed)*starsStrength+micro*glitterStrength)*band*holographic*coverage;\n   float glare=pow(max(0.,1.-length((optical-vec2(.5+view.x,.6+view.y))*vec2(1.,.75))),5.);\n   base+=vec3(glare*glareStrength*holographic*coverage);\n   src.rgb=linearize(clamp(base,0.,1.))*src.a;\n  }\n  if(contour>0.){\n   float line;\n   if(hasEmissionMask>.5){line=maskCoverage(texture(emissionMask,q),emissionChannel);if(fm>0.)line=mix(line,maskCoverage(texture(nextEmissionMask,q),emissionChannel),fm);}\n   else{vec2 d=1./imageSize;line=max(0.,src.a-min(min(sampleAlpha(q+vec2(d.x,0),fm),sampleAlpha(q-vec2(d.x,0),fm)),min(sampleAlpha(q+vec2(0,d.y),fm),sampleAlpha(q-vec2(0,d.y),fm))));}\n   sourceLine=line*src.a;\n   sourceEmission=(spectrum*.85+vec3(.15))*sourceLine*contour*40.*smoothstep(.025,.42,band);\n  }\n }\n src*=opacity;vec4 dst=texture(previous,uv);vec3 cs=src.rgb/max(src.a,.000001),cd=dst.rgb/max(dst.a,.000001),blended=cs;if(blendMode==1)blended=cs+cd;if(blendMode==2)blended=cs*cd;if(blendMode==3)blended=cs+cd-cs*cd;\n color=vec4(src.rgb*(1.-dst.a)+dst.rgb*(1.-src.a)+blended*src.a*dst.a,src.a+dst.a*(1.-src.a));\n vec4 previousLight=emissionEnabled>.5?texture(previousEmission,uv):vec4(0);\n emitted=vec4(sourceEmission*opacity+previousLight.rgb*(1.-src.a),sourceLine*opacity+previousLight.a*(1.-src.a));}", oe = "#version 300 es\nprecision highp float;in vec2 uv;out vec4 color;\nuniform sampler2D image,bloom,bloomWide,emissionTexture,aperture,backImage;\nuniform mat3 screenToCard;\nuniform float bloomIntensity,hdrEnabled,cameraEnabled,cardVisible,isBack,hasAperture,hasBack,cornerRadius,cardAspect,clipOnOutput;\nvec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(max(c,vec3(0)),vec3(1./2.4))-.055,step(vec3(.0031308),c));}\nvoid main(){\n float coverage=1.;\n if(cameraEnabled>.5){\n  if(cardVisible<.5){color=vec4(0);return;}\n  vec3 card=screenToCard*vec3(uv,1);vec2 q=card.xy/card.z;\n  vec2 e=abs((q-.5)*vec2(1.,cardAspect))-(vec2(.5,cardAspect*.5)-vec2(cornerRadius));\n  float distance=length(max(e,0.))+min(max(e.x,e.y),0.)-cornerRadius;\n  float aa=max(fwidth(distance),.000001);\n  coverage=1.-smoothstep(-aa*.5,aa*.5,distance);\n  if(hasAperture>.5)coverage=texture(aperture,q).a*step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.);\n  if(isBack>.5){vec4 back=hasBack>.5?texture(backImage,vec2(1.-q.x,q.y)):vec4(0);color=vec4(back.rgb*back.a,back.a)*coverage;return;}\n  if(clipOnOutput<.5)coverage=1.;\n }\n vec4 c=texture(image,uv);\n vec3 base=clamp(c.rgb/max(c.a,.000001),0.,1.);\n if(hdrEnabled>.5){\n  vec4 emission=texture(emissionTexture,uv);\n  vec3 halo=vec3(0);\n  if(bloomIntensity>0.)halo=(texture(bloom,uv).rgb*.55+texture(bloomWide,uv).rgb*.8)*emission.a*bloomIntensity*.85;\n  vec3 light=emission.rgb*.38+halo;\n  // Reference display mapping AFTER the independent HDR emission and both\n  // bloom scales. Base artwork stays unchanged wherever there is no light.\n  if(any(greaterThan(light,vec3(0))))base=1.-(1.-base)*exp(-max(light,vec3(0)));\n }\n color=vec4(srgb(base)*c.a,c.a)*coverage;\n}", se = "#version 300 es\nprecision highp float;in vec2 uv;out vec4 color;uniform sampler2D image;uniform vec2 stepSize;uniform float extract;\nvoid main(){vec3 c=vec3(0);float total=0.;for(int i=-4;i<=4;i++){float f=float(i),w=exp(-f*f/8.);vec3 v=texture(image,uv+stepSize*f).rgb;if(extract>.5)v=max(v-vec3(1.),vec3(0));c+=v*w;total+=w;}color=vec4(c/total,1.);}";
// sdk/src/renderer.ts
function ce({ canvas: e, pixelRatio: t = 1, maxTextureBytes: n = 268435456 }) {
	e.dataset.irBuild = B;
	let r = e.getContext("webgl2", {
		alpha: !0,
		premultipliedAlpha: !0,
		antialias: !1,
		preserveDrawingBuffer: !0
	});
	if (!r) throw Error("WebGL2 unavailable");
	if (!Number.isFinite(t) || t <= 0) throw Error("Invalid pixelRatio");
	let i = !1, a = 0, o, s = /* @__PURE__ */ new Map(), c = [], l = [], u = !1, d = 0, f = e.width, p = e.height, m = {
		yaw: 0,
		pitch: 0,
		time: 0
	}, h = [], g = [];
	function _() {
		if (i) throw Error("Renderer disposed");
		if (r.isContextLost()) throw Error("WebGL context lost: recreate renderer");
	}
	function v(e, t) {
		let n = r.createShader(e);
		if (h.push(n), r.shaderSource(n, t), r.compileShader(n), !r.getShaderParameter(n, r.COMPILE_STATUS)) throw Error(r.getShaderInfoLog(n) || "Shader error");
		return n;
	}
	function y(e) {
		let t = r.createProgram();
		if (g.push(t), r.attachShader(t, v(r.VERTEX_SHADER, ie)), r.attachShader(t, v(r.FRAGMENT_SHADER, e)), r.linkProgram(t), !r.getProgramParameter(t, r.LINK_STATUS)) throw Error(r.getProgramInfoLog(t) || "Link error");
		return t;
	}
	let b, x, S;
	try {
		b = y(ae), x = y(oe), S = y(se);
	} catch (e) {
		throw h.forEach((e) => r.deleteShader(e)), g.forEach((e) => r.deleteProgram(e)), e;
	}
	let C = r.createVertexArray();
	r.bindVertexArray(C);
	function w() {
		let e = r.createTexture();
		if (!e) throw Error("Texture allocation failed");
		return r.bindTexture(r.TEXTURE_2D, e), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_MAG_FILTER, r.LINEAR), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), e;
	}
	function T(e) {
		e.forEach((e) => {
			r.deleteFramebuffer(e.framebuffer), r.deleteTexture(e.texture), e.emission && r.deleteTexture(e.emission);
		});
	}
	function E(e, t, n) {
		return n ? e * t * 32 + 16 * (Math.max(1, Math.round(e / 2)) * Math.max(1, Math.round(t / 2)) + Math.max(1, Math.round(e / 4)) * Math.max(1, Math.round(t / 4))) : e * t * 8;
	}
	function D(i, a) {
		if (_(), ![i, a].every((e) => Number.isFinite(e) && e > 0)) throw Error("Invalid render size");
		let o = Math.max(1, Math.round(i * t)), s = Math.max(1, Math.round(a * t));
		if (o > r.getParameter(r.MAX_TEXTURE_SIZE) || s > r.getParameter(r.MAX_TEXTURE_SIZE) || E(o, s, u) + d > n) throw Error("Render size exceeds texture budget");
		if (e.width === o && e.height === s && c.length) return;
		let m = [];
		try {
			for (let e = 0; e < 2; e++) {
				let e = w(), t = r.createFramebuffer();
				if (!t) throw r.deleteTexture(e), Error("Framebuffer allocation failed");
				let n = {
					texture: e,
					framebuffer: t,
					width: o,
					height: s
				};
				if (m.push(n), r.texImage2D(r.TEXTURE_2D, 0, u ? r.RGBA16F : r.SRGB8_ALPHA8, o, s, 0, r.RGBA, u ? r.HALF_FLOAT : r.UNSIGNED_BYTE, null), r.bindFramebuffer(r.FRAMEBUFFER, t), r.framebufferTexture2D(r.FRAMEBUFFER, r.COLOR_ATTACHMENT0, r.TEXTURE_2D, e, 0), u && (n.emission = w(), r.texImage2D(r.TEXTURE_2D, 0, r.RGBA16F, o, s, 0, r.RGBA, r.HALF_FLOAT, null), r.framebufferTexture2D(r.FRAMEBUFFER, r.COLOR_ATTACHMENT1, r.TEXTURE_2D, n.emission, 0)), r.drawBuffers(u ? [r.COLOR_ATTACHMENT0, r.COLOR_ATTACHMENT1] : [r.COLOR_ATTACHMENT0]), r.checkFramebufferStatus(r.FRAMEBUFFER) !== r.FRAMEBUFFER_COMPLETE) throw Error("Framebuffer unavailable");
			}
		} catch (e) {
			throw T(m), e;
		}
		T(c), T(l), l = [], c = m, e.width = o, e.height = s, f = i, p = a, r.bindFramebuffer(r.FRAMEBUFFER, null);
	}
	function O(e, t) {
		return r.getUniformLocation(e, t);
	}
	function k(e, t = 0) {
		r.activeTexture(r.TEXTURE0 + t), r.bindTexture(r.TEXTURE_2D, e);
	}
	return {
		async loadScene(t, i) {
			_(), ee(t);
			let f = structuredClone(t), p = !!f.postEffects?.some((e) => e.intensity > 0) || f.layers.some((e) => e.effects?.some((e) => e.type === "contourGlow" && e.intensity > 0));
			if (p && !r.getExtension("EXT_color_buffer_float")) throw Error("HDR/Bloom requires EXT_color_buffer_float");
			let m = ++a, h = /* @__PURE__ */ new Map(), g = 0;
			try {
				for (let t of Y(f)) {
					let o;
					try {
						o = await i(t);
					} catch (e) {
						throw Error("Asset " + t + ": " + String(e));
					}
					if (_(), m !== a) throw Error("Scene load superseded");
					if (o.size > 67108864) throw Error("Asset too large: " + t);
					let s = URL.createObjectURL(o), c = new Image();
					try {
						if (c.src = s, await c.decode(), _(), m !== a) throw Error("Scene load superseded");
						if (c.width > r.getParameter(r.MAX_TEXTURE_SIZE) || c.height > r.getParameter(r.MAX_TEXTURE_SIZE)) throw Error("Texture too large: " + t);
						if (g += c.width * c.height * 4, g + E(e.width, e.height, p) > n) throw Error("Texture memory budget exceeded");
						let i = w();
						h.set(t, {
							texture: i,
							width: c.width,
							height: c.height
						}), r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL, !1), r.texImage2D(r.TEXTURE_2D, 0, r.RGBA8, r.RGBA, r.UNSIGNED_BYTE, c);
					} catch (e) {
						throw Error("Asset " + t + ": " + String(e));
					} finally {
						URL.revokeObjectURL(s);
					}
				}
				for (let e of f.layers) {
					let t = e.source.type === "image" ? e.source.path : e.source.frames[0], n = h.get(t);
					for (let t of X(e.material)) {
						let r = h.get(t);
						if (r.width !== n.width || r.height !== n.height) throw Error("Material dimensions mismatch: " + e.id);
					}
					if (e.source.type === "sequence") {
						let t = h.get(e.source.frames[0]);
						for (let n of [
							...e.source.frames,
							...e.material?.emissionFrames ?? [],
							...e.material?.holographicFrames ?? []
						]) {
							let r = h.get(n);
							if (r.width !== t.width || r.height !== t.height) throw Error("Sequence dimensions mismatch: " + e.id);
						}
					}
				}
				s.forEach((e) => r.deleteTexture(e.texture)), s = h, o = f, d = g, u !== p && (T(c), c = [], T(l), l = [], u = p);
			} catch (e) {
				throw h.forEach((e) => r.deleteTexture(e.texture)), e;
			}
		},
		setInput(e) {
			_();
			for (let t of [
				"yaw",
				"pitch",
				"time"
			]) if (e[t] !== void 0 && !Number.isFinite(e[t])) throw Error("Invalid input: " + t);
			if (e.pointer && ![e.pointer.x, e.pointer.y].every(Number.isFinite)) throw Error("Invalid pointer");
			m = {
				...m,
				...e
			};
		},
		resize: D,
		render() {
			if (_(), !o) throw Error("No scene loaded");
			c.length || D(f, p), r.bindVertexArray(C), r.disable(r.BLEND), r.viewport(0, 0, e.width, e.height), r.bindFramebuffer(r.FRAMEBUFFER, c[0].framebuffer);
			let t = o.canvas.background ?? "#00000000", n = [
				0,
				2,
				4,
				6
			].map((e, n) => n === 3 && t.length === 7 ? 1 : parseInt(t.slice(e + 1, e + 3), 16) / 255), i = (e) => e <= .04045 ? e / 12.92 : ((e + .055) / 1.055) ** 2.4;
			r.clearColor(i(n[0]) * n[3], i(n[1]) * n[3], i(n[2]) * n[3], n[3]), r.clear(r.COLOR_BUFFER_BIT), u && r.clearBufferfv(r.COLOR, 1, new Float32Array([
				0,
				0,
				0,
				0
			]));
			let a = o.camera ? re(o, m, e.width / e.height) : void 0, d = a ? $(a.matrix, o, {
				x: o.canvas.width / 2,
				y: o.canvas.height / 2,
				rotation: 0,
				anchor: [.5, .5],
				scale: [1, 1]
			}, o.canvas.width, o.canvas.height) : void 0, h = !!a && o.layers.some((e) => e.clipToCard === !1), g = 0;
			r.useProgram(b), r.uniform1i(O(b, "aperture"), 7), k(o.clipMask ? s.get(o.clipMask).texture : s.values().next().value.texture, 7), d && r.uniformMatrix3fv(O(b, "screenToCard"), !1, d), r.uniform1f(O(b, "hasAperture"), +!!o.clipMask), r.uniform1f(O(b, "cornerRadius"), (o.presentation?.cornerRadius ?? 0) / o.canvas.width), r.uniform1f(O(b, "cardAspect"), o.canvas.height / o.canvas.width), r.uniform1i(O(b, "image"), 0), r.uniform1i(O(b, "previous"), 1), r.uniform1i(O(b, "previousEmission"), 8), r.uniform1f(O(b, "emissionEnabled"), +!!u), r.uniform2f(O(b, "canvasSize"), o.canvas.width, o.canvas.height);
			for (let e of o.layers) {
				if (a && !a.front) continue;
				let t = e.effects?.find((e) => e.type === "shadow");
				if (t?.intensity === 0) continue;
				r.uniform1f(O(b, "shadowOpacity"), t?.intensity ?? -1), r.uniform1f(O(b, "shadowSoftness"), t?.softness ?? 2), r.uniform1f(O(b, "applyCardClip"), h && e.clipToCard !== !1 ? 1 : 0);
				let n = ne(e, o, m), i = e.source.type === "image" ? [e.source.path] : e.source.frames, l = s.get(i[n.frameIndex]), u = s.get(i[n.nextFrame]), d = a ? $(a.matrix, o, {
					...n,
					z: e.transform?.z
				}, l.width, l.height) : void 0;
				if (a && !d) continue;
				r.uniform1f(O(b, "projected"), +!!a), d && r.uniformMatrix3fv(O(b, "screenToLayer"), !1, d), r.uniform1f(O(b, "clampOutside"), +(e.overflow === "clamp"));
				let f = e.material ?? {};
				r.uniform1i(O(b, "holoChannel"), [
					"coverage",
					"alpha",
					"luminance"
				].indexOf(f.holographicChannel ?? "coverage")), r.uniform1i(O(b, "emissionChannel"), [
					"coverage",
					"alpha",
					"luminance"
				].indexOf(f.emissionChannel ?? "coverage"));
				let p = f.holographicFrames?.[n.frameIndex] ?? f.holographicMask, _ = f.emissionFrames?.[n.frameIndex] ?? f.emissionMask, v = p ? s.get(p) : l, y = _ ? s.get(_) : l, x = f.holographicFrames?.[n.nextFrame] ?? f.holographicMask, S = f.emissionFrames?.[n.nextFrame] ?? f.emissionMask;
				k(u.texture, 4), k(x ? s.get(x).texture : u.texture, 5), k(S ? s.get(S).texture : u.texture, 6), r.uniform1i(O(b, "nextImage"), 4), r.uniform1i(O(b, "nextHoloMask"), 5), r.uniform1i(O(b, "nextEmissionMask"), 6), r.uniform1f(O(b, "frameMix"), n.mix), r.uniform1f(O(b, "stripeDensity"), n.stripeDensity), k(v.texture, 2), k(y.texture, 3), r.uniform1i(O(b, "holoMask"), 2), r.uniform1i(O(b, "emissionMask"), 3), r.uniform1f(O(b, "hasHoloMask"), +!!p), r.uniform1f(O(b, "hasEmissionMask"), +!!_);
				let C = e.effects?.find((e) => e.type === "holographic");
				r.uniform1f(O(b, "foilStrength"), C?.foil ?? 1), r.uniform1f(O(b, "glitterStrength"), C?.glitter ?? .12), r.uniform1f(O(b, "starsStrength"), C?.stars ?? .65), r.uniform1f(O(b, "glareStrength"), C?.glare ?? .12), r.uniform1f(O(b, "holographic"), C?.intensity ?? 0), r.uniform1f(O(b, "contour"), e.effects?.find((e) => e.type === "contourGlow")?.intensity ?? 0), r.uniform2f(O(b, "view"), a?.view[0] ?? Math.sin(m.yaw % 360 * Math.PI / 180) * .65, a?.view[1] ?? Math.sin(m.pitch % 360 * Math.PI / 180) * .65), r.uniform1i(O(b, "blendMode"), [
					"normal",
					"add",
					"multiply",
					"screen"
				].indexOf(e.blendMode ?? "normal")), k(l.texture), k(c[g].texture, 1), k(c[g].emission ?? l.texture, 8);
				let w = 1 - g;
				r.bindFramebuffer(r.FRAMEBUFFER, c[w].framebuffer), r.uniform2f(O(b, "imageSize"), l.width, l.height), r.uniform2f(O(b, "position"), n.x, n.y), r.uniform2fv(O(b, "anchor"), n.anchor), r.uniform2fv(O(b, "scale"), n.scale), r.uniform1f(O(b, "angle"), n.rotation), r.uniform1f(O(b, "opacity"), n.opacity), r.drawArrays(r.TRIANGLES, 0, 3), g = w;
			}
			let v = a && !a.front ? 0 : o.postEffects?.[0]?.intensity ?? 0;
			if (v > 0) {
				if (!l.length) try {
					for (let t = 0; t < 4; t++) {
						let n = w(), i = r.createFramebuffer();
						if (!i) throw r.deleteTexture(n), Error("Bloom framebuffer allocation failed");
						let a = t < 2 ? 2 : 4, o = Math.max(1, Math.round(e.width / a)), s = Math.max(1, Math.round(e.height / a)), c = {
							texture: n,
							framebuffer: i,
							width: o,
							height: s
						};
						if (l.push(c), r.texImage2D(r.TEXTURE_2D, 0, r.RGBA16F, o, s, 0, r.RGBA, r.HALF_FLOAT, null), r.bindFramebuffer(r.FRAMEBUFFER, i), r.framebufferTexture2D(r.FRAMEBUFFER, r.COLOR_ATTACHMENT0, r.TEXTURE_2D, n, 0), r.checkFramebufferStatus(r.FRAMEBUFFER) !== r.FRAMEBUFFER_COMPLETE) throw Error("Bloom framebuffer unavailable");
					}
				} catch (e) {
					throw T(l), l = [], e;
				}
				r.useProgram(S), r.uniform1i(O(S, "image"), 0);
				for (let e = 0; e < 4; e++) {
					let t = l[e];
					r.bindFramebuffer(r.FRAMEBUFFER, t.framebuffer), r.viewport(0, 0, t.width, t.height), k(e === 0 ? c[g].emission : l[e - 1].texture), r.uniform2f(O(S, "stepSize"), e === 0 ? 1.2 / l[0].width : e === 2 ? 5 / l[1].width : 0, e === 1 ? 1.2 / l[0].height : e === 3 ? 2.5 / l[2].height : 0), r.uniform1f(O(S, "extract"), +(e === 0)), r.drawArrays(r.TRIANGLES, 0, 3);
				}
			}
			r.bindFramebuffer(r.FRAMEBUFFER, null), r.viewport(0, 0, e.width, e.height), r.useProgram(x), k(c[g].texture), k(v > 0 ? l[1].texture : c[g].texture, 1), r.uniform1i(O(x, "bloom"), 1), r.uniform1f(O(x, "bloomIntensity"), v), r.uniform1i(O(x, "image"), 0), k(u ? c[g].emission : c[g].texture, 4), k(v > 0 ? l[3].texture : c[g].texture, 5), r.uniform1i(O(x, "emissionTexture"), 4), r.uniform1i(O(x, "bloomWide"), 5), r.uniform1f(O(x, "hdrEnabled"), +!!u), r.uniform1f(O(x, "cameraEnabled"), +!!a), r.uniform1f(O(x, "clipOnOutput"), +!h), r.uniform1f(O(x, "cardVisible"), +!!d), r.uniform1f(O(x, "isBack"), a && !a.front ? 1 : 0), d && r.uniformMatrix3fv(O(x, "screenToCard"), !1, d), k(o.clipMask ? s.get(o.clipMask).texture : c[g].texture, 2), r.uniform1i(O(x, "aperture"), 2), r.uniform1f(O(x, "hasAperture"), +!!o.clipMask);
			let y = o.presentation?.back;
			k(y ? s.get(y).texture : c[g].texture, 3), r.uniform1i(O(x, "backImage"), 3), r.uniform1f(O(x, "hasBack"), +!!y), r.uniform1f(O(x, "cornerRadius"), (o.presentation?.cornerRadius ?? 0) / o.canvas.width), r.uniform1f(O(x, "cardAspect"), o.canvas.height / o.canvas.width), r.drawArrays(r.TRIANGLES, 0, 3);
		},
		dispose() {
			i || (i = !0, a++, s.forEach((e) => r.deleteTexture(e.texture)), s.clear(), T(c), T(l), c = [], l = [], h.forEach((e) => r.deleteShader(e)), g.forEach((e) => r.deleteProgram(e)), r.deleteVertexArray(C), o = void 0);
		}
	};
}
function le(e, t, n, r = !1) {
	if (r) return t;
	let i = 1 - .885 ** (Math.max(0, n) / (1e3 / 60)), a = e + (t - e) * i;
	return Math.abs(t - a) < .015 ? t : a;
}
// frontend/viewer/mount.ts
async function ue(e, t, n, r = {}) {
	let i = document.createElement("canvas");
	i.style.cssText = "width:100%;height:100%;object-fit:contain;touch-action:none;display:block", i.tabIndex = -1;
	let a = t.presentation, o = !!a?.back, s = o ? "Interactive card. Drag to rotate; arrows adjust; Enter flips." : "Interactive scene. Move or drag; arrows adjust.";
	i.setAttribute("aria-label", s);
	let c = document.createElement("div"), l = document.createElement("div"), u = document.createElement("div");
	c.style.cssText = "width:100%;height:100%;display:grid;place-items:center", l.style.cssText = "position:relative;transform-style:preserve-3d;touch-action:none;user-select:none;cursor:grab", l.tabIndex = 0, l.setAttribute("role", o ? "button" : "group"), l.setAttribute("aria-label", s), u.style.cssText = "position:absolute;inset:0;backface-visibility:hidden;overflow:hidden;border-radius:inherit", t.camera && (u.style.overflow = "visible"), a && (u.style.filter = "drop-shadow(0 18px 30px #000a)"), u.append(i), l.append(u), c.append(l);
	let d, f, p = document.createElement("div"), m = document.createElement("button"), h = document.createElement("button"), g = document.createElement("div");
	p.style.cssText = "position:absolute;bottom:6px;left:6px;display:flex;gap:6px;z-index:2;font:12px system-ui", m.textContent = "启用倾斜", m.dataset.action = "motion", m.setAttribute("aria-pressed", "false"), h.textContent = "回正", h.dataset.action = "recenter", p.append(m, h), g.hidden = !0, g.setAttribute("role", "alert"), g.style.cssText = "position:absolute;inset:20px 12px auto;text-align:center;background:#222d;padding:12px;z-index:3;font:13px system-ui", e.style.position = "relative", e.replaceChildren(c, p, g);
	let _ = ce({
		canvas: i,
		pixelRatio: r.pixelRatio ?? Math.min(devicePixelRatio || 1, 2),
		maxTextureBytes: r.maxTextureBytes ?? 536870912
	}), v = new AbortController(), y = v.signal, b = matchMedia("(prefers-reduced-motion: reduce)"), x = a?.maxRotation ?? 30, S = (e, t = x) => Math.max(-t, Math.min(t, e)), C = a ? -Math.min(20, x) : 0, w = a ? Math.min(10, x) : 0, T = t.layers.filter((e) => e.source.type === "sequence" && e.source.frames.length > 1 && e.behaviors?.some((e) => e.type === "animation")), E = {
		yaw: C,
		pitch: w,
		targetYaw: C,
		targetPitch: w,
		base: 0,
		pointer: null,
		startX: 0,
		startY: 0,
		px: 0,
		py: 0,
		moved: !1
	}, D = 0, O = 0, k = 0, A = !1, j = !1, M = !0, N = NaN, P = NaN, F = "", I = 0, L = 0, R = !1, z = !1, B, V, H = () => {
		B !== void 0 && window.clearTimeout(B), B = void 0;
	}, U = () => {
		cancelAnimationFrame(D), D = 0, O = 0;
	}, W = () => {
		j || (j = !0, R = !1, H(), U(), v.abort(), $.disconnect(), _.dispose(), r.signal?.removeEventListener("abort", W), d && URL.revokeObjectURL(d));
	}, G = (e) => {
		W(), m.disabled = h.disabled = !0, i.removeAttribute("data-ready"), g.textContent = "预览渲染失败：" + String(e), g.hidden = !1;
	}, K = () => Math.max(0, (performance.now() - k) / 1e3), q = () => Math.cos(E.yaw * Math.PI / 180) * Math.cos(E.pitch * Math.PI / 180) > .001, J = (e) => T.map((n) => ne(n, t, {
		yaw: E.yaw,
		pitch: E.pitch,
		time: e
	}).frameIndex).join(":"), ee = (e) => q() && T.some((t) => t.behaviors?.some((n) => n.type === "animation" && (n.loop !== !1 || t.source.type === "sequence" && e * n.fps < t.source.frames.length - 1))), Y = (e) => {
		_.setInput({
			yaw: E.yaw,
			pitch: E.pitch,
			time: e
		}), a && !t.camera && (l.style.transform = `rotateX(${-E.pitch}deg) rotateY(${E.yaw}deg)`, u.style.visibility = q() ? "visible" : "hidden", f && (f.style.visibility = q() ? "hidden" : "visible")), (!a || t.camera || q()) && _.render(), N = E.yaw, P = E.pitch, F = J(e), M = !1;
	}, X = () => {
		!j && A && !document.hidden && !D && (D = requestAnimationFrame(te));
	};
	function te(e) {
		if (D = 0, j || document.hidden) return;
		let t = O ? Math.min(100, Math.max(0, e - O)) : 1e3 / 60;
		O = e;
		let n = b.matches && !R;
		E.yaw = le(E.yaw, E.targetYaw, t, n), E.pitch = le(E.pitch, E.targetPitch, t, n);
		let r = K();
		if (M || Math.abs(E.yaw - N) > 1e-6 || Math.abs(E.pitch - P) > 1e-6 || J(r) !== F) try {
			Y(r);
		} catch (e) {
			G(e);
			return;
		}
		E.yaw !== E.targetYaw || E.pitch !== E.targetPitch || ee(r) ? X() : O = 0;
	}
	let Z = (e, t) => {
		(E.targetYaw !== e || E.targetPitch !== t) && (E.targetYaw = e, E.targetPitch = t, X());
	}, re = () => {
		o && (E.base += 180, V = void 0, Z(E.base, 0), l.focus({ preventScroll: !0 }));
	}, Q = () => {
		if (j || !A) return;
		let n = t.canvas.width / t.canvas.height, r = Math.min(Math.max(1, e.clientWidth), Math.max(1, e.clientHeight) * n), i = r / n;
		(r !== I || i !== L) && (I = r, L = i, l.style.width = r + "px", l.style.height = i + "px", l.style.borderRadius = (a?.cornerRadius ?? 0) * r / t.canvas.width + "px", c.style.perspective = t.camera ? "none" : `${3 * r}px`, _.resize(r, i), Y(K()), X());
	}, $ = new ResizeObserver(() => {
		try {
			Q();
		} catch (e) {
			G(e);
		}
	});
	r.signal?.addEventListener("abort", W, { once: !0 });
	try {
		if (r.signal?.aborted || (await _.loadScene(t, n), j)) throw new DOMException("Preview aborted", "AbortError");
		if (a?.back && !t.camera) {
			let e = await n(a.back);
			if (j) throw new DOMException("Preview aborted", "AbortError");
			d = URL.createObjectURL(e), f = new Image(), f.src = d, await f.decode(), f.alt = "Card back", f.draggable = !1, f.style.cssText = "position:absolute;inset:0;width:100%;height:100%;object-fit:fill;backface-visibility:hidden;transform:rotateY(180deg);border-radius:inherit;filter:drop-shadow(0 18px 30px #000a)", l.append(f);
		}
		if (j) throw new DOMException("Preview aborted", "AbortError");
		A = !0, k = performance.now(), Q(), $.observe(e), l.addEventListener("pointerdown", (e) => {
			E.pointer !== null || e.pointerType === "mouse" && e.button !== 0 || (E.pointer = e.pointerId, E.startX = E.px = e.clientX, E.startY = E.py = e.clientY, E.moved = !1, l.style.cursor = "grabbing", l.focus({ preventScroll: !0 }), l.setPointerCapture(e.pointerId));
		}, { signal: y }), l.addEventListener("pointermove", (e) => {
			if (E.pointer === e.pointerId) {
				Math.hypot(e.clientX - E.startX, e.clientY - E.startY) > 5 && (E.moved = !0);
				let t = E.targetYaw + (e.clientX - E.px) * .62;
				Z(o ? t : S(t), S(E.targetPitch + (e.clientY - E.py) * .3, Math.min(x, 50))), E.px = e.clientX, E.py = e.clientY;
			} else if (E.pointer === null && !R && e.pointerType === "mouse") {
				let t = c.getBoundingClientRect(), n = S((e.clientX - t.left - t.width / 2) / (Math.max(1, I) / 2), 1), r = S((e.clientY - t.top - t.height / 2) / (Math.max(1, L) / 2), 1);
				Z(E.base + n * Math.min(x, 32), r * Math.min(x, 26));
			}
		}, { signal: y });
		let s = () => {
			E.pointer = null, E.base = o ? Math.round(E.targetYaw / 180) * 180 : 0, V = void 0, l.style.cursor = "grab";
		};
		l.addEventListener("pointerup", (e) => {
			if (E.pointer !== e.pointerId) return;
			let t = E.moved;
			s(), l.hasPointerCapture(e.pointerId) && l.releasePointerCapture(e.pointerId), t || re();
		}, { signal: y }), l.addEventListener("pointercancel", (e) => {
			E.pointer === e.pointerId && s();
		}, { signal: y }), l.addEventListener("lostpointercapture", () => {
			E.pointer !== null && s();
		}, { signal: y }), l.addEventListener("pointerleave", (e) => {
			e.pointerType === "mouse" && E.pointer === null && !R && Z(E.base + C, w);
		}, { signal: y }), l.addEventListener("keydown", (e) => {
			if ((e.key === "Enter" || e.key === " ") && o && (e.preventDefault(), re()), e.key.startsWith("Arrow")) {
				e.preventDefault();
				let t = E.targetYaw + (e.key === "ArrowLeft" ? -8 : e.key === "ArrowRight" ? 8 : 0);
				Z(o ? t : S(t), S(E.targetPitch + (e.key === "ArrowUp" ? -8 : e.key === "ArrowDown" ? 8 : 0), Math.min(x, 45))), V = void 0;
			}
		}, { signal: y }), h.addEventListener("click", () => {
			V = void 0, Z(E.base, 0);
		}, { signal: y });
		let u = () => {
			H(), B = window.setTimeout(() => {
				!j && R && !z && (R = !1, m.setAttribute("aria-pressed", "false"), m.textContent = "未收到倾斜数据，可拖动");
			}, 6e3);
		};
		return window.addEventListener("deviceorientation", (e) => {
			if (!R || document.hidden || E.pointer !== null || e.beta === null || e.gamma === null || !Number.isFinite(e.beta) || !Number.isFinite(e.gamma)) return;
			V ??= {
				beta: e.beta,
				gamma: e.gamma,
				yaw: E.targetYaw - E.base,
				pitch: E.targetPitch
			};
			let t = (e) => ((e + 180) % 360 + 360) % 360 - 180, n = t(e.beta - V.beta), r = t(e.gamma - V.gamma), i = (screen.orientation?.angle ?? 0) * Math.PI / 180, a = (e) => Math.abs(e) < .3 ? 0 : S(e, Math.min(x, 28));
			Z(E.base + V.yaw + a((r * Math.cos(i) - n * Math.sin(i)) * .85), S(V.pitch + a((n * Math.cos(i) + r * Math.sin(i)) * .85), Math.min(x, 50))), H(), z = !0, m.textContent = "关闭倾斜", m.setAttribute("aria-pressed", "true");
		}, { signal: y }), screen.orientation?.addEventListener("change", () => {
			V = void 0;
		}, { signal: y }), m.addEventListener("click", async () => {
			if (R) {
				R = !1, z = !1, V = void 0, H(), m.setAttribute("aria-pressed", "false"), m.textContent = "启用倾斜";
				return;
			}
			if (!isSecureContext) {
				m.textContent = "倾斜需要 HTTPS";
				return;
			}
			let e = globalThis.DeviceOrientationEvent;
			if (!e) m.textContent = "设备无倾斜传感器";
			else {
				m.disabled = !0;
				try {
					let t = e.requestPermission ? await e.requestPermission() : "granted";
					if (j) return;
					if (t !== "granted") {
						m.textContent = "倾斜权限未获允许";
						return;
					}
					R = !0, z = !1, V = void 0, m.textContent = "等待倾斜数据", m.setAttribute("aria-pressed", "false"), u();
				} catch {
					j || (m.textContent = "倾斜权限不可用");
				} finally {
					j || (m.disabled = !1);
				}
			}
		}, { signal: y }), document.addEventListener("visibilitychange", () => {
			V = void 0, document.hidden ? (U(), H()) : (M = !0, R && !z && u(), X());
		}, { signal: y }), b.addEventListener("change", () => {
			M = !0, X();
		}, { signal: y }), window.addEventListener("pagehide", (e) => {
			e.persisted ? U() : W();
		}, { signal: y }), window.addEventListener("pageshow", (e) => {
			e.persisted && (M = !0, X());
		}, { signal: y }), i.addEventListener("webglcontextlost", (e) => {
			e.preventDefault(), G("图形上下文已丢失，请重新加载预览");
		}, { signal: y }), i.dataset.ready = "true", X(), {
			renderer: _,
			canvas: i,
			dispose: W
		};
	} catch (t) {
		throw W(), !r.signal?.aborted && e.contains(i) && (e.textContent = String(t)), r.signal?.aborted ? new DOMException("Preview aborted", "AbortError") : t;
	}
}
// frontend/viewer/viewer.ts
async function de(e, t) {
	if (t.size > 0x8000000) throw Error("Package exceeds 128 MiB");
	let n = 0, r = z(new Uint8Array(await t.arrayBuffer()), { filter: (e) => {
		if (n += e.originalSize, n > 268435456 || e.originalSize > 67108864) throw Error("Expanded package too large");
		return e.name === "manifest.json" || /^assets\/[A-Za-z0-9_./-]+$/.test(e.name);
	} });
	if (!r["manifest.json"]) throw Error("Missing manifest.json");
	let i = JSON.parse(new TextDecoder().decode(r["manifest.json"]));
	ee(i);
	for (let e of Y(i)) if (!r[e]) throw Error("Missing asset: " + e);
	return ue(e, i, async (e) => new Blob([new Uint8Array(r[e])], { type: /\.webp$/.test(e) ? "image/webp" : /\.jpe?g$/.test(e) ? "image/jpeg" : "image/png" }));
}
export { ue as mountScene, de as openPackage };
