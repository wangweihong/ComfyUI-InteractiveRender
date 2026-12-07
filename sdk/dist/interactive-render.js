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
var e = o, t = {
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
		}
	},
	required: ["id", "source"],
	additionalProperties: !1
}, n = ((e) => {
	let t = 0;
	for (let n of e) t++;
	return t;
}), r = /* @__PURE__ */ RegExp("^#[0-9a-fA-F]{6}([0-9a-fA-F]{2})?$", "u"), i = /* @__PURE__ */ RegExp("^[A-Za-z0-9_-]+$", "u"), a = /* @__PURE__ */ RegExp("^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$", "u");
function o(e, { instancePath: s = "", parentData: c, parentDataProperty: l, rootData: u = e } = {}) {
	let d = null, f = 0;
	if (e && typeof e == "object" && !Array.isArray(e)) {
		if (e.version === void 0) {
			let e = {
				instancePath: s,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "version" },
				message: "must have required property 'version'"
			};
			d === null ? d = [e] : d.push(e), f++;
		}
		if (e.name === void 0) {
			let e = {
				instancePath: s,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "name" },
				message: "must have required property 'name'"
			};
			d === null ? d = [e] : d.push(e), f++;
		}
		if (e.canvas === void 0) {
			let e = {
				instancePath: s,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "canvas" },
				message: "must have required property 'canvas'"
			};
			d === null ? d = [e] : d.push(e), f++;
		}
		if (e.layers === void 0) {
			let e = {
				instancePath: s,
				schemaPath: "#/required",
				keyword: "required",
				params: { missingProperty: "layers" },
				message: "must have required property 'layers'"
			};
			d === null ? d = [e] : d.push(e), f++;
		}
		for (let t in e) if (t !== "version" && t !== "name" && t !== "canvas" && t !== "layers" && t !== "postEffects" && t !== "presentation") {
			let e = {
				instancePath: s,
				schemaPath: "#/additionalProperties",
				keyword: "additionalProperties",
				params: { additionalProperty: t },
				message: "must NOT have additional properties"
			};
			d === null ? d = [e] : d.push(e), f++;
		}
		if (e.version !== void 0 && e.version !== "1.0") {
			let e = {
				instancePath: s + "/version",
				schemaPath: "#/properties/version/const",
				keyword: "const",
				params: { allowedValue: "1.0" },
				message: "must be equal to constant"
			};
			d === null ? d = [e] : d.push(e), f++;
		}
		if (e.name !== void 0) {
			let t = e.name;
			if (typeof t == "string") {
				if (n(t) > 200) {
					let e = {
						instancePath: s + "/name",
						schemaPath: "#/properties/name/maxLength",
						keyword: "maxLength",
						params: { limit: 200 },
						message: "must NOT have more than 200 characters"
					};
					d === null ? d = [e] : d.push(e), f++;
				}
			} else {
				let e = {
					instancePath: s + "/name",
					schemaPath: "#/properties/name/type",
					keyword: "type",
					params: { type: "string" },
					message: "must be string"
				};
				d === null ? d = [e] : d.push(e), f++;
			}
		}
		if (e.canvas !== void 0) {
			let t = e.canvas;
			if (t && typeof t == "object" && !Array.isArray(t)) {
				if (t.width === void 0) {
					let e = {
						instancePath: s + "/canvas",
						schemaPath: "#/properties/canvas/required",
						keyword: "required",
						params: { missingProperty: "width" },
						message: "must have required property 'width'"
					};
					d === null ? d = [e] : d.push(e), f++;
				}
				if (t.height === void 0) {
					let e = {
						instancePath: s + "/canvas",
						schemaPath: "#/properties/canvas/required",
						keyword: "required",
						params: { missingProperty: "height" },
						message: "must have required property 'height'"
					};
					d === null ? d = [e] : d.push(e), f++;
				}
				for (let e in t) if (e !== "width" && e !== "height" && e !== "background") {
					let t = {
						instancePath: s + "/canvas",
						schemaPath: "#/properties/canvas/additionalProperties",
						keyword: "additionalProperties",
						params: { additionalProperty: e },
						message: "must NOT have additional properties"
					};
					d === null ? d = [t] : d.push(t), f++;
				}
				if (t.width !== void 0) {
					let e = t.width;
					if (typeof e != "number" || e % 1 || isNaN(e) || !isFinite(e)) {
						let e = {
							instancePath: s + "/canvas/width",
							schemaPath: "#/properties/canvas/properties/width/type",
							keyword: "type",
							params: { type: "integer" },
							message: "must be integer"
						};
						d === null ? d = [e] : d.push(e), f++;
					}
					if (typeof e == "number" && isFinite(e)) {
						if (e > 8192 || isNaN(e)) {
							let e = {
								instancePath: s + "/canvas/width",
								schemaPath: "#/properties/canvas/properties/width/maximum",
								keyword: "maximum",
								params: {
									comparison: "<=",
									limit: 8192
								},
								message: "must be <= 8192"
							};
							d === null ? d = [e] : d.push(e), f++;
						}
						if (e < 1 || isNaN(e)) {
							let e = {
								instancePath: s + "/canvas/width",
								schemaPath: "#/properties/canvas/properties/width/minimum",
								keyword: "minimum",
								params: {
									comparison: ">=",
									limit: 1
								},
								message: "must be >= 1"
							};
							d === null ? d = [e] : d.push(e), f++;
						}
					}
				}
				if (t.height !== void 0) {
					let e = t.height;
					if (typeof e != "number" || e % 1 || isNaN(e) || !isFinite(e)) {
						let e = {
							instancePath: s + "/canvas/height",
							schemaPath: "#/properties/canvas/properties/height/type",
							keyword: "type",
							params: { type: "integer" },
							message: "must be integer"
						};
						d === null ? d = [e] : d.push(e), f++;
					}
					if (typeof e == "number" && isFinite(e)) {
						if (e > 8192 || isNaN(e)) {
							let e = {
								instancePath: s + "/canvas/height",
								schemaPath: "#/properties/canvas/properties/height/maximum",
								keyword: "maximum",
								params: {
									comparison: "<=",
									limit: 8192
								},
								message: "must be <= 8192"
							};
							d === null ? d = [e] : d.push(e), f++;
						}
						if (e < 1 || isNaN(e)) {
							let e = {
								instancePath: s + "/canvas/height",
								schemaPath: "#/properties/canvas/properties/height/minimum",
								keyword: "minimum",
								params: {
									comparison: ">=",
									limit: 1
								},
								message: "must be >= 1"
							};
							d === null ? d = [e] : d.push(e), f++;
						}
					}
				}
				if (t.background !== void 0) {
					let e = t.background;
					if (typeof e == "string") {
						if (!r.test(e)) {
							let e = {
								instancePath: s + "/canvas/background",
								schemaPath: "#/properties/canvas/properties/background/pattern",
								keyword: "pattern",
								params: { pattern: "^#[0-9a-fA-F]{6}([0-9a-fA-F]{2})?$" },
								message: "must match pattern \"^#[0-9a-fA-F]{6}([0-9a-fA-F]{2})?$\""
							};
							d === null ? d = [e] : d.push(e), f++;
						}
					} else {
						let e = {
							instancePath: s + "/canvas/background",
							schemaPath: "#/properties/canvas/properties/background/type",
							keyword: "type",
							params: { type: "string" },
							message: "must be string"
						};
						d === null ? d = [e] : d.push(e), f++;
					}
				}
			} else {
				let e = {
					instancePath: s + "/canvas",
					schemaPath: "#/properties/canvas/type",
					keyword: "type",
					params: { type: "object" },
					message: "must be object"
				};
				d === null ? d = [e] : d.push(e), f++;
			}
		}
		if (e.layers !== void 0) {
			let r = e.layers;
			if (Array.isArray(r)) {
				if (r.length > 256) {
					let e = {
						instancePath: s + "/layers",
						schemaPath: "#/properties/layers/maxItems",
						keyword: "maxItems",
						params: { limit: 256 },
						message: "must NOT have more than 256 items"
					};
					d === null ? d = [e] : d.push(e), f++;
				}
				if (r.length < 1) {
					let e = {
						instancePath: s + "/layers",
						schemaPath: "#/properties/layers/minItems",
						keyword: "minItems",
						params: { limit: 1 },
						message: "must NOT have fewer than 1 items"
					};
					d === null ? d = [e] : d.push(e), f++;
				}
				let e = r.length;
				for (let o = 0; o < e; o++) {
					let e = r[o];
					if (e && typeof e == "object" && !Array.isArray(e)) {
						if (e.id === void 0) {
							let e = {
								instancePath: s + "/layers/" + o,
								schemaPath: "#/$defs/layer/required",
								keyword: "required",
								params: { missingProperty: "id" },
								message: "must have required property 'id'"
							};
							d === null ? d = [e] : d.push(e), f++;
						}
						if (e.source === void 0) {
							let e = {
								instancePath: s + "/layers/" + o,
								schemaPath: "#/$defs/layer/required",
								keyword: "required",
								params: { missingProperty: "source" },
								message: "must have required property 'source'"
							};
							d === null ? d = [e] : d.push(e), f++;
						}
						for (let t in e) if (t !== "id" && t !== "source" && t !== "transform" && t !== "opacity" && t !== "blendMode" && t !== "behaviors" && t !== "material" && t !== "effects") {
							let e = {
								instancePath: s + "/layers/" + o,
								schemaPath: "#/$defs/layer/additionalProperties",
								keyword: "additionalProperties",
								params: { additionalProperty: t },
								message: "must NOT have additional properties"
							};
							d === null ? d = [e] : d.push(e), f++;
						}
						if (e.id !== void 0) {
							let t = e.id;
							if (typeof t == "string") {
								if (n(t) > 80) {
									let e = {
										instancePath: s + "/layers/" + o + "/id",
										schemaPath: "#/$defs/layer/properties/id/maxLength",
										keyword: "maxLength",
										params: { limit: 80 },
										message: "must NOT have more than 80 characters"
									};
									d === null ? d = [e] : d.push(e), f++;
								}
								if (!i.test(t)) {
									let e = {
										instancePath: s + "/layers/" + o + "/id",
										schemaPath: "#/$defs/layer/properties/id/pattern",
										keyword: "pattern",
										params: { pattern: "^[A-Za-z0-9_-]+$" },
										message: "must match pattern \"^[A-Za-z0-9_-]+$\""
									};
									d === null ? d = [e] : d.push(e), f++;
								}
							} else {
								let e = {
									instancePath: s + "/layers/" + o + "/id",
									schemaPath: "#/$defs/layer/properties/id/type",
									keyword: "type",
									params: { type: "string" },
									message: "must be string"
								};
								d === null ? d = [e] : d.push(e), f++;
							}
						}
						if (e.source !== void 0) {
							let t = e.source, r = f, i = !1, c = null, l = f;
							if (t && typeof t == "object" && !Array.isArray(t)) {
								if (t.type === void 0) {
									let e = {
										instancePath: s + "/layers/" + o + "/source",
										schemaPath: "#/$defs/layer/properties/source/oneOf/0/required",
										keyword: "required",
										params: { missingProperty: "type" },
										message: "must have required property 'type'"
									};
									d === null ? d = [e] : d.push(e), f++;
								}
								if (t.path === void 0) {
									let e = {
										instancePath: s + "/layers/" + o + "/source",
										schemaPath: "#/$defs/layer/properties/source/oneOf/0/required",
										keyword: "required",
										params: { missingProperty: "path" },
										message: "must have required property 'path'"
									};
									d === null ? d = [e] : d.push(e), f++;
								}
								for (let e in t) if (e !== "type" && e !== "path") {
									let t = {
										instancePath: s + "/layers/" + o + "/source",
										schemaPath: "#/$defs/layer/properties/source/oneOf/0/additionalProperties",
										keyword: "additionalProperties",
										params: { additionalProperty: e },
										message: "must NOT have additional properties"
									};
									d === null ? d = [t] : d.push(t), f++;
								}
								if (t.type !== void 0 && t.type !== "image") {
									let e = {
										instancePath: s + "/layers/" + o + "/source/type",
										schemaPath: "#/$defs/layer/properties/source/oneOf/0/properties/type/const",
										keyword: "const",
										params: { allowedValue: "image" },
										message: "must be equal to constant"
									};
									d === null ? d = [e] : d.push(e), f++;
								}
								if (t.path !== void 0) {
									let e = t.path;
									if (typeof e == "string") {
										if (n(e) > 240) {
											let e = {
												instancePath: s + "/layers/" + o + "/source/path",
												schemaPath: "#/$defs/layer/properties/source/oneOf/0/properties/path/maxLength",
												keyword: "maxLength",
												params: { limit: 240 },
												message: "must NOT have more than 240 characters"
											};
											d === null ? d = [e] : d.push(e), f++;
										}
										if (!a.test(e)) {
											let e = {
												instancePath: s + "/layers/" + o + "/source/path",
												schemaPath: "#/$defs/layer/properties/source/oneOf/0/properties/path/pattern",
												keyword: "pattern",
												params: { pattern: "^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$" },
												message: "must match pattern \"^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$\""
											};
											d === null ? d = [e] : d.push(e), f++;
										}
									} else {
										let e = {
											instancePath: s + "/layers/" + o + "/source/path",
											schemaPath: "#/$defs/layer/properties/source/oneOf/0/properties/path/type",
											keyword: "type",
											params: { type: "string" },
											message: "must be string"
										};
										d === null ? d = [e] : d.push(e), f++;
									}
								}
							} else {
								let e = {
									instancePath: s + "/layers/" + o + "/source",
									schemaPath: "#/$defs/layer/properties/source/oneOf/0/type",
									keyword: "type",
									params: { type: "object" },
									message: "must be object"
								};
								d === null ? d = [e] : d.push(e), f++;
							}
							var p = l === f;
							p && (i = !0, c = 0);
							let u = f;
							if (t && typeof t == "object" && !Array.isArray(t)) {
								if (t.type === void 0) {
									let e = {
										instancePath: s + "/layers/" + o + "/source",
										schemaPath: "#/$defs/layer/properties/source/oneOf/1/required",
										keyword: "required",
										params: { missingProperty: "type" },
										message: "must have required property 'type'"
									};
									d === null ? d = [e] : d.push(e), f++;
								}
								if (t.frames === void 0) {
									let e = {
										instancePath: s + "/layers/" + o + "/source",
										schemaPath: "#/$defs/layer/properties/source/oneOf/1/required",
										keyword: "required",
										params: { missingProperty: "frames" },
										message: "must have required property 'frames'"
									};
									d === null ? d = [e] : d.push(e), f++;
								}
								for (let e in t) if (e !== "type" && e !== "frames") {
									let t = {
										instancePath: s + "/layers/" + o + "/source",
										schemaPath: "#/$defs/layer/properties/source/oneOf/1/additionalProperties",
										keyword: "additionalProperties",
										params: { additionalProperty: e },
										message: "must NOT have additional properties"
									};
									d === null ? d = [t] : d.push(t), f++;
								}
								if (t.type !== void 0 && t.type !== "sequence") {
									let e = {
										instancePath: s + "/layers/" + o + "/source/type",
										schemaPath: "#/$defs/layer/properties/source/oneOf/1/properties/type/const",
										keyword: "const",
										params: { allowedValue: "sequence" },
										message: "must be equal to constant"
									};
									d === null ? d = [e] : d.push(e), f++;
								}
								if (t.frames !== void 0) {
									let e = t.frames;
									if (Array.isArray(e)) {
										if (e.length > 256) {
											let e = {
												instancePath: s + "/layers/" + o + "/source/frames",
												schemaPath: "#/$defs/layer/properties/source/oneOf/1/properties/frames/maxItems",
												keyword: "maxItems",
												params: { limit: 256 },
												message: "must NOT have more than 256 items"
											};
											d === null ? d = [e] : d.push(e), f++;
										}
										if (e.length < 1) {
											let e = {
												instancePath: s + "/layers/" + o + "/source/frames",
												schemaPath: "#/$defs/layer/properties/source/oneOf/1/properties/frames/minItems",
												keyword: "minItems",
												params: { limit: 1 },
												message: "must NOT have fewer than 1 items"
											};
											d === null ? d = [e] : d.push(e), f++;
										}
										let t = e.length;
										for (let r = 0; r < t; r++) {
											let t = e[r];
											if (typeof t == "string") {
												if (n(t) > 240) {
													let e = {
														instancePath: s + "/layers/" + o + "/source/frames/" + r,
														schemaPath: "#/$defs/layer/properties/source/oneOf/1/properties/frames/items/maxLength",
														keyword: "maxLength",
														params: { limit: 240 },
														message: "must NOT have more than 240 characters"
													};
													d === null ? d = [e] : d.push(e), f++;
												}
												if (!a.test(t)) {
													let e = {
														instancePath: s + "/layers/" + o + "/source/frames/" + r,
														schemaPath: "#/$defs/layer/properties/source/oneOf/1/properties/frames/items/pattern",
														keyword: "pattern",
														params: { pattern: "^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$" },
														message: "must match pattern \"^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$\""
													};
													d === null ? d = [e] : d.push(e), f++;
												}
											} else {
												let e = {
													instancePath: s + "/layers/" + o + "/source/frames/" + r,
													schemaPath: "#/$defs/layer/properties/source/oneOf/1/properties/frames/items/type",
													keyword: "type",
													params: { type: "string" },
													message: "must be string"
												};
												d === null ? d = [e] : d.push(e), f++;
											}
										}
									} else {
										let e = {
											instancePath: s + "/layers/" + o + "/source/frames",
											schemaPath: "#/$defs/layer/properties/source/oneOf/1/properties/frames/type",
											keyword: "type",
											params: { type: "array" },
											message: "must be array"
										};
										d === null ? d = [e] : d.push(e), f++;
									}
								}
							} else {
								let e = {
									instancePath: s + "/layers/" + o + "/source",
									schemaPath: "#/$defs/layer/properties/source/oneOf/1/type",
									keyword: "type",
									params: { type: "object" },
									message: "must be object"
								};
								d === null ? d = [e] : d.push(e), f++;
							}
							var p = u === f;
							if (p && i ? (i = !1, c = [c, 1]) : p && (i = !0, c = 1), i) f = r, d !== null && (r ? d.length = r : d = null);
							else {
								let e = {
									instancePath: s + "/layers/" + o + "/source",
									schemaPath: "#/$defs/layer/properties/source/oneOf",
									keyword: "oneOf",
									params: { passingSchemas: c },
									message: "must match exactly one schema in oneOf"
								};
								d === null ? d = [e] : d.push(e), f++;
							}
						}
						if (e.transform !== void 0) {
							let t = e.transform;
							if (t && typeof t == "object" && !Array.isArray(t)) {
								for (let e in t) if (e !== "position" && e !== "anchor" && e !== "scale" && e !== "rotation") {
									let t = {
										instancePath: s + "/layers/" + o + "/transform",
										schemaPath: "#/$defs/layer/properties/transform/additionalProperties",
										keyword: "additionalProperties",
										params: { additionalProperty: e },
										message: "must NOT have additional properties"
									};
									d === null ? d = [t] : d.push(t), f++;
								}
								if (t.position !== void 0) {
									let e = t.position;
									if (Array.isArray(e)) {
										if (e.length > 2) {
											let e = {
												instancePath: s + "/layers/" + o + "/transform/position",
												schemaPath: "#/$defs/layer/properties/transform/properties/position/maxItems",
												keyword: "maxItems",
												params: { limit: 2 },
												message: "must NOT have more than 2 items"
											};
											d === null ? d = [e] : d.push(e), f++;
										}
										if (e.length < 2) {
											let e = {
												instancePath: s + "/layers/" + o + "/transform/position",
												schemaPath: "#/$defs/layer/properties/transform/properties/position/minItems",
												keyword: "minItems",
												params: { limit: 2 },
												message: "must NOT have fewer than 2 items"
											};
											d === null ? d = [e] : d.push(e), f++;
										}
										let t = e.length;
										for (let n = 0; n < t; n++) {
											let t = e[n];
											if (typeof t == "number" && isFinite(t)) {
												if (t > 1e6 || isNaN(t)) {
													let e = {
														instancePath: s + "/layers/" + o + "/transform/position/" + n,
														schemaPath: "#/$defs/layer/properties/transform/properties/position/items/maximum",
														keyword: "maximum",
														params: {
															comparison: "<=",
															limit: 1e6
														},
														message: "must be <= 1000000"
													};
													d === null ? d = [e] : d.push(e), f++;
												}
												if (t < -1e6 || isNaN(t)) {
													let e = {
														instancePath: s + "/layers/" + o + "/transform/position/" + n,
														schemaPath: "#/$defs/layer/properties/transform/properties/position/items/minimum",
														keyword: "minimum",
														params: {
															comparison: ">=",
															limit: -1e6
														},
														message: "must be >= -1000000"
													};
													d === null ? d = [e] : d.push(e), f++;
												}
											} else {
												let e = {
													instancePath: s + "/layers/" + o + "/transform/position/" + n,
													schemaPath: "#/$defs/layer/properties/transform/properties/position/items/type",
													keyword: "type",
													params: { type: "number" },
													message: "must be number"
												};
												d === null ? d = [e] : d.push(e), f++;
											}
										}
									} else {
										let e = {
											instancePath: s + "/layers/" + o + "/transform/position",
											schemaPath: "#/$defs/layer/properties/transform/properties/position/type",
											keyword: "type",
											params: { type: "array" },
											message: "must be array"
										};
										d === null ? d = [e] : d.push(e), f++;
									}
								}
								if (t.anchor !== void 0) {
									let e = t.anchor;
									if (Array.isArray(e)) {
										if (e.length > 2) {
											let e = {
												instancePath: s + "/layers/" + o + "/transform/anchor",
												schemaPath: "#/$defs/layer/properties/transform/properties/anchor/maxItems",
												keyword: "maxItems",
												params: { limit: 2 },
												message: "must NOT have more than 2 items"
											};
											d === null ? d = [e] : d.push(e), f++;
										}
										if (e.length < 2) {
											let e = {
												instancePath: s + "/layers/" + o + "/transform/anchor",
												schemaPath: "#/$defs/layer/properties/transform/properties/anchor/minItems",
												keyword: "minItems",
												params: { limit: 2 },
												message: "must NOT have fewer than 2 items"
											};
											d === null ? d = [e] : d.push(e), f++;
										}
										let t = e.length;
										for (let n = 0; n < t; n++) {
											let t = e[n];
											if (typeof t == "number" && isFinite(t)) {
												if (t > 1 || isNaN(t)) {
													let e = {
														instancePath: s + "/layers/" + o + "/transform/anchor/" + n,
														schemaPath: "#/$defs/layer/properties/transform/properties/anchor/items/maximum",
														keyword: "maximum",
														params: {
															comparison: "<=",
															limit: 1
														},
														message: "must be <= 1"
													};
													d === null ? d = [e] : d.push(e), f++;
												}
												if (t < 0 || isNaN(t)) {
													let e = {
														instancePath: s + "/layers/" + o + "/transform/anchor/" + n,
														schemaPath: "#/$defs/layer/properties/transform/properties/anchor/items/minimum",
														keyword: "minimum",
														params: {
															comparison: ">=",
															limit: 0
														},
														message: "must be >= 0"
													};
													d === null ? d = [e] : d.push(e), f++;
												}
											} else {
												let e = {
													instancePath: s + "/layers/" + o + "/transform/anchor/" + n,
													schemaPath: "#/$defs/layer/properties/transform/properties/anchor/items/type",
													keyword: "type",
													params: { type: "number" },
													message: "must be number"
												};
												d === null ? d = [e] : d.push(e), f++;
											}
										}
									} else {
										let e = {
											instancePath: s + "/layers/" + o + "/transform/anchor",
											schemaPath: "#/$defs/layer/properties/transform/properties/anchor/type",
											keyword: "type",
											params: { type: "array" },
											message: "must be array"
										};
										d === null ? d = [e] : d.push(e), f++;
									}
								}
								if (t.scale !== void 0) {
									let e = t.scale;
									if (Array.isArray(e)) {
										if (e.length > 2) {
											let e = {
												instancePath: s + "/layers/" + o + "/transform/scale",
												schemaPath: "#/$defs/layer/properties/transform/properties/scale/maxItems",
												keyword: "maxItems",
												params: { limit: 2 },
												message: "must NOT have more than 2 items"
											};
											d === null ? d = [e] : d.push(e), f++;
										}
										if (e.length < 2) {
											let e = {
												instancePath: s + "/layers/" + o + "/transform/scale",
												schemaPath: "#/$defs/layer/properties/transform/properties/scale/minItems",
												keyword: "minItems",
												params: { limit: 2 },
												message: "must NOT have fewer than 2 items"
											};
											d === null ? d = [e] : d.push(e), f++;
										}
										let t = e.length;
										for (let n = 0; n < t; n++) {
											let t = e[n];
											if (typeof t == "number" && isFinite(t)) {
												if (t > 100 || isNaN(t)) {
													let e = {
														instancePath: s + "/layers/" + o + "/transform/scale/" + n,
														schemaPath: "#/$defs/layer/properties/transform/properties/scale/items/maximum",
														keyword: "maximum",
														params: {
															comparison: "<=",
															limit: 100
														},
														message: "must be <= 100"
													};
													d === null ? d = [e] : d.push(e), f++;
												}
												if (t < .001 || isNaN(t)) {
													let e = {
														instancePath: s + "/layers/" + o + "/transform/scale/" + n,
														schemaPath: "#/$defs/layer/properties/transform/properties/scale/items/minimum",
														keyword: "minimum",
														params: {
															comparison: ">=",
															limit: .001
														},
														message: "must be >= 0.001"
													};
													d === null ? d = [e] : d.push(e), f++;
												}
											} else {
												let e = {
													instancePath: s + "/layers/" + o + "/transform/scale/" + n,
													schemaPath: "#/$defs/layer/properties/transform/properties/scale/items/type",
													keyword: "type",
													params: { type: "number" },
													message: "must be number"
												};
												d === null ? d = [e] : d.push(e), f++;
											}
										}
									} else {
										let e = {
											instancePath: s + "/layers/" + o + "/transform/scale",
											schemaPath: "#/$defs/layer/properties/transform/properties/scale/type",
											keyword: "type",
											params: { type: "array" },
											message: "must be array"
										};
										d === null ? d = [e] : d.push(e), f++;
									}
								}
								if (t.rotation !== void 0) {
									let e = t.rotation;
									if (typeof e == "number" && isFinite(e)) {
										if (e > 36e3 || isNaN(e)) {
											let e = {
												instancePath: s + "/layers/" + o + "/transform/rotation",
												schemaPath: "#/$defs/layer/properties/transform/properties/rotation/maximum",
												keyword: "maximum",
												params: {
													comparison: "<=",
													limit: 36e3
												},
												message: "must be <= 36000"
											};
											d === null ? d = [e] : d.push(e), f++;
										}
										if (e < -36e3 || isNaN(e)) {
											let e = {
												instancePath: s + "/layers/" + o + "/transform/rotation",
												schemaPath: "#/$defs/layer/properties/transform/properties/rotation/minimum",
												keyword: "minimum",
												params: {
													comparison: ">=",
													limit: -36e3
												},
												message: "must be >= -36000"
											};
											d === null ? d = [e] : d.push(e), f++;
										}
									} else {
										let e = {
											instancePath: s + "/layers/" + o + "/transform/rotation",
											schemaPath: "#/$defs/layer/properties/transform/properties/rotation/type",
											keyword: "type",
											params: { type: "number" },
											message: "must be number"
										};
										d === null ? d = [e] : d.push(e), f++;
									}
								}
							} else {
								let e = {
									instancePath: s + "/layers/" + o + "/transform",
									schemaPath: "#/$defs/layer/properties/transform/type",
									keyword: "type",
									params: { type: "object" },
									message: "must be object"
								};
								d === null ? d = [e] : d.push(e), f++;
							}
						}
						if (e.opacity !== void 0) {
							let t = e.opacity;
							if (typeof t == "number" && isFinite(t)) {
								if (t > 1 || isNaN(t)) {
									let e = {
										instancePath: s + "/layers/" + o + "/opacity",
										schemaPath: "#/$defs/layer/properties/opacity/maximum",
										keyword: "maximum",
										params: {
											comparison: "<=",
											limit: 1
										},
										message: "must be <= 1"
									};
									d === null ? d = [e] : d.push(e), f++;
								}
								if (t < 0 || isNaN(t)) {
									let e = {
										instancePath: s + "/layers/" + o + "/opacity",
										schemaPath: "#/$defs/layer/properties/opacity/minimum",
										keyword: "minimum",
										params: {
											comparison: ">=",
											limit: 0
										},
										message: "must be >= 0"
									};
									d === null ? d = [e] : d.push(e), f++;
								}
							} else {
								let e = {
									instancePath: s + "/layers/" + o + "/opacity",
									schemaPath: "#/$defs/layer/properties/opacity/type",
									keyword: "type",
									params: { type: "number" },
									message: "must be number"
								};
								d === null ? d = [e] : d.push(e), f++;
							}
						}
						if (e.blendMode !== void 0) {
							let n = e.blendMode;
							if (n !== "normal" && n !== "add" && n !== "multiply" && n !== "screen") {
								let e = {
									instancePath: s + "/layers/" + o + "/blendMode",
									schemaPath: "#/$defs/layer/properties/blendMode/enum",
									keyword: "enum",
									params: { allowedValues: t.properties.blendMode.enum },
									message: "must be equal to one of the allowed values"
								};
								d === null ? d = [e] : d.push(e), f++;
							}
						}
						if (e.behaviors !== void 0) {
							let n = e.behaviors;
							if (Array.isArray(n)) {
								if (n.length > 16) {
									let e = {
										instancePath: s + "/layers/" + o + "/behaviors",
										schemaPath: "#/$defs/layer/properties/behaviors/maxItems",
										keyword: "maxItems",
										params: { limit: 16 },
										message: "must NOT have more than 16 items"
									};
									d === null ? d = [e] : d.push(e), f++;
								}
								let e = n.length;
								for (let r = 0; r < e; r++) {
									let e = n[r], i = f, a = !1, c = null, l = f;
									if (e && typeof e == "object" && !Array.isArray(e)) {
										if (e.type === void 0) {
											let e = {
												instancePath: s + "/layers/" + o + "/behaviors/" + r,
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/0/required",
												keyword: "required",
												params: { missingProperty: "type" },
												message: "must have required property 'type'"
											};
											d === null ? d = [e] : d.push(e), f++;
										}
										if (e.strength === void 0) {
											let e = {
												instancePath: s + "/layers/" + o + "/behaviors/" + r,
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/0/required",
												keyword: "required",
												params: { missingProperty: "strength" },
												message: "must have required property 'strength'"
											};
											d === null ? d = [e] : d.push(e), f++;
										}
										for (let t in e) if (t !== "type" && t !== "strength") {
											let e = {
												instancePath: s + "/layers/" + o + "/behaviors/" + r,
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/0/additionalProperties",
												keyword: "additionalProperties",
												params: { additionalProperty: t },
												message: "must NOT have additional properties"
											};
											d === null ? d = [e] : d.push(e), f++;
										}
										if (e.type !== void 0 && e.type !== "parallax") {
											let e = {
												instancePath: s + "/layers/" + o + "/behaviors/" + r + "/type",
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/0/properties/type/const",
												keyword: "const",
												params: { allowedValue: "parallax" },
												message: "must be equal to constant"
											};
											d === null ? d = [e] : d.push(e), f++;
										}
										if (e.strength !== void 0) {
											let t = e.strength;
											if (typeof t == "number" && isFinite(t)) {
												if (t > 3 || isNaN(t)) {
													let e = {
														instancePath: s + "/layers/" + o + "/behaviors/" + r + "/strength",
														schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/0/properties/strength/maximum",
														keyword: "maximum",
														params: {
															comparison: "<=",
															limit: 3
														},
														message: "must be <= 3"
													};
													d === null ? d = [e] : d.push(e), f++;
												}
												if (t < -3 || isNaN(t)) {
													let e = {
														instancePath: s + "/layers/" + o + "/behaviors/" + r + "/strength",
														schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/0/properties/strength/minimum",
														keyword: "minimum",
														params: {
															comparison: ">=",
															limit: -3
														},
														message: "must be >= -3"
													};
													d === null ? d = [e] : d.push(e), f++;
												}
											} else {
												let e = {
													instancePath: s + "/layers/" + o + "/behaviors/" + r + "/strength",
													schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/0/properties/strength/type",
													keyword: "type",
													params: { type: "number" },
													message: "must be number"
												};
												d === null ? d = [e] : d.push(e), f++;
											}
										}
									} else {
										let e = {
											instancePath: s + "/layers/" + o + "/behaviors/" + r,
											schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/0/type",
											keyword: "type",
											params: { type: "object" },
											message: "must be object"
										};
										d === null ? d = [e] : d.push(e), f++;
									}
									var m = l === f;
									m && (a = !0, c = 0);
									let u = f;
									if (e && typeof e == "object" && !Array.isArray(e)) {
										if (e.type === void 0) {
											let e = {
												instancePath: s + "/layers/" + o + "/behaviors/" + r,
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/required",
												keyword: "required",
												params: { missingProperty: "type" },
												message: "must have required property 'type'"
											};
											d === null ? d = [e] : d.push(e), f++;
										}
										if (e.axis === void 0) {
											let e = {
												instancePath: s + "/layers/" + o + "/behaviors/" + r,
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/required",
												keyword: "required",
												params: { missingProperty: "axis" },
												message: "must have required property 'axis'"
											};
											d === null ? d = [e] : d.push(e), f++;
										}
										if (e.angleRange === void 0) {
											let e = {
												instancePath: s + "/layers/" + o + "/behaviors/" + r,
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/required",
												keyword: "required",
												params: { missingProperty: "angleRange" },
												message: "must have required property 'angleRange'"
											};
											d === null ? d = [e] : d.push(e), f++;
										}
										if (e.transition === void 0) {
											let e = {
												instancePath: s + "/layers/" + o + "/behaviors/" + r,
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/required",
												keyword: "required",
												params: { missingProperty: "transition" },
												message: "must have required property 'transition'"
											};
											d === null ? d = [e] : d.push(e), f++;
										}
										for (let t in e) if (t !== "type" && t !== "axis" && t !== "angleRange" && t !== "transition") {
											let e = {
												instancePath: s + "/layers/" + o + "/behaviors/" + r,
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/additionalProperties",
												keyword: "additionalProperties",
												params: { additionalProperty: t },
												message: "must NOT have additional properties"
											};
											d === null ? d = [e] : d.push(e), f++;
										}
										if (e.type !== void 0 && e.type !== "lenticular") {
											let e = {
												instancePath: s + "/layers/" + o + "/behaviors/" + r + "/type",
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/type/const",
												keyword: "const",
												params: { allowedValue: "lenticular" },
												message: "must be equal to constant"
											};
											d === null ? d = [e] : d.push(e), f++;
										}
										if (e.axis !== void 0) {
											let n = e.axis;
											if (n !== "yaw" && n !== "pitch") {
												let e = {
													instancePath: s + "/layers/" + o + "/behaviors/" + r + "/axis",
													schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/axis/enum",
													keyword: "enum",
													params: { allowedValues: t.properties.behaviors.items.oneOf[1].properties.axis.enum },
													message: "must be equal to one of the allowed values"
												};
												d === null ? d = [e] : d.push(e), f++;
											}
										}
										if (e.angleRange !== void 0) {
											let t = e.angleRange;
											if (Array.isArray(t)) {
												if (t.length > 2) {
													let e = {
														instancePath: s + "/layers/" + o + "/behaviors/" + r + "/angleRange",
														schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/angleRange/maxItems",
														keyword: "maxItems",
														params: { limit: 2 },
														message: "must NOT have more than 2 items"
													};
													d === null ? d = [e] : d.push(e), f++;
												}
												if (t.length < 2) {
													let e = {
														instancePath: s + "/layers/" + o + "/behaviors/" + r + "/angleRange",
														schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/angleRange/minItems",
														keyword: "minItems",
														params: { limit: 2 },
														message: "must NOT have fewer than 2 items"
													};
													d === null ? d = [e] : d.push(e), f++;
												}
												let e = t.length;
												for (let n = 0; n < e; n++) {
													let e = t[n];
													if (typeof e == "number" && isFinite(e)) {
														if (e > 180 || isNaN(e)) {
															let e = {
																instancePath: s + "/layers/" + o + "/behaviors/" + r + "/angleRange/" + n,
																schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/angleRange/items/maximum",
																keyword: "maximum",
																params: {
																	comparison: "<=",
																	limit: 180
																},
																message: "must be <= 180"
															};
															d === null ? d = [e] : d.push(e), f++;
														}
														if (e < -180 || isNaN(e)) {
															let e = {
																instancePath: s + "/layers/" + o + "/behaviors/" + r + "/angleRange/" + n,
																schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/angleRange/items/minimum",
																keyword: "minimum",
																params: {
																	comparison: ">=",
																	limit: -180
																},
																message: "must be >= -180"
															};
															d === null ? d = [e] : d.push(e), f++;
														}
													} else {
														let e = {
															instancePath: s + "/layers/" + o + "/behaviors/" + r + "/angleRange/" + n,
															schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/angleRange/items/type",
															keyword: "type",
															params: { type: "number" },
															message: "must be number"
														};
														d === null ? d = [e] : d.push(e), f++;
													}
												}
											} else {
												let e = {
													instancePath: s + "/layers/" + o + "/behaviors/" + r + "/angleRange",
													schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/angleRange/type",
													keyword: "type",
													params: { type: "array" },
													message: "must be array"
												};
												d === null ? d = [e] : d.push(e), f++;
											}
										}
										if (e.transition !== void 0) {
											let n = e.transition;
											if (n && typeof n == "object" && !Array.isArray(n)) {
												if (n.type === void 0) {
													let e = {
														instancePath: s + "/layers/" + o + "/behaviors/" + r + "/transition",
														schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/transition/required",
														keyword: "required",
														params: { missingProperty: "type" },
														message: "must have required property 'type'"
													};
													d === null ? d = [e] : d.push(e), f++;
												}
												for (let e in n) if (e !== "type" && e !== "widthDegrees" && e !== "lensDensity") {
													let t = {
														instancePath: s + "/layers/" + o + "/behaviors/" + r + "/transition",
														schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/transition/additionalProperties",
														keyword: "additionalProperties",
														params: { additionalProperty: e },
														message: "must NOT have additional properties"
													};
													d === null ? d = [t] : d.push(t), f++;
												}
												if (n.type !== void 0) {
													let e = n.type;
													if (e !== "flip" && e !== "crossfade" && e !== "stripe") {
														let e = {
															instancePath: s + "/layers/" + o + "/behaviors/" + r + "/transition/type",
															schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/transition/properties/type/enum",
															keyword: "enum",
															params: { allowedValues: t.properties.behaviors.items.oneOf[1].properties.transition.properties.type.enum },
															message: "must be equal to one of the allowed values"
														};
														d === null ? d = [e] : d.push(e), f++;
													}
												}
												if (n.widthDegrees !== void 0) {
													let e = n.widthDegrees;
													if (typeof e == "number" && isFinite(e)) {
														if (e > 180 || isNaN(e)) {
															let e = {
																instancePath: s + "/layers/" + o + "/behaviors/" + r + "/transition/widthDegrees",
																schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/transition/properties/widthDegrees/maximum",
																keyword: "maximum",
																params: {
																	comparison: "<=",
																	limit: 180
																},
																message: "must be <= 180"
															};
															d === null ? d = [e] : d.push(e), f++;
														}
														if (e < .01 || isNaN(e)) {
															let e = {
																instancePath: s + "/layers/" + o + "/behaviors/" + r + "/transition/widthDegrees",
																schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/transition/properties/widthDegrees/minimum",
																keyword: "minimum",
																params: {
																	comparison: ">=",
																	limit: .01
																},
																message: "must be >= 0.01"
															};
															d === null ? d = [e] : d.push(e), f++;
														}
													} else {
														let e = {
															instancePath: s + "/layers/" + o + "/behaviors/" + r + "/transition/widthDegrees",
															schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/transition/properties/widthDegrees/type",
															keyword: "type",
															params: { type: "number" },
															message: "must be number"
														};
														d === null ? d = [e] : d.push(e), f++;
													}
												}
												if (n.lensDensity !== void 0) {
													let e = n.lensDensity;
													if (typeof e == "number" && isFinite(e)) {
														if (e > 1e3 || isNaN(e)) {
															let e = {
																instancePath: s + "/layers/" + o + "/behaviors/" + r + "/transition/lensDensity",
																schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/transition/properties/lensDensity/maximum",
																keyword: "maximum",
																params: {
																	comparison: "<=",
																	limit: 1e3
																},
																message: "must be <= 1000"
															};
															d === null ? d = [e] : d.push(e), f++;
														}
														if (e < 1 || isNaN(e)) {
															let e = {
																instancePath: s + "/layers/" + o + "/behaviors/" + r + "/transition/lensDensity",
																schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/transition/properties/lensDensity/minimum",
																keyword: "minimum",
																params: {
																	comparison: ">=",
																	limit: 1
																},
																message: "must be >= 1"
															};
															d === null ? d = [e] : d.push(e), f++;
														}
													} else {
														let e = {
															instancePath: s + "/layers/" + o + "/behaviors/" + r + "/transition/lensDensity",
															schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/transition/properties/lensDensity/type",
															keyword: "type",
															params: { type: "number" },
															message: "must be number"
														};
														d === null ? d = [e] : d.push(e), f++;
													}
												}
											} else {
												let e = {
													instancePath: s + "/layers/" + o + "/behaviors/" + r + "/transition",
													schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/properties/transition/type",
													keyword: "type",
													params: { type: "object" },
													message: "must be object"
												};
												d === null ? d = [e] : d.push(e), f++;
											}
										}
									} else {
										let e = {
											instancePath: s + "/layers/" + o + "/behaviors/" + r,
											schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/1/type",
											keyword: "type",
											params: { type: "object" },
											message: "must be object"
										};
										d === null ? d = [e] : d.push(e), f++;
									}
									var m = u === f;
									if (m && a) a = !1, c = [c, 1];
									else {
										m && (a = !0, c = 1);
										let t = f;
										if (e && typeof e == "object" && !Array.isArray(e)) {
											if (e.type === void 0) {
												let e = {
													instancePath: s + "/layers/" + o + "/behaviors/" + r,
													schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/2/required",
													keyword: "required",
													params: { missingProperty: "type" },
													message: "must have required property 'type'"
												};
												d === null ? d = [e] : d.push(e), f++;
											}
											if (e.fps === void 0) {
												let e = {
													instancePath: s + "/layers/" + o + "/behaviors/" + r,
													schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/2/required",
													keyword: "required",
													params: { missingProperty: "fps" },
													message: "must have required property 'fps'"
												};
												d === null ? d = [e] : d.push(e), f++;
											}
											for (let t in e) if (t !== "type" && t !== "fps" && t !== "loop") {
												let e = {
													instancePath: s + "/layers/" + o + "/behaviors/" + r,
													schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/2/additionalProperties",
													keyword: "additionalProperties",
													params: { additionalProperty: t },
													message: "must NOT have additional properties"
												};
												d === null ? d = [e] : d.push(e), f++;
											}
											if (e.type !== void 0 && e.type !== "animation") {
												let e = {
													instancePath: s + "/layers/" + o + "/behaviors/" + r + "/type",
													schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/2/properties/type/const",
													keyword: "const",
													params: { allowedValue: "animation" },
													message: "must be equal to constant"
												};
												d === null ? d = [e] : d.push(e), f++;
											}
											if (e.fps !== void 0) {
												let t = e.fps;
												if (typeof t == "number" && isFinite(t)) {
													if (t > 120 || isNaN(t)) {
														let e = {
															instancePath: s + "/layers/" + o + "/behaviors/" + r + "/fps",
															schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/2/properties/fps/maximum",
															keyword: "maximum",
															params: {
																comparison: "<=",
																limit: 120
															},
															message: "must be <= 120"
														};
														d === null ? d = [e] : d.push(e), f++;
													}
													if (t < .1 || isNaN(t)) {
														let e = {
															instancePath: s + "/layers/" + o + "/behaviors/" + r + "/fps",
															schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/2/properties/fps/minimum",
															keyword: "minimum",
															params: {
																comparison: ">=",
																limit: .1
															},
															message: "must be >= 0.1"
														};
														d === null ? d = [e] : d.push(e), f++;
													}
												} else {
													let e = {
														instancePath: s + "/layers/" + o + "/behaviors/" + r + "/fps",
														schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/2/properties/fps/type",
														keyword: "type",
														params: { type: "number" },
														message: "must be number"
													};
													d === null ? d = [e] : d.push(e), f++;
												}
											}
											if (e.loop !== void 0 && typeof e.loop != "boolean") {
												let e = {
													instancePath: s + "/layers/" + o + "/behaviors/" + r + "/loop",
													schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/2/properties/loop/type",
													keyword: "type",
													params: { type: "boolean" },
													message: "must be boolean"
												};
												d === null ? d = [e] : d.push(e), f++;
											}
										} else {
											let e = {
												instancePath: s + "/layers/" + o + "/behaviors/" + r,
												schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf/2/type",
												keyword: "type",
												params: { type: "object" },
												message: "must be object"
											};
											d === null ? d = [e] : d.push(e), f++;
										}
										var m = t === f;
										m && a ? (a = !1, c = [c, 2]) : m && (a = !0, c = 2);
									}
									if (a) f = i, d !== null && (i ? d.length = i : d = null);
									else {
										let e = {
											instancePath: s + "/layers/" + o + "/behaviors/" + r,
											schemaPath: "#/$defs/layer/properties/behaviors/items/oneOf",
											keyword: "oneOf",
											params: { passingSchemas: c },
											message: "must match exactly one schema in oneOf"
										};
										d === null ? d = [e] : d.push(e), f++;
									}
								}
							} else {
								let e = {
									instancePath: s + "/layers/" + o + "/behaviors",
									schemaPath: "#/$defs/layer/properties/behaviors/type",
									keyword: "type",
									params: { type: "array" },
									message: "must be array"
								};
								d === null ? d = [e] : d.push(e), f++;
							}
						}
						if (e.material !== void 0) {
							let t = e.material;
							if (t && typeof t == "object" && !Array.isArray(t)) {
								for (let e in t) if (e !== "holographicMask" && e !== "emissionMask" && e !== "emissionFrames" && e !== "holographicFrames") {
									let t = {
										instancePath: s + "/layers/" + o + "/material",
										schemaPath: "#/$defs/layer/properties/material/additionalProperties",
										keyword: "additionalProperties",
										params: { additionalProperty: e },
										message: "must NOT have additional properties"
									};
									d === null ? d = [t] : d.push(t), f++;
								}
								if (t.holographicMask !== void 0) {
									let e = t.holographicMask;
									if (typeof e == "string") {
										if (n(e) > 240) {
											let e = {
												instancePath: s + "/layers/" + o + "/material/holographicMask",
												schemaPath: "#/$defs/layer/properties/material/properties/holographicMask/maxLength",
												keyword: "maxLength",
												params: { limit: 240 },
												message: "must NOT have more than 240 characters"
											};
											d === null ? d = [e] : d.push(e), f++;
										}
										if (!a.test(e)) {
											let e = {
												instancePath: s + "/layers/" + o + "/material/holographicMask",
												schemaPath: "#/$defs/layer/properties/material/properties/holographicMask/pattern",
												keyword: "pattern",
												params: { pattern: "^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$" },
												message: "must match pattern \"^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$\""
											};
											d === null ? d = [e] : d.push(e), f++;
										}
									} else {
										let e = {
											instancePath: s + "/layers/" + o + "/material/holographicMask",
											schemaPath: "#/$defs/layer/properties/material/properties/holographicMask/type",
											keyword: "type",
											params: { type: "string" },
											message: "must be string"
										};
										d === null ? d = [e] : d.push(e), f++;
									}
								}
								if (t.emissionMask !== void 0) {
									let e = t.emissionMask;
									if (typeof e == "string") {
										if (n(e) > 240) {
											let e = {
												instancePath: s + "/layers/" + o + "/material/emissionMask",
												schemaPath: "#/$defs/layer/properties/material/properties/emissionMask/maxLength",
												keyword: "maxLength",
												params: { limit: 240 },
												message: "must NOT have more than 240 characters"
											};
											d === null ? d = [e] : d.push(e), f++;
										}
										if (!a.test(e)) {
											let e = {
												instancePath: s + "/layers/" + o + "/material/emissionMask",
												schemaPath: "#/$defs/layer/properties/material/properties/emissionMask/pattern",
												keyword: "pattern",
												params: { pattern: "^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$" },
												message: "must match pattern \"^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$\""
											};
											d === null ? d = [e] : d.push(e), f++;
										}
									} else {
										let e = {
											instancePath: s + "/layers/" + o + "/material/emissionMask",
											schemaPath: "#/$defs/layer/properties/material/properties/emissionMask/type",
											keyword: "type",
											params: { type: "string" },
											message: "must be string"
										};
										d === null ? d = [e] : d.push(e), f++;
									}
								}
								if (t.emissionFrames !== void 0) {
									let e = t.emissionFrames;
									if (Array.isArray(e)) {
										if (e.length > 256) {
											let e = {
												instancePath: s + "/layers/" + o + "/material/emissionFrames",
												schemaPath: "#/$defs/layer/properties/material/properties/emissionFrames/maxItems",
												keyword: "maxItems",
												params: { limit: 256 },
												message: "must NOT have more than 256 items"
											};
											d === null ? d = [e] : d.push(e), f++;
										}
										if (e.length < 1) {
											let e = {
												instancePath: s + "/layers/" + o + "/material/emissionFrames",
												schemaPath: "#/$defs/layer/properties/material/properties/emissionFrames/minItems",
												keyword: "minItems",
												params: { limit: 1 },
												message: "must NOT have fewer than 1 items"
											};
											d === null ? d = [e] : d.push(e), f++;
										}
										let t = e.length;
										for (let r = 0; r < t; r++) {
											let t = e[r];
											if (typeof t == "string") {
												if (n(t) > 240) {
													let e = {
														instancePath: s + "/layers/" + o + "/material/emissionFrames/" + r,
														schemaPath: "#/$defs/layer/properties/material/properties/emissionFrames/items/maxLength",
														keyword: "maxLength",
														params: { limit: 240 },
														message: "must NOT have more than 240 characters"
													};
													d === null ? d = [e] : d.push(e), f++;
												}
												if (!a.test(t)) {
													let e = {
														instancePath: s + "/layers/" + o + "/material/emissionFrames/" + r,
														schemaPath: "#/$defs/layer/properties/material/properties/emissionFrames/items/pattern",
														keyword: "pattern",
														params: { pattern: "^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$" },
														message: "must match pattern \"^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$\""
													};
													d === null ? d = [e] : d.push(e), f++;
												}
											} else {
												let e = {
													instancePath: s + "/layers/" + o + "/material/emissionFrames/" + r,
													schemaPath: "#/$defs/layer/properties/material/properties/emissionFrames/items/type",
													keyword: "type",
													params: { type: "string" },
													message: "must be string"
												};
												d === null ? d = [e] : d.push(e), f++;
											}
										}
									} else {
										let e = {
											instancePath: s + "/layers/" + o + "/material/emissionFrames",
											schemaPath: "#/$defs/layer/properties/material/properties/emissionFrames/type",
											keyword: "type",
											params: { type: "array" },
											message: "must be array"
										};
										d === null ? d = [e] : d.push(e), f++;
									}
								}
								if (t.holographicFrames !== void 0) {
									let e = t.holographicFrames;
									if (Array.isArray(e)) {
										if (e.length > 256) {
											let e = {
												instancePath: s + "/layers/" + o + "/material/holographicFrames",
												schemaPath: "#/$defs/layer/properties/material/properties/holographicFrames/maxItems",
												keyword: "maxItems",
												params: { limit: 256 },
												message: "must NOT have more than 256 items"
											};
											d === null ? d = [e] : d.push(e), f++;
										}
										if (e.length < 1) {
											let e = {
												instancePath: s + "/layers/" + o + "/material/holographicFrames",
												schemaPath: "#/$defs/layer/properties/material/properties/holographicFrames/minItems",
												keyword: "minItems",
												params: { limit: 1 },
												message: "must NOT have fewer than 1 items"
											};
											d === null ? d = [e] : d.push(e), f++;
										}
										let t = e.length;
										for (let r = 0; r < t; r++) {
											let t = e[r];
											if (typeof t == "string") {
												if (n(t) > 240) {
													let e = {
														instancePath: s + "/layers/" + o + "/material/holographicFrames/" + r,
														schemaPath: "#/$defs/layer/properties/material/properties/holographicFrames/items/maxLength",
														keyword: "maxLength",
														params: { limit: 240 },
														message: "must NOT have more than 240 characters"
													};
													d === null ? d = [e] : d.push(e), f++;
												}
												if (!a.test(t)) {
													let e = {
														instancePath: s + "/layers/" + o + "/material/holographicFrames/" + r,
														schemaPath: "#/$defs/layer/properties/material/properties/holographicFrames/items/pattern",
														keyword: "pattern",
														params: { pattern: "^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$" },
														message: "must match pattern \"^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$\""
													};
													d === null ? d = [e] : d.push(e), f++;
												}
											} else {
												let e = {
													instancePath: s + "/layers/" + o + "/material/holographicFrames/" + r,
													schemaPath: "#/$defs/layer/properties/material/properties/holographicFrames/items/type",
													keyword: "type",
													params: { type: "string" },
													message: "must be string"
												};
												d === null ? d = [e] : d.push(e), f++;
											}
										}
									} else {
										let e = {
											instancePath: s + "/layers/" + o + "/material/holographicFrames",
											schemaPath: "#/$defs/layer/properties/material/properties/holographicFrames/type",
											keyword: "type",
											params: { type: "array" },
											message: "must be array"
										};
										d === null ? d = [e] : d.push(e), f++;
									}
								}
							} else {
								let e = {
									instancePath: s + "/layers/" + o + "/material",
									schemaPath: "#/$defs/layer/properties/material/type",
									keyword: "type",
									params: { type: "object" },
									message: "must be object"
								};
								d === null ? d = [e] : d.push(e), f++;
							}
						}
						if (e.effects !== void 0) {
							let t = e.effects;
							if (Array.isArray(t)) {
								if (t.length > 2) {
									let e = {
										instancePath: s + "/layers/" + o + "/effects",
										schemaPath: "#/$defs/layer/properties/effects/maxItems",
										keyword: "maxItems",
										params: { limit: 2 },
										message: "must NOT have more than 2 items"
									};
									d === null ? d = [e] : d.push(e), f++;
								}
								let e = t.length;
								for (let n = 0; n < e; n++) {
									let e = t[n], r = f, i = !1, a = null, c = f;
									if (e && typeof e == "object" && !Array.isArray(e)) {
										if (e.type === void 0) {
											let e = {
												instancePath: s + "/layers/" + o + "/effects/" + n,
												schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/required",
												keyword: "required",
												params: { missingProperty: "type" },
												message: "must have required property 'type'"
											};
											d === null ? d = [e] : d.push(e), f++;
										}
										if (e.intensity === void 0) {
											let e = {
												instancePath: s + "/layers/" + o + "/effects/" + n,
												schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/required",
												keyword: "required",
												params: { missingProperty: "intensity" },
												message: "must have required property 'intensity'"
											};
											d === null ? d = [e] : d.push(e), f++;
										}
										for (let t in e) if (t !== "type" && t !== "intensity") {
											let e = {
												instancePath: s + "/layers/" + o + "/effects/" + n,
												schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/additionalProperties",
												keyword: "additionalProperties",
												params: { additionalProperty: t },
												message: "must NOT have additional properties"
											};
											d === null ? d = [e] : d.push(e), f++;
										}
										if (e.type !== void 0 && e.type !== "holographic") {
											let e = {
												instancePath: s + "/layers/" + o + "/effects/" + n + "/type",
												schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/properties/type/const",
												keyword: "const",
												params: { allowedValue: "holographic" },
												message: "must be equal to constant"
											};
											d === null ? d = [e] : d.push(e), f++;
										}
										if (e.intensity !== void 0) {
											let t = e.intensity;
											if (typeof t == "number" && isFinite(t)) {
												if (t > 3 || isNaN(t)) {
													let e = {
														instancePath: s + "/layers/" + o + "/effects/" + n + "/intensity",
														schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/properties/intensity/maximum",
														keyword: "maximum",
														params: {
															comparison: "<=",
															limit: 3
														},
														message: "must be <= 3"
													};
													d === null ? d = [e] : d.push(e), f++;
												}
												if (t < 0 || isNaN(t)) {
													let e = {
														instancePath: s + "/layers/" + o + "/effects/" + n + "/intensity",
														schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/properties/intensity/minimum",
														keyword: "minimum",
														params: {
															comparison: ">=",
															limit: 0
														},
														message: "must be >= 0"
													};
													d === null ? d = [e] : d.push(e), f++;
												}
											} else {
												let e = {
													instancePath: s + "/layers/" + o + "/effects/" + n + "/intensity",
													schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/properties/intensity/type",
													keyword: "type",
													params: { type: "number" },
													message: "must be number"
												};
												d === null ? d = [e] : d.push(e), f++;
											}
										}
									} else {
										let e = {
											instancePath: s + "/layers/" + o + "/effects/" + n,
											schemaPath: "#/$defs/layer/properties/effects/items/oneOf/0/type",
											keyword: "type",
											params: { type: "object" },
											message: "must be object"
										};
										d === null ? d = [e] : d.push(e), f++;
									}
									var h = c === f;
									h && (i = !0, a = 0);
									let l = f;
									if (e && typeof e == "object" && !Array.isArray(e)) {
										if (e.type === void 0) {
											let e = {
												instancePath: s + "/layers/" + o + "/effects/" + n,
												schemaPath: "#/$defs/layer/properties/effects/items/oneOf/1/required",
												keyword: "required",
												params: { missingProperty: "type" },
												message: "must have required property 'type'"
											};
											d === null ? d = [e] : d.push(e), f++;
										}
										if (e.intensity === void 0) {
											let e = {
												instancePath: s + "/layers/" + o + "/effects/" + n,
												schemaPath: "#/$defs/layer/properties/effects/items/oneOf/1/required",
												keyword: "required",
												params: { missingProperty: "intensity" },
												message: "must have required property 'intensity'"
											};
											d === null ? d = [e] : d.push(e), f++;
										}
										for (let t in e) if (t !== "type" && t !== "intensity") {
											let e = {
												instancePath: s + "/layers/" + o + "/effects/" + n,
												schemaPath: "#/$defs/layer/properties/effects/items/oneOf/1/additionalProperties",
												keyword: "additionalProperties",
												params: { additionalProperty: t },
												message: "must NOT have additional properties"
											};
											d === null ? d = [e] : d.push(e), f++;
										}
										if (e.type !== void 0 && e.type !== "contourGlow") {
											let e = {
												instancePath: s + "/layers/" + o + "/effects/" + n + "/type",
												schemaPath: "#/$defs/layer/properties/effects/items/oneOf/1/properties/type/const",
												keyword: "const",
												params: { allowedValue: "contourGlow" },
												message: "must be equal to constant"
											};
											d === null ? d = [e] : d.push(e), f++;
										}
										if (e.intensity !== void 0) {
											let t = e.intensity;
											if (typeof t == "number" && isFinite(t)) {
												if (t > 3 || isNaN(t)) {
													let e = {
														instancePath: s + "/layers/" + o + "/effects/" + n + "/intensity",
														schemaPath: "#/$defs/layer/properties/effects/items/oneOf/1/properties/intensity/maximum",
														keyword: "maximum",
														params: {
															comparison: "<=",
															limit: 3
														},
														message: "must be <= 3"
													};
													d === null ? d = [e] : d.push(e), f++;
												}
												if (t < 0 || isNaN(t)) {
													let e = {
														instancePath: s + "/layers/" + o + "/effects/" + n + "/intensity",
														schemaPath: "#/$defs/layer/properties/effects/items/oneOf/1/properties/intensity/minimum",
														keyword: "minimum",
														params: {
															comparison: ">=",
															limit: 0
														},
														message: "must be >= 0"
													};
													d === null ? d = [e] : d.push(e), f++;
												}
											} else {
												let e = {
													instancePath: s + "/layers/" + o + "/effects/" + n + "/intensity",
													schemaPath: "#/$defs/layer/properties/effects/items/oneOf/1/properties/intensity/type",
													keyword: "type",
													params: { type: "number" },
													message: "must be number"
												};
												d === null ? d = [e] : d.push(e), f++;
											}
										}
									} else {
										let e = {
											instancePath: s + "/layers/" + o + "/effects/" + n,
											schemaPath: "#/$defs/layer/properties/effects/items/oneOf/1/type",
											keyword: "type",
											params: { type: "object" },
											message: "must be object"
										};
										d === null ? d = [e] : d.push(e), f++;
									}
									var h = l === f;
									if (h && i ? (i = !1, a = [a, 1]) : h && (i = !0, a = 1), i) f = r, d !== null && (r ? d.length = r : d = null);
									else {
										let e = {
											instancePath: s + "/layers/" + o + "/effects/" + n,
											schemaPath: "#/$defs/layer/properties/effects/items/oneOf",
											keyword: "oneOf",
											params: { passingSchemas: a },
											message: "must match exactly one schema in oneOf"
										};
										d === null ? d = [e] : d.push(e), f++;
									}
								}
							} else {
								let e = {
									instancePath: s + "/layers/" + o + "/effects",
									schemaPath: "#/$defs/layer/properties/effects/type",
									keyword: "type",
									params: { type: "array" },
									message: "must be array"
								};
								d === null ? d = [e] : d.push(e), f++;
							}
						}
					} else {
						let e = {
							instancePath: s + "/layers/" + o,
							schemaPath: "#/$defs/layer/type",
							keyword: "type",
							params: { type: "object" },
							message: "must be object"
						};
						d === null ? d = [e] : d.push(e), f++;
					}
				}
			} else {
				let e = {
					instancePath: s + "/layers",
					schemaPath: "#/properties/layers/type",
					keyword: "type",
					params: { type: "array" },
					message: "must be array"
				};
				d === null ? d = [e] : d.push(e), f++;
			}
		}
		if (e.postEffects !== void 0) {
			let t = e.postEffects;
			if (Array.isArray(t)) {
				if (t.length > 1) {
					let e = {
						instancePath: s + "/postEffects",
						schemaPath: "#/properties/postEffects/maxItems",
						keyword: "maxItems",
						params: { limit: 1 },
						message: "must NOT have more than 1 items"
					};
					d === null ? d = [e] : d.push(e), f++;
				}
				let e = t.length;
				for (let n = 0; n < e; n++) {
					let e = t[n];
					if (e && typeof e == "object" && !Array.isArray(e)) {
						if (e.type === void 0) {
							let e = {
								instancePath: s + "/postEffects/" + n,
								schemaPath: "#/properties/postEffects/items/required",
								keyword: "required",
								params: { missingProperty: "type" },
								message: "must have required property 'type'"
							};
							d === null ? d = [e] : d.push(e), f++;
						}
						if (e.intensity === void 0) {
							let e = {
								instancePath: s + "/postEffects/" + n,
								schemaPath: "#/properties/postEffects/items/required",
								keyword: "required",
								params: { missingProperty: "intensity" },
								message: "must have required property 'intensity'"
							};
							d === null ? d = [e] : d.push(e), f++;
						}
						for (let t in e) if (t !== "type" && t !== "intensity") {
							let e = {
								instancePath: s + "/postEffects/" + n,
								schemaPath: "#/properties/postEffects/items/additionalProperties",
								keyword: "additionalProperties",
								params: { additionalProperty: t },
								message: "must NOT have additional properties"
							};
							d === null ? d = [e] : d.push(e), f++;
						}
						if (e.type !== void 0 && e.type !== "bloom") {
							let e = {
								instancePath: s + "/postEffects/" + n + "/type",
								schemaPath: "#/properties/postEffects/items/properties/type/const",
								keyword: "const",
								params: { allowedValue: "bloom" },
								message: "must be equal to constant"
							};
							d === null ? d = [e] : d.push(e), f++;
						}
						if (e.intensity !== void 0) {
							let t = e.intensity;
							if (typeof t == "number" && isFinite(t)) {
								if (t > 3 || isNaN(t)) {
									let e = {
										instancePath: s + "/postEffects/" + n + "/intensity",
										schemaPath: "#/properties/postEffects/items/properties/intensity/maximum",
										keyword: "maximum",
										params: {
											comparison: "<=",
											limit: 3
										},
										message: "must be <= 3"
									};
									d === null ? d = [e] : d.push(e), f++;
								}
								if (t < 0 || isNaN(t)) {
									let e = {
										instancePath: s + "/postEffects/" + n + "/intensity",
										schemaPath: "#/properties/postEffects/items/properties/intensity/minimum",
										keyword: "minimum",
										params: {
											comparison: ">=",
											limit: 0
										},
										message: "must be >= 0"
									};
									d === null ? d = [e] : d.push(e), f++;
								}
							} else {
								let e = {
									instancePath: s + "/postEffects/" + n + "/intensity",
									schemaPath: "#/properties/postEffects/items/properties/intensity/type",
									keyword: "type",
									params: { type: "number" },
									message: "must be number"
								};
								d === null ? d = [e] : d.push(e), f++;
							}
						}
					} else {
						let e = {
							instancePath: s + "/postEffects/" + n,
							schemaPath: "#/properties/postEffects/items/type",
							keyword: "type",
							params: { type: "object" },
							message: "must be object"
						};
						d === null ? d = [e] : d.push(e), f++;
					}
				}
			} else {
				let e = {
					instancePath: s + "/postEffects",
					schemaPath: "#/properties/postEffects/type",
					keyword: "type",
					params: { type: "array" },
					message: "must be array"
				};
				d === null ? d = [e] : d.push(e), f++;
			}
		}
		if (e.presentation !== void 0) {
			let t = e.presentation;
			if (t && typeof t == "object" && !Array.isArray(t)) {
				if (t.type === void 0) {
					let e = {
						instancePath: s + "/presentation",
						schemaPath: "#/properties/presentation/required",
						keyword: "required",
						params: { missingProperty: "type" },
						message: "must have required property 'type'"
					};
					d === null ? d = [e] : d.push(e), f++;
				}
				for (let e in t) if (e !== "type" && e !== "cornerRadius" && e !== "maxRotation" && e !== "back") {
					let t = {
						instancePath: s + "/presentation",
						schemaPath: "#/properties/presentation/additionalProperties",
						keyword: "additionalProperties",
						params: { additionalProperty: e },
						message: "must NOT have additional properties"
					};
					d === null ? d = [t] : d.push(t), f++;
				}
				if (t.type !== void 0 && t.type !== "card") {
					let e = {
						instancePath: s + "/presentation/type",
						schemaPath: "#/properties/presentation/properties/type/const",
						keyword: "const",
						params: { allowedValue: "card" },
						message: "must be equal to constant"
					};
					d === null ? d = [e] : d.push(e), f++;
				}
				if (t.cornerRadius !== void 0) {
					let e = t.cornerRadius;
					if (typeof e == "number" && isFinite(e)) {
						if (e > 4096 || isNaN(e)) {
							let e = {
								instancePath: s + "/presentation/cornerRadius",
								schemaPath: "#/properties/presentation/properties/cornerRadius/maximum",
								keyword: "maximum",
								params: {
									comparison: "<=",
									limit: 4096
								},
								message: "must be <= 4096"
							};
							d === null ? d = [e] : d.push(e), f++;
						}
						if (e < 0 || isNaN(e)) {
							let e = {
								instancePath: s + "/presentation/cornerRadius",
								schemaPath: "#/properties/presentation/properties/cornerRadius/minimum",
								keyword: "minimum",
								params: {
									comparison: ">=",
									limit: 0
								},
								message: "must be >= 0"
							};
							d === null ? d = [e] : d.push(e), f++;
						}
					} else {
						let e = {
							instancePath: s + "/presentation/cornerRadius",
							schemaPath: "#/properties/presentation/properties/cornerRadius/type",
							keyword: "type",
							params: { type: "number" },
							message: "must be number"
						};
						d === null ? d = [e] : d.push(e), f++;
					}
				}
				if (t.maxRotation !== void 0) {
					let e = t.maxRotation;
					if (typeof e == "number" && isFinite(e)) {
						if (e > 60 || isNaN(e)) {
							let e = {
								instancePath: s + "/presentation/maxRotation",
								schemaPath: "#/properties/presentation/properties/maxRotation/maximum",
								keyword: "maximum",
								params: {
									comparison: "<=",
									limit: 60
								},
								message: "must be <= 60"
							};
							d === null ? d = [e] : d.push(e), f++;
						}
						if (e < 0 || isNaN(e)) {
							let e = {
								instancePath: s + "/presentation/maxRotation",
								schemaPath: "#/properties/presentation/properties/maxRotation/minimum",
								keyword: "minimum",
								params: {
									comparison: ">=",
									limit: 0
								},
								message: "must be >= 0"
							};
							d === null ? d = [e] : d.push(e), f++;
						}
					} else {
						let e = {
							instancePath: s + "/presentation/maxRotation",
							schemaPath: "#/properties/presentation/properties/maxRotation/type",
							keyword: "type",
							params: { type: "number" },
							message: "must be number"
						};
						d === null ? d = [e] : d.push(e), f++;
					}
				}
				if (t.back !== void 0) {
					let e = t.back;
					if (typeof e == "string") {
						if (n(e) > 240) {
							let e = {
								instancePath: s + "/presentation/back",
								schemaPath: "#/properties/presentation/properties/back/maxLength",
								keyword: "maxLength",
								params: { limit: 240 },
								message: "must NOT have more than 240 characters"
							};
							d === null ? d = [e] : d.push(e), f++;
						}
						if (!a.test(e)) {
							let e = {
								instancePath: s + "/presentation/back",
								schemaPath: "#/properties/presentation/properties/back/pattern",
								keyword: "pattern",
								params: { pattern: "^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$" },
								message: "must match pattern \"^assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*\\.(png|webp|jpg|jpeg)$\""
							};
							d === null ? d = [e] : d.push(e), f++;
						}
					} else {
						let e = {
							instancePath: s + "/presentation/back",
							schemaPath: "#/properties/presentation/properties/back/type",
							keyword: "type",
							params: { type: "string" },
							message: "must be string"
						};
						d === null ? d = [e] : d.push(e), f++;
					}
				}
			} else {
				let e = {
					instancePath: s + "/presentation",
					schemaPath: "#/properties/presentation/type",
					keyword: "type",
					params: { type: "object" },
					message: "must be object"
				};
				d === null ? d = [e] : d.push(e), f++;
			}
		}
	} else {
		let e = {
			instancePath: s,
			schemaPath: "#/type",
			keyword: "type",
			params: { type: "object" },
			message: "must be object"
		};
		d === null ? d = [e] : d.push(e), f++;
	}
	return o.errors = d, f === 0;
}
// sdk/src/scene.ts
function s(t) {
	if (!e(t)) throw Error("Invalid scene: " + JSON.stringify(e.errors));
	let n = t, r = /* @__PURE__ */ new Set();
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
function c(e) {
	return [.../* @__PURE__ */ new Set([...e.layers.flatMap((e) => [...e.source.type === "image" ? [e.source.path] : e.source.frames, ...Object.values(e.material ?? {}).flat()]), ...e.presentation?.back ? [e.presentation.back] : []])];
}
// sdk/src/behavior.ts
function l(e, t, n) {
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
// sdk/src/shaders.ts
var u = "#version 300 es\nout vec2 uv;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);uv=p;gl_Position=vec4(p*2.-1.,0,1);}", d = "#version 300 es\nprecision highp float;in vec2 uv;out vec4 color;\nuniform sampler2D image,nextImage,previous,holoMask,emissionMask,nextHoloMask,nextEmissionMask;uniform vec2 canvasSize,imageSize,position,anchor,scale,view;uniform float angle,opacity,holographic,contour,hasHoloMask,hasEmissionMask,frameMix,stripeDensity;uniform int blendMode;\nvec3 linearize(vec3 c){return mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(vec3(.04045),c));}\nvec4 texel(sampler2D source,ivec2 p){vec4 c=texelFetch(source,clamp(p,ivec2(0),ivec2(imageSize)-1),0);return vec4(linearize(c.rgb)*c.a,c.a);}\nvec4 sampleLinear(sampler2D source,vec2 q){vec2 p=q*imageSize-.5;ivec2 b=ivec2(floor(p));vec2 f=fract(p);return mix(mix(texel(source,b),texel(source,b+ivec2(1,0)),f.x),mix(texel(source,b+ivec2(0,1)),texel(source,b+ivec2(1,1)),f.x),f.y);}\nfloat sampleAlpha(vec2 q,float fm){return fm<=0.?texture(image,q).a:mix(texture(image,q).a,texture(nextImage,q).a,fm);}\nvec3 rainbow(float t){return .52+.48*cos(6.28318*(t+vec3(0.,.33,.67)));}\nvoid main(){vec2 p=vec2(uv.x,1.-uv.y)*canvasSize-position;float c=cos(angle),s=sin(angle);p=mat2(c,-s,s,c)*p;vec2 q=p/(imageSize*scale)+anchor;float fm=frameMix<=0.?0.:frameMix>=1.?1.:stripeDensity>0.?step(fract(q.x*stripeDensity),frameMix):frameMix;vec4 src=sampleLinear(image,q);if(fm>0.)src=mix(src,sampleLinear(nextImage,q),fm);if(any(lessThan(q,vec2(0)))||any(greaterThan(q,vec2(1))))src=vec4(0);\n if(src.a>0.&&(holographic>0.||contour>0.)){\n  float phase=q.x*.62+q.y*.36+view.x*1.9+view.y*.8;\n  vec3 spectrum=rainbow(phase*2.2);\n  float band=pow(max(0.,1.-abs(fract(phase+.16)-.5)*2.),3.);\n  if(holographic>0.){\n   float coverage=1.;\n   if(hasHoloMask>.5){vec4 hm=texture(holoMask,q);if(fm>0.)hm=mix(hm,texture(nextHoloMask,q),fm);coverage=hm.r*hm.a;}\n   vec3 straight=src.rgb/max(src.a,.000001);\n   straight=mix(straight,straight*(.64+spectrum*.7)+spectrum*.07,clamp(band*.48*holographic*coverage,0.,1.));\n   src.rgb=straight*src.a;\n  }\n  if(contour>0.){\n   float line;\n   if(hasEmissionMask>.5){vec4 em=texture(emissionMask,q);if(fm>0.)em=mix(em,texture(nextEmissionMask,q),fm);line=em.r*em.a;}\n   else{vec2 d=1./imageSize;line=max(0.,src.a-min(min(sampleAlpha(q+vec2(d.x,0),fm),sampleAlpha(q-vec2(d.x,0),fm)),min(sampleAlpha(q+vec2(0,d.y),fm),sampleAlpha(q-vec2(0,d.y),fm))));}\n   src.rgb+=(spectrum*.85+vec3(.15))*line*src.a*contour*8.*smoothstep(.025,.42,band);\n  }\n }\n src*=opacity;vec4 dst=texture(previous,uv);vec3 cs=src.rgb/max(src.a,.000001),cd=dst.rgb/max(dst.a,.000001),blended=cs;if(blendMode==1)blended=cs+cd;if(blendMode==2)blended=cs*cd;if(blendMode==3)blended=cs+cd-cs*cd;\n color=vec4(src.rgb*(1.-dst.a)+dst.rgb*(1.-src.a)+blended*src.a*dst.a,src.a+dst.a*(1.-src.a));}", f = "#version 300 es\nprecision highp float;in vec2 uv;out vec4 color;uniform sampler2D image,bloom;uniform float bloomIntensity;\nvec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(max(c,vec3(0)),vec3(1./2.4))-.055,step(vec3(.0031308),c));}\nvoid main(){vec4 c=texture(image,uv);vec3 glow=bloomIntensity>0.?texture(bloom,uv).rgb*bloomIntensity:vec3(0);float a=clamp(c.a+max(max(glow.r,glow.g),glow.b),0.,1.);color=vec4(srgb(clamp((c.rgb+glow)/max(a,.000001),0.,1.))*a,a);}", p = "#version 300 es\nprecision highp float;in vec2 uv;out vec4 color;uniform sampler2D image;uniform vec2 stepSize;uniform float extract;\nvoid main(){vec3 c=vec3(0);float total=0.;for(int i=-4;i<=4;i++){float f=float(i),w=exp(-f*f/8.);vec3 v=texture(image,uv+stepSize*f).rgb;if(extract>.5)v=max(v-vec3(1.),vec3(0));c+=v*w;total+=w;}color=vec4(c/total,1.);}";
// sdk/src/renderer.ts
function m({ canvas: e, pixelRatio: t = 1, maxTextureBytes: n = 268435456 }) {
	let r = e.getContext("webgl2", {
		alpha: !0,
		premultipliedAlpha: !0,
		antialias: !1,
		preserveDrawingBuffer: !0
	});
	if (!r) throw Error("WebGL2 unavailable");
	if (!Number.isFinite(t) || t <= 0) throw Error("Invalid pixelRatio");
	let i = !1, a = 0, o, m = /* @__PURE__ */ new Map(), h = [], g = [], _ = !1, v = 0, y = e.width, b = e.height, x = {
		yaw: 0,
		pitch: 0,
		time: 0
	}, S = [], C = [];
	function w() {
		if (i) throw Error("Renderer disposed");
		if (r.isContextLost()) throw Error("WebGL context lost: recreate renderer");
	}
	function T(e, t) {
		let n = r.createShader(e);
		if (S.push(n), r.shaderSource(n, t), r.compileShader(n), !r.getShaderParameter(n, r.COMPILE_STATUS)) throw Error(r.getShaderInfoLog(n) || "Shader error");
		return n;
	}
	function E(e) {
		let t = r.createProgram();
		if (C.push(t), r.attachShader(t, T(r.VERTEX_SHADER, u)), r.attachShader(t, T(r.FRAGMENT_SHADER, e)), r.linkProgram(t), !r.getProgramParameter(t, r.LINK_STATUS)) throw Error(r.getProgramInfoLog(t) || "Link error");
		return t;
	}
	let D, O, k;
	try {
		D = E(d), O = E(f), k = E(p);
	} catch (e) {
		throw S.forEach((e) => r.deleteShader(e)), C.forEach((e) => r.deleteProgram(e)), e;
	}
	let A = r.createVertexArray();
	r.bindVertexArray(A);
	function j() {
		let e = r.createTexture();
		if (!e) throw Error("Texture allocation failed");
		return r.bindTexture(r.TEXTURE_2D, e), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_MAG_FILTER, r.LINEAR), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(r.TEXTURE_2D, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), e;
	}
	function M(e) {
		e.forEach((e) => {
			r.deleteFramebuffer(e.framebuffer), r.deleteTexture(e.texture);
		});
	}
	function N(i, a) {
		if (w(), ![i, a].every((e) => Number.isFinite(e) && e > 0)) throw Error("Invalid render size");
		let o = Math.max(1, Math.round(i * t)), s = Math.max(1, Math.round(a * t));
		if (o > r.getParameter(r.MAX_TEXTURE_SIZE) || s > r.getParameter(r.MAX_TEXTURE_SIZE) || o * s * (_ ? 40 : 8) + v > n) throw Error("Render size exceeds texture budget");
		if (e.width === o && e.height === s && h.length) return;
		let c = [];
		try {
			for (let e = 0; e < 2; e++) {
				let e = j(), t = r.createFramebuffer(), n = {
					texture: e,
					framebuffer: t,
					width: o,
					height: s
				};
				if (c.push(n), r.texImage2D(r.TEXTURE_2D, 0, _ ? r.RGBA16F : r.SRGB8_ALPHA8, o, s, 0, r.RGBA, _ ? r.HALF_FLOAT : r.UNSIGNED_BYTE, null), r.bindFramebuffer(r.FRAMEBUFFER, t), r.framebufferTexture2D(r.FRAMEBUFFER, r.COLOR_ATTACHMENT0, r.TEXTURE_2D, e, 0), r.checkFramebufferStatus(r.FRAMEBUFFER) !== r.FRAMEBUFFER_COMPLETE) throw Error("Framebuffer unavailable");
			}
		} catch (e) {
			throw M(c), e;
		}
		M(h), M(g), g = [], h = c, e.width = o, e.height = s, y = i, b = a, r.bindFramebuffer(r.FRAMEBUFFER, null);
	}
	function P(e, t) {
		return r.getUniformLocation(e, t);
	}
	function F(e, t = 0) {
		r.activeTexture(r.TEXTURE0 + t), r.bindTexture(r.TEXTURE_2D, e);
	}
	return {
		async loadScene(t, i) {
			w(), s(t);
			let l = structuredClone(t), u = !!l.postEffects?.length || l.layers.some((e) => e.effects?.some((e) => e.type === "contourGlow" && e.intensity > 0));
			if (u && !r.getExtension("EXT_color_buffer_float")) throw Error("HDR/Bloom requires EXT_color_buffer_float");
			let d = ++a, f = /* @__PURE__ */ new Map(), p = 0;
			try {
				for (let t of c(l)) {
					let o;
					try {
						o = await i(t);
					} catch (e) {
						throw Error("Asset " + t + ": " + String(e));
					}
					if (w(), d !== a) throw Error("Scene load superseded");
					if (o.size > 67108864) throw Error("Asset too large: " + t);
					let s = URL.createObjectURL(o), c = new Image();
					try {
						if (c.src = s, await c.decode(), w(), d !== a) throw Error("Scene load superseded");
						if (c.width > r.getParameter(r.MAX_TEXTURE_SIZE) || c.height > r.getParameter(r.MAX_TEXTURE_SIZE)) throw Error("Texture too large: " + t);
						if (p += c.width * c.height * 4, p + e.width * e.height * (u ? 40 : 8) > n) throw Error("Texture memory budget exceeded");
						let i = j();
						f.set(t, {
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
				for (let e of l.layers) {
					let t = e.source.type === "image" ? e.source.path : e.source.frames[0], n = f.get(t);
					for (let t of Object.values(e.material ?? {}).flat()) {
						let r = f.get(t);
						if (r.width !== n.width || r.height !== n.height) throw Error("Material dimensions mismatch: " + e.id);
					}
					if (e.source.type === "sequence") {
						let t = f.get(e.source.frames[0]);
						for (let n of [
							...e.source.frames,
							...e.material?.emissionFrames ?? [],
							...e.material?.holographicFrames ?? []
						]) {
							let r = f.get(n);
							if (r.width !== t.width || r.height !== t.height) throw Error("Sequence dimensions mismatch: " + e.id);
						}
					}
				}
				m.forEach((e) => r.deleteTexture(e.texture)), m = f, o = l, v = p, _ !== u && (M(h), h = [], M(g), g = [], _ = u);
			} catch (e) {
				throw f.forEach((e) => r.deleteTexture(e.texture)), e;
			}
		},
		setInput(e) {
			w();
			for (let t of [
				"yaw",
				"pitch",
				"time"
			]) if (e[t] !== void 0 && !Number.isFinite(e[t])) throw Error("Invalid input: " + t);
			if (e.pointer && ![e.pointer.x, e.pointer.y].every(Number.isFinite)) throw Error("Invalid pointer");
			x = {
				...x,
				...e
			};
		},
		resize: N,
		render() {
			if (w(), !o) throw Error("No scene loaded");
			h.length || N(y, b), r.bindVertexArray(A), r.disable(r.BLEND), r.viewport(0, 0, e.width, e.height), r.bindFramebuffer(r.FRAMEBUFFER, h[0].framebuffer);
			let t = o.canvas.background ?? "#00000000", n = [
				0,
				2,
				4,
				6
			].map((e, n) => n === 3 && t.length === 7 ? 1 : parseInt(t.slice(e + 1, e + 3), 16) / 255), i = (e) => e <= .04045 ? e / 12.92 : ((e + .055) / 1.055) ** 2.4;
			r.clearColor(i(n[0]) * n[3], i(n[1]) * n[3], i(n[2]) * n[3], n[3]), r.clear(r.COLOR_BUFFER_BIT);
			let a = 0;
			r.useProgram(D), r.uniform1i(P(D, "image"), 0), r.uniform1i(P(D, "previous"), 1), r.uniform2f(P(D, "canvasSize"), o.canvas.width, o.canvas.height);
			for (let e of o.layers) {
				let t = l(e, o, x), n = e.source.type === "image" ? [e.source.path] : e.source.frames, i = m.get(n[t.frameIndex]), s = m.get(n[t.nextFrame]), c = e.material ?? {}, u = c.holographicFrames?.[t.frameIndex] ?? c.holographicMask, d = c.emissionFrames?.[t.frameIndex] ?? c.emissionMask, f = u ? m.get(u) : i, p = d ? m.get(d) : i, g = c.holographicFrames?.[t.nextFrame] ?? c.holographicMask, _ = c.emissionFrames?.[t.nextFrame] ?? c.emissionMask;
				F(s.texture, 4), F(g ? m.get(g).texture : s.texture, 5), F(_ ? m.get(_).texture : s.texture, 6), r.uniform1i(P(D, "nextImage"), 4), r.uniform1i(P(D, "nextHoloMask"), 5), r.uniform1i(P(D, "nextEmissionMask"), 6), r.uniform1f(P(D, "frameMix"), t.mix), r.uniform1f(P(D, "stripeDensity"), t.stripeDensity), F(f.texture, 2), F(p.texture, 3), r.uniform1i(P(D, "holoMask"), 2), r.uniform1i(P(D, "emissionMask"), 3), r.uniform1f(P(D, "hasHoloMask"), +!!u), r.uniform1f(P(D, "hasEmissionMask"), +!!d), r.uniform1f(P(D, "holographic"), e.effects?.find((e) => e.type === "holographic")?.intensity ?? 0), r.uniform1f(P(D, "contour"), e.effects?.find((e) => e.type === "contourGlow")?.intensity ?? 0), r.uniform2f(P(D, "view"), Math.sin(x.yaw % 360 * Math.PI / 180) * .65, Math.sin(x.pitch % 360 * Math.PI / 180) * .65), r.uniform1i(P(D, "blendMode"), [
					"normal",
					"add",
					"multiply",
					"screen"
				].indexOf(e.blendMode ?? "normal")), F(i.texture), F(h[a].texture, 1);
				let v = 1 - a;
				r.bindFramebuffer(r.FRAMEBUFFER, h[v].framebuffer), r.uniform2f(P(D, "imageSize"), i.width, i.height), r.uniform2f(P(D, "position"), t.x, t.y), r.uniform2fv(P(D, "anchor"), t.anchor), r.uniform2fv(P(D, "scale"), t.scale), r.uniform1f(P(D, "angle"), t.rotation), r.uniform1f(P(D, "opacity"), t.opacity), r.drawArrays(r.TRIANGLES, 0, 3), a = v;
			}
			let s = o.postEffects?.[0]?.intensity ?? 0;
			if (s > 0) {
				if (!g.length) for (let t = 0; t < 2; t++) {
					let t = j(), n = r.createFramebuffer(), i = Math.max(1, Math.round(e.width / 2)), a = Math.max(1, Math.round(e.height / 2)), o = {
						texture: t,
						framebuffer: n,
						width: i,
						height: a
					};
					if (g.push(o), r.texImage2D(r.TEXTURE_2D, 0, r.RGBA16F, i, a, 0, r.RGBA, r.HALF_FLOAT, null), r.bindFramebuffer(r.FRAMEBUFFER, n), r.framebufferTexture2D(r.FRAMEBUFFER, r.COLOR_ATTACHMENT0, r.TEXTURE_2D, t, 0), r.checkFramebufferStatus(r.FRAMEBUFFER) !== r.FRAMEBUFFER_COMPLETE) throw Error("Bloom framebuffer unavailable");
				}
				r.useProgram(k), r.uniform1i(P(k, "image"), 0);
				for (let t = 0; t < 2; t++) {
					let n = g[t];
					r.bindFramebuffer(r.FRAMEBUFFER, n.framebuffer), r.viewport(0, 0, n.width, n.height), F(t === 0 ? h[a].texture : g[0].texture), r.uniform2f(P(k, "stepSize"), t === 0 ? 2 / e.width : 0, t === 1 ? 2 / e.height : 0), r.uniform1f(P(k, "extract"), +(t === 0)), r.drawArrays(r.TRIANGLES, 0, 3);
				}
			}
			r.bindFramebuffer(r.FRAMEBUFFER, null), r.viewport(0, 0, e.width, e.height), r.useProgram(O), F(h[a].texture), F(s > 0 ? g[1].texture : h[a].texture, 1), r.uniform1i(P(O, "bloom"), 1), r.uniform1f(P(O, "bloomIntensity"), s), r.uniform1i(P(O, "image"), 0), r.drawArrays(r.TRIANGLES, 0, 3);
		},
		dispose() {
			i || (i = !0, a++, m.forEach((e) => r.deleteTexture(e.texture)), m.clear(), M(h), M(g), h = [], g = [], S.forEach((e) => r.deleteShader(e)), C.forEach((e) => r.deleteProgram(e)), r.deleteVertexArray(A), o = void 0);
		}
	};
}
export { c as assetPaths, m as createRenderer, l as evaluateLayer, s as validateScene };
