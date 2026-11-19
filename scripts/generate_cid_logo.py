"""Create outlined SVG logo variants from the site's Inter font files."""

from pathlib import Path
from xml.sax.saxutils import escape

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.ttLib import TTFont


ROOT = Path(__file__).resolve().parents[1]
FONT_DIR = ROOT / "node_modules" / "@fontsource" / "inter" / "files"
ASSET_DIR = ROOT / "src" / "assets"


def outlined_text(text: str, font: TTFont, x: float, baseline: float, size: float, tracking: float) -> tuple[str, float]:
    glyphs = font.getGlyphSet()
    cmap = font.getBestCmap()
    metrics = font["hmtx"].metrics
    scale = size / font["head"].unitsPerEm
    paths = []
    cursor = x
    for character in text:
        name = cmap[ord(character)]
        pen = SVGPathPen(glyphs)
        glyphs[name].draw(pen)
        paths.append(
            f'<path d="{escape(pen.getCommands())}" '
            f'transform="translate({cursor:.2f} {baseline:.2f}) scale({scale:.6f} {-scale:.6f})"/>'
        )
        cursor += metrics[name][0] * scale + tracking
    return "".join(paths), cursor - tracking


def make_logo(filename: str, primary: str, accent: str) -> None:
    bold = TTFont(FONT_DIR / "inter-latin-700-normal.woff2")
    semibold = TTFont(FONT_DIR / "inter-latin-600-normal.woff2")
    name, name_end = outlined_text("CID", bold, 101, 71, 82, -4.2)
    descriptor, descriptor_end = outlined_text("CONSULTORES", semibold, 102, 92, 12.5, 1.85)
    width = max(name_end, descriptor_end) + 7
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width:.1f} 96" role="img" aria-label="CID Consultores">
  <g fill="none" stroke-linecap="round">
    <path d="M71 18a36 36 0 1 0 0 60" stroke="{primary}" stroke-width="8"/>
    <path d="M62 31a21 21 0 1 0 0 34" stroke="{accent}" stroke-width="7"/>
  </g>
  <circle cx="73" cy="48" r="5" fill="{accent}"/>
  <g fill="{primary}">{name}{descriptor}</g>
</svg>
'''
    (ASSET_DIR / filename).write_text(svg, encoding="utf-8")


if __name__ == "__main__":
    make_logo("cid-logo.svg", "#0b1e3d", "#0f7b6c")
    make_logo("cid-logo-light.svg", "#f7f4ee", "#75c5b9")
