// Shared perspective-camera convention adapted from the local Holo Card
// createCardScene (MIT, tests/visual/reference/local-holo/LICENSE).
// These helpers operate on arbitrary planes, never semantic layer IDs.
import type { RenderInput, SceneManifest } from "./types";

function multiply(a: ArrayLike<number>, b: ArrayLike<number>) {
  const result = new Float32Array(16);
  for (let col = 0; col < 4; col++)
    for (let row = 0; row < 4; row++) {
      let value = 0;
      for (let k = 0; k < 4; k++) value += a[k * 4 + row] * b[col * 4 + k];
      result[col * 4 + row] = value;
    }
  return result;
}

export function perspective(
  m: SceneManifest,
  input: RenderInput,
  viewportAspect: number,
) {
  const rx = (-input.pitch * Math.PI) / 180,
    ry = (input.yaw * Math.PI) / 180;
  const sx = Math.sin(rx),
    cx = Math.cos(rx),
    sy = Math.sin(ry),
    cy = Math.cos(ry);
  const rotateX = [1, 0, 0, 0, 0, cx, sx, 0, 0, -sx, cx, 0, 0, 0, 0, 1];
  const rotateY = [cy, 0, -sy, 0, 0, 1, 0, 0, sy, 0, cy, 0, 0, 0, 0, 1];
  const distance = m.camera?.distance ?? 6,
    near = 0.1,
    far = Math.max(30, distance * 5);
  const f =
    distance /
    ((m.canvas.height / m.canvas.width) * (m.camera?.framing ?? 1.12));
  const projection = [
    f / viewportAspect,
    0,
    0,
    0,
    0,
    f,
    0,
    0,
    0,
    0,
    (far + near) / (near - far),
    -1,
    0,
    0,
    (2 * far * near) / (near - far),
    0,
  ];
  const camera = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, -distance, 1];
  return {
    matrix: multiply(projection, multiply(camera, multiply(rotateX, rotateY))),
    front: cx * cy >= 0,
    view: [-sy * cx, sx] as [number, number],
  };
}

function inverse(a: number[]) {
  const [a00, a10, a20, a01, a11, a21, a02, a12, a22] = a;
  const b00 = a11 * a22 - a12 * a21,
    b01 = a02 * a21 - a01 * a22,
    b02 = a01 * a12 - a02 * a11;
  const b10 = a12 * a20 - a10 * a22,
    b11 = a00 * a22 - a02 * a20,
    b12 = a02 * a10 - a00 * a12;
  const b20 = a10 * a21 - a11 * a20,
    b21 = a01 * a20 - a00 * a21,
    b22 = a00 * a11 - a01 * a10;
  const determinant = a00 * b00 + a01 * b10 + a02 * b20;
  if (Math.abs(determinant) < 1e-12) return undefined;
  return new Float32Array(
    [b00, b10, b20, b01, b11, b21, b02, b12, b22].map((v) => v / determinant),
  );
}

export interface Plane {
  x: number;
  y: number;
  z?: number;
  rotation: number;
  anchor: readonly number[];
  scale: readonly number[];
}

/** Maps screen UV to source UV using the inverse of the projected plane. */
export function planeUV(
  matrix: ArrayLike<number>,
  m: SceneManifest,
  plane: Plane,
  width: number,
  height: number,
) {
  const c = Math.cos(plane.rotation),
    s = Math.sin(plane.rotation),
    half = m.canvas.width / 2;
  const project = (u: number, v: number) => {
    const dx = (u - plane.anchor[0]) * width * plane.scale[0],
      dy = (v - plane.anchor[1]) * height * plane.scale[1];
    const x = (plane.x + c * dx - s * dy - half) / half;
    const y = -(plane.y + s * dx + c * dy - m.canvas.height / 2) / half,
      z = (plane.z ?? 0) / half;
    const px = matrix[0] * x + matrix[4] * y + matrix[8] * z + matrix[12];
    const py = matrix[1] * x + matrix[5] * y + matrix[9] * z + matrix[13];
    const w = matrix[3] * x + matrix[7] * y + matrix[11] * z + matrix[15];
    return [(px + w) * 0.5, (py + w) * 0.5, w];
  };
  const origin = project(0, 0),
    x = project(1, 0),
    y = project(0, 1);
  if (Math.max(origin[2], x[2], y[2]) <= 0) return undefined;
  return inverse([
    ...x.map((v, i) => v - origin[i]),
    ...y.map((v, i) => v - origin[i]),
    ...origin,
  ]);
}
