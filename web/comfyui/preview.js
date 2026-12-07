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
import { app as e } from "/scripts/app.js";
// frontend/comfyui/precision.ts
var t = /* @__PURE__ */ new Set([
	"IRLayerTransform",
	"IRLayerOpacity",
	"IRLayerParallax",
	"IRLayerHolographic",
	"IRLayerContourGlow",
	"IRLayerBlend",
	"IRSceneBloom",
	"IRCardPresentation",
	"IRLayerLenticular",
	"IRLayerAnimation"
]);
function n(e, n) {
	if (!t.has(n.name)) return;
	let r = {
		...n.input?.required,
		...n.input?.optional
	};
	for (let t of e.widgets ?? []) {
		let e = r[t.name];
		e?.[0] === "FLOAT" && e[1]?.round === !1 && (t.options = {
			...t.options,
			round: 0,
			precision: e[1].precision ?? 6
		});
	}
}
// sdk/src/build-id.ts
var r = "e9cc00ab66fc2ec4df03b946d26b3fa9a0a439c7cdf682acff79b9e789dc6d4e", i = d, a = {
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
}, o = ((e) => {
	let t = 0;
	for (let n of e) t++;
	return t;
}), s = Object.prototype.hasOwnProperty, c = /* @__PURE__ */ RegExp("^#[0-9a-fA-F]{6}([0-9a-fA-F]{2})?$", "u"), l = /* @__PURE__ */ RegExp("^[A-Za-z0-9_-]+$", "u"), u = /* @__PURE__ */ RegExp("^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$", "u");
function d(e, { instancePath: t = "", parentData: n, parentDataProperty: r, rootData: i = e } = {}) {
	let f = null, p = 0;
	if (e && typeof e == "object" && !Array.isArray(e)) {
		if (e.version === void 0) {
			let e = {
				instancePath: t,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "version" },
				message: "must have required property 'version'"
			};
			f === null ? f = [e] : f.push(e), p++;
		}
		if (e.name === void 0) {
			let e = {
				instancePath: t,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "name" },
				message: "must have required property 'name'"
			};
			f === null ? f = [e] : f.push(e), p++;
		}
		if (e.canvas === void 0) {
			let e = {
				instancePath: t,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "canvas" },
				message: "must have required property 'canvas'"
			};
			f === null ? f = [e] : f.push(e), p++;
		}
		if (e.layers === void 0) {
			let e = {
				instancePath: t,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "layers" },
				message: "must have required property 'layers'"
			};
			f === null ? f = [e] : f.push(e), p++;
		}
		for (let n in e) if (n !== "version" && n !== "name" && n !== "canvas" && n !== "layers" && n !== "postEffects" && n !== "presentation" && n !== "clipMask" && n !== "camera") {
			let e = {
				instancePath: t,
				schemaPath: "#/additionalProperties",
				keyword: "additionalProperties",
				params: { additionalProperty: n },
				message: "must NOT have additional properties"
			};
			f === null ? f = [e] : f.push(e), p++;
		}
		if (e.version !== void 0 && e.version !== "1.0") {
			let e = {
				instancePath: t + "/version",
				schemaPath: "#/properties/version/const",
				keyword: "const",
				params: { allowedValue: "1.0" },
				message: "must be equal to constant"
			};
			f === null ? f = [e] : f.push(e), p++;
		}
		if (e.name !== void 0) {
			let n = e.name;
			if (typeof n == "string") {
				if (o(n) > 200) {
					let e = {
						instancePath: t + "/name",
						schemaPath: "#/properties/name/maxLength",
						keyword: "maxLength",
						params: { limit: 200 },
						message: "must NOT have more than 200 characters"
					};
					f === null ? f = [e] : f.push(e), p++;
				}
			} else {
				let e = {
					instancePath: t + "/name",
					schemaPath: "#/properties/name/type",
					keyword: "type",
					params: { type: "string" },
					message: "must be string"
				};
				f === null ? f = [e] : f.push(e), p++;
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
					f === null ? f = [e] : f.push(e), p++;
				}
				if (n.height === void 0) {
					let e = {
						instancePath: t + "/canvas",
						schemaPath: "#/properties/canvas/required",
						keyword: "required",
						params: { missingProperty: "height" },
						message: "must have required property 'height'"
					};
					f === null ? f = [e] : f.push(e), p++;
				}
				for (let e in n) if (e !== "width" && e !== "height" && e !== "background") {
					let n = {
						instancePath: t + "/canvas",
						schemaPath: "#/properties/canvas/additionalProperties",
						keyword: "additionalProperties",
						params: { additionalProperty: e },
						message: "must NOT have additional properties"
					};
					f === null ? f = [n] : f.push(n), p++;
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
						f === null ? f = [e] : f.push(e), p++;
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
							f === null ? f = [e] : f.push(e), p++;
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
							f === null ? f = [e] : f.push(e), p++;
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
						f === null ? f = [e] : f.push(e), p++;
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
							f === null ? f = [e] : f.push(e), p++;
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
							f === null ? f = [e] : f.push(e), p++;
						}
					}
				}
				if (n.background !== void 0) {
					let e = n.background;
					if (typeof e == "string") {
						if (!c.test(e)) {
							let e = {
								instancePath: t + "/canvas/background",
								schemaPath: "#/properties/canvas/properties/background/pattern",
								keyword: "pattern",
								params: { pattern: "^#[0-9a-fA-F]{6}([0-9a-fA-F]{2})?$" },
								message: "must match pattern \"^#[0-9a-fA-F]{6}([0-9a-fA-F]{2})?$\""
							};
							f === null ? f = [e] : f.push(e), p++;
						}
					} else {
						let e = {
							instancePath: t + "/canvas/background",
							schemaPath: "#/properties/canvas/properties/background/type",
							keyword: "type",
							params: { type: "string" },
							message: "must be string"
						};
						f === null ? f = [e] : f.push(e), p++;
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
				f === null ? f = [e] : f.push(e), p++;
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
					f === null ? f = [e] : f.push(e), p++;
				}
				if (n.length < 1) {
					let e = {
						instancePath: t + "/layers",
						schemaPath: "#/properties/layers/minItems",
						keyword: "minItems",
						params: { limit: 1 },
						message: "must NOT have fewer than 1 items"
					};
					f === null ? f = [e] : f.push(e), p++;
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
							f === null ? f = [e] : f.push(e), p++;
						}
						if (e.source === void 0) {
							let e = {
								instancePath: t + "/layers/" + r,
								schemaPath: "#/$defs/layer/required",
								keyword: "required",
								params: { missingProperty: "source" },
								message: "must have required property 'source'"
							};
							f === null ? f = [e] : f.push(e), p++;
						}
						for (let n in e) if (!s.call(a.properties, n)) {
							let e = {
								instancePath: t + "/layers/" + r,
								schemaPath: "#/$defs/layer/additionalProperties",
								keyword: "additionalProperties",
								params: { additionalProperty: n },
								message: "must NOT have additional properties"
							};
							f === null ? f = [e] : f.push(e), p++;
						}
						if (e.id !== void 0) {
							let n = e.id;
							if (typeof n == "string") {
								if (o(n) > 80) {
									let e = {
										instancePath: t + "/layers/" + r + "/id",
										schemaPath: "#/$defs/layer/properties/id/maxLength",
										keyword: "maxLength",
										params: { limit: 80 },
										message: "must NOT have more than 80 characters"
									};
									f === null ? f = [e] : f.push(e), p++;
								}
								if (!l.test(n)) {
									let e = {
										instancePath: t + "/layers/" + r + "/id",
										schemaPath: "#/$defs/layer/properties/id/pattern",
										keyword: "pattern",
										params: { pattern: "^[A-Za-z0-9_-]+$" },
										message: "must match pattern \"^[A-Za-z0-9_-]+$\""
									};
									f === null ? f = [e] : f.push(e), p++;
								}
							} else {
								let e = {
									instancePath: t + "/layers/" + r + "/id",
									schemaPath: "#/$defs/layer/properties/id/type",
									keyword: "type",
									params: { type: "string" },
									message: "must be string"
								};
								f === null ? f = [e] : f.push(e), p++;
							}
						}
						if (e.source !== void 0) {
							let n = e.source, i = p, a = !1, s = null, c = p;
							if (n && typeof n == "object" && !Array.isArray(n)) {
								if (n.type === void 0) {
									let e = {
										instancePath: t + "/layers/" + r + "/source",
										schemaPath: "#/$defs/layer/properties/source/oneOf/0/required",
										keyword: "required",
										params: { missingProperty: "type" },
										message: "must have required property 'type'"
									};
									f === null ? f = [e] : f.push(e), p++;
								}
								if (n.path === void 0) {
									let e = {
										instancePath: t + "/layers/" + r + "/source",
										schemaPath: "#/$defs/layer/properties/source/oneOf/0/required",
										keyword: "required",
										params: { missingProperty: "path" },
										message: "must have required property 'path'"
									};
									f === null ? f = [e] : f.push(e), p++;
								}
								for (let e in n) if (e !== "type" && e !== "path") {
									let n = {
										instancePath: t + "/layers/" + r + "/source",
										schemaPath: "#/$defs/layer/properties/source/oneOf/0/additionalProperties",
										keyword: "additionalProperties",
										params: { additionalProperty: e },
										message: "must NOT have additional properties"
									};
									f === null ? f = [n] : f.push(n), p++;
								}
								if (n.type !== void 0 && n.type !== "image") {
									let e = {
										instancePath: t + "/layers/" + r + "/source/type",
										schemaPath: "#/$defs/layer/properties/source/oneOf/0/properties/type/const",
										keyword: "const",
										params: { allowedValue: "image" },
										message: "must be equal to constant"
									};
									f === null ? f = [e] : f.push(e), p++;
								}
								if (n.path !== void 0) {
									let e = n.path;
									if (typeof e == "string") {
										if (o(e) > 240) {
											let e = {
												instancePath: t + "/layers/" + r + "/source/path",
												schemaPath: "#/$defs/layer/properties/source/oneOf/0/properties/path/maxLength",
												keyword: "maxLength",
												params: { limit: 240 },
												message: "must NOT have more than 240 characters"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (!u.test(e)) {
											let e = {
												instancePath: t + "/layers/" + r + "/source/path",
												schemaPath: "#/$defs/layer/properties/source/oneOf/0/properties/path/pattern",
												keyword: "pattern",
												params: { pattern: "^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$" },
												message: "must match pattern \"^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$\""
											};
											f === null ? f = [e] : f.push(e), p++;
										}
									} else {
										let e = {
											instancePath: t + "/layers/" + r + "/source/path",
											schemaPath: "#/$defs/layer/properties/source/oneOf/0/properties/path/type",
											keyword: "type",
											params: { type: "string" },
											message: "must be string"
										};
										f === null ? f = [e] : f.push(e), p++;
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
								f === null ? f = [e] : f.push(e), p++;
							}
							var m = c === p;
							m && (a = !0, s = 0);
							let l = p;
							if (n && typeof n == "object" && !Array.isArray(n)) {
								if (n.type === void 0) {
									let e = {
										instancePath: t + "/layers/" + r + "/source",
										schemaPath: "#/$defs/layer/properties/source/oneOf/1/required",
										keyword: "required",
										params: { missingProperty: "type" },
										message: "must have required property 'type'"
									};
									f === null ? f = [e] : f.push(e), p++;
								}
								if (n.frames === void 0) {
									let e = {
										instancePath: t + "/layers/" + r + "/source",
										schemaPath: "#/$defs/layer/properties/source/oneOf/1/required",
										keyword: "required",
										params: { missingProperty: "frames" },
										message: "must have required property 'frames'"
									};
									f === null ? f = [e] : f.push(e), p++;
								}
								for (let e in n) if (e !== "type" && e !== "frames") {
									let n = {
										instancePath: t + "/layers/" + r + "/source",
										schemaPath: "#/$defs/layer/properties/source/oneOf/1/additionalProperties",
										keyword: "additionalProperties",
										params: { additionalProperty: e },
										message: "must NOT have additional properties"
									};
									f === null ? f = [n] : f.push(n), p++;
								}
								if (n.type !== void 0 && n.type !== "sequence") {
									let e = {
										instancePath: t + "/layers/" + r + "/source/type",
										schemaPath: "#/$defs/layer/properties/source/oneOf/1/properties/type/const",
										keyword: "const",
										params: { allowedValue: "sequence" },
										message: "must be equal to constant"
									};
									f === null ? f = [e] : f.push(e), p++;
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
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.length < 1) {
											let e = {
												instancePath: t + "/layers/" + r + "/source/frames",
												schemaPath: "#/$defs/layer/properties/source/oneOf/1/properties/frames/minItems",
												keyword: "minItems",
												params: { limit: 1 },
												message: "must NOT have fewer than 1 items"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										let n = e.length;
										for (let i = 0; i < n; i++) {
											let n = e[i];
											if (typeof n == "string") {
												if (o(n) > 240) {
													let e = {
														instancePath: t + "/layers/" + r + "/source/frames/" + i,
														schemaPath: "#/$defs/layer/properties/source/oneOf/1/properties/frames/items/maxLength",
														keyword: "maxLength",
														params: { limit: 240 },
														message: "must NOT have more than 240 characters"
													};
													f === null ? f = [e] : f.push(e), p++;
												}
												if (!u.test(n)) {
													let e = {
														instancePath: t + "/layers/" + r + "/source/frames/" + i,
														schemaPath: "#/$defs/layer/properties/source/oneOf/1/properties/frames/items/pattern",
														keyword: "pattern",
														params: { pattern: "^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$" },
														message: "must match pattern \"^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$\""
													};
													f === null ? f = [e] : f.push(e), p++;
												}
											} else {
												let e = {
													instancePath: t + "/layers/" + r + "/source/frames/" + i,
													schemaPath: "#/$defs/layer/properties/source/oneOf/1/properties/frames/items/type",
													keyword: "type",
													params: { type: "string" },
													message: "must be string"
												};
												f === null ? f = [e] : f.push(e), p++;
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
										f === null ? f = [e] : f.push(e), p++;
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
								f === null ? f = [e] : f.push(e), p++;
							}
							var m = l === p;
							if (m && a ? (a = !1, s = [s, 1]) : m && (a = !0, s = 1), a) p = i, f !== null && (i ? f.length = i : f = null);
							else {
								let e = {
									instancePath: t + "/layers/" + r + "/source",
									schemaPath: "#/$defs/layer/properties/source/oneOf",
									keyword: "oneOf",
									params: { passingSchemas: s },
									message: "must match exactly one schema in oneOf"
								};
								f === null ? f = [e] : f.push(e), p++;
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
									f === null ? f = [n] : f.push(n), p++;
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
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.length < 2) {
											let e = {
												instancePath: t + "/layers/" + r + "/transform/position",
												schemaPath: "#/$defs/layer/properties/transform/properties/position/minItems",
												keyword: "minItems",
												params: { limit: 2 },
												message: "must NOT have fewer than 2 items"
											};
											f === null ? f = [e] : f.push(e), p++;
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
													f === null ? f = [e] : f.push(e), p++;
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
													f === null ? f = [e] : f.push(e), p++;
												}
											} else {
												let e = {
													instancePath: t + "/layers/" + r + "/transform/position/" + i,
													schemaPath: "#/$defs/layer/properties/transform/properties/position/items/type",
													keyword: "type",
													params: { type: "number" },
													message: "must be number"
												};
												f === null ? f = [e] : f.push(e), p++;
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
										f === null ? f = [e] : f.push(e), p++;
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
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.length < 2) {
											let e = {
												instancePath: t + "/layers/" + r + "/transform/anchor",
												schemaPath: "#/$defs/layer/properties/transform/properties/anchor/minItems",
												keyword: "minItems",
												params: { limit: 2 },
												message: "must NOT have fewer than 2 items"
											};
											f === null ? f = [e] : f.push(e), p++;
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
													f === null ? f = [e] : f.push(e), p++;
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
													f === null ? f = [e] : f.push(e), p++;
												}
											} else {
												let e = {
													instancePath: t + "/layers/" + r + "/transform/anchor/" + i,
													schemaPath: "#/$defs/layer/properties/transform/properties/anchor/items/type",
													keyword: "type",
													params: { type: "number" },
													message: "must be number"
												};
												f === null ? f = [e] : f.push(e), p++;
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
										f === null ? f = [e] : f.push(e), p++;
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
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.length < 2) {
											let e = {
												instancePath: t + "/layers/" + r + "/transform/scale",
												schemaPath: "#/$defs/layer/properties/transform/properties/scale/minItems",
												keyword: "minItems",
												params: { limit: 2 },
												message: "must NOT have fewer than 2 items"
											};
											f === null ? f = [e] : f.push(e), p++;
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
													f === null ? f = [e] : f.push(e), p++;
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
													f === null ? f = [e] : f.push(e), p++;
												}
											} else {
												let e = {
													instancePath: t + "/layers/" + r + "/transform/scale/" + i,
													schemaPath: "#/$defs/layer/properties/transform/properties/scale/items/type",
													keyword: "type",
													params: { type: "number" },
													message: "must be number"
												};
												f === null ? f = [e] : f.push(e), p++;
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
										f === null ? f = [e] : f.push(e), p++;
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
											f === null ? f = [e] : f.push(e), p++;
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
											f === null ? f = [e] : f.push(e), p++;
										}
									} else {
										let e = {
											instancePath: t + "/layers/" + r + "/transform/rotation",
											schemaPath: "#/$defs/layer/properties/transform/properties/rotation/type",
											keyword: "type",
											params: { type: "number" },
											message: "must be number"
										};
										f === null ? f = [e] : f.push(e), p++;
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
											f === null ? f = [e] : f.push(e), p++;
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
											f === null ? f = [e] : f.push(e), p++;
										}
									} else {
										let e = {
											instancePath: t + "/layers/" + r + "/transform/z",
											schemaPath: "#/$defs/layer/properties/transform/properties/z/type",
											keyword: "type",
											params: { type: "number" },
											message: "must be number"
										};
										f === null ? f = [e] : f.push(e), p++;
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
								f === null ? f = [e] : f.push(e), p++;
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
									f === null ? f = [e] : f.push(e), p++;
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
									f === null ? f = [e] : f.push(e), p++;
								}
							} else {
								let e = {
									instancePath: t + "/layers/" + r + "/opacity",
									schemaPath: "#/$defs/layer/properties/opacity/type",
									keyword: "type",
									params: { type: "number" },
									message: "must be number"
								};
								f === null ? f = [e] : f.push(e), p++;
							}
						}
						if (e.blendMode !== void 0) {
							let n = e.blendMode;
							if (n !== "normal" && n !== "add" && n !== "multiply" && n !== "screen") {
								let e = {
									instancePath: t + "/layers/" + r + "/blendMode",
									schemaPath: "#/$defs/layer/properties/blendMode/enum",
									keyword: "enum",
									params: { allowedValues: a.properties.blendMode.enum },
									message: "must be equal to one of the allowed values"
								};
								f === null ? f = [e] : f.push(e), p++;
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
									f === null ? f = [e] : f.push(e), p++;
								}
								let e = n.length;
								for (let i = 0; i < e; i++) {
									let e = n[i], o = p, s = !1, c = null, l = p;
									if (e && typeof e == "object" && !Array.isArray(e)) {
										if (e.type === void 0) {
											let e = {
												instancePath: t + "/layers/" + r + "/behaviors/" + i,
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/0/required",
												keyword: "required",
												params: { missingProperty: "type" },
												message: "must have required property 'type'"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.strength === void 0) {
											let e = {
												instancePath: t + "/layers/" + r + "/behaviors/" + i,
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/0/required",
												keyword: "required",
												params: { missingProperty: "strength" },
												message: "must have required property 'strength'"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										for (let n in e) if (n !== "type" && n !== "strength") {
											let e = {
												instancePath: t + "/layers/" + r + "/behaviors/" + i,
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/0/additionalProperties",
												keyword: "additionalProperties",
												params: { additionalProperty: n },
												message: "must NOT have additional properties"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.type !== void 0 && e.type !== "parallax") {
											let e = {
												instancePath: t + "/layers/" + r + "/behaviors/" + i + "/type",
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/0/properties/type/const",
												keyword: "const",
												params: { allowedValue: "parallax" },
												message: "must be equal to constant"
											};
											f === null ? f = [e] : f.push(e), p++;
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
													f === null ? f = [e] : f.push(e), p++;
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
													f === null ? f = [e] : f.push(e), p++;
												}
											} else {
												let e = {
													instancePath: t + "/layers/" + r + "/behaviors/" + i + "/strength",
													schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/0/properties/strength/type",
													keyword: "type",
													params: { type: "number" },
													message: "must be number"
												};
												f === null ? f = [e] : f.push(e), p++;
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
										f === null ? f = [e] : f.push(e), p++;
									}
									var h = l === p;
									h && (s = !0, c = 0);
									let u = p;
									if (e && typeof e == "object" && !Array.isArray(e)) {
										if (e.type === void 0) {
											let e = {
												instancePath: t + "/layers/" + r + "/behaviors/" + i,
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/required",
												keyword: "required",
												params: { missingProperty: "type" },
												message: "must have required property 'type'"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.axis === void 0) {
											let e = {
												instancePath: t + "/layers/" + r + "/behaviors/" + i,
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/required",
												keyword: "required",
												params: { missingProperty: "axis" },
												message: "must have required property 'axis'"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.angleRange === void 0) {
											let e = {
												instancePath: t + "/layers/" + r + "/behaviors/" + i,
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/required",
												keyword: "required",
												params: { missingProperty: "angleRange" },
												message: "must have required property 'angleRange'"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.transition === void 0) {
											let e = {
												instancePath: t + "/layers/" + r + "/behaviors/" + i,
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/required",
												keyword: "required",
												params: { missingProperty: "transition" },
												message: "must have required property 'transition'"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										for (let n in e) if (n !== "type" && n !== "axis" && n !== "angleRange" && n !== "transition") {
											let e = {
												instancePath: t + "/layers/" + r + "/behaviors/" + i,
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/additionalProperties",
												keyword: "additionalProperties",
												params: { additionalProperty: n },
												message: "must NOT have additional properties"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.type !== void 0 && e.type !== "lenticular") {
											let e = {
												instancePath: t + "/layers/" + r + "/behaviors/" + i + "/type",
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/type/const",
												keyword: "const",
												params: { allowedValue: "lenticular" },
												message: "must be equal to constant"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.axis !== void 0) {
											let n = e.axis;
											if (n !== "yaw" && n !== "pitch") {
												let e = {
													instancePath: t + "/layers/" + r + "/behaviors/" + i + "/axis",
													schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/axis/enum",
													keyword: "enum",
													params: { allowedValues: a.properties.behaviors.items.oneOf[1].properties.axis.enum },
													message: "must be equal to one of the allowed values"
												};
												f === null ? f = [e] : f.push(e), p++;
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
													f === null ? f = [e] : f.push(e), p++;
												}
												if (n.length < 2) {
													let e = {
														instancePath: t + "/layers/" + r + "/behaviors/" + i + "/angleRange",
														schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/angleRange/minItems",
														keyword: "minItems",
														params: { limit: 2 },
														message: "must NOT have fewer than 2 items"
													};
													f === null ? f = [e] : f.push(e), p++;
												}
												let e = n.length;
												for (let a = 0; a < e; a++) {
													let e = n[a];
													if (typeof e == "number" && isFinite(e)) {
														if (e > 180 || isNaN(e)) {
															let e = {
																instancePath: t + "/layers/" + r + "/behaviors/" + i + "/angleRange/" + a,
																schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/angleRange/items/maximum",
																keyword: "maximum",
																params: {
																	comparison: "<=",
																	limit: 180
																},
																message: "must be <= 180"
															};
															f === null ? f = [e] : f.push(e), p++;
														}
														if (e < -180 || isNaN(e)) {
															let e = {
																instancePath: t + "/layers/" + r + "/behaviors/" + i + "/angleRange/" + a,
																schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/angleRange/items/minimum",
																keyword: "minimum",
																params: {
																	comparison: ">=",
																	limit: -180
																},
																message: "must be >= -180"
															};
															f === null ? f = [e] : f.push(e), p++;
														}
													} else {
														let e = {
															instancePath: t + "/layers/" + r + "/behaviors/" + i + "/angleRange/" + a,
															schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/angleRange/items/type",
															keyword: "type",
															params: { type: "number" },
															message: "must be number"
														};
														f === null ? f = [e] : f.push(e), p++;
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
												f === null ? f = [e] : f.push(e), p++;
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
													f === null ? f = [e] : f.push(e), p++;
												}
												for (let e in n) if (e !== "type" && e !== "widthDegrees" && e !== "lensDensity") {
													let n = {
														instancePath: t + "/layers/" + r + "/behaviors/" + i + "/transition",
														schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/transition/additionalProperties",
														keyword: "additionalProperties",
														params: { additionalProperty: e },
														message: "must NOT have additional properties"
													};
													f === null ? f = [n] : f.push(n), p++;
												}
												if (n.type !== void 0) {
													let e = n.type;
													if (e !== "flip" && e !== "crossfade" && e !== "stripe") {
														let e = {
															instancePath: t + "/layers/" + r + "/behaviors/" + i + "/transition/type",
															schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/transition/properties/type/enum",
															keyword: "enum",
															params: { allowedValues: a.properties.behaviors.items.oneOf[1].properties.transition.properties.type.enum },
															message: "must be equal to one of the allowed values"
														};
														f === null ? f = [e] : f.push(e), p++;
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
															f === null ? f = [e] : f.push(e), p++;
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
															f === null ? f = [e] : f.push(e), p++;
														}
													} else {
														let e = {
															instancePath: t + "/layers/" + r + "/behaviors/" + i + "/transition/widthDegrees",
															schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/transition/properties/widthDegrees/type",
															keyword: "type",
															params: { type: "number" },
															message: "must be number"
														};
														f === null ? f = [e] : f.push(e), p++;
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
															f === null ? f = [e] : f.push(e), p++;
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
															f === null ? f = [e] : f.push(e), p++;
														}
													} else {
														let e = {
															instancePath: t + "/layers/" + r + "/behaviors/" + i + "/transition/lensDensity",
															schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/transition/properties/lensDensity/type",
															keyword: "type",
															params: { type: "number" },
															message: "must be number"
														};
														f === null ? f = [e] : f.push(e), p++;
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
												f === null ? f = [e] : f.push(e), p++;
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
										f === null ? f = [e] : f.push(e), p++;
									}
									var h = u === p;
									if (h && s) s = !1, c = [c, 1];
									else {
										h && (s = !0, c = 1);
										let n = p;
										if (e && typeof e == "object" && !Array.isArray(e)) {
											if (e.type === void 0) {
												let e = {
													instancePath: t + "/layers/" + r + "/behaviors/" + i,
													schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/2/required",
													keyword: "required",
													params: { missingProperty: "type" },
													message: "must have required property 'type'"
												};
												f === null ? f = [e] : f.push(e), p++;
											}
											if (e.fps === void 0) {
												let e = {
													instancePath: t + "/layers/" + r + "/behaviors/" + i,
													schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/2/required",
													keyword: "required",
													params: { missingProperty: "fps" },
													message: "must have required property 'fps'"
												};
												f === null ? f = [e] : f.push(e), p++;
											}
											for (let n in e) if (n !== "type" && n !== "fps" && n !== "loop") {
												let e = {
													instancePath: t + "/layers/" + r + "/behaviors/" + i,
													schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/2/additionalProperties",
													keyword: "additionalProperties",
													params: { additionalProperty: n },
													message: "must NOT have additional properties"
												};
												f === null ? f = [e] : f.push(e), p++;
											}
											if (e.type !== void 0 && e.type !== "animation") {
												let e = {
													instancePath: t + "/layers/" + r + "/behaviors/" + i + "/type",
													schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/2/properties/type/const",
													keyword: "const",
													params: { allowedValue: "animation" },
													message: "must be equal to constant"
												};
												f === null ? f = [e] : f.push(e), p++;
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
														f === null ? f = [e] : f.push(e), p++;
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
														f === null ? f = [e] : f.push(e), p++;
													}
												} else {
													let e = {
														instancePath: t + "/layers/" + r + "/behaviors/" + i + "/fps",
														schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/2/properties/fps/type",
														keyword: "type",
														params: { type: "number" },
														message: "must be number"
													};
													f === null ? f = [e] : f.push(e), p++;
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
												f === null ? f = [e] : f.push(e), p++;
											}
										} else {
											let e = {
												instancePath: t + "/layers/" + r + "/behaviors/" + i,
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/2/type",
												keyword: "type",
												params: { type: "object" },
												message: "must be object"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										var h = n === p;
										h && s ? (s = !1, c = [c, 2]) : h && (s = !0, c = 2);
									}
									if (s) p = o, f !== null && (o ? f.length = o : f = null);
									else {
										let e = {
											instancePath: t + "/layers/" + r + "/behaviors/" + i,
											schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf",
											keyword: "oneOf",
											params: { passingSchemas: c },
											message: "must match exactly one schema in oneOf"
										};
										f === null ? f = [e] : f.push(e), p++;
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
								f === null ? f = [e] : f.push(e), p++;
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
									f === null ? f = [n] : f.push(n), p++;
								}
								if (n.holographicMask !== void 0) {
									let e = n.holographicMask;
									if (typeof e == "string") {
										if (o(e) > 240) {
											let e = {
												instancePath: t + "/layers/" + r + "/material/holographicMask",
												schemaPath: "#/$defs/layer/properties/material/properties/holographicMask/maxLength",
												keyword: "maxLength",
												params: { limit: 240 },
												message: "must NOT have more than 240 characters"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (!u.test(e)) {
											let e = {
												instancePath: t + "/layers/" + r + "/material/holographicMask",
												schemaPath: "#/$defs/layer/properties/material/properties/holographicMask/pattern",
												keyword: "pattern",
												params: { pattern: "^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$" },
												message: "must match pattern \"^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$\""
											};
											f === null ? f = [e] : f.push(e), p++;
										}
									} else {
										let e = {
											instancePath: t + "/layers/" + r + "/material/holographicMask",
											schemaPath: "#/$defs/layer/properties/material/properties/holographicMask/type",
											keyword: "type",
											params: { type: "string" },
											message: "must be string"
										};
										f === null ? f = [e] : f.push(e), p++;
									}
								}
								if (n.emissionMask !== void 0) {
									let e = n.emissionMask;
									if (typeof e == "string") {
										if (o(e) > 240) {
											let e = {
												instancePath: t + "/layers/" + r + "/material/emissionMask",
												schemaPath: "#/$defs/layer/properties/material/properties/emissionMask/maxLength",
												keyword: "maxLength",
												params: { limit: 240 },
												message: "must NOT have more than 240 characters"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (!u.test(e)) {
											let e = {
												instancePath: t + "/layers/" + r + "/material/emissionMask",
												schemaPath: "#/$defs/layer/properties/material/properties/emissionMask/pattern",
												keyword: "pattern",
												params: { pattern: "^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$" },
												message: "must match pattern \"^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$\""
											};
											f === null ? f = [e] : f.push(e), p++;
										}
									} else {
										let e = {
											instancePath: t + "/layers/" + r + "/material/emissionMask",
											schemaPath: "#/$defs/layer/properties/material/properties/emissionMask/type",
											keyword: "type",
											params: { type: "string" },
											message: "must be string"
										};
										f === null ? f = [e] : f.push(e), p++;
									}
								}
								if (n.holographicChannel !== void 0) {
									let e = n.holographicChannel;
									if (e !== "coverage" && e !== "alpha" && e !== "luminance") {
										let e = {
											instancePath: t + "/layers/" + r + "/material/holographicChannel",
											schemaPath: "#/$defs/layer/properties/material/properties/holographicChannel/enum",
											keyword: "enum",
											params: { allowedValues: a.properties.material.properties.holographicChannel.enum },
											message: "must be equal to one of the allowed values"
										};
										f === null ? f = [e] : f.push(e), p++;
									}
								}
								if (n.emissionChannel !== void 0) {
									let e = n.emissionChannel;
									if (e !== "coverage" && e !== "alpha" && e !== "luminance") {
										let e = {
											instancePath: t + "/layers/" + r + "/material/emissionChannel",
											schemaPath: "#/$defs/layer/properties/material/properties/emissionChannel/enum",
											keyword: "enum",
											params: { allowedValues: a.properties.material.properties.emissionChannel.enum },
											message: "must be equal to one of the allowed values"
										};
										f === null ? f = [e] : f.push(e), p++;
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
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.length < 1) {
											let e = {
												instancePath: t + "/layers/" + r + "/material/emissionFrames",
												schemaPath: "#/$defs/layer/properties/material/properties/emissionFrames/minItems",
												keyword: "minItems",
												params: { limit: 1 },
												message: "must NOT have fewer than 1 items"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										let n = e.length;
										for (let i = 0; i < n; i++) {
											let n = e[i];
											if (typeof n == "string") {
												if (o(n) > 240) {
													let e = {
														instancePath: t + "/layers/" + r + "/material/emissionFrames/" + i,
														schemaPath: "#/$defs/layer/properties/material/properties/emissionFrames/items/maxLength",
														keyword: "maxLength",
														params: { limit: 240 },
														message: "must NOT have more than 240 characters"
													};
													f === null ? f = [e] : f.push(e), p++;
												}
												if (!u.test(n)) {
													let e = {
														instancePath: t + "/layers/" + r + "/material/emissionFrames/" + i,
														schemaPath: "#/$defs/layer/properties/material/properties/emissionFrames/items/pattern",
														keyword: "pattern",
														params: { pattern: "^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$" },
														message: "must match pattern \"^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$\""
													};
													f === null ? f = [e] : f.push(e), p++;
												}
											} else {
												let e = {
													instancePath: t + "/layers/" + r + "/material/emissionFrames/" + i,
													schemaPath: "#/$defs/layer/properties/material/properties/emissionFrames/items/type",
													keyword: "type",
													params: { type: "string" },
													message: "must be string"
												};
												f === null ? f = [e] : f.push(e), p++;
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
										f === null ? f = [e] : f.push(e), p++;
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
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.length < 1) {
											let e = {
												instancePath: t + "/layers/" + r + "/material/holographicFrames",
												schemaPath: "#/$defs/layer/properties/material/properties/holographicFrames/minItems",
												keyword: "minItems",
												params: { limit: 1 },
												message: "must NOT have fewer than 1 items"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										let n = e.length;
										for (let i = 0; i < n; i++) {
											let n = e[i];
											if (typeof n == "string") {
												if (o(n) > 240) {
													let e = {
														instancePath: t + "/layers/" + r + "/material/holographicFrames/" + i,
														schemaPath: "#/$defs/layer/properties/material/properties/holographicFrames/items/maxLength",
														keyword: "maxLength",
														params: { limit: 240 },
														message: "must NOT have more than 240 characters"
													};
													f === null ? f = [e] : f.push(e), p++;
												}
												if (!u.test(n)) {
													let e = {
														instancePath: t + "/layers/" + r + "/material/holographicFrames/" + i,
														schemaPath: "#/$defs/layer/properties/material/properties/holographicFrames/items/pattern",
														keyword: "pattern",
														params: { pattern: "^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$" },
														message: "must match pattern \"^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$\""
													};
													f === null ? f = [e] : f.push(e), p++;
												}
											} else {
												let e = {
													instancePath: t + "/layers/" + r + "/material/holographicFrames/" + i,
													schemaPath: "#/$defs/layer/properties/material/properties/holographicFrames/items/type",
													keyword: "type",
													params: { type: "string" },
													message: "must be string"
												};
												f === null ? f = [e] : f.push(e), p++;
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
										f === null ? f = [e] : f.push(e), p++;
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
								f === null ? f = [e] : f.push(e), p++;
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
									f === null ? f = [e] : f.push(e), p++;
								}
								let e = n.length;
								for (let i = 0; i < e; i++) {
									let e = n[i], a = p, o = !1, s = null, c = p;
									if (e && typeof e == "object" && !Array.isArray(e)) {
										if (e.type === void 0) {
											let e = {
												instancePath: t + "/layers/" + r + "/effects/" + i,
												schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/required",
												keyword: "required",
												params: { missingProperty: "type" },
												message: "must have required property 'type'"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.intensity === void 0) {
											let e = {
												instancePath: t + "/layers/" + r + "/effects/" + i,
												schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/required",
												keyword: "required",
												params: { missingProperty: "intensity" },
												message: "must have required property 'intensity'"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										for (let n in e) if (n !== "type" && n !== "intensity" && n !== "foil" && n !== "glitter" && n !== "stars" && n !== "glare") {
											let e = {
												instancePath: t + "/layers/" + r + "/effects/" + i,
												schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/additionalProperties",
												keyword: "additionalProperties",
												params: { additionalProperty: n },
												message: "must NOT have additional properties"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.type !== void 0 && e.type !== "holographic") {
											let e = {
												instancePath: t + "/layers/" + r + "/effects/" + i + "/type",
												schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/properties/type/const",
												keyword: "const",
												params: { allowedValue: "holographic" },
												message: "must be equal to constant"
											};
											f === null ? f = [e] : f.push(e), p++;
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
													f === null ? f = [e] : f.push(e), p++;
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
													f === null ? f = [e] : f.push(e), p++;
												}
											} else {
												let e = {
													instancePath: t + "/layers/" + r + "/effects/" + i + "/intensity",
													schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/properties/intensity/type",
													keyword: "type",
													params: { type: "number" },
													message: "must be number"
												};
												f === null ? f = [e] : f.push(e), p++;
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
													f === null ? f = [e] : f.push(e), p++;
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
													f === null ? f = [e] : f.push(e), p++;
												}
											} else {
												let e = {
													instancePath: t + "/layers/" + r + "/effects/" + i + "/foil",
													schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/properties/foil/type",
													keyword: "type",
													params: { type: "number" },
													message: "must be number"
												};
												f === null ? f = [e] : f.push(e), p++;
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
													f === null ? f = [e] : f.push(e), p++;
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
													f === null ? f = [e] : f.push(e), p++;
												}
											} else {
												let e = {
													instancePath: t + "/layers/" + r + "/effects/" + i + "/glitter",
													schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/properties/glitter/type",
													keyword: "type",
													params: { type: "number" },
													message: "must be number"
												};
												f === null ? f = [e] : f.push(e), p++;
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
													f === null ? f = [e] : f.push(e), p++;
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
													f === null ? f = [e] : f.push(e), p++;
												}
											} else {
												let e = {
													instancePath: t + "/layers/" + r + "/effects/" + i + "/stars",
													schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/properties/stars/type",
													keyword: "type",
													params: { type: "number" },
													message: "must be number"
												};
												f === null ? f = [e] : f.push(e), p++;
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
													f === null ? f = [e] : f.push(e), p++;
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
													f === null ? f = [e] : f.push(e), p++;
												}
											} else {
												let e = {
													instancePath: t + "/layers/" + r + "/effects/" + i + "/glare",
													schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/properties/glare/type",
													keyword: "type",
													params: { type: "number" },
													message: "must be number"
												};
												f === null ? f = [e] : f.push(e), p++;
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
										f === null ? f = [e] : f.push(e), p++;
									}
									var g = c === p;
									g && (o = !0, s = 0);
									let l = p;
									if (e && typeof e == "object" && !Array.isArray(e)) {
										if (e.type === void 0) {
											let e = {
												instancePath: t + "/layers/" + r + "/effects/" + i,
												schemaPath: "#/$defs/layer/properties/effects/items/oneOf/1/required",
												keyword: "required",
												params: { missingProperty: "type" },
												message: "must have required property 'type'"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.intensity === void 0) {
											let e = {
												instancePath: t + "/layers/" + r + "/effects/" + i,
												schemaPath: "#/$defs/layer/properties/effects/items/oneOf/1/required",
												keyword: "required",
												params: { missingProperty: "intensity" },
												message: "must have required property 'intensity'"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										for (let n in e) if (n !== "type" && n !== "intensity") {
											let e = {
												instancePath: t + "/layers/" + r + "/effects/" + i,
												schemaPath: "#/$defs/layer/properties/effects/items/oneOf/1/additionalProperties",
												keyword: "additionalProperties",
												params: { additionalProperty: n },
												message: "must NOT have additional properties"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.type !== void 0 && e.type !== "contourGlow") {
											let e = {
												instancePath: t + "/layers/" + r + "/effects/" + i + "/type",
												schemaPath: "#/$defs/layer/properties/effects/items/oneOf/1/properties/type/const",
												keyword: "const",
												params: { allowedValue: "contourGlow" },
												message: "must be equal to constant"
											};
											f === null ? f = [e] : f.push(e), p++;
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
													f === null ? f = [e] : f.push(e), p++;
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
													f === null ? f = [e] : f.push(e), p++;
												}
											} else {
												let e = {
													instancePath: t + "/layers/" + r + "/effects/" + i + "/intensity",
													schemaPath: "#/$defs/layer/properties/effects/items/oneOf/1/properties/intensity/type",
													keyword: "type",
													params: { type: "number" },
													message: "must be number"
												};
												f === null ? f = [e] : f.push(e), p++;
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
										f === null ? f = [e] : f.push(e), p++;
									}
									var g = l === p;
									if (g && o) o = !1, s = [s, 1];
									else {
										g && (o = !0, s = 1);
										let n = p;
										if (e && typeof e == "object" && !Array.isArray(e)) {
											if (e.type === void 0) {
												let e = {
													instancePath: t + "/layers/" + r + "/effects/" + i,
													schemaPath: "#/$defs/layer/properties/effects/items/oneOf/2/required",
													keyword: "required",
													params: { missingProperty: "type" },
													message: "must have required property 'type'"
												};
												f === null ? f = [e] : f.push(e), p++;
											}
											if (e.intensity === void 0) {
												let e = {
													instancePath: t + "/layers/" + r + "/effects/" + i,
													schemaPath: "#/$defs/layer/properties/effects/items/oneOf/2/required",
													keyword: "required",
													params: { missingProperty: "intensity" },
													message: "must have required property 'intensity'"
												};
												f === null ? f = [e] : f.push(e), p++;
											}
											for (let n in e) if (n !== "type" && n !== "intensity" && n !== "softness") {
												let e = {
													instancePath: t + "/layers/" + r + "/effects/" + i,
													schemaPath: "#/$defs/layer/properties/effects/items/oneOf/2/additionalProperties",
													keyword: "additionalProperties",
													params: { additionalProperty: n },
													message: "must NOT have additional properties"
												};
												f === null ? f = [e] : f.push(e), p++;
											}
											if (e.type !== void 0 && e.type !== "shadow") {
												let e = {
													instancePath: t + "/layers/" + r + "/effects/" + i + "/type",
													schemaPath: "#/$defs/layer/properties/effects/items/oneOf/2/properties/type/const",
													keyword: "const",
													params: { allowedValue: "shadow" },
													message: "must be equal to constant"
												};
												f === null ? f = [e] : f.push(e), p++;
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
														f === null ? f = [e] : f.push(e), p++;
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
														f === null ? f = [e] : f.push(e), p++;
													}
												} else {
													let e = {
														instancePath: t + "/layers/" + r + "/effects/" + i + "/intensity",
														schemaPath: "#/$defs/layer/properties/effects/items/oneOf/2/properties/intensity/type",
														keyword: "type",
														params: { type: "number" },
														message: "must be number"
													};
													f === null ? f = [e] : f.push(e), p++;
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
														f === null ? f = [e] : f.push(e), p++;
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
														f === null ? f = [e] : f.push(e), p++;
													}
												} else {
													let e = {
														instancePath: t + "/layers/" + r + "/effects/" + i + "/softness",
														schemaPath: "#/$defs/layer/properties/effects/items/oneOf/2/properties/softness/type",
														keyword: "type",
														params: { type: "number" },
														message: "must be number"
													};
													f === null ? f = [e] : f.push(e), p++;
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
											f === null ? f = [e] : f.push(e), p++;
										}
										var g = n === p;
										g && o ? (o = !1, s = [s, 2]) : g && (o = !0, s = 2);
									}
									if (o) p = a, f !== null && (a ? f.length = a : f = null);
									else {
										let e = {
											instancePath: t + "/layers/" + r + "/effects/" + i,
											schemaPath: "#/$defs/layer/properties/effects/items/oneOf",
											keyword: "oneOf",
											params: { passingSchemas: s },
											message: "must match exactly one schema in oneOf"
										};
										f === null ? f = [e] : f.push(e), p++;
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
								f === null ? f = [e] : f.push(e), p++;
							}
						}
						if (e.overflow !== void 0) {
							let n = e.overflow;
							if (n !== "transparent" && n !== "clamp") {
								let e = {
									instancePath: t + "/layers/" + r + "/overflow",
									schemaPath: "#/$defs/layer/properties/overflow/enum",
									keyword: "enum",
									params: { allowedValues: a.properties.overflow.enum },
									message: "must be equal to one of the allowed values"
								};
								f === null ? f = [e] : f.push(e), p++;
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
							f === null ? f = [e] : f.push(e), p++;
						}
					} else {
						let e = {
							instancePath: t + "/layers/" + r,
							schemaPath: "#/$defs/layer/type",
							keyword: "type",
							params: { type: "object" },
							message: "must be object"
						};
						f === null ? f = [e] : f.push(e), p++;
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
				f === null ? f = [e] : f.push(e), p++;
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
					f === null ? f = [e] : f.push(e), p++;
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
							f === null ? f = [e] : f.push(e), p++;
						}
						if (e.intensity === void 0) {
							let e = {
								instancePath: t + "/postEffects/" + r,
								schemaPath: "#/properties/postEffects/items/required",
								keyword: "required",
								params: { missingProperty: "intensity" },
								message: "must have required property 'intensity'"
							};
							f === null ? f = [e] : f.push(e), p++;
						}
						for (let n in e) if (n !== "type" && n !== "intensity") {
							let e = {
								instancePath: t + "/postEffects/" + r,
								schemaPath: "#/properties/postEffects/items/additionalProperties",
								keyword: "additionalProperties",
								params: { additionalProperty: n },
								message: "must NOT have additional properties"
							};
							f === null ? f = [e] : f.push(e), p++;
						}
						if (e.type !== void 0 && e.type !== "bloom") {
							let e = {
								instancePath: t + "/postEffects/" + r + "/type",
								schemaPath: "#/properties/postEffects/items/properties/type/const",
								keyword: "const",
								params: { allowedValue: "bloom" },
								message: "must be equal to constant"
							};
							f === null ? f = [e] : f.push(e), p++;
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
									f === null ? f = [e] : f.push(e), p++;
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
									f === null ? f = [e] : f.push(e), p++;
								}
							} else {
								let e = {
									instancePath: t + "/postEffects/" + r + "/intensity",
									schemaPath: "#/properties/postEffects/items/properties/intensity/type",
									keyword: "type",
									params: { type: "number" },
									message: "must be number"
								};
								f === null ? f = [e] : f.push(e), p++;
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
						f === null ? f = [e] : f.push(e), p++;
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
				f === null ? f = [e] : f.push(e), p++;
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
					f === null ? f = [e] : f.push(e), p++;
				}
				for (let e in n) if (e !== "type" && e !== "cornerRadius" && e !== "maxRotation" && e !== "back") {
					let n = {
						instancePath: t + "/presentation",
						schemaPath: "#/properties/presentation/additionalProperties",
						keyword: "additionalProperties",
						params: { additionalProperty: e },
						message: "must NOT have additional properties"
					};
					f === null ? f = [n] : f.push(n), p++;
				}
				if (n.type !== void 0 && n.type !== "card") {
					let e = {
						instancePath: t + "/presentation/type",
						schemaPath: "#/properties/presentation/properties/type/const",
						keyword: "const",
						params: { allowedValue: "card" },
						message: "must be equal to constant"
					};
					f === null ? f = [e] : f.push(e), p++;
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
							f === null ? f = [e] : f.push(e), p++;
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
							f === null ? f = [e] : f.push(e), p++;
						}
					} else {
						let e = {
							instancePath: t + "/presentation/cornerRadius",
							schemaPath: "#/properties/presentation/properties/cornerRadius/type",
							keyword: "type",
							params: { type: "number" },
							message: "must be number"
						};
						f === null ? f = [e] : f.push(e), p++;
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
							f === null ? f = [e] : f.push(e), p++;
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
							f === null ? f = [e] : f.push(e), p++;
						}
					} else {
						let e = {
							instancePath: t + "/presentation/maxRotation",
							schemaPath: "#/properties/presentation/properties/maxRotation/type",
							keyword: "type",
							params: { type: "number" },
							message: "must be number"
						};
						f === null ? f = [e] : f.push(e), p++;
					}
				}
				if (n.back !== void 0) {
					let e = n.back;
					if (typeof e == "string") {
						if (o(e) > 240) {
							let e = {
								instancePath: t + "/presentation/back",
								schemaPath: "#/properties/presentation/properties/back/maxLength",
								keyword: "maxLength",
								params: { limit: 240 },
								message: "must NOT have more than 240 characters"
							};
							f === null ? f = [e] : f.push(e), p++;
						}
						if (!u.test(e)) {
							let e = {
								instancePath: t + "/presentation/back",
								schemaPath: "#/properties/presentation/properties/back/pattern",
								keyword: "pattern",
								params: { pattern: "^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$" },
								message: "must match pattern \"^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$\""
							};
							f === null ? f = [e] : f.push(e), p++;
						}
					} else {
						let e = {
							instancePath: t + "/presentation/back",
							schemaPath: "#/properties/presentation/properties/back/type",
							keyword: "type",
							params: { type: "string" },
							message: "must be string"
						};
						f === null ? f = [e] : f.push(e), p++;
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
				f === null ? f = [e] : f.push(e), p++;
			}
		}
		if (e.clipMask !== void 0) {
			let n = e.clipMask;
			if (typeof n == "string") {
				if (o(n) > 240) {
					let e = {
						instancePath: t + "/clipMask",
						schemaPath: "#/properties/clipMask/maxLength",
						keyword: "maxLength",
						params: { limit: 240 },
						message: "must NOT have more than 240 characters"
					};
					f === null ? f = [e] : f.push(e), p++;
				}
				if (!u.test(n)) {
					let e = {
						instancePath: t + "/clipMask",
						schemaPath: "#/properties/clipMask/pattern",
						keyword: "pattern",
						params: { pattern: "^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$" },
						message: "must match pattern \"^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$\""
					};
					f === null ? f = [e] : f.push(e), p++;
				}
			} else {
				let e = {
					instancePath: t + "/clipMask",
					schemaPath: "#/properties/clipMask/type",
					keyword: "type",
					params: { type: "string" },
					message: "must be string"
				};
				f === null ? f = [e] : f.push(e), p++;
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
					f === null ? f = [e] : f.push(e), p++;
				}
				for (let e in n) if (e !== "type" && e !== "distance" && e !== "framing") {
					let n = {
						instancePath: t + "/camera",
						schemaPath: "#/properties/camera/additionalProperties",
						keyword: "additionalProperties",
						params: { additionalProperty: e },
						message: "must NOT have additional properties"
					};
					f === null ? f = [n] : f.push(n), p++;
				}
				if (n.type !== void 0 && n.type !== "perspective") {
					let e = {
						instancePath: t + "/camera/type",
						schemaPath: "#/properties/camera/properties/type/const",
						keyword: "const",
						params: { allowedValue: "perspective" },
						message: "must be equal to constant"
					};
					f === null ? f = [e] : f.push(e), p++;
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
							f === null ? f = [e] : f.push(e), p++;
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
							f === null ? f = [e] : f.push(e), p++;
						}
					} else {
						let e = {
							instancePath: t + "/camera/distance",
							schemaPath: "#/properties/camera/properties/distance/type",
							keyword: "type",
							params: { type: "number" },
							message: "must be number"
						};
						f === null ? f = [e] : f.push(e), p++;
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
							f === null ? f = [e] : f.push(e), p++;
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
							f === null ? f = [e] : f.push(e), p++;
						}
					} else {
						let e = {
							instancePath: t + "/camera/framing",
							schemaPath: "#/properties/camera/properties/framing/type",
							keyword: "type",
							params: { type: "number" },
							message: "must be number"
						};
						f === null ? f = [e] : f.push(e), p++;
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
				f === null ? f = [e] : f.push(e), p++;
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
		f === null ? f = [e] : f.push(e), p++;
	}
	return d.errors = f, p === 0;
}
// sdk/src/scene.ts
function f(e) {
	if (!i(e)) throw Error("Invalid scene: " + JSON.stringify(i.errors));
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
function p(e) {
	return [.../* @__PURE__ */ new Set([
		...e.layers.flatMap((e) => [...e.source.type === "image" ? [e.source.path] : e.source.frames, ...m(e.material)]),
		...e.presentation?.back ? [e.presentation.back] : [],
		...e.clipMask ? [e.clipMask] : []
	])];
}
function m(e) {
	return [
		e?.holographicMask,
		e?.emissionMask,
		...e?.holographicFrames ?? [],
		...e?.emissionFrames ?? []
	].filter((e) => e !== void 0);
}
// sdk/src/behavior.ts
function h(e, t, n, r) {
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
function g(e, t, n) {
	let r = e.transform, i = r?.position?.[0] ?? t.canvas.width / 2, a = r?.position?.[1] ?? t.canvas.height / 2, o = 0, s = 0, c = 0, l = 0, u = e.source.type === "sequence" ? e.source.frames.length : 1;
	for (let r of e.behaviors ?? []) {
		if (r.type === "parallax" && (i += Math.sin(n.yaw % 360 * Math.PI / 180) * r.strength * t.canvas.width, a += Math.sin(n.pitch % 360 * Math.PI / 180) * r.strength * t.canvas.height), r.type === "animation") {
			let e = Math.max(0, n.time);
			o = r.loop === !1 ? Math.min(Math.floor(e * r.fps), u - 1) : Math.floor(e % (u / r.fps) * r.fps) % u, s = o;
		}
		if (r.type === "lenticular" && u > 1) {
			let [e, t] = r.angleRange, i = h(n[r.axis], e, t, u), a = i.currentFrame + i.progress;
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
function _(e, t) {
	let n = /* @__PURE__ */ new Float32Array(16);
	for (let r = 0; r < 4; r++) for (let i = 0; i < 4; i++) {
		let a = 0;
		for (let n = 0; n < 4; n++) a += e[n * 4 + i] * t[r * 4 + n];
		n[r * 4 + i] = a;
	}
	return n;
}
function v(e, t, n) {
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
		matrix: _([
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
		], _([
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
		], _(l, u))),
		front: o * c >= 0,
		view: [-s * o, a]
	};
}
function y(e) {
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
function b(e, t, n, r, i) {
	let a = Math.cos(n.rotation), o = Math.sin(n.rotation), s = t.canvas.width / 2, c = (c, l) => {
		let u = (c - n.anchor[0]) * r * n.scale[0], d = (l - n.anchor[1]) * i * n.scale[1], f = (n.x + a * u - o * d - s) / s, p = -(n.y + o * u + a * d - t.canvas.height / 2) / s, m = (n.z ?? 0) / s, h = e[0] * f + e[4] * p + e[8] * m + e[12], g = e[1] * f + e[5] * p + e[9] * m + e[13], _ = e[3] * f + e[7] * p + e[11] * m + e[15];
		return [
			(h + _) * .5,
			(g + _) * .5,
			_
		];
	}, l = c(0, 0), u = c(1, 0), d = c(0, 1);
	if (!(Math.max(l[2], u[2], d[2]) <= 0)) return y([
		...u.map((e, t) => e - l[t]),
		...d.map((e, t) => e - l[t]),
		...l
	]);
}
// sdk/src/shaders.ts
var x = "#version 300 es\nout vec2 uv;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);uv=p;gl_Position=vec4(p*2.-1.,0,1);}", S = "#version 300 es\nprecision highp float;in vec2 uv;layout(location=0) out vec4 color;layout(location=1) out vec4 emitted;\nuniform sampler2D image,nextImage,previous,holoMask,emissionMask,nextHoloMask,nextEmissionMask;uniform vec2 canvasSize,imageSize,position,anchor,scale,view;uniform float angle,opacity,holographic,contour,hasHoloMask,hasEmissionMask,frameMix,stripeDensity;uniform int blendMode;\nuniform mat3 screenToLayer;uniform float projected,clampOutside;\nuniform float foilStrength,glitterStrength,starsStrength,glareStrength;\nuniform sampler2D previousEmission;uniform float emissionEnabled;\nuniform int holoChannel,emissionChannel;\nuniform float shadowOpacity,shadowSoftness;\nfloat maskCoverage(vec4 mask,int channel){return channel==1?mask.a:channel==2?dot(mask.rgb,vec3(.2126,.7152,.0722))*mask.a:mask.r*mask.a;}\nuniform sampler2D aperture;uniform mat3 screenToCard;uniform float applyCardClip,hasAperture,cornerRadius,cardAspect;\nfloat cardCoverage(){vec3 card=screenToCard*vec3(uv,1);vec2 q=card.xy/card.z;vec2 e=abs((q-.5)*vec2(1.,cardAspect))-(vec2(.5,cardAspect*.5)-vec2(cornerRadius));float distance=length(max(e,0.))+min(max(e.x,e.y),0.)-cornerRadius;float aa=max(fwidth(distance),.000001);return hasAperture>.5?texture(aperture,q).a*step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.):1.-smoothstep(-aa*.5,aa*.5,distance);}\nvec3 linearize(vec3 c){return mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(vec3(.04045),c));}\nvec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(max(c,vec3(0)),vec3(1./2.4))-.055,step(vec3(.0031308),c));}\nvec4 texel(sampler2D source,ivec2 p){vec4 c=texelFetch(source,clamp(p,ivec2(0),ivec2(imageSize)-1),0);return vec4(linearize(c.rgb)*c.a,c.a);}\nvec4 sampleLinear(sampler2D source,vec2 q){vec2 p=q*imageSize-.5;ivec2 b=ivec2(floor(p));vec2 f=fract(p);return mix(mix(texel(source,b),texel(source,b+ivec2(1,0)),f.x),mix(texel(source,b+ivec2(0,1)),texel(source,b+ivec2(1,1)),f.x),f.y);}\nfloat sampleAlpha(vec2 q,float fm){return fm<=0.?texture(image,q).a:mix(texture(image,q).a,texture(nextImage,q).a,fm);}\nfloat alphaAt(vec2 p,float fm){return sampleAlpha(p,fm)*step(0.,p.x)*step(p.x,1.)*step(0.,p.y)*step(p.y,1.);}\nvec3 rainbow(float t){return .52+.48*cos(6.28318*(t+vec3(0.,.33,.67)));}\nfloat hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\n// Integrate the periodic lens coverage over a pixel footprint, including\n// both sides of the wrap. At subpixel frequency this converges to frameMix.\nfloat stripeIntegral(float x,float duty){return floor(x)*duty+min(fract(x),duty);}\nfloat stripeCoverage(float phase,float duty){float footprint=max(fwidth(phase),.00001);return clamp((stripeIntegral(phase+footprint*.5,duty)-stripeIntegral(phase-footprint*.5,duty))/footprint,0.,1.);}\nvoid main(){vec2 p=vec2(uv.x,1.-uv.y)*canvasSize-position;float c=cos(angle),s=sin(angle);p=mat2(c,-s,s,c)*p;vec2 q=p/(imageSize*scale)+anchor;if(projected>.5){vec3 local=screenToLayer*vec3(uv,1);q=local.xy/local.z;}vec2 lensUV=vec2(uv.x,1.-uv.y);if(projected>.5){vec3 lens=screenToCard*vec3(uv,1);lensUV=lens.xy/lens.z;}float lensPhase=lensUV.x*stripeDensity;float fm=frameMix<=0.?0.:frameMix>=1.?1.:stripeDensity>0.?stripeCoverage(lensPhase,frameMix):frameMix;vec4 src;\n if(shadowOpacity>=0.){vec2 r=shadowSoftness/imageSize;float a=(alphaAt(q,fm)*4.+alphaAt(q+vec2(r.x,0.),fm)*2.+alphaAt(q-vec2(r.x,0.),fm)*2.+alphaAt(q+vec2(0.,r.y),fm)*2.+alphaAt(q-vec2(0.,r.y),fm)*2.+alphaAt(q+r,fm)+alphaAt(q-r,fm)+alphaAt(q+vec2(r.x,-r.y),fm)+alphaAt(q+vec2(-r.x,r.y),fm))/16.;src=vec4(0.,0.,0.,a*shadowOpacity);}\n else{src=sampleLinear(image,q);if(fm>0.)src=mix(src,sampleLinear(nextImage,q),fm);}\n// Small cylindrical reflection on the shared card surface. Filter it out\n// when individual lenses are subpixel; keep both transition endpoints pure.\nif(stripeDensity>0.&&frameMix>0.&&frameMix<1.&&shadowOpacity<0.){float resolveLens=1.-smoothstep(.25,1.,fwidth(lensPhase));float highlight=pow(.5+.5*cos(6.2831853*lensPhase),8.)*.018*sin(3.14159265*frameMix)*resolveLens;src.rgb+=vec3(highlight)*src.a;}\nif(clampOutside<.5&&(any(lessThan(q,vec2(0)))||any(greaterThan(q,vec2(1)))))src=vec4(0);\n vec3 sourceEmission=vec3(0);float sourceLine=0.;\n if(applyCardClip>.5)src*=cardCoverage();\n if(src.a>0.&&(holographic>0.||contour>0.)){\n  vec2 optical=projected>.5?vec2(q.x,1.-q.y):q;\n  float phase=optical.x*.62+optical.y*.36+view.x*1.9+view.y*.8;\n  vec3 spectrum=rainbow(phase*2.2);\n  float bandPhase=optical.x*.65+optical.y*.4+view.x*1.9+view.y*.85;\n  float band=pow(max(0.,1.-abs(fract(bandPhase+.16)-.5)*2.),3.);\n  if(holographic>0.){\n   float coverage=1.;\n   if(hasHoloMask>.5){coverage=maskCoverage(texture(holoMask,q),holoChannel);if(fm>0.)coverage=mix(coverage,maskCoverage(texture(nextHoloMask,q),holoChannel),fm);}\n   // Reference optics modulate artwork in display color, before the\n   // independently composed linear HDR light. Do not tint linear texels.\n   vec3 base=srgb(src.rgb/max(src.a,.000001));\n   base=mix(base,base*(.64+spectrum*.7)+spectrum*.07,band*.48*holographic*coverage*foilStrength);\n   float micro=pow(hash(floor(optical*vec2(620.,868.))),28.);\n   vec2 cell=fract(optical*vec2(24.,34.))-.5;\n   float seed=hash(floor(optical*vec2(24.,34.)));\n   float star=pow(max(0.,1.-abs(cell.x)*18.),14.)*pow(max(0.,1.-abs(cell.y)*2.),6.)+pow(max(0.,1.-abs(cell.y)*18.),14.)*pow(max(0.,1.-abs(cell.x)*2.),6.);\n   base+=spectrum*(star*step(.965,seed)*starsStrength+micro*glitterStrength)*band*holographic*coverage;\n   float glare=pow(max(0.,1.-length((optical-vec2(.5+view.x,.6+view.y))*vec2(1.,.75))),5.);\n   base+=vec3(glare*glareStrength*holographic*coverage);\n   src.rgb=linearize(clamp(base,0.,1.))*src.a;\n  }\n  if(contour>0.){\n   float line;\n   if(hasEmissionMask>.5){line=maskCoverage(texture(emissionMask,q),emissionChannel);if(fm>0.)line=mix(line,maskCoverage(texture(nextEmissionMask,q),emissionChannel),fm);}\n   else{vec2 d=1./imageSize;line=max(0.,src.a-min(min(sampleAlpha(q+vec2(d.x,0),fm),sampleAlpha(q-vec2(d.x,0),fm)),min(sampleAlpha(q+vec2(0,d.y),fm),sampleAlpha(q-vec2(0,d.y),fm))));}\n   sourceLine=line*src.a;\n   sourceEmission=(spectrum*.85+vec3(.15))*sourceLine*contour*40.*smoothstep(.025,.42,band);\n  }\n }\n src*=opacity;vec4 dst=texture(previous,uv);vec3 cs=src.rgb/max(src.a,.000001),cd=dst.rgb/max(dst.a,.000001),blended=cs;if(blendMode==1)blended=cs+cd;if(blendMode==2)blended=cs*cd;if(blendMode==3)blended=cs+cd-cs*cd;\n color=vec4(src.rgb*(1.-dst.a)+dst.rgb*(1.-src.a)+blended*src.a*dst.a,src.a+dst.a*(1.-src.a));\n vec4 previousLight=emissionEnabled>.5?texture(previousEmission,uv):vec4(0);\n emitted=vec4(sourceEmission*opacity+previousLight.rgb*(1.-src.a),sourceLine*opacity+previousLight.a*(1.-src.a));}", C = "#version 300 es\nprecision highp float;in vec2 uv;out vec4 color;\nuniform sampler2D image,bloom,bloomWide,emissionTexture,aperture,backImage;\nuniform mat3 screenToCard;\nuniform float bloomIntensity,hdrEnabled,cameraEnabled,cardVisible,isBack,hasAperture,hasBack,cornerRadius,cardAspect,clipOnOutput;\nvec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(max(c,vec3(0)),vec3(1./2.4))-.055,step(vec3(.0031308),c));}\nvoid main(){\n float coverage=1.;\n if(cameraEnabled>.5){\n  if(cardVisible<.5){color=vec4(0);return;}\n  vec3 card=screenToCard*vec3(uv,1);vec2 q=card.xy/card.z;\n  vec2 e=abs((q-.5)*vec2(1.,cardAspect))-(vec2(.5,cardAspect*.5)-vec2(cornerRadius));\n  float distance=length(max(e,0.))+min(max(e.x,e.y),0.)-cornerRadius;\n  float aa=max(fwidth(distance),.000001);\n  coverage=1.-smoothstep(-aa*.5,aa*.5,distance);\n  if(hasAperture>.5)coverage=texture(aperture,q).a*step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.);\n  if(isBack>.5){vec4 back=hasBack>.5?texture(backImage,vec2(1.-q.x,q.y)):vec4(0);color=vec4(back.rgb*back.a,back.a)*coverage;return;}\n  if(clipOnOutput<.5)coverage=1.;\n }\n vec4 c=texture(image,uv);\n vec3 base=clamp(c.rgb/max(c.a,.000001),0.,1.);\n if(hdrEnabled>.5){\n  vec4 emission=texture(emissionTexture,uv);\n  vec3 halo=vec3(0);\n  if(bloomIntensity>0.)halo=(texture(bloom,uv).rgb*.55+texture(bloomWide,uv).rgb*.8)*emission.a*bloomIntensity*.85;\n  vec3 light=emission.rgb*.38+halo;\n  // Reference display mapping AFTER the independent HDR emission and both\n  // bloom scales. Base artwork stays unchanged wherever there is no light.\n  if(any(greaterThan(light,vec3(0))))base=1.-(1.-base)*exp(-max(light,vec3(0)));\n }\n color=vec4(srgb(base)*c.a,c.a)*coverage;\n}", w = "#version 300 es\nprecision highp float;in vec2 uv;out vec4 color;uniform sampler2D image;uniform vec2 stepSize;uniform float extract;\nvoid main(){vec3 c=vec3(0);float total=0.;for(int i=-4;i<=4;i++){float f=float(i),w=exp(-f*f/8.);vec3 v=texture(image,uv+stepSize*f).rgb;if(extract>.5)v=max(v-vec3(1.),vec3(0));c+=v*w;total+=w;}color=vec4(c/total,1.);}";
// sdk/src/renderer.ts
function T({ canvas: e, pixelRatio: t = 1, maxTextureBytes: n = 268435456 }) {
	e.dataset.irBuild = r;
	let i = e.getContext("webgl2", {
		alpha: !0,
		premultipliedAlpha: !0,
		antialias: !1,
		preserveDrawingBuffer: !0
	});
	if (!i) throw Error("WebGL2 unavailable");
	if (!Number.isFinite(t) || t <= 0) throw Error("Invalid pixelRatio");
	let a = !1, o = 0, s, c = /* @__PURE__ */ new Map(), l = [], u = [], d = !1, h = 0, _ = e.width, y = e.height, T = {
		yaw: 0,
		pitch: 0,
		time: 0
	}, E = [], D = [];
	function O() {
		if (a) throw Error("Renderer disposed");
		if (i.isContextLost()) throw Error("WebGL context lost: recreate renderer");
	}
	function k(e, t) {
		let n = i.createShader(e);
		if (E.push(n), i.shaderSource(n, t), i.compileShader(n), !i.getShaderParameter(n, i.COMPILE_STATUS)) throw Error(i.getShaderInfoLog(n) || "Shader error");
		return n;
	}
	function A(e) {
		let t = i.createProgram();
		if (D.push(t), i.attachShader(t, k(i.VERTEX_SHADER, x)), i.attachShader(t, k(i.FRAGMENT_SHADER, e)), i.linkProgram(t), !i.getProgramParameter(t, i.LINK_STATUS)) throw Error(i.getProgramInfoLog(t) || "Link error");
		return t;
	}
	let j, M, N;
	try {
		j = A(S), M = A(C), N = A(w);
	} catch (e) {
		throw E.forEach((e) => i.deleteShader(e)), D.forEach((e) => i.deleteProgram(e)), e;
	}
	let P = i.createVertexArray();
	i.bindVertexArray(P);
	function F() {
		let e = i.createTexture();
		if (!e) throw Error("Texture allocation failed");
		return i.bindTexture(i.TEXTURE_2D, e), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MIN_FILTER, i.LINEAR), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MAG_FILTER, i.LINEAR), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_S, i.CLAMP_TO_EDGE), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_T, i.CLAMP_TO_EDGE), e;
	}
	function I(e) {
		e.forEach((e) => {
			i.deleteFramebuffer(e.framebuffer), i.deleteTexture(e.texture), e.emission && i.deleteTexture(e.emission);
		});
	}
	function L(e, t, n) {
		return n ? e * t * 32 + 16 * (Math.max(1, Math.round(e / 2)) * Math.max(1, Math.round(t / 2)) + Math.max(1, Math.round(e / 4)) * Math.max(1, Math.round(t / 4))) : e * t * 8;
	}
	function R(r, a) {
		if (O(), ![r, a].every((e) => Number.isFinite(e) && e > 0)) throw Error("Invalid render size");
		let o = Math.max(1, Math.round(r * t)), s = Math.max(1, Math.round(a * t));
		if (o > i.getParameter(i.MAX_TEXTURE_SIZE) || s > i.getParameter(i.MAX_TEXTURE_SIZE) || L(o, s, d) + h > n) throw Error("Render size exceeds texture budget");
		if (e.width === o && e.height === s && l.length) return;
		let c = [];
		try {
			for (let e = 0; e < 2; e++) {
				let e = F(), t = i.createFramebuffer();
				if (!t) throw i.deleteTexture(e), Error("Framebuffer allocation failed");
				let n = {
					texture: e,
					framebuffer: t,
					width: o,
					height: s
				};
				if (c.push(n), i.texImage2D(i.TEXTURE_2D, 0, d ? i.RGBA16F : i.SRGB8_ALPHA8, o, s, 0, i.RGBA, d ? i.HALF_FLOAT : i.UNSIGNED_BYTE, null), i.bindFramebuffer(i.FRAMEBUFFER, t), i.framebufferTexture2D(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, e, 0), d && (n.emission = F(), i.texImage2D(i.TEXTURE_2D, 0, i.RGBA16F, o, s, 0, i.RGBA, i.HALF_FLOAT, null), i.framebufferTexture2D(i.FRAMEBUFFER, i.COLOR_ATTACHMENT1, i.TEXTURE_2D, n.emission, 0)), i.drawBuffers(d ? [i.COLOR_ATTACHMENT0, i.COLOR_ATTACHMENT1] : [i.COLOR_ATTACHMENT0]), i.checkFramebufferStatus(i.FRAMEBUFFER) !== i.FRAMEBUFFER_COMPLETE) throw Error("Framebuffer unavailable");
			}
		} catch (e) {
			throw I(c), e;
		}
		I(l), I(u), u = [], l = c, e.width = o, e.height = s, _ = r, y = a, i.bindFramebuffer(i.FRAMEBUFFER, null);
	}
	function z(e, t) {
		return i.getUniformLocation(e, t);
	}
	function B(e, t = 0) {
		i.activeTexture(i.TEXTURE0 + t), i.bindTexture(i.TEXTURE_2D, e);
	}
	return {
		async loadScene(t, r) {
			O(), f(t);
			let a = structuredClone(t), g = !!a.postEffects?.some((e) => e.intensity > 0) || a.layers.some((e) => e.effects?.some((e) => e.type === "contourGlow" && e.intensity > 0));
			if (g && !i.getExtension("EXT_color_buffer_float")) throw Error("HDR/Bloom requires EXT_color_buffer_float");
			let _ = ++o, v = /* @__PURE__ */ new Map(), y = 0;
			try {
				for (let t of p(a)) {
					let a;
					try {
						a = await r(t);
					} catch (e) {
						throw Error("Asset " + t + ": " + String(e));
					}
					if (O(), _ !== o) throw Error("Scene load superseded");
					if (a.size > 67108864) throw Error("Asset too large: " + t);
					let s = URL.createObjectURL(a), c = new Image();
					try {
						if (c.src = s, await c.decode(), O(), _ !== o) throw Error("Scene load superseded");
						if (c.width > i.getParameter(i.MAX_TEXTURE_SIZE) || c.height > i.getParameter(i.MAX_TEXTURE_SIZE)) throw Error("Texture too large: " + t);
						if (y += c.width * c.height * 4, y + L(e.width, e.height, g) > n) throw Error("Texture memory budget exceeded");
						let r = F();
						v.set(t, {
							texture: r,
							width: c.width,
							height: c.height
						}), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, !1), i.texImage2D(i.TEXTURE_2D, 0, i.RGBA8, i.RGBA, i.UNSIGNED_BYTE, c);
					} catch (e) {
						throw Error("Asset " + t + ": " + String(e));
					} finally {
						URL.revokeObjectURL(s);
					}
				}
				for (let e of a.layers) {
					let t = e.source.type === "image" ? e.source.path : e.source.frames[0], n = v.get(t);
					for (let t of m(e.material)) {
						let r = v.get(t);
						if (r.width !== n.width || r.height !== n.height) throw Error("Material dimensions mismatch: " + e.id);
					}
					if (e.source.type === "sequence") {
						let t = v.get(e.source.frames[0]);
						for (let n of [
							...e.source.frames,
							...e.material?.emissionFrames ?? [],
							...e.material?.holographicFrames ?? []
						]) {
							let r = v.get(n);
							if (r.width !== t.width || r.height !== t.height) throw Error("Sequence dimensions mismatch: " + e.id);
						}
					}
				}
				c.forEach((e) => i.deleteTexture(e.texture)), c = v, s = a, h = y, d !== g && (I(l), l = [], I(u), u = [], d = g);
			} catch (e) {
				throw v.forEach((e) => i.deleteTexture(e.texture)), e;
			}
		},
		setInput(e) {
			O();
			for (let t of [
				"yaw",
				"pitch",
				"time"
			]) if (e[t] !== void 0 && !Number.isFinite(e[t])) throw Error("Invalid input: " + t);
			if (e.pointer && ![e.pointer.x, e.pointer.y].every(Number.isFinite)) throw Error("Invalid pointer");
			T = {
				...T,
				...e
			};
		},
		resize: R,
		render() {
			if (O(), !s) throw Error("No scene loaded");
			l.length || R(_, y), i.bindVertexArray(P), i.disable(i.BLEND), i.viewport(0, 0, e.width, e.height), i.bindFramebuffer(i.FRAMEBUFFER, l[0].framebuffer);
			let t = s.canvas.background ?? "#00000000", n = [
				0,
				2,
				4,
				6
			].map((e, n) => n === 3 && t.length === 7 ? 1 : parseInt(t.slice(e + 1, e + 3), 16) / 255), r = (e) => e <= .04045 ? e / 12.92 : ((e + .055) / 1.055) ** 2.4;
			i.clearColor(r(n[0]) * n[3], r(n[1]) * n[3], r(n[2]) * n[3], n[3]), i.clear(i.COLOR_BUFFER_BIT), d && i.clearBufferfv(i.COLOR, 1, new Float32Array([
				0,
				0,
				0,
				0
			]));
			let a = s.camera ? v(s, T, e.width / e.height) : void 0, o = a ? b(a.matrix, s, {
				x: s.canvas.width / 2,
				y: s.canvas.height / 2,
				rotation: 0,
				anchor: [.5, .5],
				scale: [1, 1]
			}, s.canvas.width, s.canvas.height) : void 0, f = !!a && s.layers.some((e) => e.clipToCard === !1), p = 0;
			i.useProgram(j), i.uniform1i(z(j, "aperture"), 7), B(s.clipMask ? c.get(s.clipMask).texture : c.values().next().value.texture, 7), o && i.uniformMatrix3fv(z(j, "screenToCard"), !1, o), i.uniform1f(z(j, "hasAperture"), +!!s.clipMask), i.uniform1f(z(j, "cornerRadius"), (s.presentation?.cornerRadius ?? 0) / s.canvas.width), i.uniform1f(z(j, "cardAspect"), s.canvas.height / s.canvas.width), i.uniform1i(z(j, "image"), 0), i.uniform1i(z(j, "previous"), 1), i.uniform1i(z(j, "previousEmission"), 8), i.uniform1f(z(j, "emissionEnabled"), +!!d), i.uniform2f(z(j, "canvasSize"), s.canvas.width, s.canvas.height);
			for (let e of s.layers) {
				if (a && !a.front) continue;
				let t = e.effects?.find((e) => e.type === "shadow");
				if (t?.intensity === 0) continue;
				i.uniform1f(z(j, "shadowOpacity"), t?.intensity ?? -1), i.uniform1f(z(j, "shadowSoftness"), t?.softness ?? 2), i.uniform1f(z(j, "applyCardClip"), f && e.clipToCard !== !1 ? 1 : 0);
				let n = g(e, s, T), r = e.source.type === "image" ? [e.source.path] : e.source.frames, o = c.get(r[n.frameIndex]), u = c.get(r[n.nextFrame]), d = a ? b(a.matrix, s, {
					...n,
					z: e.transform?.z
				}, o.width, o.height) : void 0;
				if (a && !d) continue;
				i.uniform1f(z(j, "projected"), +!!a), d && i.uniformMatrix3fv(z(j, "screenToLayer"), !1, d), i.uniform1f(z(j, "clampOutside"), +(e.overflow === "clamp"));
				let m = e.material ?? {};
				i.uniform1i(z(j, "holoChannel"), [
					"coverage",
					"alpha",
					"luminance"
				].indexOf(m.holographicChannel ?? "coverage")), i.uniform1i(z(j, "emissionChannel"), [
					"coverage",
					"alpha",
					"luminance"
				].indexOf(m.emissionChannel ?? "coverage"));
				let h = m.holographicFrames?.[n.frameIndex] ?? m.holographicMask, _ = m.emissionFrames?.[n.frameIndex] ?? m.emissionMask, v = h ? c.get(h) : o, y = _ ? c.get(_) : o, x = m.holographicFrames?.[n.nextFrame] ?? m.holographicMask, S = m.emissionFrames?.[n.nextFrame] ?? m.emissionMask;
				B(u.texture, 4), B(x ? c.get(x).texture : u.texture, 5), B(S ? c.get(S).texture : u.texture, 6), i.uniform1i(z(j, "nextImage"), 4), i.uniform1i(z(j, "nextHoloMask"), 5), i.uniform1i(z(j, "nextEmissionMask"), 6), i.uniform1f(z(j, "frameMix"), n.mix), i.uniform1f(z(j, "stripeDensity"), n.stripeDensity), B(v.texture, 2), B(y.texture, 3), i.uniform1i(z(j, "holoMask"), 2), i.uniform1i(z(j, "emissionMask"), 3), i.uniform1f(z(j, "hasHoloMask"), +!!h), i.uniform1f(z(j, "hasEmissionMask"), +!!_);
				let C = e.effects?.find((e) => e.type === "holographic");
				i.uniform1f(z(j, "foilStrength"), C?.foil ?? 1), i.uniform1f(z(j, "glitterStrength"), C?.glitter ?? .12), i.uniform1f(z(j, "starsStrength"), C?.stars ?? .65), i.uniform1f(z(j, "glareStrength"), C?.glare ?? .12), i.uniform1f(z(j, "holographic"), C?.intensity ?? 0), i.uniform1f(z(j, "contour"), e.effects?.find((e) => e.type === "contourGlow")?.intensity ?? 0), i.uniform2f(z(j, "view"), a?.view[0] ?? Math.sin(T.yaw % 360 * Math.PI / 180) * .65, a?.view[1] ?? Math.sin(T.pitch % 360 * Math.PI / 180) * .65), i.uniform1i(z(j, "blendMode"), [
					"normal",
					"add",
					"multiply",
					"screen"
				].indexOf(e.blendMode ?? "normal")), B(o.texture), B(l[p].texture, 1), B(l[p].emission ?? o.texture, 8);
				let w = 1 - p;
				i.bindFramebuffer(i.FRAMEBUFFER, l[w].framebuffer), i.uniform2f(z(j, "imageSize"), o.width, o.height), i.uniform2f(z(j, "position"), n.x, n.y), i.uniform2fv(z(j, "anchor"), n.anchor), i.uniform2fv(z(j, "scale"), n.scale), i.uniform1f(z(j, "angle"), n.rotation), i.uniform1f(z(j, "opacity"), n.opacity), i.drawArrays(i.TRIANGLES, 0, 3), p = w;
			}
			let m = a && !a.front ? 0 : s.postEffects?.[0]?.intensity ?? 0;
			if (m > 0) {
				if (!u.length) try {
					for (let t = 0; t < 4; t++) {
						let n = F(), r = i.createFramebuffer();
						if (!r) throw i.deleteTexture(n), Error("Bloom framebuffer allocation failed");
						let a = t < 2 ? 2 : 4, o = Math.max(1, Math.round(e.width / a)), s = Math.max(1, Math.round(e.height / a)), c = {
							texture: n,
							framebuffer: r,
							width: o,
							height: s
						};
						if (u.push(c), i.texImage2D(i.TEXTURE_2D, 0, i.RGBA16F, o, s, 0, i.RGBA, i.HALF_FLOAT, null), i.bindFramebuffer(i.FRAMEBUFFER, r), i.framebufferTexture2D(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, n, 0), i.checkFramebufferStatus(i.FRAMEBUFFER) !== i.FRAMEBUFFER_COMPLETE) throw Error("Bloom framebuffer unavailable");
					}
				} catch (e) {
					throw I(u), u = [], e;
				}
				i.useProgram(N), i.uniform1i(z(N, "image"), 0);
				for (let e = 0; e < 4; e++) {
					let t = u[e];
					i.bindFramebuffer(i.FRAMEBUFFER, t.framebuffer), i.viewport(0, 0, t.width, t.height), B(e === 0 ? l[p].emission : u[e - 1].texture), i.uniform2f(z(N, "stepSize"), e === 0 ? 1.2 / u[0].width : e === 2 ? 5 / u[1].width : 0, e === 1 ? 1.2 / u[0].height : e === 3 ? 2.5 / u[2].height : 0), i.uniform1f(z(N, "extract"), +(e === 0)), i.drawArrays(i.TRIANGLES, 0, 3);
				}
			}
			i.bindFramebuffer(i.FRAMEBUFFER, null), i.viewport(0, 0, e.width, e.height), i.useProgram(M), B(l[p].texture), B(m > 0 ? u[1].texture : l[p].texture, 1), i.uniform1i(z(M, "bloom"), 1), i.uniform1f(z(M, "bloomIntensity"), m), i.uniform1i(z(M, "image"), 0), B(d ? l[p].emission : l[p].texture, 4), B(m > 0 ? u[3].texture : l[p].texture, 5), i.uniform1i(z(M, "emissionTexture"), 4), i.uniform1i(z(M, "bloomWide"), 5), i.uniform1f(z(M, "hdrEnabled"), +!!d), i.uniform1f(z(M, "cameraEnabled"), +!!a), i.uniform1f(z(M, "clipOnOutput"), +!f), i.uniform1f(z(M, "cardVisible"), +!!o), i.uniform1f(z(M, "isBack"), a && !a.front ? 1 : 0), o && i.uniformMatrix3fv(z(M, "screenToCard"), !1, o), B(s.clipMask ? c.get(s.clipMask).texture : l[p].texture, 2), i.uniform1i(z(M, "aperture"), 2), i.uniform1f(z(M, "hasAperture"), +!!s.clipMask);
			let h = s.presentation?.back;
			B(h ? c.get(h).texture : l[p].texture, 3), i.uniform1i(z(M, "backImage"), 3), i.uniform1f(z(M, "hasBack"), +!!h), i.uniform1f(z(M, "cornerRadius"), (s.presentation?.cornerRadius ?? 0) / s.canvas.width), i.uniform1f(z(M, "cardAspect"), s.canvas.height / s.canvas.width), i.drawArrays(i.TRIANGLES, 0, 3);
		},
		dispose() {
			a || (a = !0, o++, c.forEach((e) => i.deleteTexture(e.texture)), c.clear(), I(l), I(u), l = [], u = [], E.forEach((e) => i.deleteShader(e)), D.forEach((e) => i.deleteProgram(e)), i.deleteVertexArray(P), s = void 0);
		}
	};
}
function E(e, t, n, r = !1) {
	if (r) return t;
	let i = 1 - .885 ** (Math.max(0, n) / (1e3 / 60)), a = e + (t - e) * i;
	return Math.abs(t - a) < .015 ? t : a;
}
// frontend/viewer/mount.ts
async function D(e, t, n, r = {}) {
	let i = document.createElement("canvas");
	i.style.cssText = "width:100%;height:100%;object-fit:contain;touch-action:none;display:block", i.tabIndex = -1;
	let a = t.presentation, o = !!a?.back, s = o ? "Interactive card. Drag to rotate; arrows adjust; Enter flips." : "Interactive scene. Move or drag; arrows adjust.";
	i.setAttribute("aria-label", s);
	let c = document.createElement("div"), l = document.createElement("div"), u = document.createElement("div");
	c.style.cssText = "width:100%;height:100%;display:grid;place-items:center", l.style.cssText = "position:relative;transform-style:preserve-3d;touch-action:none;user-select:none;cursor:grab", l.tabIndex = 0, l.setAttribute("role", o ? "button" : "group"), l.setAttribute("aria-label", s), u.style.cssText = "position:absolute;inset:0;backface-visibility:hidden;overflow:hidden;border-radius:inherit", t.camera && (u.style.overflow = "visible"), a && (u.style.filter = "drop-shadow(0 18px 30px #000a)"), u.append(i), l.append(u), c.append(l);
	let d, f, p = document.createElement("div"), m = document.createElement("button"), h = document.createElement("button"), _ = document.createElement("div");
	p.style.cssText = "position:absolute;bottom:6px;left:6px;display:flex;gap:6px;z-index:2;font:12px system-ui", m.textContent = "启用倾斜", m.dataset.action = "motion", m.setAttribute("aria-pressed", "false"), h.textContent = "回正", h.dataset.action = "recenter", p.append(m, h), _.hidden = !0, _.setAttribute("role", "alert"), _.style.cssText = "position:absolute;inset:20px 12px auto;text-align:center;background:#222d;padding:12px;z-index:3;font:13px system-ui", e.style.position = "relative", e.replaceChildren(c, p, _);
	let v = T({
		canvas: i,
		pixelRatio: r.pixelRatio ?? Math.min(devicePixelRatio || 1, 2),
		maxTextureBytes: r.maxTextureBytes ?? 536870912
	}), y = new AbortController(), b = y.signal, x = matchMedia("(prefers-reduced-motion: reduce)"), S = a?.maxRotation ?? 30, C = (e, t = S) => Math.max(-t, Math.min(t, e)), w = a ? -Math.min(20, S) : 0, D = a ? Math.min(10, S) : 0, O = t.layers.filter((e) => e.source.type === "sequence" && e.source.frames.length > 1 && e.behaviors?.some((e) => e.type === "animation")), k = {
		yaw: w,
		pitch: D,
		targetYaw: w,
		targetPitch: D,
		base: 0,
		pointer: null,
		startX: 0,
		startY: 0,
		px: 0,
		py: 0,
		moved: !1
	}, A = 0, j = 0, M = 0, N = !1, P = !1, F = !0, I = NaN, L = NaN, R = "", z = 0, B = 0, V = !1, H = !1, U, W, G = () => {
		U !== void 0 && window.clearTimeout(U), U = void 0;
	}, K = () => {
		cancelAnimationFrame(A), A = 0, j = 0;
	}, q = () => {
		P || (P = !0, V = !1, G(), K(), y.abort(), ae.disconnect(), v.dispose(), r.signal?.removeEventListener("abort", q), d && URL.revokeObjectURL(d));
	}, J = (e) => {
		q(), m.disabled = h.disabled = !0, i.removeAttribute("data-ready"), _.textContent = "预览渲染失败：" + String(e), _.hidden = !1;
	}, Y = () => Math.max(0, (performance.now() - M) / 1e3), X = () => Math.cos(k.yaw * Math.PI / 180) * Math.cos(k.pitch * Math.PI / 180) > .001, Z = (e) => O.map((n) => g(n, t, {
		yaw: k.yaw,
		pitch: k.pitch,
		time: e
	}).frameIndex).join(":"), ee = (e) => X() && O.some((t) => t.behaviors?.some((n) => n.type === "animation" && (n.loop !== !1 || t.source.type === "sequence" && e * n.fps < t.source.frames.length - 1))), te = (e) => {
		v.setInput({
			yaw: k.yaw,
			pitch: k.pitch,
			time: e
		}), a && !t.camera && (l.style.transform = `rotateX(${-k.pitch}deg) rotateY(${k.yaw}deg)`, u.style.visibility = X() ? "visible" : "hidden", f && (f.style.visibility = X() ? "hidden" : "visible")), (!a || t.camera || X()) && v.render(), I = k.yaw, L = k.pitch, R = Z(e), F = !1;
	}, Q = () => {
		!P && N && !document.hidden && !A && (A = requestAnimationFrame(ne));
	};
	function ne(e) {
		if (A = 0, P || document.hidden) return;
		let t = j ? Math.min(100, Math.max(0, e - j)) : 1e3 / 60;
		j = e;
		let n = x.matches && !V;
		k.yaw = E(k.yaw, k.targetYaw, t, n), k.pitch = E(k.pitch, k.targetPitch, t, n);
		let r = Y();
		if (F || Math.abs(k.yaw - I) > 1e-6 || Math.abs(k.pitch - L) > 1e-6 || Z(r) !== R) try {
			te(r);
		} catch (e) {
			J(e);
			return;
		}
		k.yaw !== k.targetYaw || k.pitch !== k.targetPitch || ee(r) ? Q() : j = 0;
	}
	let $ = (e, t) => {
		(k.targetYaw !== e || k.targetPitch !== t) && (k.targetYaw = e, k.targetPitch = t, Q());
	}, re = () => {
		o && (k.base += 180, W = void 0, $(k.base, 0), l.focus({ preventScroll: !0 }));
	}, ie = () => {
		if (P || !N) return;
		let n = t.canvas.width / t.canvas.height, r = Math.min(Math.max(1, e.clientWidth), Math.max(1, e.clientHeight) * n), i = r / n;
		(r !== z || i !== B) && (z = r, B = i, l.style.width = r + "px", l.style.height = i + "px", l.style.borderRadius = (a?.cornerRadius ?? 0) * r / t.canvas.width + "px", c.style.perspective = t.camera ? "none" : `${3 * r}px`, v.resize(r, i), te(Y()), Q());
	}, ae = new ResizeObserver(() => {
		try {
			ie();
		} catch (e) {
			J(e);
		}
	});
	r.signal?.addEventListener("abort", q, { once: !0 });
	try {
		if (r.signal?.aborted || (await v.loadScene(t, n), P)) throw new DOMException("Preview aborted", "AbortError");
		if (a?.back && !t.camera) {
			let e = await n(a.back);
			if (P) throw new DOMException("Preview aborted", "AbortError");
			d = URL.createObjectURL(e), f = new Image(), f.src = d, await f.decode(), f.alt = "Card back", f.draggable = !1, f.style.cssText = "position:absolute;inset:0;width:100%;height:100%;object-fit:fill;backface-visibility:hidden;transform:rotateY(180deg);border-radius:inherit;filter:drop-shadow(0 18px 30px #000a)", l.append(f);
		}
		if (P) throw new DOMException("Preview aborted", "AbortError");
		N = !0, M = performance.now(), ie(), ae.observe(e), l.addEventListener("pointerdown", (e) => {
			k.pointer !== null || e.pointerType === "mouse" && e.button !== 0 || (k.pointer = e.pointerId, k.startX = k.px = e.clientX, k.startY = k.py = e.clientY, k.moved = !1, l.style.cursor = "grabbing", l.focus({ preventScroll: !0 }), l.setPointerCapture(e.pointerId));
		}, { signal: b }), l.addEventListener("pointermove", (e) => {
			if (k.pointer === e.pointerId) {
				Math.hypot(e.clientX - k.startX, e.clientY - k.startY) > 5 && (k.moved = !0);
				let t = k.targetYaw + (e.clientX - k.px) * .62;
				$(o ? t : C(t), C(k.targetPitch + (e.clientY - k.py) * .3, Math.min(S, 50))), k.px = e.clientX, k.py = e.clientY;
			} else if (k.pointer === null && !V && e.pointerType === "mouse") {
				let t = c.getBoundingClientRect(), n = C((e.clientX - t.left - t.width / 2) / (Math.max(1, z) / 2), 1), r = C((e.clientY - t.top - t.height / 2) / (Math.max(1, B) / 2), 1);
				$(k.base + n * Math.min(S, 32), r * Math.min(S, 26));
			}
		}, { signal: b });
		let s = () => {
			k.pointer = null, k.base = o ? Math.round(k.targetYaw / 180) * 180 : 0, W = void 0, l.style.cursor = "grab";
		};
		l.addEventListener("pointerup", (e) => {
			if (k.pointer !== e.pointerId) return;
			let t = k.moved;
			s(), l.hasPointerCapture(e.pointerId) && l.releasePointerCapture(e.pointerId), t || re();
		}, { signal: b }), l.addEventListener("pointercancel", (e) => {
			k.pointer === e.pointerId && s();
		}, { signal: b }), l.addEventListener("lostpointercapture", () => {
			k.pointer !== null && s();
		}, { signal: b }), l.addEventListener("pointerleave", (e) => {
			e.pointerType === "mouse" && k.pointer === null && !V && $(k.base + w, D);
		}, { signal: b }), l.addEventListener("keydown", (e) => {
			if ((e.key === "Enter" || e.key === " ") && o && (e.preventDefault(), re()), e.key.startsWith("Arrow")) {
				e.preventDefault();
				let t = k.targetYaw + (e.key === "ArrowLeft" ? -8 : e.key === "ArrowRight" ? 8 : 0);
				$(o ? t : C(t), C(k.targetPitch + (e.key === "ArrowUp" ? -8 : e.key === "ArrowDown" ? 8 : 0), Math.min(S, 45))), W = void 0;
			}
		}, { signal: b }), h.addEventListener("click", () => {
			W = void 0, $(k.base, 0);
		}, { signal: b });
		let u = () => {
			G(), U = window.setTimeout(() => {
				!P && V && !H && (V = !1, m.setAttribute("aria-pressed", "false"), m.textContent = "未收到倾斜数据，可拖动");
			}, 6e3);
		};
		return window.addEventListener("deviceorientation", (e) => {
			if (!V || document.hidden || k.pointer !== null || e.beta === null || e.gamma === null || !Number.isFinite(e.beta) || !Number.isFinite(e.gamma)) return;
			W ??= {
				beta: e.beta,
				gamma: e.gamma,
				yaw: k.targetYaw - k.base,
				pitch: k.targetPitch
			};
			let t = (e) => ((e + 180) % 360 + 360) % 360 - 180, n = t(e.beta - W.beta), r = t(e.gamma - W.gamma), i = (screen.orientation?.angle ?? 0) * Math.PI / 180, a = (e) => Math.abs(e) < .3 ? 0 : C(e, Math.min(S, 28));
			$(k.base + W.yaw + a((r * Math.cos(i) - n * Math.sin(i)) * .85), C(W.pitch + a((n * Math.cos(i) + r * Math.sin(i)) * .85), Math.min(S, 50))), G(), H = !0, m.textContent = "关闭倾斜", m.setAttribute("aria-pressed", "true");
		}, { signal: b }), screen.orientation?.addEventListener("change", () => {
			W = void 0;
		}, { signal: b }), m.addEventListener("click", async () => {
			if (V) {
				V = !1, H = !1, W = void 0, G(), m.setAttribute("aria-pressed", "false"), m.textContent = "启用倾斜";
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
					if (P) return;
					if (t !== "granted") {
						m.textContent = "倾斜权限未获允许";
						return;
					}
					V = !0, H = !1, W = void 0, m.textContent = "等待倾斜数据", m.setAttribute("aria-pressed", "false"), u();
				} catch {
					P || (m.textContent = "倾斜权限不可用");
				} finally {
					P || (m.disabled = !1);
				}
			}
		}, { signal: b }), document.addEventListener("visibilitychange", () => {
			W = void 0, document.hidden ? (K(), G()) : (F = !0, V && !H && u(), Q());
		}, { signal: b }), x.addEventListener("change", () => {
			F = !0, Q();
		}, { signal: b }), window.addEventListener("pagehide", (e) => {
			e.persisted ? K() : q();
		}, { signal: b }), window.addEventListener("pageshow", (e) => {
			e.persisted && (F = !0, Q());
		}, { signal: b }), i.addEventListener("webglcontextlost", (e) => {
			e.preventDefault(), J("图形上下文已丢失，请重新加载预览");
		}, { signal: b }), i.dataset.ready = "true", Q(), {
			renderer: v,
			canvas: i,
			dispose: q
		};
	} catch (t) {
		throw q(), !r.signal?.aborted && e.contains(i) && (e.textContent = String(t)), r.signal?.aborted ? new DOMException("Preview aborted", "AbortError") : t;
	}
}
// frontend/comfyui/preview.ts
e.registerExtension({
	name: "InteractiveRender.Preview",
	async beforeRegisterNodeDef(e, r) {
		if (t.has(r.name)) {
			let t = e.prototype.onNodeCreated;
			e.prototype.onNodeCreated = function() {
				t?.apply(this, arguments), n(this, r);
			};
		}
		if (r.name !== "IRPreviewScene") return;
		let i = e.prototype.onNodeCreated;
		e.prototype.onNodeCreated = function() {
			i?.apply(this, arguments);
			let e = document.createElement("div");
			e.style.cssText = "width:100%;height:340px;overflow:hidden;background:#111923", this.addDOMWidget("ir_preview", "IR_CANVAS", e, {
				serialize: !1,
				hideOnZoom: !1,
				getMinHeight: () => 340,
				getMaxHeight: () => 340
			}), this.size = [360, 400], this.irRoot = e, this.irVersion = 0;
		};
		let a = e.prototype.onExecuted;
		e.prototype.onExecuted = async function(e) {
			a?.apply(this, arguments);
			let t = ++this.irVersion;
			this.irController?.abort();
			let n = new AbortController();
			this.irController = n, this.irMounted?.dispose(), this.irMounted = void 0;
			try {
				let r = await D(this.irRoot, e.ir_scene[0], async (t) => {
					let r = e.ir_assets[0][t];
					if (!r) throw Error("Missing preview asset: " + t);
					let i = await fetch(r, { signal: n.signal });
					if (!i.ok) throw Error("Preview asset failed: " + t);
					return i.blob();
				}, { signal: n.signal });
				t === this.irVersion ? this.irMounted = r : r.dispose();
			} catch (e) {
				n.signal.aborted || (t === this.irVersion && (this.irRoot.textContent = String(e)), console.error(e));
			}
		};
		let o = e.prototype.onRemoved;
		e.prototype.onRemoved = function() {
			this.irVersion++, this.irController?.abort(), this.irMounted?.dispose(), o?.apply(this, arguments);
		};
	}
});
