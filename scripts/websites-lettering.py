#!/usr/bin/env python3
"""Draws the name of every concept website in that website's own typeface, as outlines, into one SVG sprite.

The websites landing page (/websites/) shows each name in its own lettering without loading 26 fonts.
Every symbol shares one box: capitals are 700 units tall, the baseline sits at y=760 and the box is 960 tall,
so names align on their baselines and scale by cap height. Run from the repo root; needs fonttools, brotli, uharfbuzz.
"""
import io
import re
import uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.svgLib.path import parse_path

V, S = "node_modules/@fontsource-variable/", "node_modules/@fontsource/"
ARCHIVO = V + "archivo/files/archivo-latin-wdth-normal.woff2"
SHOULDERS = V + "big-shoulders-display/files/big-shoulders-display-latin-wght-normal.woff2"
UNBOUNDED = V + "unbounded/files/unbounded-latin-wght-normal.woff2"
INSTRUMENT = S + "instrument-serif/files/instrument-serif-latin-400-normal.woff2"
INSTRUMENT_I = S + "instrument-serif/files/instrument-serif-latin-400-italic.woff2"
MARCELLUS = S + "marcellus/files/marcellus-latin-400-normal.woff2"
GLOOCK = S + "gloock/files/gloock-latin-400-normal.woff2"
YOUNG = S + "young-serif/files/young-serif-latin-400-normal.woff2"
ORANIEN = S + "oranienbaum/files/oranienbaum-latin-400-normal.woff2"

# slug: (runs of (text, font, axes), tracking in em) — taken from each website's own logo styles
SPEC = {
    "tifawt": ([("TIFAWT", V + "bodoni-moda/files/bodoni-moda-latin-wght-normal.woff2", {"wght": 560})], 0.2),
    "villa-eclat": ([("Villa Éclat", INSTRUMENT, {})], 0),
    "halo-ridge": ([("Halo Ridge", MARCELLUS, {})], 0.03),
    "hayrat": ([("HAYRAT", INSTRUMENT, {})], 0.34),
    "mawqid": ([("MAWQID", SHOULDERS, {"wght": 800})], 0.06),
    "zill": ([("ZILL", ARCHIVO, {"wdth": 125, "wght": 720})], 0.06),
    "oriel-88": ([("ORIEL 88", V + "ibm-plex-sans/files/ibm-plex-sans-latin-wght-normal.woff2", {"wght": 500})], 0.32),
    "khayyal": ([("KHAYYAL", UNBOUNDED, {"wght": 500})], 0.24),
    "muskana": ([("MUSKANA", GLOOCK, {})], 0.08),
    "mabsam": ([("MABSAM", V + "outfit/files/outfit-latin-wght-normal.woff2", {"wght": 500})], 0.18),
    "shoreline-9": ([("SHORELINE NO. 9", S + "tenor-sans/files/tenor-sans-latin-400-normal.woff2", {})], 0.16),
    "thahab": ([("THAHAB", YOUNG, {})], 0.2),
    "albora": ([("ALBORA", ORANIEN, {})], 0),
    "kai-8": ([("KAI 8", GLOOCK, {})], 0.02),
    "the-tide-table": ([("The Tide Table", SHOULDERS, {"wght": 800})], 0),
    "cloudline": ([("CLOUDLINE", ARCHIVO, {"wdth": 125, "wght": 700})], 0.08),
    "mews-22": ([("Mews 22", MARCELLUS, {})], 0),
    "house-of-sadu": ([("House of Sadu", ORANIEN, {})], 0),
    "luma-gold": ([("LUMA GOLD", V + "bodoni-moda/files/bodoni-moda-latin-opsz-normal.woff2", {"opsz": 28, "wght": 400})], 0.2),
    "mirage-optics": ([("MIRAGE OPTICS", UNBOUNDED, {"wght": 700})], 0.04),
    "salon-hala": ([("SALON HALA", S + "italiana/files/italiana-latin-400-normal.woff2", {})], 0.12),
    "sahra-stables": ([("SAHRA STABLES", YOUNG, {})], 0.08),
    "seven-knots": ([("SEVEN KNOTS", V + "alexandria/files/alexandria-latin-wght-normal.woff2", {"wght": 700})], 0.06),
    "terrazzo-teak": ([("Terrazzo ", INSTRUMENT, {}), ("&", INSTRUMENT_I, {}), (" Teak", INSTRUMENT, {})], 0),
    "align": ([("ALIGN", ARCHIVO, {"wdth": 78, "wght": 800})], 0),
    "lantern-capital": ([("Lantern Capital", V + "newsreader/files/newsreader-latin-opsz-normal.woff2", {"opsz": 28, "wght": 400})], 0),
}
CAP, BASE, BOX = 700, 760, 960
cache = {}


def face(path, axes):
    key = (path, tuple(sorted(axes.items())))
    if key not in cache:
        f = TTFont(path)
        if "fvar" in f:
            pin = {a.axisTag: axes.get(a.axisTag, a.defaultValue) for a in f["fvar"].axes}
            f = instancer.instantiateVariableFont(f, pin)
        f.flavor = None
        buf = io.BytesIO()
        f.save(buf)
        gs = f.getGlyphSet()
        bp = BoundsPen(gs)
        gs[f.getBestCmap()[ord("H")]].draw(bp)
        cache[key] = (f, gs, hb.Font(hb.Face(buf.getvalue())), bp.bounds[3])
    return cache[key]


symbols, widths = [], {}
for slug, (runs, track) in SPEC.items():
    pen_x, parts, lo, hi = 0.0, [], 1e9, -1e9
    placed = []
    for text, path, axes in runs:
        f, gs, hf, cap = face(path, axes)
        k = CAP / cap
        upm = f["head"].unitsPerEm
        buf = hb.Buffer()
        buf.add_str(text)
        buf.guess_segment_properties()
        hb.shape(hf, buf, {"kern": True, "liga": track == 0})
        order = f.getGlyphOrder()
        for info, pos in zip(buf.glyph_infos, buf.glyph_positions):
            g = order[info.codepoint]
            bp = BoundsPen(gs)
            gs[g].draw(bp)
            if bp.bounds:
                x0, x1 = pen_x + (bp.bounds[0] + pos.x_offset) * k, pen_x + (bp.bounds[2] + pos.x_offset) * k
                lo, hi = min(lo, x0), max(hi, x1)
                placed.append((gs, g, k, pen_x + pos.x_offset * k))
            pen_x += (pos.x_advance + track * upm) * k
    for gs, g, k, x in placed:
        sp = SVGPathPen(gs, ntos=lambda v: str(int(round(v))))
        gs[g].draw(TransformPen(sp, (k, 0, 0, -k, x - lo, BASE)))
        parts.append(sp.getCommands())
    w = int(round(hi - lo))
    widths[slug] = w
    symbols.append(f'<symbol id="{slug}" overflow="visible" viewBox="0 0 {w} {BOX}"><path d="{"".join(parts)}"/></symbol>')

# Ophrys drew its own wordmark. This is its cut for small sizes: an outline with its baseline at y=0 and capitals 714 units tall.
drawn = re.search(r"wordmarkSmall = \{[^}]*?d: '([^']+)'", open("sites/ophrys/src/lib/brand.ts").read()).group(1)
bp = BoundsPen(None)
parse_path(drawn, bp)
sp, k = SVGPathPen(None, ntos=lambda v: str(int(round(v)))), CAP / 714
parse_path(drawn, TransformPen(sp, (k, 0, 0, k, -bp.bounds[0] * k, BASE)))
widths["ophrys"] = int(round((bp.bounds[2] - bp.bounds[0]) * k))
symbols.append(f'<symbol id="ophrys" overflow="visible" viewBox="0 0 {widths["ophrys"]} {BOX}"><path d="{sp.getCommands()}"/></symbol>')

open("public/showcase/lettering.svg", "w").write('<svg xmlns="http://www.w3.org/2000/svg">' + "".join(symbols) + "</svg>\n")
with open("lib/showcase/lettering.ts", "w") as o:
    o.write("// Made by scripts/websites-lettering.py: the width of each name in public/showcase/lettering.svg, where\n")
    o.write("// capitals are 700 units tall and every box is 960 tall with its baseline at 760.\n")
    o.write("export const LETTERING: Record<string, number> = {\n")
    o.write("".join(f'  "{s}": {w},\n' for s, w in widths.items()) + "};\n")
print(len(widths), "names;", {s: round(w / 700, 1) for s, w in widths.items()})
