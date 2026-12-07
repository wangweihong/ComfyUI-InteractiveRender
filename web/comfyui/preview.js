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
// sdk/src/generated-validator.js
var t = c, n = {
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
			items: { oneOf: [{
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
			}, {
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
			}] }
		},
		overflow: { enum: ["transparent", "clamp"] },
		clipToCard: { type: "boolean" }
	},
	required: ["id", "source"],
	additionalProperties: !1
}, r = ((e) => {
	let t = 0;
	for (let n of e) t++;
	return t;
}), i = Object.prototype.hasOwnProperty, a = /* @__PURE__ */ RegExp("^#[0-9a-fA-F]{6}([0-9a-fA-F]{2})?$", "u"), o = /* @__PURE__ */ RegExp("^[A-Za-z0-9_-]+$", "u"), s = /* @__PURE__ */ RegExp("^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$", "u");
function c(e, { instancePath: t = "", parentData: l, parentDataProperty: u, rootData: d = e } = {}) {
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
				if (r(n) > 200) {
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
						if (!a.test(e)) {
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
			let a = e.layers;
			if (Array.isArray(a)) {
				if (a.length > 256) {
					let e = {
						instancePath: t + "/layers",
						schemaPath: "#/properties/layers/maxItems",
						keyword: "maxItems",
						params: { limit: 256 },
						message: "must NOT have more than 256 items"
					};
					f === null ? f = [e] : f.push(e), p++;
				}
				if (a.length < 1) {
					let e = {
						instancePath: t + "/layers",
						schemaPath: "#/properties/layers/minItems",
						keyword: "minItems",
						params: { limit: 1 },
						message: "must NOT have fewer than 1 items"
					};
					f === null ? f = [e] : f.push(e), p++;
				}
				let e = a.length;
				for (let c = 0; c < e; c++) {
					let e = a[c];
					if (e && typeof e == "object" && !Array.isArray(e)) {
						if (e.id === void 0) {
							let e = {
								instancePath: t + "/layers/" + c,
								schemaPath: "#/$defs/layer/required",
								keyword: "required",
								params: { missingProperty: "id" },
								message: "must have required property 'id'"
							};
							f === null ? f = [e] : f.push(e), p++;
						}
						if (e.source === void 0) {
							let e = {
								instancePath: t + "/layers/" + c,
								schemaPath: "#/$defs/layer/required",
								keyword: "required",
								params: { missingProperty: "source" },
								message: "must have required property 'source'"
							};
							f === null ? f = [e] : f.push(e), p++;
						}
						for (let r in e) if (!i.call(n.properties, r)) {
							let e = {
								instancePath: t + "/layers/" + c,
								schemaPath: "#/$defs/layer/additionalProperties",
								keyword: "additionalProperties",
								params: { additionalProperty: r },
								message: "must NOT have additional properties"
							};
							f === null ? f = [e] : f.push(e), p++;
						}
						if (e.id !== void 0) {
							let n = e.id;
							if (typeof n == "string") {
								if (r(n) > 80) {
									let e = {
										instancePath: t + "/layers/" + c + "/id",
										schemaPath: "#/$defs/layer/properties/id/maxLength",
										keyword: "maxLength",
										params: { limit: 80 },
										message: "must NOT have more than 80 characters"
									};
									f === null ? f = [e] : f.push(e), p++;
								}
								if (!o.test(n)) {
									let e = {
										instancePath: t + "/layers/" + c + "/id",
										schemaPath: "#/$defs/layer/properties/id/pattern",
										keyword: "pattern",
										params: { pattern: "^[A-Za-z0-9_-]+$" },
										message: "must match pattern \"^[A-Za-z0-9_-]+$\""
									};
									f === null ? f = [e] : f.push(e), p++;
								}
							} else {
								let e = {
									instancePath: t + "/layers/" + c + "/id",
									schemaPath: "#/$defs/layer/properties/id/type",
									keyword: "type",
									params: { type: "string" },
									message: "must be string"
								};
								f === null ? f = [e] : f.push(e), p++;
							}
						}
						if (e.source !== void 0) {
							let n = e.source, i = p, a = !1, o = null, l = p;
							if (n && typeof n == "object" && !Array.isArray(n)) {
								if (n.type === void 0) {
									let e = {
										instancePath: t + "/layers/" + c + "/source",
										schemaPath: "#/$defs/layer/properties/source/oneOf/0/required",
										keyword: "required",
										params: { missingProperty: "type" },
										message: "must have required property 'type'"
									};
									f === null ? f = [e] : f.push(e), p++;
								}
								if (n.path === void 0) {
									let e = {
										instancePath: t + "/layers/" + c + "/source",
										schemaPath: "#/$defs/layer/properties/source/oneOf/0/required",
										keyword: "required",
										params: { missingProperty: "path" },
										message: "must have required property 'path'"
									};
									f === null ? f = [e] : f.push(e), p++;
								}
								for (let e in n) if (e !== "type" && e !== "path") {
									let n = {
										instancePath: t + "/layers/" + c + "/source",
										schemaPath: "#/$defs/layer/properties/source/oneOf/0/additionalProperties",
										keyword: "additionalProperties",
										params: { additionalProperty: e },
										message: "must NOT have additional properties"
									};
									f === null ? f = [n] : f.push(n), p++;
								}
								if (n.type !== void 0 && n.type !== "image") {
									let e = {
										instancePath: t + "/layers/" + c + "/source/type",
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
										if (r(e) > 240) {
											let e = {
												instancePath: t + "/layers/" + c + "/source/path",
												schemaPath: "#/$defs/layer/properties/source/oneOf/0/properties/path/maxLength",
												keyword: "maxLength",
												params: { limit: 240 },
												message: "must NOT have more than 240 characters"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (!s.test(e)) {
											let e = {
												instancePath: t + "/layers/" + c + "/source/path",
												schemaPath: "#/$defs/layer/properties/source/oneOf/0/properties/path/pattern",
												keyword: "pattern",
												params: { pattern: "^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$" },
												message: "must match pattern \"^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$\""
											};
											f === null ? f = [e] : f.push(e), p++;
										}
									} else {
										let e = {
											instancePath: t + "/layers/" + c + "/source/path",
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
									instancePath: t + "/layers/" + c + "/source",
									schemaPath: "#/$defs/layer/properties/source/oneOf/0/type",
									keyword: "type",
									params: { type: "object" },
									message: "must be object"
								};
								f === null ? f = [e] : f.push(e), p++;
							}
							var m = l === p;
							m && (a = !0, o = 0);
							let u = p;
							if (n && typeof n == "object" && !Array.isArray(n)) {
								if (n.type === void 0) {
									let e = {
										instancePath: t + "/layers/" + c + "/source",
										schemaPath: "#/$defs/layer/properties/source/oneOf/1/required",
										keyword: "required",
										params: { missingProperty: "type" },
										message: "must have required property 'type'"
									};
									f === null ? f = [e] : f.push(e), p++;
								}
								if (n.frames === void 0) {
									let e = {
										instancePath: t + "/layers/" + c + "/source",
										schemaPath: "#/$defs/layer/properties/source/oneOf/1/required",
										keyword: "required",
										params: { missingProperty: "frames" },
										message: "must have required property 'frames'"
									};
									f === null ? f = [e] : f.push(e), p++;
								}
								for (let e in n) if (e !== "type" && e !== "frames") {
									let n = {
										instancePath: t + "/layers/" + c + "/source",
										schemaPath: "#/$defs/layer/properties/source/oneOf/1/additionalProperties",
										keyword: "additionalProperties",
										params: { additionalProperty: e },
										message: "must NOT have additional properties"
									};
									f === null ? f = [n] : f.push(n), p++;
								}
								if (n.type !== void 0 && n.type !== "sequence") {
									let e = {
										instancePath: t + "/layers/" + c + "/source/type",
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
												instancePath: t + "/layers/" + c + "/source/frames",
												schemaPath: "#/$defs/layer/properties/source/oneOf/1/properties/frames/maxItems",
												keyword: "maxItems",
												params: { limit: 256 },
												message: "must NOT have more than 256 items"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.length < 1) {
											let e = {
												instancePath: t + "/layers/" + c + "/source/frames",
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
												if (r(n) > 240) {
													let e = {
														instancePath: t + "/layers/" + c + "/source/frames/" + i,
														schemaPath: "#/$defs/layer/properties/source/oneOf/1/properties/frames/items/maxLength",
														keyword: "maxLength",
														params: { limit: 240 },
														message: "must NOT have more than 240 characters"
													};
													f === null ? f = [e] : f.push(e), p++;
												}
												if (!s.test(n)) {
													let e = {
														instancePath: t + "/layers/" + c + "/source/frames/" + i,
														schemaPath: "#/$defs/layer/properties/source/oneOf/1/properties/frames/items/pattern",
														keyword: "pattern",
														params: { pattern: "^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$" },
														message: "must match pattern \"^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$\""
													};
													f === null ? f = [e] : f.push(e), p++;
												}
											} else {
												let e = {
													instancePath: t + "/layers/" + c + "/source/frames/" + i,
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
											instancePath: t + "/layers/" + c + "/source/frames",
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
									instancePath: t + "/layers/" + c + "/source",
									schemaPath: "#/$defs/layer/properties/source/oneOf/1/type",
									keyword: "type",
									params: { type: "object" },
									message: "must be object"
								};
								f === null ? f = [e] : f.push(e), p++;
							}
							var m = u === p;
							if (m && a ? (a = !1, o = [o, 1]) : m && (a = !0, o = 1), a) p = i, f !== null && (i ? f.length = i : f = null);
							else {
								let e = {
									instancePath: t + "/layers/" + c + "/source",
									schemaPath: "#/$defs/layer/properties/source/oneOf",
									keyword: "oneOf",
									params: { passingSchemas: o },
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
										instancePath: t + "/layers/" + c + "/transform",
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
												instancePath: t + "/layers/" + c + "/transform/position",
												schemaPath: "#/$defs/layer/properties/transform/properties/position/maxItems",
												keyword: "maxItems",
												params: { limit: 2 },
												message: "must NOT have more than 2 items"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.length < 2) {
											let e = {
												instancePath: t + "/layers/" + c + "/transform/position",
												schemaPath: "#/$defs/layer/properties/transform/properties/position/minItems",
												keyword: "minItems",
												params: { limit: 2 },
												message: "must NOT have fewer than 2 items"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										let n = e.length;
										for (let r = 0; r < n; r++) {
											let n = e[r];
											if (typeof n == "number" && isFinite(n)) {
												if (n > 1e6 || isNaN(n)) {
													let e = {
														instancePath: t + "/layers/" + c + "/transform/position/" + r,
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
														instancePath: t + "/layers/" + c + "/transform/position/" + r,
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
													instancePath: t + "/layers/" + c + "/transform/position/" + r,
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
											instancePath: t + "/layers/" + c + "/transform/position",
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
												instancePath: t + "/layers/" + c + "/transform/anchor",
												schemaPath: "#/$defs/layer/properties/transform/properties/anchor/maxItems",
												keyword: "maxItems",
												params: { limit: 2 },
												message: "must NOT have more than 2 items"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.length < 2) {
											let e = {
												instancePath: t + "/layers/" + c + "/transform/anchor",
												schemaPath: "#/$defs/layer/properties/transform/properties/anchor/minItems",
												keyword: "minItems",
												params: { limit: 2 },
												message: "must NOT have fewer than 2 items"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										let n = e.length;
										for (let r = 0; r < n; r++) {
											let n = e[r];
											if (typeof n == "number" && isFinite(n)) {
												if (n > 1 || isNaN(n)) {
													let e = {
														instancePath: t + "/layers/" + c + "/transform/anchor/" + r,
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
														instancePath: t + "/layers/" + c + "/transform/anchor/" + r,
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
													instancePath: t + "/layers/" + c + "/transform/anchor/" + r,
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
											instancePath: t + "/layers/" + c + "/transform/anchor",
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
												instancePath: t + "/layers/" + c + "/transform/scale",
												schemaPath: "#/$defs/layer/properties/transform/properties/scale/maxItems",
												keyword: "maxItems",
												params: { limit: 2 },
												message: "must NOT have more than 2 items"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.length < 2) {
											let e = {
												instancePath: t + "/layers/" + c + "/transform/scale",
												schemaPath: "#/$defs/layer/properties/transform/properties/scale/minItems",
												keyword: "minItems",
												params: { limit: 2 },
												message: "must NOT have fewer than 2 items"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										let n = e.length;
										for (let r = 0; r < n; r++) {
											let n = e[r];
											if (typeof n == "number" && isFinite(n)) {
												if (n > 100 || isNaN(n)) {
													let e = {
														instancePath: t + "/layers/" + c + "/transform/scale/" + r,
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
														instancePath: t + "/layers/" + c + "/transform/scale/" + r,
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
													instancePath: t + "/layers/" + c + "/transform/scale/" + r,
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
											instancePath: t + "/layers/" + c + "/transform/scale",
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
												instancePath: t + "/layers/" + c + "/transform/rotation",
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
												instancePath: t + "/layers/" + c + "/transform/rotation",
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
											instancePath: t + "/layers/" + c + "/transform/rotation",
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
												instancePath: t + "/layers/" + c + "/transform/z",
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
												instancePath: t + "/layers/" + c + "/transform/z",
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
											instancePath: t + "/layers/" + c + "/transform/z",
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
									instancePath: t + "/layers/" + c + "/transform",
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
										instancePath: t + "/layers/" + c + "/opacity",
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
										instancePath: t + "/layers/" + c + "/opacity",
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
									instancePath: t + "/layers/" + c + "/opacity",
									schemaPath: "#/$defs/layer/properties/opacity/type",
									keyword: "type",
									params: { type: "number" },
									message: "must be number"
								};
								f === null ? f = [e] : f.push(e), p++;
							}
						}
						if (e.blendMode !== void 0) {
							let r = e.blendMode;
							if (r !== "normal" && r !== "add" && r !== "multiply" && r !== "screen") {
								let e = {
									instancePath: t + "/layers/" + c + "/blendMode",
									schemaPath: "#/$defs/layer/properties/blendMode/enum",
									keyword: "enum",
									params: { allowedValues: n.properties.blendMode.enum },
									message: "must be equal to one of the allowed values"
								};
								f === null ? f = [e] : f.push(e), p++;
							}
						}
						if (e.behaviors !== void 0) {
							let r = e.behaviors;
							if (Array.isArray(r)) {
								if (r.length > 16) {
									let e = {
										instancePath: t + "/layers/" + c + "/behaviors",
										schemaPath: "#/$defs/layer/properties/behaviors/maxItems",
										keyword: "maxItems",
										params: { limit: 16 },
										message: "must NOT have more than 16 items"
									};
									f === null ? f = [e] : f.push(e), p++;
								}
								let e = r.length;
								for (let i = 0; i < e; i++) {
									let e = r[i], a = p, o = !1, s = null, l = p;
									if (e && typeof e == "object" && !Array.isArray(e)) {
										if (e.type === void 0) {
											let e = {
												instancePath: t + "/layers/" + c + "/behaviors/" + i,
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/0/required",
												keyword: "required",
												params: { missingProperty: "type" },
												message: "must have required property 'type'"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.strength === void 0) {
											let e = {
												instancePath: t + "/layers/" + c + "/behaviors/" + i,
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/0/required",
												keyword: "required",
												params: { missingProperty: "strength" },
												message: "must have required property 'strength'"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										for (let n in e) if (n !== "type" && n !== "strength") {
											let e = {
												instancePath: t + "/layers/" + c + "/behaviors/" + i,
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/0/additionalProperties",
												keyword: "additionalProperties",
												params: { additionalProperty: n },
												message: "must NOT have additional properties"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.type !== void 0 && e.type !== "parallax") {
											let e = {
												instancePath: t + "/layers/" + c + "/behaviors/" + i + "/type",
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
														instancePath: t + "/layers/" + c + "/behaviors/" + i + "/strength",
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
														instancePath: t + "/layers/" + c + "/behaviors/" + i + "/strength",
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
													instancePath: t + "/layers/" + c + "/behaviors/" + i + "/strength",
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
											instancePath: t + "/layers/" + c + "/behaviors/" + i,
											schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/0/type",
											keyword: "type",
											params: { type: "object" },
											message: "must be object"
										};
										f === null ? f = [e] : f.push(e), p++;
									}
									var h = l === p;
									h && (o = !0, s = 0);
									let u = p;
									if (e && typeof e == "object" && !Array.isArray(e)) {
										if (e.type === void 0) {
											let e = {
												instancePath: t + "/layers/" + c + "/behaviors/" + i,
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/required",
												keyword: "required",
												params: { missingProperty: "type" },
												message: "must have required property 'type'"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.axis === void 0) {
											let e = {
												instancePath: t + "/layers/" + c + "/behaviors/" + i,
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/required",
												keyword: "required",
												params: { missingProperty: "axis" },
												message: "must have required property 'axis'"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.angleRange === void 0) {
											let e = {
												instancePath: t + "/layers/" + c + "/behaviors/" + i,
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/required",
												keyword: "required",
												params: { missingProperty: "angleRange" },
												message: "must have required property 'angleRange'"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.transition === void 0) {
											let e = {
												instancePath: t + "/layers/" + c + "/behaviors/" + i,
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/required",
												keyword: "required",
												params: { missingProperty: "transition" },
												message: "must have required property 'transition'"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										for (let n in e) if (n !== "type" && n !== "axis" && n !== "angleRange" && n !== "transition") {
											let e = {
												instancePath: t + "/layers/" + c + "/behaviors/" + i,
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/additionalProperties",
												keyword: "additionalProperties",
												params: { additionalProperty: n },
												message: "must NOT have additional properties"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.type !== void 0 && e.type !== "lenticular") {
											let e = {
												instancePath: t + "/layers/" + c + "/behaviors/" + i + "/type",
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/type/const",
												keyword: "const",
												params: { allowedValue: "lenticular" },
												message: "must be equal to constant"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.axis !== void 0) {
											let r = e.axis;
											if (r !== "yaw" && r !== "pitch") {
												let e = {
													instancePath: t + "/layers/" + c + "/behaviors/" + i + "/axis",
													schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/axis/enum",
													keyword: "enum",
													params: { allowedValues: n.properties.behaviors.items.oneOf[1].properties.axis.enum },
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
														instancePath: t + "/layers/" + c + "/behaviors/" + i + "/angleRange",
														schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/angleRange/maxItems",
														keyword: "maxItems",
														params: { limit: 2 },
														message: "must NOT have more than 2 items"
													};
													f === null ? f = [e] : f.push(e), p++;
												}
												if (n.length < 2) {
													let e = {
														instancePath: t + "/layers/" + c + "/behaviors/" + i + "/angleRange",
														schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/angleRange/minItems",
														keyword: "minItems",
														params: { limit: 2 },
														message: "must NOT have fewer than 2 items"
													};
													f === null ? f = [e] : f.push(e), p++;
												}
												let e = n.length;
												for (let r = 0; r < e; r++) {
													let e = n[r];
													if (typeof e == "number" && isFinite(e)) {
														if (e > 180 || isNaN(e)) {
															let e = {
																instancePath: t + "/layers/" + c + "/behaviors/" + i + "/angleRange/" + r,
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
																instancePath: t + "/layers/" + c + "/behaviors/" + i + "/angleRange/" + r,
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
															instancePath: t + "/layers/" + c + "/behaviors/" + i + "/angleRange/" + r,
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
													instancePath: t + "/layers/" + c + "/behaviors/" + i + "/angleRange",
													schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/angleRange/type",
													keyword: "type",
													params: { type: "array" },
													message: "must be array"
												};
												f === null ? f = [e] : f.push(e), p++;
											}
										}
										if (e.transition !== void 0) {
											let r = e.transition;
											if (r && typeof r == "object" && !Array.isArray(r)) {
												if (r.type === void 0) {
													let e = {
														instancePath: t + "/layers/" + c + "/behaviors/" + i + "/transition",
														schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/transition/required",
														keyword: "required",
														params: { missingProperty: "type" },
														message: "must have required property 'type'"
													};
													f === null ? f = [e] : f.push(e), p++;
												}
												for (let e in r) if (e !== "type" && e !== "widthDegrees" && e !== "lensDensity") {
													let n = {
														instancePath: t + "/layers/" + c + "/behaviors/" + i + "/transition",
														schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/transition/additionalProperties",
														keyword: "additionalProperties",
														params: { additionalProperty: e },
														message: "must NOT have additional properties"
													};
													f === null ? f = [n] : f.push(n), p++;
												}
												if (r.type !== void 0) {
													let e = r.type;
													if (e !== "flip" && e !== "crossfade" && e !== "stripe") {
														let e = {
															instancePath: t + "/layers/" + c + "/behaviors/" + i + "/transition/type",
															schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/transition/properties/type/enum",
															keyword: "enum",
															params: { allowedValues: n.properties.behaviors.items.oneOf[1].properties.transition.properties.type.enum },
															message: "must be equal to one of the allowed values"
														};
														f === null ? f = [e] : f.push(e), p++;
													}
												}
												if (r.widthDegrees !== void 0) {
													let e = r.widthDegrees;
													if (typeof e == "number" && isFinite(e)) {
														if (e > 180 || isNaN(e)) {
															let e = {
																instancePath: t + "/layers/" + c + "/behaviors/" + i + "/transition/widthDegrees",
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
																instancePath: t + "/layers/" + c + "/behaviors/" + i + "/transition/widthDegrees",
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
															instancePath: t + "/layers/" + c + "/behaviors/" + i + "/transition/widthDegrees",
															schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/transition/properties/widthDegrees/type",
															keyword: "type",
															params: { type: "number" },
															message: "must be number"
														};
														f === null ? f = [e] : f.push(e), p++;
													}
												}
												if (r.lensDensity !== void 0) {
													let e = r.lensDensity;
													if (typeof e == "number" && isFinite(e)) {
														if (e > 1e3 || isNaN(e)) {
															let e = {
																instancePath: t + "/layers/" + c + "/behaviors/" + i + "/transition/lensDensity",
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
																instancePath: t + "/layers/" + c + "/behaviors/" + i + "/transition/lensDensity",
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
															instancePath: t + "/layers/" + c + "/behaviors/" + i + "/transition/lensDensity",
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
													instancePath: t + "/layers/" + c + "/behaviors/" + i + "/transition",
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
											instancePath: t + "/layers/" + c + "/behaviors/" + i,
											schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/type",
											keyword: "type",
											params: { type: "object" },
											message: "must be object"
										};
										f === null ? f = [e] : f.push(e), p++;
									}
									var h = u === p;
									if (h && o) o = !1, s = [s, 1];
									else {
										h && (o = !0, s = 1);
										let n = p;
										if (e && typeof e == "object" && !Array.isArray(e)) {
											if (e.type === void 0) {
												let e = {
													instancePath: t + "/layers/" + c + "/behaviors/" + i,
													schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/2/required",
													keyword: "required",
													params: { missingProperty: "type" },
													message: "must have required property 'type'"
												};
												f === null ? f = [e] : f.push(e), p++;
											}
											if (e.fps === void 0) {
												let e = {
													instancePath: t + "/layers/" + c + "/behaviors/" + i,
													schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/2/required",
													keyword: "required",
													params: { missingProperty: "fps" },
													message: "must have required property 'fps'"
												};
												f === null ? f = [e] : f.push(e), p++;
											}
											for (let n in e) if (n !== "type" && n !== "fps" && n !== "loop") {
												let e = {
													instancePath: t + "/layers/" + c + "/behaviors/" + i,
													schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/2/additionalProperties",
													keyword: "additionalProperties",
													params: { additionalProperty: n },
													message: "must NOT have additional properties"
												};
												f === null ? f = [e] : f.push(e), p++;
											}
											if (e.type !== void 0 && e.type !== "animation") {
												let e = {
													instancePath: t + "/layers/" + c + "/behaviors/" + i + "/type",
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
															instancePath: t + "/layers/" + c + "/behaviors/" + i + "/fps",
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
															instancePath: t + "/layers/" + c + "/behaviors/" + i + "/fps",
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
														instancePath: t + "/layers/" + c + "/behaviors/" + i + "/fps",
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
													instancePath: t + "/layers/" + c + "/behaviors/" + i + "/loop",
													schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/2/properties/loop/type",
													keyword: "type",
													params: { type: "boolean" },
													message: "must be boolean"
												};
												f === null ? f = [e] : f.push(e), p++;
											}
										} else {
											let e = {
												instancePath: t + "/layers/" + c + "/behaviors/" + i,
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/2/type",
												keyword: "type",
												params: { type: "object" },
												message: "must be object"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										var h = n === p;
										h && o ? (o = !1, s = [s, 2]) : h && (o = !0, s = 2);
									}
									if (o) p = a, f !== null && (a ? f.length = a : f = null);
									else {
										let e = {
											instancePath: t + "/layers/" + c + "/behaviors/" + i,
											schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf",
											keyword: "oneOf",
											params: { passingSchemas: s },
											message: "must match exactly one schema in oneOf"
										};
										f === null ? f = [e] : f.push(e), p++;
									}
								}
							} else {
								let e = {
									instancePath: t + "/layers/" + c + "/behaviors",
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
								for (let e in n) if (e !== "holographicMask" && e !== "emissionMask" && e !== "emissionFrames" && e !== "holographicFrames") {
									let n = {
										instancePath: t + "/layers/" + c + "/material",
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
										if (r(e) > 240) {
											let e = {
												instancePath: t + "/layers/" + c + "/material/holographicMask",
												schemaPath: "#/$defs/layer/properties/material/properties/holographicMask/maxLength",
												keyword: "maxLength",
												params: { limit: 240 },
												message: "must NOT have more than 240 characters"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (!s.test(e)) {
											let e = {
												instancePath: t + "/layers/" + c + "/material/holographicMask",
												schemaPath: "#/$defs/layer/properties/material/properties/holographicMask/pattern",
												keyword: "pattern",
												params: { pattern: "^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$" },
												message: "must match pattern \"^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$\""
											};
											f === null ? f = [e] : f.push(e), p++;
										}
									} else {
										let e = {
											instancePath: t + "/layers/" + c + "/material/holographicMask",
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
										if (r(e) > 240) {
											let e = {
												instancePath: t + "/layers/" + c + "/material/emissionMask",
												schemaPath: "#/$defs/layer/properties/material/properties/emissionMask/maxLength",
												keyword: "maxLength",
												params: { limit: 240 },
												message: "must NOT have more than 240 characters"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (!s.test(e)) {
											let e = {
												instancePath: t + "/layers/" + c + "/material/emissionMask",
												schemaPath: "#/$defs/layer/properties/material/properties/emissionMask/pattern",
												keyword: "pattern",
												params: { pattern: "^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$" },
												message: "must match pattern \"^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$\""
											};
											f === null ? f = [e] : f.push(e), p++;
										}
									} else {
										let e = {
											instancePath: t + "/layers/" + c + "/material/emissionMask",
											schemaPath: "#/$defs/layer/properties/material/properties/emissionMask/type",
											keyword: "type",
											params: { type: "string" },
											message: "must be string"
										};
										f === null ? f = [e] : f.push(e), p++;
									}
								}
								if (n.emissionFrames !== void 0) {
									let e = n.emissionFrames;
									if (Array.isArray(e)) {
										if (e.length > 256) {
											let e = {
												instancePath: t + "/layers/" + c + "/material/emissionFrames",
												schemaPath: "#/$defs/layer/properties/material/properties/emissionFrames/maxItems",
												keyword: "maxItems",
												params: { limit: 256 },
												message: "must NOT have more than 256 items"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.length < 1) {
											let e = {
												instancePath: t + "/layers/" + c + "/material/emissionFrames",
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
												if (r(n) > 240) {
													let e = {
														instancePath: t + "/layers/" + c + "/material/emissionFrames/" + i,
														schemaPath: "#/$defs/layer/properties/material/properties/emissionFrames/items/maxLength",
														keyword: "maxLength",
														params: { limit: 240 },
														message: "must NOT have more than 240 characters"
													};
													f === null ? f = [e] : f.push(e), p++;
												}
												if (!s.test(n)) {
													let e = {
														instancePath: t + "/layers/" + c + "/material/emissionFrames/" + i,
														schemaPath: "#/$defs/layer/properties/material/properties/emissionFrames/items/pattern",
														keyword: "pattern",
														params: { pattern: "^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$" },
														message: "must match pattern \"^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$\""
													};
													f === null ? f = [e] : f.push(e), p++;
												}
											} else {
												let e = {
													instancePath: t + "/layers/" + c + "/material/emissionFrames/" + i,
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
											instancePath: t + "/layers/" + c + "/material/emissionFrames",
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
												instancePath: t + "/layers/" + c + "/material/holographicFrames",
												schemaPath: "#/$defs/layer/properties/material/properties/holographicFrames/maxItems",
												keyword: "maxItems",
												params: { limit: 256 },
												message: "must NOT have more than 256 items"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.length < 1) {
											let e = {
												instancePath: t + "/layers/" + c + "/material/holographicFrames",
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
												if (r(n) > 240) {
													let e = {
														instancePath: t + "/layers/" + c + "/material/holographicFrames/" + i,
														schemaPath: "#/$defs/layer/properties/material/properties/holographicFrames/items/maxLength",
														keyword: "maxLength",
														params: { limit: 240 },
														message: "must NOT have more than 240 characters"
													};
													f === null ? f = [e] : f.push(e), p++;
												}
												if (!s.test(n)) {
													let e = {
														instancePath: t + "/layers/" + c + "/material/holographicFrames/" + i,
														schemaPath: "#/$defs/layer/properties/material/properties/holographicFrames/items/pattern",
														keyword: "pattern",
														params: { pattern: "^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$" },
														message: "must match pattern \"^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$\""
													};
													f === null ? f = [e] : f.push(e), p++;
												}
											} else {
												let e = {
													instancePath: t + "/layers/" + c + "/material/holographicFrames/" + i,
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
											instancePath: t + "/layers/" + c + "/material/holographicFrames",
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
									instancePath: t + "/layers/" + c + "/material",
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
										instancePath: t + "/layers/" + c + "/effects",
										schemaPath: "#/$defs/layer/properties/effects/maxItems",
										keyword: "maxItems",
										params: { limit: 2 },
										message: "must NOT have more than 2 items"
									};
									f === null ? f = [e] : f.push(e), p++;
								}
								let e = n.length;
								for (let r = 0; r < e; r++) {
									let e = n[r], i = p, a = !1, o = null, s = p;
									if (e && typeof e == "object" && !Array.isArray(e)) {
										if (e.type === void 0) {
											let e = {
												instancePath: t + "/layers/" + c + "/effects/" + r,
												schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/required",
												keyword: "required",
												params: { missingProperty: "type" },
												message: "must have required property 'type'"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.intensity === void 0) {
											let e = {
												instancePath: t + "/layers/" + c + "/effects/" + r,
												schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/required",
												keyword: "required",
												params: { missingProperty: "intensity" },
												message: "must have required property 'intensity'"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										for (let n in e) if (n !== "type" && n !== "intensity" && n !== "foil" && n !== "glitter" && n !== "stars" && n !== "glare") {
											let e = {
												instancePath: t + "/layers/" + c + "/effects/" + r,
												schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/additionalProperties",
												keyword: "additionalProperties",
												params: { additionalProperty: n },
												message: "must NOT have additional properties"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.type !== void 0 && e.type !== "holographic") {
											let e = {
												instancePath: t + "/layers/" + c + "/effects/" + r + "/type",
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
														instancePath: t + "/layers/" + c + "/effects/" + r + "/intensity",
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
														instancePath: t + "/layers/" + c + "/effects/" + r + "/intensity",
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
													instancePath: t + "/layers/" + c + "/effects/" + r + "/intensity",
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
														instancePath: t + "/layers/" + c + "/effects/" + r + "/foil",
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
														instancePath: t + "/layers/" + c + "/effects/" + r + "/foil",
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
													instancePath: t + "/layers/" + c + "/effects/" + r + "/foil",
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
														instancePath: t + "/layers/" + c + "/effects/" + r + "/glitter",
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
														instancePath: t + "/layers/" + c + "/effects/" + r + "/glitter",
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
													instancePath: t + "/layers/" + c + "/effects/" + r + "/glitter",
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
														instancePath: t + "/layers/" + c + "/effects/" + r + "/stars",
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
														instancePath: t + "/layers/" + c + "/effects/" + r + "/stars",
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
													instancePath: t + "/layers/" + c + "/effects/" + r + "/stars",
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
														instancePath: t + "/layers/" + c + "/effects/" + r + "/glare",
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
														instancePath: t + "/layers/" + c + "/effects/" + r + "/glare",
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
													instancePath: t + "/layers/" + c + "/effects/" + r + "/glare",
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
											instancePath: t + "/layers/" + c + "/effects/" + r,
											schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/type",
											keyword: "type",
											params: { type: "object" },
											message: "must be object"
										};
										f === null ? f = [e] : f.push(e), p++;
									}
									var g = s === p;
									g && (a = !0, o = 0);
									let l = p;
									if (e && typeof e == "object" && !Array.isArray(e)) {
										if (e.type === void 0) {
											let e = {
												instancePath: t + "/layers/" + c + "/effects/" + r,
												schemaPath: "#/$defs/layer/properties/effects/items/oneOf/1/required",
												keyword: "required",
												params: { missingProperty: "type" },
												message: "must have required property 'type'"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.intensity === void 0) {
											let e = {
												instancePath: t + "/layers/" + c + "/effects/" + r,
												schemaPath: "#/$defs/layer/properties/effects/items/oneOf/1/required",
												keyword: "required",
												params: { missingProperty: "intensity" },
												message: "must have required property 'intensity'"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										for (let n in e) if (n !== "type" && n !== "intensity") {
											let e = {
												instancePath: t + "/layers/" + c + "/effects/" + r,
												schemaPath: "#/$defs/layer/properties/effects/items/oneOf/1/additionalProperties",
												keyword: "additionalProperties",
												params: { additionalProperty: n },
												message: "must NOT have additional properties"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.type !== void 0 && e.type !== "contourGlow") {
											let e = {
												instancePath: t + "/layers/" + c + "/effects/" + r + "/type",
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
														instancePath: t + "/layers/" + c + "/effects/" + r + "/intensity",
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
														instancePath: t + "/layers/" + c + "/effects/" + r + "/intensity",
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
													instancePath: t + "/layers/" + c + "/effects/" + r + "/intensity",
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
											instancePath: t + "/layers/" + c + "/effects/" + r,
											schemaPath: "#/$defs/layer/properties/effects/items/oneOf/1/type",
											keyword: "type",
											params: { type: "object" },
											message: "must be object"
										};
										f === null ? f = [e] : f.push(e), p++;
									}
									var g = l === p;
									if (g && a ? (a = !1, o = [o, 1]) : g && (a = !0, o = 1), a) p = i, f !== null && (i ? f.length = i : f = null);
									else {
										let e = {
											instancePath: t + "/layers/" + c + "/effects/" + r,
											schemaPath: "#/$defs/layer/properties/effects/items/oneOf",
											keyword: "oneOf",
											params: { passingSchemas: o },
											message: "must match exactly one schema in oneOf"
										};
										f === null ? f = [e] : f.push(e), p++;
									}
								}
							} else {
								let e = {
									instancePath: t + "/layers/" + c + "/effects",
									schemaPath: "#/$defs/layer/properties/effects/type",
									keyword: "type",
									params: { type: "array" },
									message: "must be array"
								};
								f === null ? f = [e] : f.push(e), p++;
							}
						}
						if (e.overflow !== void 0) {
							let r = e.overflow;
							if (r !== "transparent" && r !== "clamp") {
								let e = {
									instancePath: t + "/layers/" + c + "/overflow",
									schemaPath: "#/$defs/layer/properties/overflow/enum",
									keyword: "enum",
									params: { allowedValues: n.properties.overflow.enum },
									message: "must be equal to one of the allowed values"
								};
								f === null ? f = [e] : f.push(e), p++;
							}
						}
						if (e.clipToCard !== void 0 && typeof e.clipToCard != "boolean") {
							let e = {
								instancePath: t + "/layers/" + c + "/clipToCard",
								schemaPath: "#/$defs/layer/properties/clipToCard/type",
								keyword: "type",
								params: { type: "boolean" },
								message: "must be boolean"
							};
							f === null ? f = [e] : f.push(e), p++;
						}
					} else {
						let e = {
							instancePath: t + "/layers/" + c,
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
						if (r(e) > 240) {
							let e = {
								instancePath: t + "/presentation/back",
								schemaPath: "#/properties/presentation/properties/back/maxLength",
								keyword: "maxLength",
								params: { limit: 240 },
								message: "must NOT have more than 240 characters"
							};
							f === null ? f = [e] : f.push(e), p++;
						}
						if (!s.test(e)) {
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
				if (r(n) > 240) {
					let e = {
						instancePath: t + "/clipMask",
						schemaPath: "#/properties/clipMask/maxLength",
						keyword: "maxLength",
						params: { limit: 240 },
						message: "must NOT have more than 240 characters"
					};
					f === null ? f = [e] : f.push(e), p++;
				}
				if (!s.test(n)) {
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
	return c.errors = f, p === 0;
}
// sdk/src/scene.ts
function l(e) {
	if (!t(e)) throw Error("Invalid scene: " + JSON.stringify(t.errors));
	let n = e, r = /* @__PURE__ */ new Set();
	for (let e of n.layers) {
		if (r.has(e.id)) throw Error("Duplicate layer id: " + e.id);
		r.add(e.id);
		let t = (e.effects ?? []).map((e) => e.type);
		if (new Set(t).size !== t.length) throw Error("Duplicate effect: " + e.id);
		let n = (e.behaviors ?? []).filter((e) => e.type !== "parallax");
		if (n.length > 1) throw Error("Only one frame driver per layer: " + e.id);
		if (n.length && e.source.type !== "sequence") throw Error("Frame driver requires sequence");
		for (let e of n) if (e.type === "lenticular" && e.angleRange[0] >= e.angleRange[1]) throw Error("Invalid angleRange");
		for (let t of [e.material?.emissionFrames, e.material?.holographicFrames]) if (t && (e.source.type !== "sequence" || t.length !== e.source.frames.length)) throw Error("Auxiliary frame count mismatch");
	}
}
function u(e) {
	return [.../* @__PURE__ */ new Set([
		...e.layers.flatMap((e) => [...e.source.type === "image" ? [e.source.path] : e.source.frames, ...Object.values(e.material ?? {}).flat()]),
		...e.presentation?.back ? [e.presentation.back] : [],
		...e.clipMask ? [e.clipMask] : []
	])];
}
// sdk/src/behavior.ts
function d(e, t, n) {
	let r = e.transform, i = r?.position?.[0] ?? t.canvas.width / 2, a = r?.position?.[1] ?? t.canvas.height / 2, o = 0, s = 0, c = 0, l = 0, u = e.source.type === "sequence" ? e.source.frames.length : 1;
	for (let r of e.behaviors ?? []) {
		if (r.type === "parallax" && (i += Math.sin(n.yaw % 360 * Math.PI / 180) * r.strength * t.canvas.width, a += Math.sin(n.pitch % 360 * Math.PI / 180) * r.strength * t.canvas.height), r.type === "animation") {
			let e = Math.max(0, n.time);
			o = r.loop === !1 ? Math.min(Math.floor(e * r.fps), u - 1) : Math.floor(e % (u / r.fps) * r.fps) % u, s = o;
		}
		if (r.type === "lenticular" && u > 1) {
			let [e, t] = r.angleRange, i = Math.max(0, Math.min(1, (n[r.axis] - e) / (t - e))) * (u - 1);
			r.transition.type === "flip" ? (o = Math.min(u - 1, Math.floor(i + .5)), s = o) : (o = Math.min(u - 2, Math.floor(i)), s = o + 1, c = Math.max(0, Math.min(1, (i - o - .5) * (t - e) / (u - 1) / (r.transition.widthDegrees ?? 6) + .5)), l = r.transition.type === "stripe" ? r.transition.lensDensity ?? 120 : 0);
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
function f(e, t) {
	let n = /* @__PURE__ */ new Float32Array(16);
	for (let r = 0; r < 4; r++) for (let i = 0; i < 4; i++) {
		let a = 0;
		for (let n = 0; n < 4; n++) a += e[n * 4 + i] * t[r * 4 + n];
		n[r * 4 + i] = a;
	}
	return n;
}
function p(e, t, n) {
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
	], d = e.camera?.distance ?? 6, p = .1, m = Math.max(30, d * 5), h = d / (e.canvas.height / e.canvas.width * (e.camera?.framing ?? 1.12));
	return {
		matrix: f([
			h / n,
			0,
			0,
			0,
			0,
			h,
			0,
			0,
			0,
			0,
			(m + p) / (p - m),
			-1,
			0,
			0,
			2 * m * p / (p - m),
			0
		], f([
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
		], f(l, u))),
		front: o * c >= 0,
		view: [-s * o, a]
	};
}
function m(e) {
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
function h(e, t, n, r, i) {
	let a = Math.cos(n.rotation), o = Math.sin(n.rotation), s = t.canvas.width / 2, c = (c, l) => {
		let u = (c - n.anchor[0]) * r * n.scale[0], d = (l - n.anchor[1]) * i * n.scale[1], f = (n.x + a * u - o * d - s) / s, p = -(n.y + o * u + a * d - t.canvas.height / 2) / s, m = (n.z ?? 0) / s, h = e[0] * f + e[4] * p + e[8] * m + e[12], g = e[1] * f + e[5] * p + e[9] * m + e[13], _ = e[3] * f + e[7] * p + e[11] * m + e[15];
		return [
			(h + _) * .5,
			(g + _) * .5,
			_
		];
	}, l = c(0, 0), u = c(1, 0), d = c(0, 1);
	if (!(Math.max(l[2], u[2], d[2]) <= 0)) return m([
		...u.map((e, t) => e - l[t]),
		...d.map((e, t) => e - l[t]),
		...l
	]);
}
// sdk/src/shaders.ts
var g = "#version 300 es\nout vec2 uv;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);uv=p;gl_Position=vec4(p*2.-1.,0,1);}", _ = "#version 300 es\nprecision highp float;in vec2 uv;layout(location=0) out vec4 color;layout(location=1) out vec4 emitted;\nuniform sampler2D image,nextImage,previous,holoMask,emissionMask,nextHoloMask,nextEmissionMask;uniform vec2 canvasSize,imageSize,position,anchor,scale,view;uniform float angle,opacity,holographic,contour,hasHoloMask,hasEmissionMask,frameMix,stripeDensity;uniform int blendMode;\nuniform mat3 screenToLayer;uniform float projected,clampOutside;\nuniform float foilStrength,glitterStrength,starsStrength,glareStrength;\nuniform sampler2D previousEmission;uniform float emissionEnabled;\nuniform sampler2D aperture;uniform mat3 screenToCard;uniform float applyCardClip,hasAperture,cornerRadius,cardAspect;\nfloat cardCoverage(){vec3 card=screenToCard*vec3(uv,1);vec2 q=card.xy/card.z;vec2 e=abs((q-.5)*vec2(1.,cardAspect))-(vec2(.5,cardAspect*.5)-vec2(cornerRadius));float distance=length(max(e,0.))+min(max(e.x,e.y),0.)-cornerRadius;float aa=max(fwidth(distance),.000001);return hasAperture>.5?texture(aperture,q).a*step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.):1.-smoothstep(-aa*.5,aa*.5,distance);}\nvec3 linearize(vec3 c){return mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(vec3(.04045),c));}\nvec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(max(c,vec3(0)),vec3(1./2.4))-.055,step(vec3(.0031308),c));}\nvec4 texel(sampler2D source,ivec2 p){vec4 c=texelFetch(source,clamp(p,ivec2(0),ivec2(imageSize)-1),0);return vec4(linearize(c.rgb)*c.a,c.a);}\nvec4 sampleLinear(sampler2D source,vec2 q){vec2 p=q*imageSize-.5;ivec2 b=ivec2(floor(p));vec2 f=fract(p);return mix(mix(texel(source,b),texel(source,b+ivec2(1,0)),f.x),mix(texel(source,b+ivec2(0,1)),texel(source,b+ivec2(1,1)),f.x),f.y);}\nfloat sampleAlpha(vec2 q,float fm){return fm<=0.?texture(image,q).a:mix(texture(image,q).a,texture(nextImage,q).a,fm);}\nvec3 rainbow(float t){return .52+.48*cos(6.28318*(t+vec3(0.,.33,.67)));}\nfloat hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\nvoid main(){vec2 p=vec2(uv.x,1.-uv.y)*canvasSize-position;float c=cos(angle),s=sin(angle);p=mat2(c,-s,s,c)*p;vec2 q=p/(imageSize*scale)+anchor;if(projected>.5){vec3 local=screenToLayer*vec3(uv,1);q=local.xy/local.z;}float fm=frameMix<=0.?0.:frameMix>=1.?1.:stripeDensity>0.?step(fract(q.x*stripeDensity),frameMix):frameMix;vec4 src=sampleLinear(image,q);if(fm>0.)src=mix(src,sampleLinear(nextImage,q),fm);if(clampOutside<.5&&(any(lessThan(q,vec2(0)))||any(greaterThan(q,vec2(1)))))src=vec4(0);\n vec3 sourceEmission=vec3(0);float sourceLine=0.;\n if(applyCardClip>.5)src*=cardCoverage();\n if(src.a>0.&&(holographic>0.||contour>0.)){\n  vec2 optical=projected>.5?vec2(q.x,1.-q.y):q;\n  float phase=optical.x*.62+optical.y*.36+view.x*1.9+view.y*.8;\n  vec3 spectrum=rainbow(phase*2.2);\n  float bandPhase=optical.x*.65+optical.y*.4+view.x*1.9+view.y*.85;\n  float band=pow(max(0.,1.-abs(fract(bandPhase+.16)-.5)*2.),3.);\n  if(holographic>0.){\n   float coverage=1.;\n   if(hasHoloMask>.5){vec4 hm=texture(holoMask,q);if(fm>0.)hm=mix(hm,texture(nextHoloMask,q),fm);coverage=hm.r*hm.a;}\n   // Reference optics modulate artwork in display color, before the\n   // independently composed linear HDR light. Do not tint linear texels.\n   vec3 base=srgb(src.rgb/max(src.a,.000001));\n   base=mix(base,base*(.64+spectrum*.7)+spectrum*.07,band*.48*holographic*coverage*foilStrength);\n   float micro=pow(hash(floor(optical*vec2(620.,868.))),28.);\n   vec2 cell=fract(optical*vec2(24.,34.))-.5;\n   float seed=hash(floor(optical*vec2(24.,34.)));\n   float star=pow(max(0.,1.-abs(cell.x)*18.),14.)*pow(max(0.,1.-abs(cell.y)*2.),6.)+pow(max(0.,1.-abs(cell.y)*18.),14.)*pow(max(0.,1.-abs(cell.x)*2.),6.);\n   base+=spectrum*(star*step(.965,seed)*starsStrength+micro*glitterStrength)*band*holographic*coverage;\n   float glare=pow(max(0.,1.-length((optical-vec2(.5+view.x,.6+view.y))*vec2(1.,.75))),5.);\n   base+=vec3(glare*glareStrength*holographic*coverage);\n   src.rgb=linearize(clamp(base,0.,1.))*src.a;\n  }\n  if(contour>0.){\n   float line;\n   if(hasEmissionMask>.5){vec4 em=texture(emissionMask,q);if(fm>0.)em=mix(em,texture(nextEmissionMask,q),fm);line=em.r*em.a;}\n   else{vec2 d=1./imageSize;line=max(0.,src.a-min(min(sampleAlpha(q+vec2(d.x,0),fm),sampleAlpha(q-vec2(d.x,0),fm)),min(sampleAlpha(q+vec2(0,d.y),fm),sampleAlpha(q-vec2(0,d.y),fm))));}\n   sourceLine=line*src.a;\n   sourceEmission=(spectrum*.85+vec3(.15))*sourceLine*contour*40.*smoothstep(.025,.42,band);\n  }\n }\n src*=opacity;vec4 dst=texture(previous,uv);vec3 cs=src.rgb/max(src.a,.000001),cd=dst.rgb/max(dst.a,.000001),blended=cs;if(blendMode==1)blended=cs+cd;if(blendMode==2)blended=cs*cd;if(blendMode==3)blended=cs+cd-cs*cd;\n color=vec4(src.rgb*(1.-dst.a)+dst.rgb*(1.-src.a)+blended*src.a*dst.a,src.a+dst.a*(1.-src.a));\n vec4 previousLight=emissionEnabled>.5?texture(previousEmission,uv):vec4(0);\n emitted=vec4(sourceEmission*opacity+previousLight.rgb*(1.-src.a),sourceLine*opacity+previousLight.a*(1.-src.a));}", v = "#version 300 es\nprecision highp float;in vec2 uv;out vec4 color;\nuniform sampler2D image,bloom,bloomWide,emissionTexture,aperture,backImage;\nuniform mat3 screenToCard;\nuniform float bloomIntensity,hdrEnabled,cameraEnabled,cardVisible,isBack,hasAperture,hasBack,cornerRadius,cardAspect,clipOnOutput;\nvec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(max(c,vec3(0)),vec3(1./2.4))-.055,step(vec3(.0031308),c));}\nvoid main(){\n float coverage=1.;\n if(cameraEnabled>.5){\n  if(cardVisible<.5){color=vec4(0);return;}\n  vec3 card=screenToCard*vec3(uv,1);vec2 q=card.xy/card.z;\n  vec2 e=abs((q-.5)*vec2(1.,cardAspect))-(vec2(.5,cardAspect*.5)-vec2(cornerRadius));\n  float distance=length(max(e,0.))+min(max(e.x,e.y),0.)-cornerRadius;\n  float aa=max(fwidth(distance),.000001);\n  coverage=1.-smoothstep(-aa*.5,aa*.5,distance);\n  if(hasAperture>.5)coverage=texture(aperture,q).a*step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.);\n  if(isBack>.5){vec4 back=hasBack>.5?texture(backImage,vec2(1.-q.x,q.y)):vec4(0);color=vec4(back.rgb*back.a,back.a)*coverage;return;}\n  if(clipOnOutput<.5)coverage=1.;\n }\n vec4 c=texture(image,uv);\n vec3 base=clamp(c.rgb/max(c.a,.000001),0.,1.);\n if(hdrEnabled>.5){\n  vec4 emission=texture(emissionTexture,uv);\n  vec3 halo=vec3(0);\n  if(bloomIntensity>0.)halo=(texture(bloom,uv).rgb*.55+texture(bloomWide,uv).rgb*.8)*emission.a*bloomIntensity*.85;\n  vec3 light=emission.rgb*.38+halo;\n  // Reference display mapping AFTER the independent HDR emission and both\n  // bloom scales. Base artwork stays unchanged wherever there is no light.\n  if(any(greaterThan(light,vec3(0))))base=1.-(1.-base)*exp(-max(light,vec3(0)));\n }\n color=vec4(srgb(base)*c.a,c.a)*coverage;\n}", y = "#version 300 es\nprecision highp float;in vec2 uv;out vec4 color;uniform sampler2D image;uniform vec2 stepSize;uniform float extract;\nvoid main(){vec3 c=vec3(0);float total=0.;for(int i=-4;i<=4;i++){float f=float(i),w=exp(-f*f/8.);vec3 v=texture(image,uv+stepSize*f).rgb;if(extract>.5)v=max(v-vec3(1.),vec3(0));c+=v*w;total+=w;}color=vec4(c/total,1.);}";
// sdk/src/renderer.ts
function b({ canvas: e, pixelRatio: t = 1, maxTextureBytes: n = 268435456 }) {
	let r = e.getContext("webgl2", {
		alpha: !0,
		premultipliedAlpha: !0,
		antialias: !1,
		preserveDrawingBuffer: !0
	});
	if (!r) throw Error("WebGL2 unavailable");
	if (!Number.isFinite(t) || t <= 0) throw Error("Invalid pixelRatio");
	let i = !1, a = 0, o, s = /* @__PURE__ */ new Map(), c = [], f = [], m = !1, b = 0, x = e.width, S = e.height, C = {
		yaw: 0,
		pitch: 0,
		time: 0
	}, w = [], T = [];
	function E() {
		if (i) throw Error("Renderer disposed");
		if (r.isContextLost()) throw Error("WebGL context lost: recreate renderer");
	}
	function D(e, t) {
		let n = r.createShader(e);
		if (w.push(n), r.shaderSource(n, t), r.compileShader(n), !r.getShaderParameter(n, r.COMPILE_STATUS)) throw Error(r.getShaderInfoLog(n) || "Shader error");
		return n;
	}
	function O(e) {
		let t = r.createProgram();
		if (T.push(t), r.attachShader(t, D(r.VERTEX_SHADER, g)), r.attachShader(t, D(r.FRAGMENT_SHADER, e)), r.linkProgram(t), !r.getProgramParameter(t, r.LINK_STATUS)) throw Error(r.getProgramInfoLog(t) || "Link error");
		return t;
	}
	let k, A, j;
	try {
		k = O(_), A = O(v), j = O(y);
	} catch (e) {
		throw w.forEach((e) => r.deleteShader(e)), T.forEach((e) => r.deleteProgram(e)), e;
	}
	let M = r.createVertexArray();
	r.bindVertexArray(M);
	function N() {
		let e = r.createTexture();
		if (!e) throw Error("Texture allocation failed");
		return r.bindTexture(r.TEXTURE_2D, e), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_MAG_FILTER, r.LINEAR), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), e;
	}
	function P(e) {
		e.forEach((e) => {
			r.deleteFramebuffer(e.framebuffer), r.deleteTexture(e.texture), e.emission && r.deleteTexture(e.emission);
		});
	}
	function F(e, t, n) {
		return n ? e * t * 32 + 16 * (Math.max(1, Math.round(e / 2)) * Math.max(1, Math.round(t / 2)) + Math.max(1, Math.round(e / 4)) * Math.max(1, Math.round(t / 4))) : e * t * 8;
	}
	function I(i, a) {
		if (E(), ![i, a].every((e) => Number.isFinite(e) && e > 0)) throw Error("Invalid render size");
		let o = Math.max(1, Math.round(i * t)), s = Math.max(1, Math.round(a * t));
		if (o > r.getParameter(r.MAX_TEXTURE_SIZE) || s > r.getParameter(r.MAX_TEXTURE_SIZE) || F(o, s, m) + b > n) throw Error("Render size exceeds texture budget");
		if (e.width === o && e.height === s && c.length) return;
		let l = [];
		try {
			for (let e = 0; e < 2; e++) {
				let e = N(), t = r.createFramebuffer();
				if (!t) throw r.deleteTexture(e), Error("Framebuffer allocation failed");
				let n = {
					texture: e,
					framebuffer: t,
					width: o,
					height: s
				};
				if (l.push(n), r.texImage2D(r.TEXTURE_2D, 0, m ? r.RGBA16F : r.SRGB8_ALPHA8, o, s, 0, r.RGBA, m ? r.HALF_FLOAT : r.UNSIGNED_BYTE, null), r.bindFramebuffer(r.FRAMEBUFFER, t), r.framebufferTexture2D(r.FRAMEBUFFER, r.COLOR_ATTACHMENT0, r.TEXTURE_2D, e, 0), m && (n.emission = N(), r.texImage2D(r.TEXTURE_2D, 0, r.RGBA16F, o, s, 0, r.RGBA, r.HALF_FLOAT, null), r.framebufferTexture2D(r.FRAMEBUFFER, r.COLOR_ATTACHMENT1, r.TEXTURE_2D, n.emission, 0)), r.drawBuffers(m ? [r.COLOR_ATTACHMENT0, r.COLOR_ATTACHMENT1] : [r.COLOR_ATTACHMENT0]), r.checkFramebufferStatus(r.FRAMEBUFFER) !== r.FRAMEBUFFER_COMPLETE) throw Error("Framebuffer unavailable");
			}
		} catch (e) {
			throw P(l), e;
		}
		P(c), P(f), f = [], c = l, e.width = o, e.height = s, x = i, S = a, r.bindFramebuffer(r.FRAMEBUFFER, null);
	}
	function L(e, t) {
		return r.getUniformLocation(e, t);
	}
	function R(e, t = 0) {
		r.activeTexture(r.TEXTURE0 + t), r.bindTexture(r.TEXTURE_2D, e);
	}
	return {
		async loadScene(t, i) {
			E(), l(t);
			let d = structuredClone(t), p = !!d.postEffects?.some((e) => e.intensity > 0) || d.layers.some((e) => e.effects?.some((e) => e.type === "contourGlow" && e.intensity > 0));
			if (p && !r.getExtension("EXT_color_buffer_float")) throw Error("HDR/Bloom requires EXT_color_buffer_float");
			let h = ++a, g = /* @__PURE__ */ new Map(), _ = 0;
			try {
				for (let t of u(d)) {
					let o;
					try {
						o = await i(t);
					} catch (e) {
						throw Error("Asset " + t + ": " + String(e));
					}
					if (E(), h !== a) throw Error("Scene load superseded");
					if (o.size > 67108864) throw Error("Asset too large: " + t);
					let s = URL.createObjectURL(o), c = new Image();
					try {
						if (c.src = s, await c.decode(), E(), h !== a) throw Error("Scene load superseded");
						if (c.width > r.getParameter(r.MAX_TEXTURE_SIZE) || c.height > r.getParameter(r.MAX_TEXTURE_SIZE)) throw Error("Texture too large: " + t);
						if (_ += c.width * c.height * 4, _ + F(e.width, e.height, p) > n) throw Error("Texture memory budget exceeded");
						let i = N();
						g.set(t, {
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
				for (let e of d.layers) {
					let t = e.source.type === "image" ? e.source.path : e.source.frames[0], n = g.get(t);
					for (let t of Object.values(e.material ?? {}).flat()) {
						let r = g.get(t);
						if (r.width !== n.width || r.height !== n.height) throw Error("Material dimensions mismatch: " + e.id);
					}
					if (e.source.type === "sequence") {
						let t = g.get(e.source.frames[0]);
						for (let n of [
							...e.source.frames,
							...e.material?.emissionFrames ?? [],
							...e.material?.holographicFrames ?? []
						]) {
							let r = g.get(n);
							if (r.width !== t.width || r.height !== t.height) throw Error("Sequence dimensions mismatch: " + e.id);
						}
					}
				}
				s.forEach((e) => r.deleteTexture(e.texture)), s = g, o = d, b = _, m !== p && (P(c), c = [], P(f), f = [], m = p);
			} catch (e) {
				throw g.forEach((e) => r.deleteTexture(e.texture)), e;
			}
		},
		setInput(e) {
			E();
			for (let t of [
				"yaw",
				"pitch",
				"time"
			]) if (e[t] !== void 0 && !Number.isFinite(e[t])) throw Error("Invalid input: " + t);
			if (e.pointer && ![e.pointer.x, e.pointer.y].every(Number.isFinite)) throw Error("Invalid pointer");
			C = {
				...C,
				...e
			};
		},
		resize: I,
		render() {
			if (E(), !o) throw Error("No scene loaded");
			c.length || I(x, S), r.bindVertexArray(M), r.disable(r.BLEND), r.viewport(0, 0, e.width, e.height), r.bindFramebuffer(r.FRAMEBUFFER, c[0].framebuffer);
			let t = o.canvas.background ?? "#00000000", n = [
				0,
				2,
				4,
				6
			].map((e, n) => n === 3 && t.length === 7 ? 1 : parseInt(t.slice(e + 1, e + 3), 16) / 255), i = (e) => e <= .04045 ? e / 12.92 : ((e + .055) / 1.055) ** 2.4;
			r.clearColor(i(n[0]) * n[3], i(n[1]) * n[3], i(n[2]) * n[3], n[3]), r.clear(r.COLOR_BUFFER_BIT), m && r.clearBufferfv(r.COLOR, 1, new Float32Array([
				0,
				0,
				0,
				0
			]));
			let a = o.camera ? p(o, C, e.width / e.height) : void 0, l = a ? h(a.matrix, o, {
				x: o.canvas.width / 2,
				y: o.canvas.height / 2,
				rotation: 0,
				anchor: [.5, .5],
				scale: [1, 1]
			}, o.canvas.width, o.canvas.height) : void 0, u = !!a && o.layers.some((e) => e.clipToCard === !1), g = 0;
			r.useProgram(k), r.uniform1i(L(k, "aperture"), 7), R(o.clipMask ? s.get(o.clipMask).texture : s.values().next().value.texture, 7), l && r.uniformMatrix3fv(L(k, "screenToCard"), !1, l), r.uniform1f(L(k, "hasAperture"), +!!o.clipMask), r.uniform1f(L(k, "cornerRadius"), (o.presentation?.cornerRadius ?? 0) / o.canvas.width), r.uniform1f(L(k, "cardAspect"), o.canvas.height / o.canvas.width), r.uniform1i(L(k, "image"), 0), r.uniform1i(L(k, "previous"), 1), r.uniform1i(L(k, "previousEmission"), 8), r.uniform1f(L(k, "emissionEnabled"), +!!m), r.uniform2f(L(k, "canvasSize"), o.canvas.width, o.canvas.height);
			for (let e of o.layers) {
				if (a && !a.front) continue;
				r.uniform1f(L(k, "applyCardClip"), u && e.clipToCard !== !1 ? 1 : 0);
				let t = d(e, o, C), n = e.source.type === "image" ? [e.source.path] : e.source.frames, i = s.get(n[t.frameIndex]), l = s.get(n[t.nextFrame]), f = a ? h(a.matrix, o, {
					...t,
					z: e.transform?.z
				}, i.width, i.height) : void 0;
				if (a && !f) continue;
				r.uniform1f(L(k, "projected"), +!!a), f && r.uniformMatrix3fv(L(k, "screenToLayer"), !1, f), r.uniform1f(L(k, "clampOutside"), +(e.overflow === "clamp"));
				let p = e.material ?? {}, m = p.holographicFrames?.[t.frameIndex] ?? p.holographicMask, _ = p.emissionFrames?.[t.frameIndex] ?? p.emissionMask, v = m ? s.get(m) : i, y = _ ? s.get(_) : i, b = p.holographicFrames?.[t.nextFrame] ?? p.holographicMask, x = p.emissionFrames?.[t.nextFrame] ?? p.emissionMask;
				R(l.texture, 4), R(b ? s.get(b).texture : l.texture, 5), R(x ? s.get(x).texture : l.texture, 6), r.uniform1i(L(k, "nextImage"), 4), r.uniform1i(L(k, "nextHoloMask"), 5), r.uniform1i(L(k, "nextEmissionMask"), 6), r.uniform1f(L(k, "frameMix"), t.mix), r.uniform1f(L(k, "stripeDensity"), t.stripeDensity), R(v.texture, 2), R(y.texture, 3), r.uniform1i(L(k, "holoMask"), 2), r.uniform1i(L(k, "emissionMask"), 3), r.uniform1f(L(k, "hasHoloMask"), +!!m), r.uniform1f(L(k, "hasEmissionMask"), +!!_);
				let S = e.effects?.find((e) => e.type === "holographic");
				r.uniform1f(L(k, "foilStrength"), S?.foil ?? 1), r.uniform1f(L(k, "glitterStrength"), S?.glitter ?? .12), r.uniform1f(L(k, "starsStrength"), S?.stars ?? .65), r.uniform1f(L(k, "glareStrength"), S?.glare ?? .12), r.uniform1f(L(k, "holographic"), S?.intensity ?? 0), r.uniform1f(L(k, "contour"), e.effects?.find((e) => e.type === "contourGlow")?.intensity ?? 0), r.uniform2f(L(k, "view"), a?.view[0] ?? Math.sin(C.yaw % 360 * Math.PI / 180) * .65, a?.view[1] ?? Math.sin(C.pitch % 360 * Math.PI / 180) * .65), r.uniform1i(L(k, "blendMode"), [
					"normal",
					"add",
					"multiply",
					"screen"
				].indexOf(e.blendMode ?? "normal")), R(i.texture), R(c[g].texture, 1), R(c[g].emission ?? i.texture, 8);
				let w = 1 - g;
				r.bindFramebuffer(r.FRAMEBUFFER, c[w].framebuffer), r.uniform2f(L(k, "imageSize"), i.width, i.height), r.uniform2f(L(k, "position"), t.x, t.y), r.uniform2fv(L(k, "anchor"), t.anchor), r.uniform2fv(L(k, "scale"), t.scale), r.uniform1f(L(k, "angle"), t.rotation), r.uniform1f(L(k, "opacity"), t.opacity), r.drawArrays(r.TRIANGLES, 0, 3), g = w;
			}
			let _ = a && !a.front ? 0 : o.postEffects?.[0]?.intensity ?? 0;
			if (_ > 0) {
				if (!f.length) try {
					for (let t = 0; t < 4; t++) {
						let n = N(), i = r.createFramebuffer();
						if (!i) throw r.deleteTexture(n), Error("Bloom framebuffer allocation failed");
						let a = t < 2 ? 2 : 4, o = Math.max(1, Math.round(e.width / a)), s = Math.max(1, Math.round(e.height / a)), c = {
							texture: n,
							framebuffer: i,
							width: o,
							height: s
						};
						if (f.push(c), r.texImage2D(r.TEXTURE_2D, 0, r.RGBA16F, o, s, 0, r.RGBA, r.HALF_FLOAT, null), r.bindFramebuffer(r.FRAMEBUFFER, i), r.framebufferTexture2D(r.FRAMEBUFFER, r.COLOR_ATTACHMENT0, r.TEXTURE_2D, n, 0), r.checkFramebufferStatus(r.FRAMEBUFFER) !== r.FRAMEBUFFER_COMPLETE) throw Error("Bloom framebuffer unavailable");
					}
				} catch (e) {
					throw P(f), f = [], e;
				}
				r.useProgram(j), r.uniform1i(L(j, "image"), 0);
				for (let e = 0; e < 4; e++) {
					let t = f[e];
					r.bindFramebuffer(r.FRAMEBUFFER, t.framebuffer), r.viewport(0, 0, t.width, t.height), R(e === 0 ? c[g].emission : f[e - 1].texture), r.uniform2f(L(j, "stepSize"), e === 0 ? 1.2 / f[0].width : e === 2 ? 5 / f[1].width : 0, e === 1 ? 1.2 / f[0].height : e === 3 ? 2.5 / f[2].height : 0), r.uniform1f(L(j, "extract"), +(e === 0)), r.drawArrays(r.TRIANGLES, 0, 3);
				}
			}
			r.bindFramebuffer(r.FRAMEBUFFER, null), r.viewport(0, 0, e.width, e.height), r.useProgram(A), R(c[g].texture), R(_ > 0 ? f[1].texture : c[g].texture, 1), r.uniform1i(L(A, "bloom"), 1), r.uniform1f(L(A, "bloomIntensity"), _), r.uniform1i(L(A, "image"), 0), R(m ? c[g].emission : c[g].texture, 4), R(_ > 0 ? f[3].texture : c[g].texture, 5), r.uniform1i(L(A, "emissionTexture"), 4), r.uniform1i(L(A, "bloomWide"), 5), r.uniform1f(L(A, "hdrEnabled"), +!!m), r.uniform1f(L(A, "cameraEnabled"), +!!a), r.uniform1f(L(A, "clipOnOutput"), +!u), r.uniform1f(L(A, "cardVisible"), +!!l), r.uniform1f(L(A, "isBack"), a && !a.front ? 1 : 0), l && r.uniformMatrix3fv(L(A, "screenToCard"), !1, l), R(o.clipMask ? s.get(o.clipMask).texture : c[g].texture, 2), r.uniform1i(L(A, "aperture"), 2), r.uniform1f(L(A, "hasAperture"), +!!o.clipMask);
			let v = o.presentation?.back;
			R(v ? s.get(v).texture : c[g].texture, 3), r.uniform1i(L(A, "backImage"), 3), r.uniform1f(L(A, "hasBack"), +!!v), r.uniform1f(L(A, "cornerRadius"), (o.presentation?.cornerRadius ?? 0) / o.canvas.width), r.uniform1f(L(A, "cardAspect"), o.canvas.height / o.canvas.width), r.drawArrays(r.TRIANGLES, 0, 3);
		},
		dispose() {
			i || (i = !0, a++, s.forEach((e) => r.deleteTexture(e.texture)), s.clear(), P(c), P(f), c = [], f = [], w.forEach((e) => r.deleteShader(e)), T.forEach((e) => r.deleteProgram(e)), r.deleteVertexArray(M), o = void 0);
		}
	};
}
// frontend/viewer/mount.ts
async function x(e, t, n) {
	let r = document.createElement("canvas");
	r.style.cssText = "width:100%;height:100%;object-fit:contain;touch-action:none;display:block", r.tabIndex = 0, r.setAttribute("aria-label", "Interactive scene. Move or drag; arrows rotate; Enter flips card.");
	let i = t.presentation, a = document.createElement("div"), o = document.createElement("div");
	a.style.cssText = "width:100%;height:100%;display:grid;place-items:center;perspective:1000px", o.style.cssText = "position:relative;transform-style:preserve-3d;touch-action:none", a.append(o);
	let s = document.createElement("div");
	s.style.cssText = "position:absolute;inset:0;backface-visibility:hidden;overflow:hidden", s.append(r), o.append(s), s.style.borderRadius = "inherit", t.camera && (a.style.perspective = "none", s.style.overflow = "visible");
	let c, l = document.createElement("div");
	l.style.cssText = "position:absolute;bottom:6px;left:6px;display:flex;gap:6px;z-index:2;font:12px system-ui";
	let u = document.createElement("button");
	u.textContent = "启用倾斜", u.setAttribute("aria-pressed", "false"), l.append(u), e.style.position = "relative", e.replaceChildren(a, l);
	let d = b({
		canvas: r,
		pixelRatio: Math.min(devicePixelRatio || 1, 2)
	}), f = new AbortController(), p = f.signal, m = t.layers.some((e) => e.behaviors?.some((e) => e.type === "animation")), h = performance.now(), g = 0, _ = !1, v = 0, y = 0, x = !1, S, C = !1, w = (e) => {
		u.textContent = e;
	}, T = () => {
		_ || (d.setInput({
			yaw: t.camera && x ? v + 180 : v,
			pitch: y,
			time: (performance.now() - h) / 1e3
		}), i && !t.camera && (o.style.transform = `rotateX(${-y}deg) rotateY(${v + (x ? 180 : 0)}deg)`), d.render());
	}, E = () => {
		if (_) return;
		let n = Math.max(1, e.clientWidth), r = Math.max(1, e.clientHeight), a = t.canvas.width / t.canvas.height, s = Math.min(n, r * a), c = s / a;
		o.style.width = s + "px", o.style.borderRadius = (i?.cornerRadius ?? 0) * s / t.canvas.width + "px", o.style.height = c + "px", d.resize(s, c), d.render();
	}, D = new ResizeObserver(E), O = () => {
		_ || (_ = !0, C = !1, f.abort(), cancelAnimationFrame(g), D.disconnect(), d.dispose(), c && URL.revokeObjectURL(c));
	};
	try {
		if (await d.loadScene(t, n), _) throw Error("Mount removed");
		if (i?.back && !t.camera) {
			let e = await n(i.back);
			c = URL.createObjectURL(e);
			let t = document.createElement("img");
			t.src = c, await t.decode(), t.alt = "Card back", t.style.cssText = "position:absolute;inset:0;width:100%;height:100%;object-fit:fill;backface-visibility:hidden;transform:rotateY(180deg)", t.style.borderRadius = "inherit", o.append(t);
		}
		E(), D.observe(e);
		let s = i?.maxRotation ?? 30, l = (e) => Math.max(-s, Math.min(s, e));
		a.addEventListener("pointermove", (e) => {
			if (e.pointerType === "touch" && e.buttons === 0) return;
			let t = a.getBoundingClientRect();
			v = l(((e.clientX - t.left) / t.width - .5) * s * 2), y = l(((e.clientY - t.top) / t.height - .5) * s * 2), T();
		}, { signal: p });
		let f;
		if (a.addEventListener("pointerdown", (e) => {
			o.contains(e.target) && (f = {
				x: e.clientX,
				y: e.clientY
			}, a.setPointerCapture(e.pointerId));
		}, { signal: p }), a.addEventListener("pointerup", (e) => {
			i?.back && f && Math.hypot(e.clientX - f.x, e.clientY - f.y) < 5 && (x = !x, T()), f = void 0;
		}, { signal: p }), a.addEventListener("pointerleave", () => {
			C || (v = y = 0, T());
		}, { signal: p }), r.addEventListener("keydown", (e) => {
			(e.key === "Enter" || e.key === " ") && i?.back && (e.preventDefault(), x = !x, T()), e.key.startsWith("Arrow") && (e.preventDefault(), v = l(v + (e.key === "ArrowLeft" ? -5 : e.key === "ArrowRight" ? 5 : 0)), y = l(y + (e.key === "ArrowUp" ? -5 : e.key === "ArrowDown" ? 5 : 0)), T());
		}, { signal: p }), window.addEventListener("deviceorientation", (e) => {
			if (!C || document.hidden || f || e.beta === null || e.gamma === null || !Number.isFinite(e.beta) || !Number.isFinite(e.gamma)) return;
			S ??= {
				beta: e.beta,
				gamma: e.gamma
			};
			let t = (e) => ((e + 180) % 360 + 360) % 360 - 180, n = t(e.beta - S.beta), r = t(e.gamma - S.gamma), i = (screen.orientation?.angle ?? 0) * Math.PI / 180;
			v = l(r * Math.cos(i) - n * Math.sin(i)), y = l(n * Math.cos(i) + r * Math.sin(i)), T();
		}, { signal: p }), screen.orientation?.addEventListener("change", () => {
			S = void 0;
		}, { signal: p }), document.addEventListener("visibilitychange", () => {
			S = void 0;
		}, { signal: p }), u.addEventListener("click", async () => {
			if (C) {
				C = !1, u.setAttribute("aria-pressed", "false"), w("启用倾斜");
				return;
			}
			if (!isSecureContext) {
				w("倾斜需要 HTTPS");
				return;
			}
			let e = globalThis.DeviceOrientationEvent;
			if (!e) w("设备无倾斜传感器");
			else try {
				if ((e.requestPermission ? await e.requestPermission() : "granted") !== "granted") {
					w("倾斜权限未获允许");
					return;
				}
				C = !0, S = void 0, u.setAttribute("aria-pressed", "true"), w("倾斜已启用（待设备数据）");
			} catch {
				w("倾斜权限不可用");
			}
		}, { signal: p }), m) {
			let e = () => {
				_ || (document.hidden || T(), g = requestAnimationFrame(e));
			};
			g = requestAnimationFrame(e);
		}
		return r.dataset.ready = "true", {
			renderer: d,
			canvas: r,
			dispose: O
		};
	} catch (t) {
		throw O(), e.contains(r) && (e.textContent = String(t)), t;
	}
}
// frontend/comfyui/preview.ts
e.registerExtension({
	name: "InteractiveRender.Preview",
	async beforeRegisterNodeDef(e, t) {
		if (t.name !== "IRPreviewScene") return;
		let n = e.prototype.onNodeCreated;
		e.prototype.onNodeCreated = function() {
			n?.apply(this, arguments);
			let e = document.createElement("div");
			e.style.cssText = "width:100%;height:340px;overflow:hidden;background:#111923", this.addDOMWidget("ir_preview", "IR_CANVAS", e, {
				serialize: !1,
				hideOnZoom: !1,
				getMinHeight: () => 340,
				getMaxHeight: () => 340
			}), this.size = [360, 400], this.irRoot = e, this.irVersion = 0;
		};
		let r = e.prototype.onExecuted;
		e.prototype.onExecuted = async function(e) {
			r?.apply(this, arguments);
			let t = ++this.irVersion;
			this.irMounted?.dispose(), this.irMounted = void 0;
			try {
				let n = await x(this.irRoot, e.ir_scene[0], async (t) => {
					let n = e.ir_assets[0][t];
					if (!n) throw Error("Missing preview asset: " + t);
					let r = await fetch(n);
					if (!r.ok) throw Error("Preview asset failed: " + t);
					return r.blob();
				});
				t === this.irVersion ? this.irMounted = n : n.dispose();
			} catch (e) {
				t === this.irVersion && (this.irRoot.textContent = String(e)), console.error(e);
			}
		};
		let i = e.prototype.onRemoved;
		e.prototype.onRemoved = function() {
			this.irVersion++, this.irMounted?.dispose(), i?.apply(this, arguments);
		};
	}
});
