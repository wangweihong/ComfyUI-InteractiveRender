import base64, json, html
from pathlib import Path
from ..scene.assets import checked_assets

ROOT = Path(__file__).resolve().parents[1]


def html_document(scene):
    assets = checked_assets(scene)
    bundle = ROOT / "web/lib/host.global.js"
    if not bundle.exists():
        raise ValueError(
            "Missing prebuilt viewer; install a release or run npm run build"
        )
    embedded = {p: base64.b64encode(b).decode("ascii") for p, b in assets.items()}
    data = (
        json.dumps({"manifest": scene.manifest, "assets": embedded}, ensure_ascii=True)
        .replace("<", "\\u003c")
        .replace(">", "\\u003e")
        .replace("&", "\\u0026")
    )
    script = bundle.read_text().replace("</script", "<\\/script")
    return (
        """<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src blob: data:; connect-src 'none'"><title>"""
        + html.escape(scene.manifest["name"])
        + """</title><style>body{margin:0;background:#111923;color:#e7f0f5;font:15px system-ui}#scene{width:100vw;height:94dvh}#status{margin:0;text-align:center;height:6dvh}</style><div id="scene"></div><p id="status" role="status">加载中…</p><script>"""
        + script
        + """</script><script type="application/json" id="ir-data">"""
        + data
        + """</script><script>
(async()=>{try{const data=JSON.parse(document.querySelector('#ir-data').textContent);window.irMounted=await InteractiveRenderHost.mountScene(document.querySelector('#scene'),data.manifest,async path=>{const encoded=data.assets[path];if(!encoded)throw Error('Missing asset: '+path);let bytes;if(typeof Uint8Array.fromBase64==='function'){bytes=Uint8Array.fromBase64(encoded)}else{const binary=atob(encoded);bytes=new Uint8Array(binary.length);for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i)}return new Blob([bytes],{type:/\\.webp$/.test(path)?'image/webp':/\\.jpe?g$/.test(path)?'image/jpeg':'image/png'})});document.querySelector('#status').textContent='移动指针 / 触摸 / 方向键';}catch(e){document.querySelector('#status').textContent=String(e)}})();</script></html>"""
    )
