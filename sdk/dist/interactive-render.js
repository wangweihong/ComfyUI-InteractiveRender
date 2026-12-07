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
// sdk/src/generated-validator.js
var e = s, t = {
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
}, n = ((e) => {
	let t = 0;
	for (let n of e) t++;
	return t;
}), r = Object.prototype.hasOwnProperty, i = /* @__PURE__ */ RegExp("^#[0-9a-fA-F]{6}([0-9a-fA-F]{2})?$", "u"), a = /* @__PURE__ */ RegExp("^[A-Za-z0-9_-]+$", "u"), o = /* @__PURE__ */ RegExp("^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$", "u");
function s(e, { instancePath: c = "", parentData: l, parentDataProperty: u, rootData: d = e } = {}) {
	let f = null, p = 0;
	if (e && typeof e == "object" && !Array.isArray(e)) {
		if (e.version === void 0) {
			let e = {
				instancePath: c,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "version" },
				message: "must have required property 'version'"
			};
			f === null ? f = [e] : f.push(e), p++;
		}
		if (e.name === void 0) {
			let e = {
				instancePath: c,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "name" },
				message: "must have required property 'name'"
			};
			f === null ? f = [e] : f.push(e), p++;
		}
		if (e.canvas === void 0) {
			let e = {
				instancePath: c,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "canvas" },
				message: "must have required property 'canvas'"
			};
			f === null ? f = [e] : f.push(e), p++;
		}
		if (e.layers === void 0) {
			let e = {
				instancePath: c,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "layers" },
				message: "must have required property 'layers'"
			};
			f === null ? f = [e] : f.push(e), p++;
		}
		for (let t in e) if (t !== "version" && t !== "name" && t !== "canvas" && t !== "layers" && t !== "postEffects" && t !== "presentation" && t !== "clipMask" && t !== "camera") {
			let e = {
				instancePath: c,
				schemaPath: "#/additionalProperties",
				keyword: "additionalProperties",
				params: { additionalProperty: t },
				message: "must NOT have additional properties"
			};
			f === null ? f = [e] : f.push(e), p++;
		}
		if (e.version !== void 0 && e.version !== "1.0") {
			let e = {
				instancePath: c + "/version",
				schemaPath: "#/properties/version/const",
				keyword: "const",
				params: { allowedValue: "1.0" },
				message: "must be equal to constant"
			};
			f === null ? f = [e] : f.push(e), p++;
		}
		if (e.name !== void 0) {
			let t = e.name;
			if (typeof t == "string") {
				if (n(t) > 200) {
					let e = {
						instancePath: c + "/name",
						schemaPath: "#/properties/name/maxLength",
						keyword: "maxLength",
						params: { limit: 200 },
						message: "must NOT have more than 200 characters"
					};
					f === null ? f = [e] : f.push(e), p++;
				}
			} else {
				let e = {
					instancePath: c + "/name",
					schemaPath: "#/properties/name/type",
					keyword: "type",
					params: { type: "string" },
					message: "must be string"
				};
				f === null ? f = [e] : f.push(e), p++;
			}
		}
		if (e.canvas !== void 0) {
			let t = e.canvas;
			if (t && typeof t == "object" && !Array.isArray(t)) {
				if (t.width === void 0) {
					let e = {
						instancePath: c + "/canvas",
						schemaPath: "#/properties/canvas/required",
						keyword: "required",
						params: { missingProperty: "width" },
						message: "must have required property 'width'"
					};
					f === null ? f = [e] : f.push(e), p++;
				}
				if (t.height === void 0) {
					let e = {
						instancePath: c + "/canvas",
						schemaPath: "#/properties/canvas/required",
						keyword: "required",
						params: { missingProperty: "height" },
						message: "must have required property 'height'"
					};
					f === null ? f = [e] : f.push(e), p++;
				}
				for (let e in t) if (e !== "width" && e !== "height" && e !== "background") {
					let t = {
						instancePath: c + "/canvas",
						schemaPath: "#/properties/canvas/additionalProperties",
						keyword: "additionalProperties",
						params: { additionalProperty: e },
						message: "must NOT have additional properties"
					};
					f === null ? f = [t] : f.push(t), p++;
				}
				if (t.width !== void 0) {
					let e = t.width;
					if (typeof e != "number" || e % 1 || isNaN(e) || !isFinite(e)) {
						let e = {
							instancePath: c + "/canvas/width",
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
								instancePath: c + "/canvas/width",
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
								instancePath: c + "/canvas/width",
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
				if (t.height !== void 0) {
					let e = t.height;
					if (typeof e != "number" || e % 1 || isNaN(e) || !isFinite(e)) {
						let e = {
							instancePath: c + "/canvas/height",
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
								instancePath: c + "/canvas/height",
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
								instancePath: c + "/canvas/height",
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
				if (t.background !== void 0) {
					let e = t.background;
					if (typeof e == "string") {
						if (!i.test(e)) {
							let e = {
								instancePath: c + "/canvas/background",
								schemaPath: "#/properties/canvas/properties/background/pattern",
								keyword: "pattern",
								params: { pattern: "^#[0-9a-fA-F]{6}([0-9a-fA-F]{2})?$" },
								message: "must match pattern \"^#[0-9a-fA-F]{6}([0-9a-fA-F]{2})?$\""
							};
							f === null ? f = [e] : f.push(e), p++;
						}
					} else {
						let e = {
							instancePath: c + "/canvas/background",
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
					instancePath: c + "/canvas",
					schemaPath: "#/properties/canvas/type",
					keyword: "type",
					params: { type: "object" },
					message: "must be object"
				};
				f === null ? f = [e] : f.push(e), p++;
			}
		}
		if (e.layers !== void 0) {
			let i = e.layers;
			if (Array.isArray(i)) {
				if (i.length > 256) {
					let e = {
						instancePath: c + "/layers",
						schemaPath: "#/properties/layers/maxItems",
						keyword: "maxItems",
						params: { limit: 256 },
						message: "must NOT have more than 256 items"
					};
					f === null ? f = [e] : f.push(e), p++;
				}
				if (i.length < 1) {
					let e = {
						instancePath: c + "/layers",
						schemaPath: "#/properties/layers/minItems",
						keyword: "minItems",
						params: { limit: 1 },
						message: "must NOT have fewer than 1 items"
					};
					f === null ? f = [e] : f.push(e), p++;
				}
				let e = i.length;
				for (let s = 0; s < e; s++) {
					let e = i[s];
					if (e && typeof e == "object" && !Array.isArray(e)) {
						if (e.id === void 0) {
							let e = {
								instancePath: c + "/layers/" + s,
								schemaPath: "#/$defs/layer/required",
								keyword: "required",
								params: { missingProperty: "id" },
								message: "must have required property 'id'"
							};
							f === null ? f = [e] : f.push(e), p++;
						}
						if (e.source === void 0) {
							let e = {
								instancePath: c + "/layers/" + s,
								schemaPath: "#/$defs/layer/required",
								keyword: "required",
								params: { missingProperty: "source" },
								message: "must have required property 'source'"
							};
							f === null ? f = [e] : f.push(e), p++;
						}
						for (let n in e) if (!r.call(t.properties, n)) {
							let e = {
								instancePath: c + "/layers/" + s,
								schemaPath: "#/$defs/layer/additionalProperties",
								keyword: "additionalProperties",
								params: { additionalProperty: n },
								message: "must NOT have additional properties"
							};
							f === null ? f = [e] : f.push(e), p++;
						}
						if (e.id !== void 0) {
							let t = e.id;
							if (typeof t == "string") {
								if (n(t) > 80) {
									let e = {
										instancePath: c + "/layers/" + s + "/id",
										schemaPath: "#/$defs/layer/properties/id/maxLength",
										keyword: "maxLength",
										params: { limit: 80 },
										message: "must NOT have more than 80 characters"
									};
									f === null ? f = [e] : f.push(e), p++;
								}
								if (!a.test(t)) {
									let e = {
										instancePath: c + "/layers/" + s + "/id",
										schemaPath: "#/$defs/layer/properties/id/pattern",
										keyword: "pattern",
										params: { pattern: "^[A-Za-z0-9_-]+$" },
										message: "must match pattern \"^[A-Za-z0-9_-]+$\""
									};
									f === null ? f = [e] : f.push(e), p++;
								}
							} else {
								let e = {
									instancePath: c + "/layers/" + s + "/id",
									schemaPath: "#/$defs/layer/properties/id/type",
									keyword: "type",
									params: { type: "string" },
									message: "must be string"
								};
								f === null ? f = [e] : f.push(e), p++;
							}
						}
						if (e.source !== void 0) {
							let t = e.source, r = p, i = !1, a = null, l = p;
							if (t && typeof t == "object" && !Array.isArray(t)) {
								if (t.type === void 0) {
									let e = {
										instancePath: c + "/layers/" + s + "/source",
										schemaPath: "#/$defs/layer/properties/source/oneOf/0/required",
										keyword: "required",
										params: { missingProperty: "type" },
										message: "must have required property 'type'"
									};
									f === null ? f = [e] : f.push(e), p++;
								}
								if (t.path === void 0) {
									let e = {
										instancePath: c + "/layers/" + s + "/source",
										schemaPath: "#/$defs/layer/properties/source/oneOf/0/required",
										keyword: "required",
										params: { missingProperty: "path" },
										message: "must have required property 'path'"
									};
									f === null ? f = [e] : f.push(e), p++;
								}
								for (let e in t) if (e !== "type" && e !== "path") {
									let t = {
										instancePath: c + "/layers/" + s + "/source",
										schemaPath: "#/$defs/layer/properties/source/oneOf/0/additionalProperties",
										keyword: "additionalProperties",
										params: { additionalProperty: e },
										message: "must NOT have additional properties"
									};
									f === null ? f = [t] : f.push(t), p++;
								}
								if (t.type !== void 0 && t.type !== "image") {
									let e = {
										instancePath: c + "/layers/" + s + "/source/type",
										schemaPath: "#/$defs/layer/properties/source/oneOf/0/properties/type/const",
										keyword: "const",
										params: { allowedValue: "image" },
										message: "must be equal to constant"
									};
									f === null ? f = [e] : f.push(e), p++;
								}
								if (t.path !== void 0) {
									let e = t.path;
									if (typeof e == "string") {
										if (n(e) > 240) {
											let e = {
												instancePath: c + "/layers/" + s + "/source/path",
												schemaPath: "#/$defs/layer/properties/source/oneOf/0/properties/path/maxLength",
												keyword: "maxLength",
												params: { limit: 240 },
												message: "must NOT have more than 240 characters"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (!o.test(e)) {
											let e = {
												instancePath: c + "/layers/" + s + "/source/path",
												schemaPath: "#/$defs/layer/properties/source/oneOf/0/properties/path/pattern",
												keyword: "pattern",
												params: { pattern: "^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$" },
												message: "must match pattern \"^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$\""
											};
											f === null ? f = [e] : f.push(e), p++;
										}
									} else {
										let e = {
											instancePath: c + "/layers/" + s + "/source/path",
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
									instancePath: c + "/layers/" + s + "/source",
									schemaPath: "#/$defs/layer/properties/source/oneOf/0/type",
									keyword: "type",
									params: { type: "object" },
									message: "must be object"
								};
								f === null ? f = [e] : f.push(e), p++;
							}
							var m = l === p;
							m && (i = !0, a = 0);
							let u = p;
							if (t && typeof t == "object" && !Array.isArray(t)) {
								if (t.type === void 0) {
									let e = {
										instancePath: c + "/layers/" + s + "/source",
										schemaPath: "#/$defs/layer/properties/source/oneOf/1/required",
										keyword: "required",
										params: { missingProperty: "type" },
										message: "must have required property 'type'"
									};
									f === null ? f = [e] : f.push(e), p++;
								}
								if (t.frames === void 0) {
									let e = {
										instancePath: c + "/layers/" + s + "/source",
										schemaPath: "#/$defs/layer/properties/source/oneOf/1/required",
										keyword: "required",
										params: { missingProperty: "frames" },
										message: "must have required property 'frames'"
									};
									f === null ? f = [e] : f.push(e), p++;
								}
								for (let e in t) if (e !== "type" && e !== "frames") {
									let t = {
										instancePath: c + "/layers/" + s + "/source",
										schemaPath: "#/$defs/layer/properties/source/oneOf/1/additionalProperties",
										keyword: "additionalProperties",
										params: { additionalProperty: e },
										message: "must NOT have additional properties"
									};
									f === null ? f = [t] : f.push(t), p++;
								}
								if (t.type !== void 0 && t.type !== "sequence") {
									let e = {
										instancePath: c + "/layers/" + s + "/source/type",
										schemaPath: "#/$defs/layer/properties/source/oneOf/1/properties/type/const",
										keyword: "const",
										params: { allowedValue: "sequence" },
										message: "must be equal to constant"
									};
									f === null ? f = [e] : f.push(e), p++;
								}
								if (t.frames !== void 0) {
									let e = t.frames;
									if (Array.isArray(e)) {
										if (e.length > 256) {
											let e = {
												instancePath: c + "/layers/" + s + "/source/frames",
												schemaPath: "#/$defs/layer/properties/source/oneOf/1/properties/frames/maxItems",
												keyword: "maxItems",
												params: { limit: 256 },
												message: "must NOT have more than 256 items"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.length < 1) {
											let e = {
												instancePath: c + "/layers/" + s + "/source/frames",
												schemaPath: "#/$defs/layer/properties/source/oneOf/1/properties/frames/minItems",
												keyword: "minItems",
												params: { limit: 1 },
												message: "must NOT have fewer than 1 items"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										let t = e.length;
										for (let r = 0; r < t; r++) {
											let t = e[r];
											if (typeof t == "string") {
												if (n(t) > 240) {
													let e = {
														instancePath: c + "/layers/" + s + "/source/frames/" + r,
														schemaPath: "#/$defs/layer/properties/source/oneOf/1/properties/frames/items/maxLength",
														keyword: "maxLength",
														params: { limit: 240 },
														message: "must NOT have more than 240 characters"
													};
													f === null ? f = [e] : f.push(e), p++;
												}
												if (!o.test(t)) {
													let e = {
														instancePath: c + "/layers/" + s + "/source/frames/" + r,
														schemaPath: "#/$defs/layer/properties/source/oneOf/1/properties/frames/items/pattern",
														keyword: "pattern",
														params: { pattern: "^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$" },
														message: "must match pattern \"^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$\""
													};
													f === null ? f = [e] : f.push(e), p++;
												}
											} else {
												let e = {
													instancePath: c + "/layers/" + s + "/source/frames/" + r,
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
											instancePath: c + "/layers/" + s + "/source/frames",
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
									instancePath: c + "/layers/" + s + "/source",
									schemaPath: "#/$defs/layer/properties/source/oneOf/1/type",
									keyword: "type",
									params: { type: "object" },
									message: "must be object"
								};
								f === null ? f = [e] : f.push(e), p++;
							}
							var m = u === p;
							if (m && i ? (i = !1, a = [a, 1]) : m && (i = !0, a = 1), i) p = r, f !== null && (r ? f.length = r : f = null);
							else {
								let e = {
									instancePath: c + "/layers/" + s + "/source",
									schemaPath: "#/$defs/layer/properties/source/oneOf",
									keyword: "oneOf",
									params: { passingSchemas: a },
									message: "must match exactly one schema in oneOf"
								};
								f === null ? f = [e] : f.push(e), p++;
							}
						}
						if (e.transform !== void 0) {
							let t = e.transform;
							if (t && typeof t == "object" && !Array.isArray(t)) {
								for (let e in t) if (e !== "position" && e !== "anchor" && e !== "scale" && e !== "rotation" && e !== "z") {
									let t = {
										instancePath: c + "/layers/" + s + "/transform",
										schemaPath: "#/$defs/layer/properties/transform/additionalProperties",
										keyword: "additionalProperties",
										params: { additionalProperty: e },
										message: "must NOT have additional properties"
									};
									f === null ? f = [t] : f.push(t), p++;
								}
								if (t.position !== void 0) {
									let e = t.position;
									if (Array.isArray(e)) {
										if (e.length > 2) {
											let e = {
												instancePath: c + "/layers/" + s + "/transform/position",
												schemaPath: "#/$defs/layer/properties/transform/properties/position/maxItems",
												keyword: "maxItems",
												params: { limit: 2 },
												message: "must NOT have more than 2 items"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.length < 2) {
											let e = {
												instancePath: c + "/layers/" + s + "/transform/position",
												schemaPath: "#/$defs/layer/properties/transform/properties/position/minItems",
												keyword: "minItems",
												params: { limit: 2 },
												message: "must NOT have fewer than 2 items"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										let t = e.length;
										for (let n = 0; n < t; n++) {
											let t = e[n];
											if (typeof t == "number" && isFinite(t)) {
												if (t > 1e6 || isNaN(t)) {
													let e = {
														instancePath: c + "/layers/" + s + "/transform/position/" + n,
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
												if (t < -1e6 || isNaN(t)) {
													let e = {
														instancePath: c + "/layers/" + s + "/transform/position/" + n,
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
													instancePath: c + "/layers/" + s + "/transform/position/" + n,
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
											instancePath: c + "/layers/" + s + "/transform/position",
											schemaPath: "#/$defs/layer/properties/transform/properties/position/type",
											keyword: "type",
											params: { type: "array" },
											message: "must be array"
										};
										f === null ? f = [e] : f.push(e), p++;
									}
								}
								if (t.anchor !== void 0) {
									let e = t.anchor;
									if (Array.isArray(e)) {
										if (e.length > 2) {
											let e = {
												instancePath: c + "/layers/" + s + "/transform/anchor",
												schemaPath: "#/$defs/layer/properties/transform/properties/anchor/maxItems",
												keyword: "maxItems",
												params: { limit: 2 },
												message: "must NOT have more than 2 items"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.length < 2) {
											let e = {
												instancePath: c + "/layers/" + s + "/transform/anchor",
												schemaPath: "#/$defs/layer/properties/transform/properties/anchor/minItems",
												keyword: "minItems",
												params: { limit: 2 },
												message: "must NOT have fewer than 2 items"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										let t = e.length;
										for (let n = 0; n < t; n++) {
											let t = e[n];
											if (typeof t == "number" && isFinite(t)) {
												if (t > 1 || isNaN(t)) {
													let e = {
														instancePath: c + "/layers/" + s + "/transform/anchor/" + n,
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
												if (t < 0 || isNaN(t)) {
													let e = {
														instancePath: c + "/layers/" + s + "/transform/anchor/" + n,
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
													instancePath: c + "/layers/" + s + "/transform/anchor/" + n,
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
											instancePath: c + "/layers/" + s + "/transform/anchor",
											schemaPath: "#/$defs/layer/properties/transform/properties/anchor/type",
											keyword: "type",
											params: { type: "array" },
											message: "must be array"
										};
										f === null ? f = [e] : f.push(e), p++;
									}
								}
								if (t.scale !== void 0) {
									let e = t.scale;
									if (Array.isArray(e)) {
										if (e.length > 2) {
											let e = {
												instancePath: c + "/layers/" + s + "/transform/scale",
												schemaPath: "#/$defs/layer/properties/transform/properties/scale/maxItems",
												keyword: "maxItems",
												params: { limit: 2 },
												message: "must NOT have more than 2 items"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.length < 2) {
											let e = {
												instancePath: c + "/layers/" + s + "/transform/scale",
												schemaPath: "#/$defs/layer/properties/transform/properties/scale/minItems",
												keyword: "minItems",
												params: { limit: 2 },
												message: "must NOT have fewer than 2 items"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										let t = e.length;
										for (let n = 0; n < t; n++) {
											let t = e[n];
											if (typeof t == "number" && isFinite(t)) {
												if (t > 100 || isNaN(t)) {
													let e = {
														instancePath: c + "/layers/" + s + "/transform/scale/" + n,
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
												if (t < .001 || isNaN(t)) {
													let e = {
														instancePath: c + "/layers/" + s + "/transform/scale/" + n,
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
													instancePath: c + "/layers/" + s + "/transform/scale/" + n,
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
											instancePath: c + "/layers/" + s + "/transform/scale",
											schemaPath: "#/$defs/layer/properties/transform/properties/scale/type",
											keyword: "type",
											params: { type: "array" },
											message: "must be array"
										};
										f === null ? f = [e] : f.push(e), p++;
									}
								}
								if (t.rotation !== void 0) {
									let e = t.rotation;
									if (typeof e == "number" && isFinite(e)) {
										if (e > 36e3 || isNaN(e)) {
											let e = {
												instancePath: c + "/layers/" + s + "/transform/rotation",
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
												instancePath: c + "/layers/" + s + "/transform/rotation",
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
											instancePath: c + "/layers/" + s + "/transform/rotation",
											schemaPath: "#/$defs/layer/properties/transform/properties/rotation/type",
											keyword: "type",
											params: { type: "number" },
											message: "must be number"
										};
										f === null ? f = [e] : f.push(e), p++;
									}
								}
								if (t.z !== void 0) {
									let e = t.z;
									if (typeof e == "number" && isFinite(e)) {
										if (e > 32768 || isNaN(e)) {
											let e = {
												instancePath: c + "/layers/" + s + "/transform/z",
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
												instancePath: c + "/layers/" + s + "/transform/z",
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
											instancePath: c + "/layers/" + s + "/transform/z",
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
									instancePath: c + "/layers/" + s + "/transform",
									schemaPath: "#/$defs/layer/properties/transform/type",
									keyword: "type",
									params: { type: "object" },
									message: "must be object"
								};
								f === null ? f = [e] : f.push(e), p++;
							}
						}
						if (e.opacity !== void 0) {
							let t = e.opacity;
							if (typeof t == "number" && isFinite(t)) {
								if (t > 1 || isNaN(t)) {
									let e = {
										instancePath: c + "/layers/" + s + "/opacity",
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
								if (t < 0 || isNaN(t)) {
									let e = {
										instancePath: c + "/layers/" + s + "/opacity",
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
									instancePath: c + "/layers/" + s + "/opacity",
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
									instancePath: c + "/layers/" + s + "/blendMode",
									schemaPath: "#/$defs/layer/properties/blendMode/enum",
									keyword: "enum",
									params: { allowedValues: t.properties.blendMode.enum },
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
										instancePath: c + "/layers/" + s + "/behaviors",
										schemaPath: "#/$defs/layer/properties/behaviors/maxItems",
										keyword: "maxItems",
										params: { limit: 16 },
										message: "must NOT have more than 16 items"
									};
									f === null ? f = [e] : f.push(e), p++;
								}
								let e = n.length;
								for (let r = 0; r < e; r++) {
									let e = n[r], i = p, a = !1, o = null, l = p;
									if (e && typeof e == "object" && !Array.isArray(e)) {
										if (e.type === void 0) {
											let e = {
												instancePath: c + "/layers/" + s + "/behaviors/" + r,
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/0/required",
												keyword: "required",
												params: { missingProperty: "type" },
												message: "must have required property 'type'"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.strength === void 0) {
											let e = {
												instancePath: c + "/layers/" + s + "/behaviors/" + r,
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/0/required",
												keyword: "required",
												params: { missingProperty: "strength" },
												message: "must have required property 'strength'"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										for (let t in e) if (t !== "type" && t !== "strength") {
											let e = {
												instancePath: c + "/layers/" + s + "/behaviors/" + r,
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/0/additionalProperties",
												keyword: "additionalProperties",
												params: { additionalProperty: t },
												message: "must NOT have additional properties"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.type !== void 0 && e.type !== "parallax") {
											let e = {
												instancePath: c + "/layers/" + s + "/behaviors/" + r + "/type",
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/0/properties/type/const",
												keyword: "const",
												params: { allowedValue: "parallax" },
												message: "must be equal to constant"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.strength !== void 0) {
											let t = e.strength;
											if (typeof t == "number" && isFinite(t)) {
												if (t > 3 || isNaN(t)) {
													let e = {
														instancePath: c + "/layers/" + s + "/behaviors/" + r + "/strength",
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
												if (t < -3 || isNaN(t)) {
													let e = {
														instancePath: c + "/layers/" + s + "/behaviors/" + r + "/strength",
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
													instancePath: c + "/layers/" + s + "/behaviors/" + r + "/strength",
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
											instancePath: c + "/layers/" + s + "/behaviors/" + r,
											schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/0/type",
											keyword: "type",
											params: { type: "object" },
											message: "must be object"
										};
										f === null ? f = [e] : f.push(e), p++;
									}
									var h = l === p;
									h && (a = !0, o = 0);
									let u = p;
									if (e && typeof e == "object" && !Array.isArray(e)) {
										if (e.type === void 0) {
											let e = {
												instancePath: c + "/layers/" + s + "/behaviors/" + r,
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/required",
												keyword: "required",
												params: { missingProperty: "type" },
												message: "must have required property 'type'"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.axis === void 0) {
											let e = {
												instancePath: c + "/layers/" + s + "/behaviors/" + r,
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/required",
												keyword: "required",
												params: { missingProperty: "axis" },
												message: "must have required property 'axis'"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.angleRange === void 0) {
											let e = {
												instancePath: c + "/layers/" + s + "/behaviors/" + r,
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/required",
												keyword: "required",
												params: { missingProperty: "angleRange" },
												message: "must have required property 'angleRange'"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.transition === void 0) {
											let e = {
												instancePath: c + "/layers/" + s + "/behaviors/" + r,
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/required",
												keyword: "required",
												params: { missingProperty: "transition" },
												message: "must have required property 'transition'"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										for (let t in e) if (t !== "type" && t !== "axis" && t !== "angleRange" && t !== "transition") {
											let e = {
												instancePath: c + "/layers/" + s + "/behaviors/" + r,
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/additionalProperties",
												keyword: "additionalProperties",
												params: { additionalProperty: t },
												message: "must NOT have additional properties"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.type !== void 0 && e.type !== "lenticular") {
											let e = {
												instancePath: c + "/layers/" + s + "/behaviors/" + r + "/type",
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
													instancePath: c + "/layers/" + s + "/behaviors/" + r + "/axis",
													schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/axis/enum",
													keyword: "enum",
													params: { allowedValues: t.properties.behaviors.items.oneOf[1].properties.axis.enum },
													message: "must be equal to one of the allowed values"
												};
												f === null ? f = [e] : f.push(e), p++;
											}
										}
										if (e.angleRange !== void 0) {
											let t = e.angleRange;
											if (Array.isArray(t)) {
												if (t.length > 2) {
													let e = {
														instancePath: c + "/layers/" + s + "/behaviors/" + r + "/angleRange",
														schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/angleRange/maxItems",
														keyword: "maxItems",
														params: { limit: 2 },
														message: "must NOT have more than 2 items"
													};
													f === null ? f = [e] : f.push(e), p++;
												}
												if (t.length < 2) {
													let e = {
														instancePath: c + "/layers/" + s + "/behaviors/" + r + "/angleRange",
														schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/angleRange/minItems",
														keyword: "minItems",
														params: { limit: 2 },
														message: "must NOT have fewer than 2 items"
													};
													f === null ? f = [e] : f.push(e), p++;
												}
												let e = t.length;
												for (let n = 0; n < e; n++) {
													let e = t[n];
													if (typeof e == "number" && isFinite(e)) {
														if (e > 180 || isNaN(e)) {
															let e = {
																instancePath: c + "/layers/" + s + "/behaviors/" + r + "/angleRange/" + n,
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
																instancePath: c + "/layers/" + s + "/behaviors/" + r + "/angleRange/" + n,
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
															instancePath: c + "/layers/" + s + "/behaviors/" + r + "/angleRange/" + n,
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
													instancePath: c + "/layers/" + s + "/behaviors/" + r + "/angleRange",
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
														instancePath: c + "/layers/" + s + "/behaviors/" + r + "/transition",
														schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/transition/required",
														keyword: "required",
														params: { missingProperty: "type" },
														message: "must have required property 'type'"
													};
													f === null ? f = [e] : f.push(e), p++;
												}
												for (let e in n) if (e !== "type" && e !== "widthDegrees" && e !== "lensDensity") {
													let t = {
														instancePath: c + "/layers/" + s + "/behaviors/" + r + "/transition",
														schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/transition/additionalProperties",
														keyword: "additionalProperties",
														params: { additionalProperty: e },
														message: "must NOT have additional properties"
													};
													f === null ? f = [t] : f.push(t), p++;
												}
												if (n.type !== void 0) {
													let e = n.type;
													if (e !== "flip" && e !== "crossfade" && e !== "stripe") {
														let e = {
															instancePath: c + "/layers/" + s + "/behaviors/" + r + "/transition/type",
															schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/transition/properties/type/enum",
															keyword: "enum",
															params: { allowedValues: t.properties.behaviors.items.oneOf[1].properties.transition.properties.type.enum },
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
																instancePath: c + "/layers/" + s + "/behaviors/" + r + "/transition/widthDegrees",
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
																instancePath: c + "/layers/" + s + "/behaviors/" + r + "/transition/widthDegrees",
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
															instancePath: c + "/layers/" + s + "/behaviors/" + r + "/transition/widthDegrees",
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
																instancePath: c + "/layers/" + s + "/behaviors/" + r + "/transition/lensDensity",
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
																instancePath: c + "/layers/" + s + "/behaviors/" + r + "/transition/lensDensity",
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
															instancePath: c + "/layers/" + s + "/behaviors/" + r + "/transition/lensDensity",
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
													instancePath: c + "/layers/" + s + "/behaviors/" + r + "/transition",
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
											instancePath: c + "/layers/" + s + "/behaviors/" + r,
											schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/type",
											keyword: "type",
											params: { type: "object" },
											message: "must be object"
										};
										f === null ? f = [e] : f.push(e), p++;
									}
									var h = u === p;
									if (h && a) a = !1, o = [o, 1];
									else {
										h && (a = !0, o = 1);
										let t = p;
										if (e && typeof e == "object" && !Array.isArray(e)) {
											if (e.type === void 0) {
												let e = {
													instancePath: c + "/layers/" + s + "/behaviors/" + r,
													schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/2/required",
													keyword: "required",
													params: { missingProperty: "type" },
													message: "must have required property 'type'"
												};
												f === null ? f = [e] : f.push(e), p++;
											}
											if (e.fps === void 0) {
												let e = {
													instancePath: c + "/layers/" + s + "/behaviors/" + r,
													schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/2/required",
													keyword: "required",
													params: { missingProperty: "fps" },
													message: "must have required property 'fps'"
												};
												f === null ? f = [e] : f.push(e), p++;
											}
											for (let t in e) if (t !== "type" && t !== "fps" && t !== "loop") {
												let e = {
													instancePath: c + "/layers/" + s + "/behaviors/" + r,
													schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/2/additionalProperties",
													keyword: "additionalProperties",
													params: { additionalProperty: t },
													message: "must NOT have additional properties"
												};
												f === null ? f = [e] : f.push(e), p++;
											}
											if (e.type !== void 0 && e.type !== "animation") {
												let e = {
													instancePath: c + "/layers/" + s + "/behaviors/" + r + "/type",
													schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/2/properties/type/const",
													keyword: "const",
													params: { allowedValue: "animation" },
													message: "must be equal to constant"
												};
												f === null ? f = [e] : f.push(e), p++;
											}
											if (e.fps !== void 0) {
												let t = e.fps;
												if (typeof t == "number" && isFinite(t)) {
													if (t > 120 || isNaN(t)) {
														let e = {
															instancePath: c + "/layers/" + s + "/behaviors/" + r + "/fps",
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
													if (t < .1 || isNaN(t)) {
														let e = {
															instancePath: c + "/layers/" + s + "/behaviors/" + r + "/fps",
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
														instancePath: c + "/layers/" + s + "/behaviors/" + r + "/fps",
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
													instancePath: c + "/layers/" + s + "/behaviors/" + r + "/loop",
													schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/2/properties/loop/type",
													keyword: "type",
													params: { type: "boolean" },
													message: "must be boolean"
												};
												f === null ? f = [e] : f.push(e), p++;
											}
										} else {
											let e = {
												instancePath: c + "/layers/" + s + "/behaviors/" + r,
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/2/type",
												keyword: "type",
												params: { type: "object" },
												message: "must be object"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										var h = t === p;
										h && a ? (a = !1, o = [o, 2]) : h && (a = !0, o = 2);
									}
									if (a) p = i, f !== null && (i ? f.length = i : f = null);
									else {
										let e = {
											instancePath: c + "/layers/" + s + "/behaviors/" + r,
											schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf",
											keyword: "oneOf",
											params: { passingSchemas: o },
											message: "must match exactly one schema in oneOf"
										};
										f === null ? f = [e] : f.push(e), p++;
									}
								}
							} else {
								let e = {
									instancePath: c + "/layers/" + s + "/behaviors",
									schemaPath: "#/$defs/layer/properties/behaviors/type",
									keyword: "type",
									params: { type: "array" },
									message: "must be array"
								};
								f === null ? f = [e] : f.push(e), p++;
							}
						}
						if (e.material !== void 0) {
							let r = e.material;
							if (r && typeof r == "object" && !Array.isArray(r)) {
								for (let e in r) if (e !== "holographicMask" && e !== "emissionMask" && e !== "holographicChannel" && e !== "emissionChannel" && e !== "emissionFrames" && e !== "holographicFrames") {
									let t = {
										instancePath: c + "/layers/" + s + "/material",
										schemaPath: "#/$defs/layer/properties/material/additionalProperties",
										keyword: "additionalProperties",
										params: { additionalProperty: e },
										message: "must NOT have additional properties"
									};
									f === null ? f = [t] : f.push(t), p++;
								}
								if (r.holographicMask !== void 0) {
									let e = r.holographicMask;
									if (typeof e == "string") {
										if (n(e) > 240) {
											let e = {
												instancePath: c + "/layers/" + s + "/material/holographicMask",
												schemaPath: "#/$defs/layer/properties/material/properties/holographicMask/maxLength",
												keyword: "maxLength",
												params: { limit: 240 },
												message: "must NOT have more than 240 characters"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (!o.test(e)) {
											let e = {
												instancePath: c + "/layers/" + s + "/material/holographicMask",
												schemaPath: "#/$defs/layer/properties/material/properties/holographicMask/pattern",
												keyword: "pattern",
												params: { pattern: "^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$" },
												message: "must match pattern \"^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$\""
											};
											f === null ? f = [e] : f.push(e), p++;
										}
									} else {
										let e = {
											instancePath: c + "/layers/" + s + "/material/holographicMask",
											schemaPath: "#/$defs/layer/properties/material/properties/holographicMask/type",
											keyword: "type",
											params: { type: "string" },
											message: "must be string"
										};
										f === null ? f = [e] : f.push(e), p++;
									}
								}
								if (r.emissionMask !== void 0) {
									let e = r.emissionMask;
									if (typeof e == "string") {
										if (n(e) > 240) {
											let e = {
												instancePath: c + "/layers/" + s + "/material/emissionMask",
												schemaPath: "#/$defs/layer/properties/material/properties/emissionMask/maxLength",
												keyword: "maxLength",
												params: { limit: 240 },
												message: "must NOT have more than 240 characters"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (!o.test(e)) {
											let e = {
												instancePath: c + "/layers/" + s + "/material/emissionMask",
												schemaPath: "#/$defs/layer/properties/material/properties/emissionMask/pattern",
												keyword: "pattern",
												params: { pattern: "^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$" },
												message: "must match pattern \"^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$\""
											};
											f === null ? f = [e] : f.push(e), p++;
										}
									} else {
										let e = {
											instancePath: c + "/layers/" + s + "/material/emissionMask",
											schemaPath: "#/$defs/layer/properties/material/properties/emissionMask/type",
											keyword: "type",
											params: { type: "string" },
											message: "must be string"
										};
										f === null ? f = [e] : f.push(e), p++;
									}
								}
								if (r.holographicChannel !== void 0) {
									let e = r.holographicChannel;
									if (e !== "coverage" && e !== "alpha" && e !== "luminance") {
										let e = {
											instancePath: c + "/layers/" + s + "/material/holographicChannel",
											schemaPath: "#/$defs/layer/properties/material/properties/holographicChannel/enum",
											keyword: "enum",
											params: { allowedValues: t.properties.material.properties.holographicChannel.enum },
											message: "must be equal to one of the allowed values"
										};
										f === null ? f = [e] : f.push(e), p++;
									}
								}
								if (r.emissionChannel !== void 0) {
									let e = r.emissionChannel;
									if (e !== "coverage" && e !== "alpha" && e !== "luminance") {
										let e = {
											instancePath: c + "/layers/" + s + "/material/emissionChannel",
											schemaPath: "#/$defs/layer/properties/material/properties/emissionChannel/enum",
											keyword: "enum",
											params: { allowedValues: t.properties.material.properties.emissionChannel.enum },
											message: "must be equal to one of the allowed values"
										};
										f === null ? f = [e] : f.push(e), p++;
									}
								}
								if (r.emissionFrames !== void 0) {
									let e = r.emissionFrames;
									if (Array.isArray(e)) {
										if (e.length > 256) {
											let e = {
												instancePath: c + "/layers/" + s + "/material/emissionFrames",
												schemaPath: "#/$defs/layer/properties/material/properties/emissionFrames/maxItems",
												keyword: "maxItems",
												params: { limit: 256 },
												message: "must NOT have more than 256 items"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.length < 1) {
											let e = {
												instancePath: c + "/layers/" + s + "/material/emissionFrames",
												schemaPath: "#/$defs/layer/properties/material/properties/emissionFrames/minItems",
												keyword: "minItems",
												params: { limit: 1 },
												message: "must NOT have fewer than 1 items"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										let t = e.length;
										for (let r = 0; r < t; r++) {
											let t = e[r];
											if (typeof t == "string") {
												if (n(t) > 240) {
													let e = {
														instancePath: c + "/layers/" + s + "/material/emissionFrames/" + r,
														schemaPath: "#/$defs/layer/properties/material/properties/emissionFrames/items/maxLength",
														keyword: "maxLength",
														params: { limit: 240 },
														message: "must NOT have more than 240 characters"
													};
													f === null ? f = [e] : f.push(e), p++;
												}
												if (!o.test(t)) {
													let e = {
														instancePath: c + "/layers/" + s + "/material/emissionFrames/" + r,
														schemaPath: "#/$defs/layer/properties/material/properties/emissionFrames/items/pattern",
														keyword: "pattern",
														params: { pattern: "^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$" },
														message: "must match pattern \"^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$\""
													};
													f === null ? f = [e] : f.push(e), p++;
												}
											} else {
												let e = {
													instancePath: c + "/layers/" + s + "/material/emissionFrames/" + r,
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
											instancePath: c + "/layers/" + s + "/material/emissionFrames",
											schemaPath: "#/$defs/layer/properties/material/properties/emissionFrames/type",
											keyword: "type",
											params: { type: "array" },
											message: "must be array"
										};
										f === null ? f = [e] : f.push(e), p++;
									}
								}
								if (r.holographicFrames !== void 0) {
									let e = r.holographicFrames;
									if (Array.isArray(e)) {
										if (e.length > 256) {
											let e = {
												instancePath: c + "/layers/" + s + "/material/holographicFrames",
												schemaPath: "#/$defs/layer/properties/material/properties/holographicFrames/maxItems",
												keyword: "maxItems",
												params: { limit: 256 },
												message: "must NOT have more than 256 items"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.length < 1) {
											let e = {
												instancePath: c + "/layers/" + s + "/material/holographicFrames",
												schemaPath: "#/$defs/layer/properties/material/properties/holographicFrames/minItems",
												keyword: "minItems",
												params: { limit: 1 },
												message: "must NOT have fewer than 1 items"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										let t = e.length;
										for (let r = 0; r < t; r++) {
											let t = e[r];
											if (typeof t == "string") {
												if (n(t) > 240) {
													let e = {
														instancePath: c + "/layers/" + s + "/material/holographicFrames/" + r,
														schemaPath: "#/$defs/layer/properties/material/properties/holographicFrames/items/maxLength",
														keyword: "maxLength",
														params: { limit: 240 },
														message: "must NOT have more than 240 characters"
													};
													f === null ? f = [e] : f.push(e), p++;
												}
												if (!o.test(t)) {
													let e = {
														instancePath: c + "/layers/" + s + "/material/holographicFrames/" + r,
														schemaPath: "#/$defs/layer/properties/material/properties/holographicFrames/items/pattern",
														keyword: "pattern",
														params: { pattern: "^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$" },
														message: "must match pattern \"^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$\""
													};
													f === null ? f = [e] : f.push(e), p++;
												}
											} else {
												let e = {
													instancePath: c + "/layers/" + s + "/material/holographicFrames/" + r,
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
											instancePath: c + "/layers/" + s + "/material/holographicFrames",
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
									instancePath: c + "/layers/" + s + "/material",
									schemaPath: "#/$defs/layer/properties/material/type",
									keyword: "type",
									params: { type: "object" },
									message: "must be object"
								};
								f === null ? f = [e] : f.push(e), p++;
							}
						}
						if (e.effects !== void 0) {
							let t = e.effects;
							if (Array.isArray(t)) {
								if (t.length > 2) {
									let e = {
										instancePath: c + "/layers/" + s + "/effects",
										schemaPath: "#/$defs/layer/properties/effects/maxItems",
										keyword: "maxItems",
										params: { limit: 2 },
										message: "must NOT have more than 2 items"
									};
									f === null ? f = [e] : f.push(e), p++;
								}
								let e = t.length;
								for (let n = 0; n < e; n++) {
									let e = t[n], r = p, i = !1, a = null, o = p;
									if (e && typeof e == "object" && !Array.isArray(e)) {
										if (e.type === void 0) {
											let e = {
												instancePath: c + "/layers/" + s + "/effects/" + n,
												schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/required",
												keyword: "required",
												params: { missingProperty: "type" },
												message: "must have required property 'type'"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.intensity === void 0) {
											let e = {
												instancePath: c + "/layers/" + s + "/effects/" + n,
												schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/required",
												keyword: "required",
												params: { missingProperty: "intensity" },
												message: "must have required property 'intensity'"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										for (let t in e) if (t !== "type" && t !== "intensity" && t !== "foil" && t !== "glitter" && t !== "stars" && t !== "glare") {
											let e = {
												instancePath: c + "/layers/" + s + "/effects/" + n,
												schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/additionalProperties",
												keyword: "additionalProperties",
												params: { additionalProperty: t },
												message: "must NOT have additional properties"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.type !== void 0 && e.type !== "holographic") {
											let e = {
												instancePath: c + "/layers/" + s + "/effects/" + n + "/type",
												schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/properties/type/const",
												keyword: "const",
												params: { allowedValue: "holographic" },
												message: "must be equal to constant"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.intensity !== void 0) {
											let t = e.intensity;
											if (typeof t == "number" && isFinite(t)) {
												if (t > 3 || isNaN(t)) {
													let e = {
														instancePath: c + "/layers/" + s + "/effects/" + n + "/intensity",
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
												if (t < 0 || isNaN(t)) {
													let e = {
														instancePath: c + "/layers/" + s + "/effects/" + n + "/intensity",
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
													instancePath: c + "/layers/" + s + "/effects/" + n + "/intensity",
													schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/properties/intensity/type",
													keyword: "type",
													params: { type: "number" },
													message: "must be number"
												};
												f === null ? f = [e] : f.push(e), p++;
											}
										}
										if (e.foil !== void 0) {
											let t = e.foil;
											if (typeof t == "number" && isFinite(t)) {
												if (t > 3 || isNaN(t)) {
													let e = {
														instancePath: c + "/layers/" + s + "/effects/" + n + "/foil",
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
												if (t < 0 || isNaN(t)) {
													let e = {
														instancePath: c + "/layers/" + s + "/effects/" + n + "/foil",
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
													instancePath: c + "/layers/" + s + "/effects/" + n + "/foil",
													schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/properties/foil/type",
													keyword: "type",
													params: { type: "number" },
													message: "must be number"
												};
												f === null ? f = [e] : f.push(e), p++;
											}
										}
										if (e.glitter !== void 0) {
											let t = e.glitter;
											if (typeof t == "number" && isFinite(t)) {
												if (t > 3 || isNaN(t)) {
													let e = {
														instancePath: c + "/layers/" + s + "/effects/" + n + "/glitter",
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
												if (t < 0 || isNaN(t)) {
													let e = {
														instancePath: c + "/layers/" + s + "/effects/" + n + "/glitter",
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
													instancePath: c + "/layers/" + s + "/effects/" + n + "/glitter",
													schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/properties/glitter/type",
													keyword: "type",
													params: { type: "number" },
													message: "must be number"
												};
												f === null ? f = [e] : f.push(e), p++;
											}
										}
										if (e.stars !== void 0) {
											let t = e.stars;
											if (typeof t == "number" && isFinite(t)) {
												if (t > 3 || isNaN(t)) {
													let e = {
														instancePath: c + "/layers/" + s + "/effects/" + n + "/stars",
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
												if (t < 0 || isNaN(t)) {
													let e = {
														instancePath: c + "/layers/" + s + "/effects/" + n + "/stars",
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
													instancePath: c + "/layers/" + s + "/effects/" + n + "/stars",
													schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/properties/stars/type",
													keyword: "type",
													params: { type: "number" },
													message: "must be number"
												};
												f === null ? f = [e] : f.push(e), p++;
											}
										}
										if (e.glare !== void 0) {
											let t = e.glare;
											if (typeof t == "number" && isFinite(t)) {
												if (t > 3 || isNaN(t)) {
													let e = {
														instancePath: c + "/layers/" + s + "/effects/" + n + "/glare",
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
												if (t < 0 || isNaN(t)) {
													let e = {
														instancePath: c + "/layers/" + s + "/effects/" + n + "/glare",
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
													instancePath: c + "/layers/" + s + "/effects/" + n + "/glare",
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
											instancePath: c + "/layers/" + s + "/effects/" + n,
											schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/type",
											keyword: "type",
											params: { type: "object" },
											message: "must be object"
										};
										f === null ? f = [e] : f.push(e), p++;
									}
									var g = o === p;
									g && (i = !0, a = 0);
									let l = p;
									if (e && typeof e == "object" && !Array.isArray(e)) {
										if (e.type === void 0) {
											let e = {
												instancePath: c + "/layers/" + s + "/effects/" + n,
												schemaPath: "#/$defs/layer/properties/effects/items/oneOf/1/required",
												keyword: "required",
												params: { missingProperty: "type" },
												message: "must have required property 'type'"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.intensity === void 0) {
											let e = {
												instancePath: c + "/layers/" + s + "/effects/" + n,
												schemaPath: "#/$defs/layer/properties/effects/items/oneOf/1/required",
												keyword: "required",
												params: { missingProperty: "intensity" },
												message: "must have required property 'intensity'"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										for (let t in e) if (t !== "type" && t !== "intensity") {
											let e = {
												instancePath: c + "/layers/" + s + "/effects/" + n,
												schemaPath: "#/$defs/layer/properties/effects/items/oneOf/1/additionalProperties",
												keyword: "additionalProperties",
												params: { additionalProperty: t },
												message: "must NOT have additional properties"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.type !== void 0 && e.type !== "contourGlow") {
											let e = {
												instancePath: c + "/layers/" + s + "/effects/" + n + "/type",
												schemaPath: "#/$defs/layer/properties/effects/items/oneOf/1/properties/type/const",
												keyword: "const",
												params: { allowedValue: "contourGlow" },
												message: "must be equal to constant"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										if (e.intensity !== void 0) {
											let t = e.intensity;
											if (typeof t == "number" && isFinite(t)) {
												if (t > 3 || isNaN(t)) {
													let e = {
														instancePath: c + "/layers/" + s + "/effects/" + n + "/intensity",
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
												if (t < 0 || isNaN(t)) {
													let e = {
														instancePath: c + "/layers/" + s + "/effects/" + n + "/intensity",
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
													instancePath: c + "/layers/" + s + "/effects/" + n + "/intensity",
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
											instancePath: c + "/layers/" + s + "/effects/" + n,
											schemaPath: "#/$defs/layer/properties/effects/items/oneOf/1/type",
											keyword: "type",
											params: { type: "object" },
											message: "must be object"
										};
										f === null ? f = [e] : f.push(e), p++;
									}
									var g = l === p;
									if (g && i) i = !1, a = [a, 1];
									else {
										g && (i = !0, a = 1);
										let t = p;
										if (e && typeof e == "object" && !Array.isArray(e)) {
											if (e.type === void 0) {
												let e = {
													instancePath: c + "/layers/" + s + "/effects/" + n,
													schemaPath: "#/$defs/layer/properties/effects/items/oneOf/2/required",
													keyword: "required",
													params: { missingProperty: "type" },
													message: "must have required property 'type'"
												};
												f === null ? f = [e] : f.push(e), p++;
											}
											if (e.intensity === void 0) {
												let e = {
													instancePath: c + "/layers/" + s + "/effects/" + n,
													schemaPath: "#/$defs/layer/properties/effects/items/oneOf/2/required",
													keyword: "required",
													params: { missingProperty: "intensity" },
													message: "must have required property 'intensity'"
												};
												f === null ? f = [e] : f.push(e), p++;
											}
											for (let t in e) if (t !== "type" && t !== "intensity" && t !== "softness") {
												let e = {
													instancePath: c + "/layers/" + s + "/effects/" + n,
													schemaPath: "#/$defs/layer/properties/effects/items/oneOf/2/additionalProperties",
													keyword: "additionalProperties",
													params: { additionalProperty: t },
													message: "must NOT have additional properties"
												};
												f === null ? f = [e] : f.push(e), p++;
											}
											if (e.type !== void 0 && e.type !== "shadow") {
												let e = {
													instancePath: c + "/layers/" + s + "/effects/" + n + "/type",
													schemaPath: "#/$defs/layer/properties/effects/items/oneOf/2/properties/type/const",
													keyword: "const",
													params: { allowedValue: "shadow" },
													message: "must be equal to constant"
												};
												f === null ? f = [e] : f.push(e), p++;
											}
											if (e.intensity !== void 0) {
												let t = e.intensity;
												if (typeof t == "number" && isFinite(t)) {
													if (t > 1 || isNaN(t)) {
														let e = {
															instancePath: c + "/layers/" + s + "/effects/" + n + "/intensity",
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
													if (t < 0 || isNaN(t)) {
														let e = {
															instancePath: c + "/layers/" + s + "/effects/" + n + "/intensity",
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
														instancePath: c + "/layers/" + s + "/effects/" + n + "/intensity",
														schemaPath: "#/$defs/layer/properties/effects/items/oneOf/2/properties/intensity/type",
														keyword: "type",
														params: { type: "number" },
														message: "must be number"
													};
													f === null ? f = [e] : f.push(e), p++;
												}
											}
											if (e.softness !== void 0) {
												let t = e.softness;
												if (typeof t == "number" && isFinite(t)) {
													if (t > 128 || isNaN(t)) {
														let e = {
															instancePath: c + "/layers/" + s + "/effects/" + n + "/softness",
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
													if (t < 0 || isNaN(t)) {
														let e = {
															instancePath: c + "/layers/" + s + "/effects/" + n + "/softness",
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
														instancePath: c + "/layers/" + s + "/effects/" + n + "/softness",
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
												instancePath: c + "/layers/" + s + "/effects/" + n,
												schemaPath: "#/$defs/layer/properties/effects/items/oneOf/2/type",
												keyword: "type",
												params: { type: "object" },
												message: "must be object"
											};
											f === null ? f = [e] : f.push(e), p++;
										}
										var g = t === p;
										g && i ? (i = !1, a = [a, 2]) : g && (i = !0, a = 2);
									}
									if (i) p = r, f !== null && (r ? f.length = r : f = null);
									else {
										let e = {
											instancePath: c + "/layers/" + s + "/effects/" + n,
											schemaPath: "#/$defs/layer/properties/effects/items/oneOf",
											keyword: "oneOf",
											params: { passingSchemas: a },
											message: "must match exactly one schema in oneOf"
										};
										f === null ? f = [e] : f.push(e), p++;
									}
								}
							} else {
								let e = {
									instancePath: c + "/layers/" + s + "/effects",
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
									instancePath: c + "/layers/" + s + "/overflow",
									schemaPath: "#/$defs/layer/properties/overflow/enum",
									keyword: "enum",
									params: { allowedValues: t.properties.overflow.enum },
									message: "must be equal to one of the allowed values"
								};
								f === null ? f = [e] : f.push(e), p++;
							}
						}
						if (e.clipToCard !== void 0 && typeof e.clipToCard != "boolean") {
							let e = {
								instancePath: c + "/layers/" + s + "/clipToCard",
								schemaPath: "#/$defs/layer/properties/clipToCard/type",
								keyword: "type",
								params: { type: "boolean" },
								message: "must be boolean"
							};
							f === null ? f = [e] : f.push(e), p++;
						}
					} else {
						let e = {
							instancePath: c + "/layers/" + s,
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
					instancePath: c + "/layers",
					schemaPath: "#/properties/layers/type",
					keyword: "type",
					params: { type: "array" },
					message: "must be array"
				};
				f === null ? f = [e] : f.push(e), p++;
			}
		}
		if (e.postEffects !== void 0) {
			let t = e.postEffects;
			if (Array.isArray(t)) {
				if (t.length > 1) {
					let e = {
						instancePath: c + "/postEffects",
						schemaPath: "#/properties/postEffects/maxItems",
						keyword: "maxItems",
						params: { limit: 1 },
						message: "must NOT have more than 1 items"
					};
					f === null ? f = [e] : f.push(e), p++;
				}
				let e = t.length;
				for (let n = 0; n < e; n++) {
					let e = t[n];
					if (e && typeof e == "object" && !Array.isArray(e)) {
						if (e.type === void 0) {
							let e = {
								instancePath: c + "/postEffects/" + n,
								schemaPath: "#/properties/postEffects/items/required",
								keyword: "required",
								params: { missingProperty: "type" },
								message: "must have required property 'type'"
							};
							f === null ? f = [e] : f.push(e), p++;
						}
						if (e.intensity === void 0) {
							let e = {
								instancePath: c + "/postEffects/" + n,
								schemaPath: "#/properties/postEffects/items/required",
								keyword: "required",
								params: { missingProperty: "intensity" },
								message: "must have required property 'intensity'"
							};
							f === null ? f = [e] : f.push(e), p++;
						}
						for (let t in e) if (t !== "type" && t !== "intensity") {
							let e = {
								instancePath: c + "/postEffects/" + n,
								schemaPath: "#/properties/postEffects/items/additionalProperties",
								keyword: "additionalProperties",
								params: { additionalProperty: t },
								message: "must NOT have additional properties"
							};
							f === null ? f = [e] : f.push(e), p++;
						}
						if (e.type !== void 0 && e.type !== "bloom") {
							let e = {
								instancePath: c + "/postEffects/" + n + "/type",
								schemaPath: "#/properties/postEffects/items/properties/type/const",
								keyword: "const",
								params: { allowedValue: "bloom" },
								message: "must be equal to constant"
							};
							f === null ? f = [e] : f.push(e), p++;
						}
						if (e.intensity !== void 0) {
							let t = e.intensity;
							if (typeof t == "number" && isFinite(t)) {
								if (t > 3 || isNaN(t)) {
									let e = {
										instancePath: c + "/postEffects/" + n + "/intensity",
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
								if (t < 0 || isNaN(t)) {
									let e = {
										instancePath: c + "/postEffects/" + n + "/intensity",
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
									instancePath: c + "/postEffects/" + n + "/intensity",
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
							instancePath: c + "/postEffects/" + n,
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
					instancePath: c + "/postEffects",
					schemaPath: "#/properties/postEffects/type",
					keyword: "type",
					params: { type: "array" },
					message: "must be array"
				};
				f === null ? f = [e] : f.push(e), p++;
			}
		}
		if (e.presentation !== void 0) {
			let t = e.presentation;
			if (t && typeof t == "object" && !Array.isArray(t)) {
				if (t.type === void 0) {
					let e = {
						instancePath: c + "/presentation",
						schemaPath: "#/properties/presentation/required",
						keyword: "required",
						params: { missingProperty: "type" },
						message: "must have required property 'type'"
					};
					f === null ? f = [e] : f.push(e), p++;
				}
				for (let e in t) if (e !== "type" && e !== "cornerRadius" && e !== "maxRotation" && e !== "back") {
					let t = {
						instancePath: c + "/presentation",
						schemaPath: "#/properties/presentation/additionalProperties",
						keyword: "additionalProperties",
						params: { additionalProperty: e },
						message: "must NOT have additional properties"
					};
					f === null ? f = [t] : f.push(t), p++;
				}
				if (t.type !== void 0 && t.type !== "card") {
					let e = {
						instancePath: c + "/presentation/type",
						schemaPath: "#/properties/presentation/properties/type/const",
						keyword: "const",
						params: { allowedValue: "card" },
						message: "must be equal to constant"
					};
					f === null ? f = [e] : f.push(e), p++;
				}
				if (t.cornerRadius !== void 0) {
					let e = t.cornerRadius;
					if (typeof e == "number" && isFinite(e)) {
						if (e > 4096 || isNaN(e)) {
							let e = {
								instancePath: c + "/presentation/cornerRadius",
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
								instancePath: c + "/presentation/cornerRadius",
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
							instancePath: c + "/presentation/cornerRadius",
							schemaPath: "#/properties/presentation/properties/cornerRadius/type",
							keyword: "type",
							params: { type: "number" },
							message: "must be number"
						};
						f === null ? f = [e] : f.push(e), p++;
					}
				}
				if (t.maxRotation !== void 0) {
					let e = t.maxRotation;
					if (typeof e == "number" && isFinite(e)) {
						if (e > 60 || isNaN(e)) {
							let e = {
								instancePath: c + "/presentation/maxRotation",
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
								instancePath: c + "/presentation/maxRotation",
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
							instancePath: c + "/presentation/maxRotation",
							schemaPath: "#/properties/presentation/properties/maxRotation/type",
							keyword: "type",
							params: { type: "number" },
							message: "must be number"
						};
						f === null ? f = [e] : f.push(e), p++;
					}
				}
				if (t.back !== void 0) {
					let e = t.back;
					if (typeof e == "string") {
						if (n(e) > 240) {
							let e = {
								instancePath: c + "/presentation/back",
								schemaPath: "#/properties/presentation/properties/back/maxLength",
								keyword: "maxLength",
								params: { limit: 240 },
								message: "must NOT have more than 240 characters"
							};
							f === null ? f = [e] : f.push(e), p++;
						}
						if (!o.test(e)) {
							let e = {
								instancePath: c + "/presentation/back",
								schemaPath: "#/properties/presentation/properties/back/pattern",
								keyword: "pattern",
								params: { pattern: "^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$" },
								message: "must match pattern \"^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$\""
							};
							f === null ? f = [e] : f.push(e), p++;
						}
					} else {
						let e = {
							instancePath: c + "/presentation/back",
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
					instancePath: c + "/presentation",
					schemaPath: "#/properties/presentation/type",
					keyword: "type",
					params: { type: "object" },
					message: "must be object"
				};
				f === null ? f = [e] : f.push(e), p++;
			}
		}
		if (e.clipMask !== void 0) {
			let t = e.clipMask;
			if (typeof t == "string") {
				if (n(t) > 240) {
					let e = {
						instancePath: c + "/clipMask",
						schemaPath: "#/properties/clipMask/maxLength",
						keyword: "maxLength",
						params: { limit: 240 },
						message: "must NOT have more than 240 characters"
					};
					f === null ? f = [e] : f.push(e), p++;
				}
				if (!o.test(t)) {
					let e = {
						instancePath: c + "/clipMask",
						schemaPath: "#/properties/clipMask/pattern",
						keyword: "pattern",
						params: { pattern: "^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$" },
						message: "must match pattern \"^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$\""
					};
					f === null ? f = [e] : f.push(e), p++;
				}
			} else {
				let e = {
					instancePath: c + "/clipMask",
					schemaPath: "#/properties/clipMask/type",
					keyword: "type",
					params: { type: "string" },
					message: "must be string"
				};
				f === null ? f = [e] : f.push(e), p++;
			}
		}
		if (e.camera !== void 0) {
			let t = e.camera;
			if (t && typeof t == "object" && !Array.isArray(t)) {
				if (t.type === void 0) {
					let e = {
						instancePath: c + "/camera",
						schemaPath: "#/properties/camera/required",
						keyword: "required",
						params: { missingProperty: "type" },
						message: "must have required property 'type'"
					};
					f === null ? f = [e] : f.push(e), p++;
				}
				for (let e in t) if (e !== "type" && e !== "distance" && e !== "framing") {
					let t = {
						instancePath: c + "/camera",
						schemaPath: "#/properties/camera/additionalProperties",
						keyword: "additionalProperties",
						params: { additionalProperty: e },
						message: "must NOT have additional properties"
					};
					f === null ? f = [t] : f.push(t), p++;
				}
				if (t.type !== void 0 && t.type !== "perspective") {
					let e = {
						instancePath: c + "/camera/type",
						schemaPath: "#/properties/camera/properties/type/const",
						keyword: "const",
						params: { allowedValue: "perspective" },
						message: "must be equal to constant"
					};
					f === null ? f = [e] : f.push(e), p++;
				}
				if (t.distance !== void 0) {
					let e = t.distance;
					if (typeof e == "number" && isFinite(e)) {
						if (e > 100 || isNaN(e)) {
							let e = {
								instancePath: c + "/camera/distance",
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
								instancePath: c + "/camera/distance",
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
							instancePath: c + "/camera/distance",
							schemaPath: "#/properties/camera/properties/distance/type",
							keyword: "type",
							params: { type: "number" },
							message: "must be number"
						};
						f === null ? f = [e] : f.push(e), p++;
					}
				}
				if (t.framing !== void 0) {
					let e = t.framing;
					if (typeof e == "number" && isFinite(e)) {
						if (e > 3 || isNaN(e)) {
							let e = {
								instancePath: c + "/camera/framing",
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
								instancePath: c + "/camera/framing",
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
							instancePath: c + "/camera/framing",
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
					instancePath: c + "/camera",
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
			instancePath: c,
			schemaPath: "#/type",
			keyword: "type",
			params: { type: "object" },
			message: "must be object"
		};
		f === null ? f = [e] : f.push(e), p++;
	}
	return s.errors = f, p === 0;
}
// sdk/src/scene.ts
function c(t) {
	if (!e(t)) throw Error("Invalid scene: " + JSON.stringify(e.errors));
	let n = t, r = /* @__PURE__ */ new Set();
	for (let e of n.layers) {
		if (r.has(e.id)) throw Error("Duplicate layer id: " + e.id);
		r.add(e.id);
		let t = (e.effects ?? []).map((e) => e.type);
		if (new Set(t).size !== t.length) throw Error("Duplicate effect: " + e.id);
		if (t.includes("shadow") && t.length !== 1) throw Error("Shadow requires a dedicated layer");
		let n = (e.behaviors ?? []).filter((e) => e.type !== "parallax");
		if (n.length > 1) throw Error("Only one frame driver per layer: " + e.id);
		if (n.length && e.source.type !== "sequence") throw Error("Frame driver requires sequence");
		for (let e of n) if (e.type === "lenticular" && e.angleRange[0] >= e.angleRange[1]) throw Error("Invalid angleRange");
		for (let t of [e.material?.emissionFrames, e.material?.holographicFrames]) if (t && (e.source.type !== "sequence" || t.length !== e.source.frames.length)) throw Error("Auxiliary frame count mismatch");
	}
}
function l(e) {
	return [.../* @__PURE__ */ new Set([
		...e.layers.flatMap((e) => [...e.source.type === "image" ? [e.source.path] : e.source.frames, ...u(e.material)]),
		...e.presentation?.back ? [e.presentation.back] : [],
		...e.clipMask ? [e.clipMask] : []
	])];
}
function u(e) {
	return [
		e?.holographicMask,
		e?.emissionMask,
		...e?.holographicFrames ?? [],
		...e?.emissionFrames ?? []
	].filter((e) => e !== void 0);
}
// sdk/src/behavior.ts
function d(e, t, n, r) {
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
function f(e, t, n) {
	let r = e.transform, i = r?.position?.[0] ?? t.canvas.width / 2, a = r?.position?.[1] ?? t.canvas.height / 2, o = 0, s = 0, c = 0, l = 0, u = e.source.type === "sequence" ? e.source.frames.length : 1;
	for (let r of e.behaviors ?? []) {
		if (r.type === "parallax" && (i += Math.sin(n.yaw % 360 * Math.PI / 180) * r.strength * t.canvas.width, a += Math.sin(n.pitch % 360 * Math.PI / 180) * r.strength * t.canvas.height), r.type === "animation") {
			let e = Math.max(0, n.time);
			o = r.loop === !1 ? Math.min(Math.floor(e * r.fps), u - 1) : Math.floor(e % (u / r.fps) * r.fps) % u, s = o;
		}
		if (r.type === "lenticular" && u > 1) {
			let [e, t] = r.angleRange, i = d(n[r.axis], e, t, u), a = i.currentFrame + i.progress;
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
function p(e, t) {
	let n = /* @__PURE__ */ new Float32Array(16);
	for (let r = 0; r < 4; r++) for (let i = 0; i < 4; i++) {
		let a = 0;
		for (let n = 0; n < 4; n++) a += e[n * 4 + i] * t[r * 4 + n];
		n[r * 4 + i] = a;
	}
	return n;
}
function m(e, t, n) {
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
	], d = e.camera?.distance ?? 6, f = .1, m = Math.max(30, d * 5), h = d / (e.canvas.height / e.canvas.width * (e.camera?.framing ?? 1.12));
	return {
		matrix: p([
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
			(m + f) / (f - m),
			-1,
			0,
			0,
			2 * m * f / (f - m),
			0
		], p([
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
		], p(l, u))),
		front: o * c >= 0,
		view: [-s * o, a]
	};
}
function h(e) {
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
function g(e, t, n, r, i) {
	let a = Math.cos(n.rotation), o = Math.sin(n.rotation), s = t.canvas.width / 2, c = (c, l) => {
		let u = (c - n.anchor[0]) * r * n.scale[0], d = (l - n.anchor[1]) * i * n.scale[1], f = (n.x + a * u - o * d - s) / s, p = -(n.y + o * u + a * d - t.canvas.height / 2) / s, m = (n.z ?? 0) / s, h = e[0] * f + e[4] * p + e[8] * m + e[12], g = e[1] * f + e[5] * p + e[9] * m + e[13], _ = e[3] * f + e[7] * p + e[11] * m + e[15];
		return [
			(h + _) * .5,
			(g + _) * .5,
			_
		];
	}, l = c(0, 0), u = c(1, 0), d = c(0, 1);
	if (!(Math.max(l[2], u[2], d[2]) <= 0)) return h([
		...u.map((e, t) => e - l[t]),
		...d.map((e, t) => e - l[t]),
		...l
	]);
}
// sdk/src/shaders.ts
var _ = "#version 300 es\nout vec2 uv;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);uv=p;gl_Position=vec4(p*2.-1.,0,1);}", v = "#version 300 es\nprecision highp float;in vec2 uv;layout(location=0) out vec4 color;layout(location=1) out vec4 emitted;\nuniform sampler2D image,nextImage,previous,holoMask,emissionMask,nextHoloMask,nextEmissionMask;uniform vec2 canvasSize,imageSize,position,anchor,scale,view;uniform float angle,opacity,holographic,contour,hasHoloMask,hasEmissionMask,frameMix,stripeDensity;uniform int blendMode;\nuniform mat3 screenToLayer;uniform float projected,clampOutside;\nuniform float foilStrength,glitterStrength,starsStrength,glareStrength;\nuniform sampler2D previousEmission;uniform float emissionEnabled;\nuniform int holoChannel,emissionChannel;\nuniform float shadowOpacity,shadowSoftness;\nfloat maskCoverage(vec4 mask,int channel){return channel==1?mask.a:channel==2?dot(mask.rgb,vec3(.2126,.7152,.0722))*mask.a:mask.r*mask.a;}\nuniform sampler2D aperture;uniform mat3 screenToCard;uniform float applyCardClip,hasAperture,cornerRadius,cardAspect;\nfloat cardCoverage(){vec3 card=screenToCard*vec3(uv,1);vec2 q=card.xy/card.z;vec2 e=abs((q-.5)*vec2(1.,cardAspect))-(vec2(.5,cardAspect*.5)-vec2(cornerRadius));float distance=length(max(e,0.))+min(max(e.x,e.y),0.)-cornerRadius;float aa=max(fwidth(distance),.000001);return hasAperture>.5?texture(aperture,q).a*step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.):1.-smoothstep(-aa*.5,aa*.5,distance);}\nvec3 linearize(vec3 c){return mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(vec3(.04045),c));}\nvec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(max(c,vec3(0)),vec3(1./2.4))-.055,step(vec3(.0031308),c));}\nvec4 texel(sampler2D source,ivec2 p){vec4 c=texelFetch(source,clamp(p,ivec2(0),ivec2(imageSize)-1),0);return vec4(linearize(c.rgb)*c.a,c.a);}\nvec4 sampleLinear(sampler2D source,vec2 q){vec2 p=q*imageSize-.5;ivec2 b=ivec2(floor(p));vec2 f=fract(p);return mix(mix(texel(source,b),texel(source,b+ivec2(1,0)),f.x),mix(texel(source,b+ivec2(0,1)),texel(source,b+ivec2(1,1)),f.x),f.y);}\nfloat sampleAlpha(vec2 q,float fm){return fm<=0.?texture(image,q).a:mix(texture(image,q).a,texture(nextImage,q).a,fm);}\nfloat alphaAt(vec2 p,float fm){return sampleAlpha(p,fm)*step(0.,p.x)*step(p.x,1.)*step(0.,p.y)*step(p.y,1.);}\nvec3 rainbow(float t){return .52+.48*cos(6.28318*(t+vec3(0.,.33,.67)));}\nfloat hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\n// Integrate the periodic lens coverage over a pixel footprint, including\n// both sides of the wrap. At subpixel frequency this converges to frameMix.\nfloat stripeIntegral(float x,float duty){return floor(x)*duty+min(fract(x),duty);}\nfloat stripeCoverage(float phase,float duty){float footprint=max(fwidth(phase),.00001);return clamp((stripeIntegral(phase+footprint*.5,duty)-stripeIntegral(phase-footprint*.5,duty))/footprint,0.,1.);}\nvoid main(){vec2 p=vec2(uv.x,1.-uv.y)*canvasSize-position;float c=cos(angle),s=sin(angle);p=mat2(c,-s,s,c)*p;vec2 q=p/(imageSize*scale)+anchor;if(projected>.5){vec3 local=screenToLayer*vec3(uv,1);q=local.xy/local.z;}vec2 lensUV=vec2(uv.x,1.-uv.y);if(projected>.5){vec3 lens=screenToCard*vec3(uv,1);lensUV=lens.xy/lens.z;}float lensPhase=lensUV.x*stripeDensity;float fm=frameMix<=0.?0.:frameMix>=1.?1.:stripeDensity>0.?stripeCoverage(lensPhase,frameMix):frameMix;vec4 src;\n if(shadowOpacity>=0.){vec2 r=shadowSoftness/imageSize;float a=(alphaAt(q,fm)*4.+alphaAt(q+vec2(r.x,0.),fm)*2.+alphaAt(q-vec2(r.x,0.),fm)*2.+alphaAt(q+vec2(0.,r.y),fm)*2.+alphaAt(q-vec2(0.,r.y),fm)*2.+alphaAt(q+r,fm)+alphaAt(q-r,fm)+alphaAt(q+vec2(r.x,-r.y),fm)+alphaAt(q+vec2(-r.x,r.y),fm))/16.;src=vec4(0.,0.,0.,a*shadowOpacity);}\n else{src=sampleLinear(image,q);if(fm>0.)src=mix(src,sampleLinear(nextImage,q),fm);}\n// Small cylindrical reflection on the shared card surface. Filter it out\n// when individual lenses are subpixel; keep both transition endpoints pure.\nif(stripeDensity>0.&&frameMix>0.&&frameMix<1.&&shadowOpacity<0.){float resolveLens=1.-smoothstep(.25,1.,fwidth(lensPhase));float highlight=pow(.5+.5*cos(6.2831853*lensPhase),8.)*.018*sin(3.14159265*frameMix)*resolveLens;src.rgb+=vec3(highlight)*src.a;}\nif(clampOutside<.5&&(any(lessThan(q,vec2(0)))||any(greaterThan(q,vec2(1)))))src=vec4(0);\n vec3 sourceEmission=vec3(0);float sourceLine=0.;\n if(applyCardClip>.5)src*=cardCoverage();\n if(src.a>0.&&(holographic>0.||contour>0.)){\n  vec2 optical=projected>.5?vec2(q.x,1.-q.y):q;\n  float phase=optical.x*.62+optical.y*.36+view.x*1.9+view.y*.8;\n  vec3 spectrum=rainbow(phase*2.2);\n  float bandPhase=optical.x*.65+optical.y*.4+view.x*1.9+view.y*.85;\n  float band=pow(max(0.,1.-abs(fract(bandPhase+.16)-.5)*2.),3.);\n  if(holographic>0.){\n   float coverage=1.;\n   if(hasHoloMask>.5){coverage=maskCoverage(texture(holoMask,q),holoChannel);if(fm>0.)coverage=mix(coverage,maskCoverage(texture(nextHoloMask,q),holoChannel),fm);}\n   // Reference optics modulate artwork in display color, before the\n   // independently composed linear HDR light. Do not tint linear texels.\n   vec3 base=srgb(src.rgb/max(src.a,.000001));\n   base=mix(base,base*(.64+spectrum*.7)+spectrum*.07,band*.48*holographic*coverage*foilStrength);\n   float micro=pow(hash(floor(optical*vec2(620.,868.))),28.);\n   vec2 cell=fract(optical*vec2(24.,34.))-.5;\n   float seed=hash(floor(optical*vec2(24.,34.)));\n   float star=pow(max(0.,1.-abs(cell.x)*18.),14.)*pow(max(0.,1.-abs(cell.y)*2.),6.)+pow(max(0.,1.-abs(cell.y)*18.),14.)*pow(max(0.,1.-abs(cell.x)*2.),6.);\n   base+=spectrum*(star*step(.965,seed)*starsStrength+micro*glitterStrength)*band*holographic*coverage;\n   float glare=pow(max(0.,1.-length((optical-vec2(.5+view.x,.6+view.y))*vec2(1.,.75))),5.);\n   base+=vec3(glare*glareStrength*holographic*coverage);\n   src.rgb=linearize(clamp(base,0.,1.))*src.a;\n  }\n  if(contour>0.){\n   float line;\n   if(hasEmissionMask>.5){line=maskCoverage(texture(emissionMask,q),emissionChannel);if(fm>0.)line=mix(line,maskCoverage(texture(nextEmissionMask,q),emissionChannel),fm);}\n   else{vec2 d=1./imageSize;line=max(0.,src.a-min(min(sampleAlpha(q+vec2(d.x,0),fm),sampleAlpha(q-vec2(d.x,0),fm)),min(sampleAlpha(q+vec2(0,d.y),fm),sampleAlpha(q-vec2(0,d.y),fm))));}\n   sourceLine=line*src.a;\n   sourceEmission=(spectrum*.85+vec3(.15))*sourceLine*contour*40.*smoothstep(.025,.42,band);\n  }\n }\n src*=opacity;vec4 dst=texture(previous,uv);vec3 cs=src.rgb/max(src.a,.000001),cd=dst.rgb/max(dst.a,.000001),blended=cs;if(blendMode==1)blended=cs+cd;if(blendMode==2)blended=cs*cd;if(blendMode==3)blended=cs+cd-cs*cd;\n color=vec4(src.rgb*(1.-dst.a)+dst.rgb*(1.-src.a)+blended*src.a*dst.a,src.a+dst.a*(1.-src.a));\n vec4 previousLight=emissionEnabled>.5?texture(previousEmission,uv):vec4(0);\n emitted=vec4(sourceEmission*opacity+previousLight.rgb*(1.-src.a),sourceLine*opacity+previousLight.a*(1.-src.a));}", y = "#version 300 es\nprecision highp float;in vec2 uv;out vec4 color;\nuniform sampler2D image,bloom,bloomWide,emissionTexture,aperture,backImage;\nuniform mat3 screenToCard;\nuniform float bloomIntensity,hdrEnabled,cameraEnabled,cardVisible,isBack,hasAperture,hasBack,cornerRadius,cardAspect,clipOnOutput;\nvec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(max(c,vec3(0)),vec3(1./2.4))-.055,step(vec3(.0031308),c));}\nvoid main(){\n float coverage=1.;\n if(cameraEnabled>.5){\n  if(cardVisible<.5){color=vec4(0);return;}\n  vec3 card=screenToCard*vec3(uv,1);vec2 q=card.xy/card.z;\n  vec2 e=abs((q-.5)*vec2(1.,cardAspect))-(vec2(.5,cardAspect*.5)-vec2(cornerRadius));\n  float distance=length(max(e,0.))+min(max(e.x,e.y),0.)-cornerRadius;\n  float aa=max(fwidth(distance),.000001);\n  coverage=1.-smoothstep(-aa*.5,aa*.5,distance);\n  if(hasAperture>.5)coverage=texture(aperture,q).a*step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.);\n  if(isBack>.5){vec4 back=hasBack>.5?texture(backImage,vec2(1.-q.x,q.y)):vec4(0);color=vec4(back.rgb*back.a,back.a)*coverage;return;}\n  if(clipOnOutput<.5)coverage=1.;\n }\n vec4 c=texture(image,uv);\n vec3 base=clamp(c.rgb/max(c.a,.000001),0.,1.);\n if(hdrEnabled>.5){\n  vec4 emission=texture(emissionTexture,uv);\n  vec3 halo=vec3(0);\n  if(bloomIntensity>0.)halo=(texture(bloom,uv).rgb*.55+texture(bloomWide,uv).rgb*.8)*emission.a*bloomIntensity*.85;\n  vec3 light=emission.rgb*.38+halo;\n  // Reference display mapping AFTER the independent HDR emission and both\n  // bloom scales. Base artwork stays unchanged wherever there is no light.\n  if(any(greaterThan(light,vec3(0))))base=1.-(1.-base)*exp(-max(light,vec3(0)));\n }\n color=vec4(srgb(base)*c.a,c.a)*coverage;\n}", b = "#version 300 es\nprecision highp float;in vec2 uv;out vec4 color;uniform sampler2D image;uniform vec2 stepSize;uniform float extract;\nvoid main(){vec3 c=vec3(0);float total=0.;for(int i=-4;i<=4;i++){float f=float(i),w=exp(-f*f/8.);vec3 v=texture(image,uv+stepSize*f).rgb;if(extract>.5)v=max(v-vec3(1.),vec3(0));c+=v*w;total+=w;}color=vec4(c/total,1.);}";
// sdk/src/renderer.ts
function x({ canvas: e, pixelRatio: t = 1, maxTextureBytes: n = 268435456 }) {
	let r = e.getContext("webgl2", {
		alpha: !0,
		premultipliedAlpha: !0,
		antialias: !1,
		preserveDrawingBuffer: !0
	});
	if (!r) throw Error("WebGL2 unavailable");
	if (!Number.isFinite(t) || t <= 0) throw Error("Invalid pixelRatio");
	let i = !1, a = 0, o, s = /* @__PURE__ */ new Map(), d = [], p = [], h = !1, x = 0, S = e.width, C = e.height, w = {
		yaw: 0,
		pitch: 0,
		time: 0
	}, T = [], E = [];
	function D() {
		if (i) throw Error("Renderer disposed");
		if (r.isContextLost()) throw Error("WebGL context lost: recreate renderer");
	}
	function O(e, t) {
		let n = r.createShader(e);
		if (T.push(n), r.shaderSource(n, t), r.compileShader(n), !r.getShaderParameter(n, r.COMPILE_STATUS)) throw Error(r.getShaderInfoLog(n) || "Shader error");
		return n;
	}
	function k(e) {
		let t = r.createProgram();
		if (E.push(t), r.attachShader(t, O(r.VERTEX_SHADER, _)), r.attachShader(t, O(r.FRAGMENT_SHADER, e)), r.linkProgram(t), !r.getProgramParameter(t, r.LINK_STATUS)) throw Error(r.getProgramInfoLog(t) || "Link error");
		return t;
	}
	let A, j, M;
	try {
		A = k(v), j = k(y), M = k(b);
	} catch (e) {
		throw T.forEach((e) => r.deleteShader(e)), E.forEach((e) => r.deleteProgram(e)), e;
	}
	let N = r.createVertexArray();
	r.bindVertexArray(N);
	function P() {
		let e = r.createTexture();
		if (!e) throw Error("Texture allocation failed");
		return r.bindTexture(r.TEXTURE_2D, e), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_MAG_FILTER, r.LINEAR), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), e;
	}
	function F(e) {
		e.forEach((e) => {
			r.deleteFramebuffer(e.framebuffer), r.deleteTexture(e.texture), e.emission && r.deleteTexture(e.emission);
		});
	}
	function I(e, t, n) {
		return n ? e * t * 32 + 16 * (Math.max(1, Math.round(e / 2)) * Math.max(1, Math.round(t / 2)) + Math.max(1, Math.round(e / 4)) * Math.max(1, Math.round(t / 4))) : e * t * 8;
	}
	function L(i, a) {
		if (D(), ![i, a].every((e) => Number.isFinite(e) && e > 0)) throw Error("Invalid render size");
		let o = Math.max(1, Math.round(i * t)), s = Math.max(1, Math.round(a * t));
		if (o > r.getParameter(r.MAX_TEXTURE_SIZE) || s > r.getParameter(r.MAX_TEXTURE_SIZE) || I(o, s, h) + x > n) throw Error("Render size exceeds texture budget");
		if (e.width === o && e.height === s && d.length) return;
		let c = [];
		try {
			for (let e = 0; e < 2; e++) {
				let e = P(), t = r.createFramebuffer();
				if (!t) throw r.deleteTexture(e), Error("Framebuffer allocation failed");
				let n = {
					texture: e,
					framebuffer: t,
					width: o,
					height: s
				};
				if (c.push(n), r.texImage2D(r.TEXTURE_2D, 0, h ? r.RGBA16F : r.SRGB8_ALPHA8, o, s, 0, r.RGBA, h ? r.HALF_FLOAT : r.UNSIGNED_BYTE, null), r.bindFramebuffer(r.FRAMEBUFFER, t), r.framebufferTexture2D(r.FRAMEBUFFER, r.COLOR_ATTACHMENT0, r.TEXTURE_2D, e, 0), h && (n.emission = P(), r.texImage2D(r.TEXTURE_2D, 0, r.RGBA16F, o, s, 0, r.RGBA, r.HALF_FLOAT, null), r.framebufferTexture2D(r.FRAMEBUFFER, r.COLOR_ATTACHMENT1, r.TEXTURE_2D, n.emission, 0)), r.drawBuffers(h ? [r.COLOR_ATTACHMENT0, r.COLOR_ATTACHMENT1] : [r.COLOR_ATTACHMENT0]), r.checkFramebufferStatus(r.FRAMEBUFFER) !== r.FRAMEBUFFER_COMPLETE) throw Error("Framebuffer unavailable");
			}
		} catch (e) {
			throw F(c), e;
		}
		F(d), F(p), p = [], d = c, e.width = o, e.height = s, S = i, C = a, r.bindFramebuffer(r.FRAMEBUFFER, null);
	}
	function R(e, t) {
		return r.getUniformLocation(e, t);
	}
	function z(e, t = 0) {
		r.activeTexture(r.TEXTURE0 + t), r.bindTexture(r.TEXTURE_2D, e);
	}
	return {
		async loadScene(t, i) {
			D(), c(t);
			let f = structuredClone(t), m = !!f.postEffects?.some((e) => e.intensity > 0) || f.layers.some((e) => e.effects?.some((e) => e.type === "contourGlow" && e.intensity > 0));
			if (m && !r.getExtension("EXT_color_buffer_float")) throw Error("HDR/Bloom requires EXT_color_buffer_float");
			let g = ++a, _ = /* @__PURE__ */ new Map(), v = 0;
			try {
				for (let t of l(f)) {
					let o;
					try {
						o = await i(t);
					} catch (e) {
						throw Error("Asset " + t + ": " + String(e));
					}
					if (D(), g !== a) throw Error("Scene load superseded");
					if (o.size > 67108864) throw Error("Asset too large: " + t);
					let s = URL.createObjectURL(o), c = new Image();
					try {
						if (c.src = s, await c.decode(), D(), g !== a) throw Error("Scene load superseded");
						if (c.width > r.getParameter(r.MAX_TEXTURE_SIZE) || c.height > r.getParameter(r.MAX_TEXTURE_SIZE)) throw Error("Texture too large: " + t);
						if (v += c.width * c.height * 4, v + I(e.width, e.height, m) > n) throw Error("Texture memory budget exceeded");
						let i = P();
						_.set(t, {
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
					let t = e.source.type === "image" ? e.source.path : e.source.frames[0], n = _.get(t);
					for (let t of u(e.material)) {
						let r = _.get(t);
						if (r.width !== n.width || r.height !== n.height) throw Error("Material dimensions mismatch: " + e.id);
					}
					if (e.source.type === "sequence") {
						let t = _.get(e.source.frames[0]);
						for (let n of [
							...e.source.frames,
							...e.material?.emissionFrames ?? [],
							...e.material?.holographicFrames ?? []
						]) {
							let r = _.get(n);
							if (r.width !== t.width || r.height !== t.height) throw Error("Sequence dimensions mismatch: " + e.id);
						}
					}
				}
				s.forEach((e) => r.deleteTexture(e.texture)), s = _, o = f, x = v, h !== m && (F(d), d = [], F(p), p = [], h = m);
			} catch (e) {
				throw _.forEach((e) => r.deleteTexture(e.texture)), e;
			}
		},
		setInput(e) {
			D();
			for (let t of [
				"yaw",
				"pitch",
				"time"
			]) if (e[t] !== void 0 && !Number.isFinite(e[t])) throw Error("Invalid input: " + t);
			if (e.pointer && ![e.pointer.x, e.pointer.y].every(Number.isFinite)) throw Error("Invalid pointer");
			w = {
				...w,
				...e
			};
		},
		resize: L,
		render() {
			if (D(), !o) throw Error("No scene loaded");
			d.length || L(S, C), r.bindVertexArray(N), r.disable(r.BLEND), r.viewport(0, 0, e.width, e.height), r.bindFramebuffer(r.FRAMEBUFFER, d[0].framebuffer);
			let t = o.canvas.background ?? "#00000000", n = [
				0,
				2,
				4,
				6
			].map((e, n) => n === 3 && t.length === 7 ? 1 : parseInt(t.slice(e + 1, e + 3), 16) / 255), i = (e) => e <= .04045 ? e / 12.92 : ((e + .055) / 1.055) ** 2.4;
			r.clearColor(i(n[0]) * n[3], i(n[1]) * n[3], i(n[2]) * n[3], n[3]), r.clear(r.COLOR_BUFFER_BIT), h && r.clearBufferfv(r.COLOR, 1, new Float32Array([
				0,
				0,
				0,
				0
			]));
			let a = o.camera ? m(o, w, e.width / e.height) : void 0, c = a ? g(a.matrix, o, {
				x: o.canvas.width / 2,
				y: o.canvas.height / 2,
				rotation: 0,
				anchor: [.5, .5],
				scale: [1, 1]
			}, o.canvas.width, o.canvas.height) : void 0, l = !!a && o.layers.some((e) => e.clipToCard === !1), u = 0;
			r.useProgram(A), r.uniform1i(R(A, "aperture"), 7), z(o.clipMask ? s.get(o.clipMask).texture : s.values().next().value.texture, 7), c && r.uniformMatrix3fv(R(A, "screenToCard"), !1, c), r.uniform1f(R(A, "hasAperture"), +!!o.clipMask), r.uniform1f(R(A, "cornerRadius"), (o.presentation?.cornerRadius ?? 0) / o.canvas.width), r.uniform1f(R(A, "cardAspect"), o.canvas.height / o.canvas.width), r.uniform1i(R(A, "image"), 0), r.uniform1i(R(A, "previous"), 1), r.uniform1i(R(A, "previousEmission"), 8), r.uniform1f(R(A, "emissionEnabled"), +!!h), r.uniform2f(R(A, "canvasSize"), o.canvas.width, o.canvas.height);
			for (let e of o.layers) {
				if (a && !a.front) continue;
				let t = e.effects?.find((e) => e.type === "shadow");
				if (t?.intensity === 0) continue;
				r.uniform1f(R(A, "shadowOpacity"), t?.intensity ?? -1), r.uniform1f(R(A, "shadowSoftness"), t?.softness ?? 2), r.uniform1f(R(A, "applyCardClip"), l && e.clipToCard !== !1 ? 1 : 0);
				let n = f(e, o, w), i = e.source.type === "image" ? [e.source.path] : e.source.frames, c = s.get(i[n.frameIndex]), p = s.get(i[n.nextFrame]), m = a ? g(a.matrix, o, {
					...n,
					z: e.transform?.z
				}, c.width, c.height) : void 0;
				if (a && !m) continue;
				r.uniform1f(R(A, "projected"), +!!a), m && r.uniformMatrix3fv(R(A, "screenToLayer"), !1, m), r.uniform1f(R(A, "clampOutside"), +(e.overflow === "clamp"));
				let h = e.material ?? {};
				r.uniform1i(R(A, "holoChannel"), [
					"coverage",
					"alpha",
					"luminance"
				].indexOf(h.holographicChannel ?? "coverage")), r.uniform1i(R(A, "emissionChannel"), [
					"coverage",
					"alpha",
					"luminance"
				].indexOf(h.emissionChannel ?? "coverage"));
				let _ = h.holographicFrames?.[n.frameIndex] ?? h.holographicMask, v = h.emissionFrames?.[n.frameIndex] ?? h.emissionMask, y = _ ? s.get(_) : c, b = v ? s.get(v) : c, x = h.holographicFrames?.[n.nextFrame] ?? h.holographicMask, S = h.emissionFrames?.[n.nextFrame] ?? h.emissionMask;
				z(p.texture, 4), z(x ? s.get(x).texture : p.texture, 5), z(S ? s.get(S).texture : p.texture, 6), r.uniform1i(R(A, "nextImage"), 4), r.uniform1i(R(A, "nextHoloMask"), 5), r.uniform1i(R(A, "nextEmissionMask"), 6), r.uniform1f(R(A, "frameMix"), n.mix), r.uniform1f(R(A, "stripeDensity"), n.stripeDensity), z(y.texture, 2), z(b.texture, 3), r.uniform1i(R(A, "holoMask"), 2), r.uniform1i(R(A, "emissionMask"), 3), r.uniform1f(R(A, "hasHoloMask"), +!!_), r.uniform1f(R(A, "hasEmissionMask"), +!!v);
				let C = e.effects?.find((e) => e.type === "holographic");
				r.uniform1f(R(A, "foilStrength"), C?.foil ?? 1), r.uniform1f(R(A, "glitterStrength"), C?.glitter ?? .12), r.uniform1f(R(A, "starsStrength"), C?.stars ?? .65), r.uniform1f(R(A, "glareStrength"), C?.glare ?? .12), r.uniform1f(R(A, "holographic"), C?.intensity ?? 0), r.uniform1f(R(A, "contour"), e.effects?.find((e) => e.type === "contourGlow")?.intensity ?? 0), r.uniform2f(R(A, "view"), a?.view[0] ?? Math.sin(w.yaw % 360 * Math.PI / 180) * .65, a?.view[1] ?? Math.sin(w.pitch % 360 * Math.PI / 180) * .65), r.uniform1i(R(A, "blendMode"), [
					"normal",
					"add",
					"multiply",
					"screen"
				].indexOf(e.blendMode ?? "normal")), z(c.texture), z(d[u].texture, 1), z(d[u].emission ?? c.texture, 8);
				let T = 1 - u;
				r.bindFramebuffer(r.FRAMEBUFFER, d[T].framebuffer), r.uniform2f(R(A, "imageSize"), c.width, c.height), r.uniform2f(R(A, "position"), n.x, n.y), r.uniform2fv(R(A, "anchor"), n.anchor), r.uniform2fv(R(A, "scale"), n.scale), r.uniform1f(R(A, "angle"), n.rotation), r.uniform1f(R(A, "opacity"), n.opacity), r.drawArrays(r.TRIANGLES, 0, 3), u = T;
			}
			let _ = a && !a.front ? 0 : o.postEffects?.[0]?.intensity ?? 0;
			if (_ > 0) {
				if (!p.length) try {
					for (let t = 0; t < 4; t++) {
						let n = P(), i = r.createFramebuffer();
						if (!i) throw r.deleteTexture(n), Error("Bloom framebuffer allocation failed");
						let a = t < 2 ? 2 : 4, o = Math.max(1, Math.round(e.width / a)), s = Math.max(1, Math.round(e.height / a)), c = {
							texture: n,
							framebuffer: i,
							width: o,
							height: s
						};
						if (p.push(c), r.texImage2D(r.TEXTURE_2D, 0, r.RGBA16F, o, s, 0, r.RGBA, r.HALF_FLOAT, null), r.bindFramebuffer(r.FRAMEBUFFER, i), r.framebufferTexture2D(r.FRAMEBUFFER, r.COLOR_ATTACHMENT0, r.TEXTURE_2D, n, 0), r.checkFramebufferStatus(r.FRAMEBUFFER) !== r.FRAMEBUFFER_COMPLETE) throw Error("Bloom framebuffer unavailable");
					}
				} catch (e) {
					throw F(p), p = [], e;
				}
				r.useProgram(M), r.uniform1i(R(M, "image"), 0);
				for (let e = 0; e < 4; e++) {
					let t = p[e];
					r.bindFramebuffer(r.FRAMEBUFFER, t.framebuffer), r.viewport(0, 0, t.width, t.height), z(e === 0 ? d[u].emission : p[e - 1].texture), r.uniform2f(R(M, "stepSize"), e === 0 ? 1.2 / p[0].width : e === 2 ? 5 / p[1].width : 0, e === 1 ? 1.2 / p[0].height : e === 3 ? 2.5 / p[2].height : 0), r.uniform1f(R(M, "extract"), +(e === 0)), r.drawArrays(r.TRIANGLES, 0, 3);
				}
			}
			r.bindFramebuffer(r.FRAMEBUFFER, null), r.viewport(0, 0, e.width, e.height), r.useProgram(j), z(d[u].texture), z(_ > 0 ? p[1].texture : d[u].texture, 1), r.uniform1i(R(j, "bloom"), 1), r.uniform1f(R(j, "bloomIntensity"), _), r.uniform1i(R(j, "image"), 0), z(h ? d[u].emission : d[u].texture, 4), z(_ > 0 ? p[3].texture : d[u].texture, 5), r.uniform1i(R(j, "emissionTexture"), 4), r.uniform1i(R(j, "bloomWide"), 5), r.uniform1f(R(j, "hdrEnabled"), +!!h), r.uniform1f(R(j, "cameraEnabled"), +!!a), r.uniform1f(R(j, "clipOnOutput"), +!l), r.uniform1f(R(j, "cardVisible"), +!!c), r.uniform1f(R(j, "isBack"), a && !a.front ? 1 : 0), c && r.uniformMatrix3fv(R(j, "screenToCard"), !1, c), z(o.clipMask ? s.get(o.clipMask).texture : d[u].texture, 2), r.uniform1i(R(j, "aperture"), 2), r.uniform1f(R(j, "hasAperture"), +!!o.clipMask);
			let v = o.presentation?.back;
			z(v ? s.get(v).texture : d[u].texture, 3), r.uniform1i(R(j, "backImage"), 3), r.uniform1f(R(j, "hasBack"), +!!v), r.uniform1f(R(j, "cornerRadius"), (o.presentation?.cornerRadius ?? 0) / o.canvas.width), r.uniform1f(R(j, "cardAspect"), o.canvas.height / o.canvas.width), r.drawArrays(r.TRIANGLES, 0, 3);
		},
		dispose() {
			i || (i = !0, a++, s.forEach((e) => r.deleteTexture(e.texture)), s.clear(), F(d), F(p), d = [], p = [], T.forEach((e) => r.deleteShader(e)), E.forEach((e) => r.deleteProgram(e)), r.deleteVertexArray(N), o = void 0);
		}
	};
}
export { l as assetPaths, x as createRenderer, f as evaluateLayer, d as mapAngleToFrame, c as validateScene };
