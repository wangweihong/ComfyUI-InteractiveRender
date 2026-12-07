import { unzipSync } from "fflate";
import { validateScene, assetPaths } from "../../sdk/src/index";
import { mountScene } from "./mount";
export { mountScene };
export async function openPackage(container: HTMLElement, file: File) {
  if (file.size > 128 * 1024 * 1024) throw Error("Package exceeds 128 MiB");
  let bytes = 0;
  const files = unzipSync(new Uint8Array(await file.arrayBuffer()), {
    filter: (f) => {
      bytes += f.originalSize;
      if (bytes > 256 * 1024 * 1024 || f.originalSize > 64 * 1024 * 1024)
        throw Error("Expanded package too large");
      return (
        f.name === "manifest.json" || /^assets\/[A-Za-z0-9_./-]+$/.test(f.name)
      );
    },
  });
  if (!files["manifest.json"]) throw Error("Missing manifest.json");
  const m = JSON.parse(new TextDecoder().decode(files["manifest.json"]));
  validateScene(m);
  for (const p of assetPaths(m))
    if (!files[p]) throw Error("Missing asset: " + p);
  return mountScene(
    container,
    m,
    async (p) =>
      new Blob([new Uint8Array(files[p])], {
        type: /\.webp$/.test(p)
          ? "image/webp"
          : /\.jpe?g$/.test(p)
            ? "image/jpeg"
            : "image/png",
      }),
  );
}
