"""Tiny SVG toolkit for drawing accurate UML and block diagrams.

Output uses CSS classes (dg-*) defined in docs/assets/style.css, so every
diagram follows the site's light and dark themes with no hard-coded colours.

    from svgkit import Diagram
    d = Diagram(640, 300, title="Member books a class", desc="Use-case diagram ...")
    a = d.actor(60, 150, "Member")
    uc = d.usecase(320, 150, 110, 34, "Book a class")
    d.arrow(a, uc, kind="association")
    d.save("course/lectures/diagrams/w05b-example.svg")

Every drawing method returns a small dict (a "handle") with its bounding box
and an anchor function, so arrows can connect handles instead of raw numbers.
Arrow kinds: association, directed, generalization, realization, aggregation,
composition, dependency, include, extend, message, return, flow, plain.
"""
import math
from xml.sax.saxutils import escape


class Diagram:
    """A drawing canvas that collects SVG elements and writes them out as one SVG file.

    Create it with a width, height, title and description (used for accessibility), call the drawing
    methods, connect handles with arrow(), then call svg() or save().
    """
    def __init__(self, width, height, title="", desc=""):
        """Store the canvas size and text, and start empty lists for drawn elements (parts), shared definitions such as arrowheads (defs) and the arrowhead types already added."""
        self.w, self.h = width, height
        self.title, self.desc = title, desc
        self.parts = []
        self.defs = []
        self._marker_ids = set()

    # ------------------------------------------------------------ basics ---
    def _add(self, s):
        """Append one SVG element (as a string) to the drawing."""
        self.parts.append(s)

    def text(self, x, y, s, cls="dg-text", anchor="middle", size=None, weight=None):
        """Draw a text label at (x, y). anchor is the SVG text-anchor (start, middle or end); size and weight
        optionally override the font size and weight. Text is XML-escaped.
        """
        style = ""
        if size:
            style += f"font-size:{size}px;"
        if weight:
            style += f"font-weight:{weight};"
        st = f' style="{style}"' if style else ""
        self._add(f'<text class="{cls}" x="{x}" y="{y}" text-anchor="{anchor}"{st}>{escape(s)}</text>')

    def lines(self, x, y, items, cls="dg-text", anchor="start", lh=16, size=None):
        """Draw several text lines one under another, starting at (x, y), each lh pixels below the previous."""
        for i, s in enumerate(items):
            self.text(x, y + i * lh, s, cls, anchor, size)

    def rect(self, x, y, w, h, cls="dg-box", rx=6):
        """Draw a rectangle and return its handle (a dict with position, size, center and shape)."""
        self._add(f'<rect class="{cls}" x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}"/>')
        return self._box(x, y, w, h)

    def _box(self, x, y, w, h):
        """Build the handle dict for a rectangular shape: bounding box, center, and shape name 'rect'."""
        return {"x": x, "y": y, "w": w, "h": h, "cx": x + w / 2, "cy": y + h / 2, "shape": "rect"}

    def box(self, x, y, w, h, label, cls="dg-box", sub=None):
        """Draw a labelled rectangle. With sub, the label sits above a smaller muted second line."""
        hd = self.rect(x, y, w, h, cls)
        if sub:
            self.text(x + w / 2, y + h / 2 - 3, label, weight=600)
            self.text(x + w / 2, y + h / 2 + 15, sub, "dg-muted")
        else:
            self.text(x + w / 2, y + h / 2 + 5, label)
        return hd

    def note(self, x, y, w, h, label):
        """Draw a UML note: a rectangle with a folded top-right corner and a centered label."""
        self._add(f'<path class="dg-note" d="M{x} {y}H{x + w - 12}L{x + w} {y + 12}V{y + h}H{x}Z"/>')
        self._add(f'<path class="dg-line" d="M{x + w - 12} {y}V{y + 12}H{x + w}"/>')
        self.text(x + w / 2, y + h / 2 + 5, label, "dg-muted")
        return self._box(x, y, w, h)

    # --------------------------------------------------------------- UML ---
    def class_box(self, x, y, w, name, attrs=(), ops=(), stereotype=None, abstract=False, lh=17):
        """Three-compartment UML class. attrs/ops are already-formatted strings,
        e.g. '- memberId : String' and '+ cancel() : void'."""
        head_h = 30 + (14 if stereotype else 0)
        attr_h = max(len(attrs), 1) * lh + 10
        op_h = max(len(ops), 1) * lh + 10
        h = head_h + attr_h + op_h
        self._add(f'<rect class="dg-box" x="{x}" y="{y}" width="{w}" height="{h}"/>')
        self._add(f'<line class="dg-line" x1="{x}" y1="{y + head_h}" x2="{x + w}" y2="{y + head_h}"/>')
        self._add(f'<line class="dg-line" x1="{x}" y1="{y + head_h + attr_h}" x2="{x + w}" y2="{y + head_h + attr_h}"/>')
        ty = y + 20
        if stereotype:
            self.text(x + w / 2, y + 15, f"«{stereotype}»", "dg-muted", size=11)
            ty = y + 33
        cls = "dg-text dg-italic" if abstract else "dg-text"
        self.text(x + w / 2, ty, name, cls, weight=700)
        for i, a in enumerate(attrs):
            self.text(x + 8, y + head_h + 17 + i * lh, a, "dg-mono", "start")
        for i, o in enumerate(ops):
            self.text(x + 8, y + head_h + attr_h + 17 + i * lh, o, "dg-mono", "start")
        return self._box(x, y, w, h)

    def actor(self, cx, cy, label, scale=1.0):
        """Draw a stick-figure actor (use-case diagrams) centred at (cx, cy) with a label below; scale resizes it."""
        s = scale
        head = 9 * s
        self._add(f'<circle class="dg-box" cx="{cx}" cy="{cy - 26 * s}" r="{head}"/>')
        self._add(f'<path class="dg-line" d="M{cx} {cy - 17 * s}V{cy + 8 * s}M{cx - 15 * s} {cy - 8 * s}H{cx + 15 * s}'
                  f'M{cx} {cy + 8 * s}L{cx - 12 * s} {cy + 28 * s}M{cx} {cy + 8 * s}L{cx + 12 * s} {cy + 28 * s}"/>')
        self.text(cx, cy + 46 * s, label, size=13)
        return {"x": cx - 16 * s, "y": cy - 35 * s, "w": 32 * s, "h": 63 * s, "cx": cx, "cy": cy - 4 * s,
                "shape": "rect"}

    def usecase(self, cx, cy, rx, ry, label, cls="dg-box"):
        """Draw an ellipse use case centred at (cx, cy) with radii rx, ry. Newlines in label make several centered lines."""
        self._add(f'<ellipse class="{cls}" cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}"/>')
        parts = label.split("\n")
        for i, p in enumerate(parts):
            self.text(cx, cy + 5 + (i - (len(parts) - 1) / 2) * 16, p, size=13)
        return {"x": cx - rx, "y": cy - ry, "w": 2 * rx, "h": 2 * ry, "cx": cx, "cy": cy, "rx": rx, "ry": ry,
                "shape": "ellipse"}

    def system_boundary(self, x, y, w, h, label):
        """Draw the large rectangle that surrounds the use cases of one system, with its name in the top-left."""
        self._add(f'<rect class="dg-boundary" x="{x}" y="{y}" width="{w}" height="{h}" rx="4"/>')
        self.text(x + 10, y + 18, label, "dg-text", "start", weight=700)
        return self._box(x, y, w, h)

    def state(self, x, y, w, h, name, internal=()):
        """Draw a rounded state box. If internal is given, the name sits above a divider and the lines below it list entry/exit actions."""
        self._add(f'<rect class="dg-box" x="{x}" y="{y}" width="{w}" height="{h}" rx="16"/>')
        if internal:
            self.text(x + w / 2, y + 20, name, weight=700)
            self._add(f'<line class="dg-line" x1="{x}" y1="{y + 28}" x2="{x + w}" y2="{y + 28}"/>')
            for i, s in enumerate(internal):
                self.text(x + 10, y + 46 + i * 16, s, "dg-mono", "start", size=11)
        else:
            self.text(x + w / 2, y + h / 2 + 5, name, weight=600)
        hd = self._box(x, y, w, h)
        hd["shape"] = "rrect"
        return hd

    def initial(self, cx, cy, r=8):
        """Draw the filled start circle of a state or activity diagram."""
        self._add(f'<circle class="dg-filled" cx="{cx}" cy="{cy}" r="{r}"/>')
        return {"x": cx - r, "y": cy - r, "w": 2 * r, "h": 2 * r, "cx": cx, "cy": cy, "shape": "circle", "r": r}

    def final(self, cx, cy, r=11):
        """Draw the end marker: an outer ring with a filled dot inside."""
        self._add(f'<circle class="dg-box" cx="{cx}" cy="{cy}" r="{r}"/>')
        self._add(f'<circle class="dg-filled" cx="{cx}" cy="{cy}" r="{r - 4.5}"/>')
        return {"x": cx - r, "y": cy - r, "w": 2 * r, "h": 2 * r, "cx": cx, "cy": cy, "shape": "circle", "r": r}

    def decision(self, cx, cy, w=44, h=30, label=""):
        """Draw a diamond decision/merge node, with an optional short label."""
        self._add(f'<path class="dg-box" d="M{cx} {cy - h / 2}L{cx + w / 2} {cy}L{cx} {cy + h / 2}L{cx - w / 2} {cy}Z"/>')
        if label:
            self.text(cx, cy + 4, label, size=11)
        return {"x": cx - w / 2, "y": cy - h / 2, "w": w, "h": h, "cx": cx, "cy": cy, "shape": "diamond"}

    def bar(self, x, y, w, h=7):
        """Fork or join bar (activity diagrams)."""
        self._add(f'<rect class="dg-filled" x="{x}" y="{y}" width="{w}" height="{h}" rx="2"/>')
        return self._box(x, y, w, h)

    def action(self, x, y, w, h, label):
        """Draw an activity-diagram action: a rounded box with (possibly multi-line) centered text."""
        self._add(f'<rect class="dg-box" x="{x}" y="{y}" width="{w}" height="{h}" rx="{h / 2.4}"/>')
        parts = label.split("\n")
        for i, p in enumerate(parts):
            self.text(x + w / 2, y + h / 2 + 5 + (i - (len(parts) - 1) / 2) * 15, p, size=13)
        hd = self._box(x, y, w, h)
        hd["shape"] = "rrect"
        return hd

    def swimlane(self, x, y, w, h, label):
        """Draw one swimlane column or row of an activity diagram, with a header strip carrying the label."""
        self._add(f'<rect class="dg-lane" x="{x}" y="{y}" width="{w}" height="{h}"/>')
        self._add(f'<rect class="dg-lane-head" x="{x}" y="{y}" width="{w}" height="24"/>')
        self.text(x + w / 2, y + 17, label, weight=700, size=13)
        return self._box(x, y, w, h)

    def lifeline(self, cx, y, label, height, w=110, stereotype=None):
        """Sequence diagram participant box with a dashed lifeline. Returns a
        handle with .cx and .top/.bottom, plus y_at(t) to place messages."""
        self._add(f'<rect class="dg-box" x="{cx - w / 2}" y="{y}" width="{w}" height="30" rx="4"/>')
        self.text(cx, y + 20, label, weight=600, size=13)
        self._add(f'<line class="dg-dash" x1="{cx}" y1="{y + 30}" x2="{cx}" y2="{y + 30 + height}"/>')
        return {"cx": cx, "top": y + 30, "bottom": y + 30 + height, "x": cx - w / 2, "y": y, "w": w, "h": 30,
                "shape": "rect"}

    def activation(self, cx, y1, y2, w=12):
        """Draw a thin activation bar on a lifeline between y1 and y2."""
        self._add(f'<rect class="dg-box" x="{cx - w / 2}" y="{y1}" width="{w}" height="{y2 - y1}"/>')

    def message(self, x1, x2, y, label, kind="sync"):
        """Horizontal sequence message. kind: sync (filled head), async (open head), return (dashed)."""
        k = {"sync": "message", "async": "directed", "return": "return"}[kind]
        self.arrow({"cx": x1, "cy": y, "shape": "point"}, {"cx": x2, "cy": y, "shape": "point"}, kind=k)
        self.text((x1 + x2) / 2, y - 6, label, size=12)

    def fragment(self, x, y, w, h, operator, guard=""):
        """Draw a combined fragment (loop, alt, opt ...) box with its operator tab and optional [guard] text."""
        self._add(f'<rect class="dg-fragment" x="{x}" y="{y}" width="{w}" height="{h}"/>')
        self._add(f'<path class="dg-box" d="M{x} {y}h46v16l-8 8h-38z"/>')
        self.text(x + 22, y + 15, operator, size=11, weight=700)
        if guard:
            self.text(x + 56, y + 15, f"[{guard}]", "dg-muted", "start", size=11)
        return self._box(x, y, w, h)

    def node3d(self, x, y, w, h, label, stereotype="device"):
        """UML deployment node (3-D box)."""
        d = 10
        self._add(f'<path class="dg-box" d="M{x} {y + d}L{x + d} {y}H{x + w}V{y + h - d}L{x + w - d} {y + h}H{x}Z"/>')
        self._add(f'<path class="dg-line" d="M{x} {y + d}H{x + w - d}V{y + h}M{x + w - d} {y + d}L{x + w} {y}"/>')
        self.text(x + (w - d) / 2, y + d + 16, f"«{stereotype}»", "dg-muted", size=11)
        self.text(x + (w - d) / 2, y + d + 34, label, weight=700, size=13)
        return {"x": x, "y": y, "w": w, "h": h, "cx": x + w / 2, "cy": y + h / 2, "shape": "rect"}

    def component(self, x, y, w, h, label):
        """Draw a UML component: a box with the two small connector rectangles on its left edge."""
        self._add(f'<rect class="dg-box" x="{x}" y="{y}" width="{w}" height="{h}"/>')
        self._add(f'<rect class="dg-box" x="{x - 8}" y="{y + 10}" width="16" height="9"/>')
        self._add(f'<rect class="dg-box" x="{x - 8}" y="{y + 25}" width="16" height="9"/>')
        self.text(x + w / 2, y + h / 2 + 5, label, size=13)
        return self._box(x, y, w, h)

    # ------------------------------------------------------------- arrows ---
    def _anchor(self, a, b):
        """Point on the border of handle a facing handle b."""
        ax, ay = a["cx"], a["cy"]
        bx, by = b["cx"], b["cy"]
        dx, dy = bx - ax, by - ay
        if dx == 0 and dy == 0:
            return ax, ay
        shape = a.get("shape", "rect")
        if shape == "point":
            return ax, ay
        if shape in ("ellipse",):
            rx, ry = a["rx"], a["ry"]
            # Ellipse: scale factor from the center to the edge along the direction (dx, dy), from the ellipse equation.
            t = 1 / math.sqrt((dx / rx) ** 2 + (dy / ry) ** 2)
            return ax + dx * t, ay + dy * t
        if shape == "circle":
            r = a["r"]
            n = math.hypot(dx, dy)
            return ax + dx / n * r, ay + dy / n * r
        # Half width and half height, for rectangles and diamonds.
        hw, hh = a["w"] / 2, a["h"] / 2
        if shape == "diamond":
            # Diamond: same idea, using the diamond's equation |x|/hw + |y|/hh = 1.
            t = 1 / (abs(dx) / hw + abs(dy) / hh)
            return ax + dx * t, ay + dy * t
        # Rectangle: how far along the line to the other shape we travel before hitting the vertical (sx) or horizontal (sy) edge; the nearer edge wins.
        # Infinity is used when the line is exactly vertical or horizontal.
        sx = hw / abs(dx) if dx else float("inf")
        sy = hh / abs(dy) if dy else float("inf")
        t = min(sx, sy)
        return ax + dx * t, ay + dy * t

    def _marker(self, name):
        """Register an arrowhead definition by name ('open', 'filled', 'tri', 'diamond', 'diamondfill') once per diagram, so arrows can refer to it by id."""
        if name in self._marker_ids:
            return
        self._marker_ids.add(name)
        # SVG marker shapes: refX/refY put the tip at the end of the line, and orient auto-start-reverse lets the same marker work at either end.
        # The CSS classes (dg-head, dg-head-fill, dg-head-hollow) give the theme colours.
        defs = {
            "open": '<marker id="m-open" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="11" markerHeight="11" orient="auto-start-reverse"><path class="dg-head" d="M1 1L11 6L1 11"/></marker>',
            "filled": '<marker id="m-filled" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="11" markerHeight="11" orient="auto-start-reverse"><path class="dg-head-fill" d="M1 1L11 6L1 11Z"/></marker>',
            "tri": '<marker id="m-tri" viewBox="0 0 14 14" refX="13" refY="7" markerWidth="14" markerHeight="14" orient="auto-start-reverse"><path class="dg-head-hollow" d="M1 1L13 7L1 13Z"/></marker>',
            "diamond": '<marker id="m-diamond" viewBox="0 0 20 12" refX="19" refY="6" markerWidth="20" markerHeight="12" orient="auto-start-reverse"><path class="dg-head-hollow" d="M1 6L10 1L19 6L10 11Z"/></marker>',
            "diamondfill": '<marker id="m-diamondfill" viewBox="0 0 20 12" refX="19" refY="6" markerWidth="20" markerHeight="12" orient="auto-start-reverse"><path class="dg-head-fill" d="M1 6L10 1L19 6L10 11Z"/></marker>',
        }
        self.defs.append(defs[name])

    def arrow(self, a, b, kind="association", label=None, via=None, label_dy=-6, mult_a=None, mult_b=None,
              name_a=None, name_b=None):
        """Connect handles a -> b. `via` is an optional list of (x, y) waypoints.
        mult_a/mult_b place multiplicity text near each end; name_a/name_b place role names."""
        # Line points: start center, optional waypoints, end center. The two end points are then moved to the shape borders
        # so the arrow touches the shapes rather than their centers.
        pts = [(a["cx"], a["cy"])] + (via or []) + [(b["cx"], b["cy"])]
        start = self._anchor(a, {"cx": pts[1][0], "cy": pts[1][1]})
        end = self._anchor(b, {"cx": pts[-2][0], "cy": pts[-2][1]})
        pts[0], pts[-1] = start, end
        cls = "dg-line"
        marker_end = marker_start = None
        # Dashed lines for dependency-like relationships; solid for the rest.
        if kind in ("dependency", "include", "extend", "return", "realization"):
            cls = "dg-dash"
        # Choose the arrowhead: open for directed/dependency, filled for messages and flows, hollow triangle for generalization and
        # realization, hollow or filled diamond (at the start) for aggregation or composition.
        if kind == "directed" or kind == "return":
            self._marker("open")
            marker_end = "m-open"
        elif kind in ("dependency", "include", "extend"):
            self._marker("open")
            marker_end = "m-open"
        elif kind == "message" or kind == "flow":
            self._marker("filled")
            marker_end = "m-filled"
        elif kind in ("generalization", "realization"):
            self._marker("tri")
            marker_end = "m-tri"
        elif kind == "aggregation":
            self._marker("diamond")
            marker_start = "m-diamond"
        elif kind == "composition":
            self._marker("diamondfill")
            marker_start = "m-diamondfill"
        # SVG path data: move to the first point, then draw straight lines through the rest.
        d = "M" + " L".join(f"{x:.1f} {y:.1f}" for x, y in pts)
        attrs = ""
        if marker_end:
            attrs += f' marker-end="url(#{marker_end})"'
        if marker_start:
            attrs += f' marker-start="url(#{marker_start})"'
        self._add(f'<path class="{cls}" d="{d}"{attrs}/>')
        # Label position: the middle of the line, or the middle waypoint if waypoints were given.
        mx, my = (pts[0][0] + pts[-1][0]) / 2, (pts[0][1] + pts[-1][1]) / 2
        if via:
            mx, my = via[len(via) // 2]
        if kind in ("include", "extend"):
            self.text(mx, my + label_dy, f"«{kind}»", "dg-muted", size=11)
        if label:
            self.text(mx, my + label_dy - (13 if kind in ("include", "extend") else 0), label, size=12)
        # Place multiplicity and role-name text near each end, offset along the line and sideways (perpendicular) so it does not sit on the line.
        for pt, other, mult, name in ((pts[0], pts[1], mult_a, name_a), (pts[-1], pts[-2], mult_b, name_b)):
            if mult is not None or name is not None:
                vx, vy = other[0] - pt[0], other[1] - pt[1]
                # Length of the vector along the line ('or 1' avoids dividing by zero); ux, uy is the unit direction.
                n = math.hypot(vx, vy) or 1
                ux, uy = vx / n, vy / n
                if mult is not None:
                    self.text(pt[0] + ux * 16 - uy * 11, pt[1] + uy * 16 + ux * 11 + 4, str(mult), "dg-muted", size=12)
                if name is not None:
                    self.text(pt[0] + ux * 28 + uy * 12, pt[1] + uy * 28 - ux * 12 + 4, str(name), "dg-muted", size=11)

    def line(self, x1, y1, x2, y2, cls="dg-line"):
        """Draw a plain straight line."""
        self._add(f'<line class="{cls}" x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}"/>')

    # ------------------------------------------------------------ output ---
    def svg(self):
        """Return the complete SVG document as a string, including title, description and any arrowhead definitions."""
        defs = f"<defs>{''.join(self.defs)}</defs>" if self.defs else ""
        title = f"<title>{escape(self.title)}</title>" if self.title else ""
        desc = f"<desc>{escape(self.desc)}</desc>" if self.desc else ""
        return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {self.w} {self.h}" role="img">'
                f"{title}{desc}{defs}{''.join(self.parts)}</svg>\n")

    def save(self, path):
        """Write the SVG to path (creating missing folders) as UTF-8."""
        import os
        os.makedirs(os.path.dirname(path) or ".", exist_ok=True)
        with open(path, "w", encoding="utf-8") as f:
            f.write(self.svg())
