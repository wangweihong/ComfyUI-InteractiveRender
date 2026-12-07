import { it, expect } from "vitest";
import { preserveFloatPrecision } from "./precision";
it("preserves required and optional calibrated floats without changing unrelated widgets", () => {
  const widgets = [
    { name: "x", options: { round: 0.1, min: -100 } },
    { name: "z", options: { round: 0.1 } },
    { name: "id", options: {} },
  ];
  preserveFloatPrecision(
    { widgets },
    {
      name: "IRLayerTransform",
      input: {
        required: {
          x: ["FLOAT", { round: false, precision: 6 }],
          id: ["STRING", {}],
        },
        optional: { z: ["FLOAT", { round: false }] },
      },
    },
  );
  expect(widgets[0].options).toEqual({ round: 0, precision: 6, min: -100 });
  expect(widgets[1].options).toEqual({ round: 0, precision: 6 });
  expect(widgets[2].options).toEqual({});
});
it("never changes another plugin or a float that requests rounding", () => {
  const node = { widgets: [{ name: "x", options: { round: 0.1 } }] };
  preserveFloatPrecision(node, {
    name: "OtherNode",
    input: { required: { x: ["FLOAT", { round: false }] } },
  });
  expect(node.widgets[0].options.round).toBe(0.1);
  preserveFloatPrecision(node, {
    name: "IRLayerTransform",
    input: { required: { x: ["FLOAT", { round: 0.01 }] } },
  });
  expect(node.widgets[0].options.round).toBe(0.1);
});
