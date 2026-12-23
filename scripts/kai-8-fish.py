"""Draws the fish names on KAI 8's wooden plaques as outlines, so the page needs no 4 MB Japanese font.
Font: Yuji Boku (SIL Open Font License 1.1), npm @fontsource/yuji-boku.
use: python3 scripts/kai-8-fish.py path/to/yuji-boku-japanese-400-normal.woff2
"""
import sys
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
NAMES = {"buri": "鰤", "hirame": "鮃", "maguro": "鮪", "saba": "鯖", "sayori": "針魚", "hamaguri": "蛤", "tai": "鯛", "hotaruika": "蛍烏賊", "sawara": "鰆", "katsuo": "鰹", "aji": "鯵", "anago": "穴子", "suzuki": "鱸", "uni": "雲丹", "awabi": "鮑", "sanma": "秋刀魚", "ikura": "イクラ", "shun": "旬"}
f = TTFont(sys.argv[1]); cmap = f.getBestCmap(); gs = f.getGlyphSet(); em = f["head"].unitsPerEm; S = 100 / em
def glyph(ch, dy):
    pen = DecomposingRecordingPen(gs); gs[cmap[ord(ch)]].draw(pen); w = gs[cmap[ord(ch)]].width; out = []
    pt = lambda p: f"{round((p[0] - w / 2) * S, 1):g} {round(dy + 88 - p[1] * S, 1):g}"
    for op, a in pen.value:
        if op == "moveTo": out.append("M" + pt(a[0]))
        elif op == "lineTo": out.append("L" + pt(a[0]))
        elif op == "curveTo": out.append("C" + " ".join(pt(p) for p in a))
        elif op == "qCurveTo":
            pts = list(a)
            for i in range(len(pts) - 1):
                c = pts[i]; e = pts[i + 1] if i == len(pts) - 2 else ((c[0] + pts[i + 1][0]) / 2, (c[1] + pts[i + 1][1]) / 2)
                out.append("Q" + pt(c) + " " + pt(e))
        elif op == "closePath": out.append("Z")
    return "".join(out).replace(" -", "-")
missing = [c for n in NAMES.values() for c in n if ord(c) not in cmap]
if missing: raise SystemExit("not in the font: " + "".join(missing))
rows = [f'<symbol id="{k}" viewBox="-50 0 100 {len(v) * 100}"><title>{v}</title><path d="{"".join(glyph(c, i * 100) for i, c in enumerate(v))}"/></symbol>' for k, v in NAMES.items()]
open("public/showcase/kai-8/fish.svg", "w").write('<svg xmlns="http://www.w3.org/2000/svg"><!-- Made by scripts/kai-8-fish.py from Yuji Boku (SIL OFL 1.1) -->\n' + "\n".join(rows) + "\n</svg>\n")
print("ok", sum(len(r) for r in rows))
