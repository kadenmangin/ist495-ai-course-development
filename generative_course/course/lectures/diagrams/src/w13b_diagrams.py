"""Generate the Lecture 13B diagrams. Run from the repo root:
   python3 course/lectures/diagrams/src/w13b_diagrams.py

Each function below builds one lecture figure with the Diagram class from
scripts/site/svgkit.py (a tiny SVG drawing toolkit) and saves it as an .svg file.
The three figures are: the full deployment diagram for the Pulse Booking and
Membership System, six common deployment-diagram mistakes each paired with a fix,
and a traceability matrix linking nonfunctional requirements to architecture
decisions. Targets and numbers are illustrative exercise values.
Coordinates are pixel positions on each diagram's own canvas, so changing a number
moves or resizes a shape.
"""
import sys
# Make the shared drawing toolkit (scripts/site/svgkit.py) importable. The script is meant
# to be run from the repository root, so this relative path points at it.
sys.path.insert(0, "scripts/site")
from svgkit import Diagram

# Folder (relative to the repo root) where the finished SVG files are written.
OUT = "course/lectures/diagrams/"


def pt(x, y):
    """Return a bare point (no shape) that arrows can start or end on."""
    return {"cx": x, "cy": y, "shape": "point"}


def fit(s, width, size=12):
    """Print a warning when a line of text is probably wider than its shape."""
    if len(s) * size * 0.58 > width:
        print(f"WARN too wide ({len(s)} chars for {width}px): {s}")


def deploy_node(d, x, y, w, label, stereotype, env=None, artifacts=(), cls="dg-box"):
    """UML node (3-D box) with an optional nested execution environment and
    artifact rectangles. Returns the node handle plus the front-face width."""
    # Depth of the 3-D effect: the offset, in pixels, of the box's back edges.
    dd = 10
    # Height of the optional inner execution-environment box, grown by its list of artifacts.
    env_h = 0
    if env is not None:
        env_h = 34 + len(artifacts) * 26 + 6
    # Total node height: a bare node is 62px; with an environment it grows to fit.
    h = 54 + env_h + 8 if env is not None else 62
    # The node silhouette as one SVG path (front face plus top and right edges), then the inner edge lines below it.
    d._add(f'<path class="{cls}" d="M{x} {y + dd}L{x + dd} {y}H{x + w}V{y + h - dd}L{x + w - dd} {y + h}H{x}Z"/>')
    d._add(f'<path class="dg-line" d="M{x} {y + dd}H{x + w - dd}V{y + h}M{x + w - dd} {y + dd}L{x + w} {y}"/>')
    # Width of the front face (the 3-D depth is not usable for text).
    fw = w - dd
    d.text(x + fw / 2, y + dd + 14, f"«{stereotype}»", "dg-muted", size=11)
    fit(label, fw, 13)
    d.text(x + fw / 2, y + dd + 31, label, weight=700, size=13)
    if env is not None:
        # Position and width of the nested execution-environment rectangle.
        ex, ey, ew = x + 10, y + 52, fw - 20
        d._add(f'<rect class="dg-box" x="{ex}" y="{ey}" width="{ew}" height="{env_h}" rx="4"/>')
        d.text(ex + ew / 2, ey + 14, "«executionEnvironment»", "dg-muted", size=10)
        d.text(ex + ew / 2, ey + 28, env, weight=600, size=12)
        for i, a in enumerate(artifacts):
            ay = ey + 34 + i * 26
            d._add(f'<rect class="dg-accent" x="{ex + 8}" y="{ay}" width="{ew - 16}" height="22" rx="2"/>')
            fit("«artifact» " + a, ew - 16, 11)
            d.text(ex + ew / 2, ay + 15, "«artifact» " + a, size=11)
    return {"x": x, "y": y, "w": w, "h": h, "cx": x + w / 2, "cy": y + h / 2, "shape": "rect", "fw": fw}


# ------------------------------------------------------ PBMS deployment ---
def pbms_deployment():
    """Draw the PBMS deployment: client devices, the Internet, cloud-hosted servers and two external systems."""
    d = Diagram(760, 690, title="Deployment diagram for the Pulse Booking and Membership System",
                desc="UML deployment diagram. Three client devices connect over HTTPS to the Internet: a member phone "
                     "running a web browser with a booking page, a manager laptop running a browser with a manager "
                     "dashboard, and, at each studio, a front-desk tablet (one or more per studio) running a browser "
                     "with the check-in console and a roster and queue artifact. The tablet reaches the Internet "
                     "through a studio Wi-Fi router, one per studio, four now and five with Northside. The Internet "
                     "reaches a cloud hosting boundary that holds a load balancer, an application server with two "
                     "instances holding the application package and a report job, a database server holding the "
                     "schema, and a standby database kept in step with it. The application server calls two "
                     "external systems outside Pulse's control over HTTPS: a payment gateway and a notification "
                     "provider.")
    # Top row: three client devices, each running a browser with its own artifacts.
    deploy_node(d, 8, 14, 232, "Member phone", "device", "Web browser", ["booking-page"])
    deploy_node(d, 264, 14, 232, "Front-desk tablet", "device", "Web browser", ["checkin-console", "roster-queue"])
    deploy_node(d, 520, 14, 232, "Manager laptop", "device", "Web browser", ["manager-dashboard"])
    d.node3d(295, 196, 170, 52, "Studio Wi-Fi router", "device")
    d.text(486, 226, "one router per studio:", "dg-muted", "start", size=12)
    d.text(486, 242, "4 now, 5 with Northside", "dg-muted", "start", size=12)
    # The Internet drawn as a wide rounded bar all the traffic passes through.
    d._add('<rect class="dg-box" x="8" y="274" width="744" height="28" rx="14"/>')
    d.text(380, 293, "\u00abnetwork\u00bb Internet", weight=700, size=13)
    d.arrow(pt(124, 146), pt(124, 274), kind="plain")
    d.text(134, 214, "\u00abHTTPS\u00bb", "dg-muted", "start", size=11)
    d.arrow(pt(636, 146), pt(636, 274), kind="plain")
    d.text(646, 214, "\u00abHTTPS\u00bb", "dg-muted", "start", size=11)
    d.arrow(pt(380, 168), pt(380, 196), kind="plain")
    d.text(390, 187, "\u00abWi-Fi\u00bb", "dg-muted", "start", size=11)
    d.text(372, 184, "1..*", "dg-muted", "end", size=12)
    d.arrow(pt(380, 248), pt(380, 274), kind="plain")
    d.text(390, 266, "\u00abHTTPS\u00bb", "dg-muted", "start", size=11)
    # Dashed boundary: everything inside is hosted by a cloud provider.
    d._add('<rect class="dg-boundary" x="8" y="322" width="560" height="360" rx="8" stroke-dasharray="7 5"/>')
    d.text(556, 342, "Cloud hosting (managed services)", weight=700, size=12, anchor="end")
    deploy_node(d, 18, 360, 110, "Load balancer", "device")
    app = deploy_node(d, 186, 360, 250, "Application server VM", "device", "Application runtime",
                      ["pbms-app", "report-job"])
    deploy_node(d, 178, 548, 180, "Database server", "device", "Relational DBMS", ["schema"])
    deploy_node(d, 410, 548, 148, "Standby database", "device", "Relational DBMS", ["schema"])
    d.arrow(pt(73, 302), pt(73, 370), kind="plain")
    d.text(83, 348, "\u00abHTTPS\u00bb", "dg-muted", "start", size=11)
    d.arrow(pt(118, 400), pt(186, 400), kind="plain")
    d.text(152, 393, "\u00abHTTPS\u00bb", "dg-muted", size=11)
    d.text(138, 418, "1", "dg-muted", size=12)
    d.text(176, 418, "2", "dg-muted", size=12)
    d.arrow(pt(270, 360 + app["h"]), pt(270, 558), kind="plain")
    d.text(280, 540, "\u00abSQL over TLS\u00bb", "dg-muted", "start", size=11)
    d.arrow(pt(358, 596), pt(410, 596), kind="plain")
    d.text(384, 589, "\u00absync\u00bb", "dg-muted", size=11)
    # Amber nodes belong to other organizations: Pulse deploys nothing on them.
    deploy_node(d, 592, 360, 160, "Payment gateway", "external system", cls="dg-warn")
    deploy_node(d, 592, 440, 160, "Notification provider", "external system", cls="dg-warn")
    d.arrow(pt(436, 391), pt(592, 391), kind="plain")
    d.text(514, 384, "\u00abHTTPS API\u00bb", "dg-muted", size=11)
    d.arrow(pt(436, 471), pt(592, 471), kind="plain")
    d.text(514, 464, "\u00abHTTPS API\u00bb", "dg-muted", size=11)
    d.text(752, 540, "Amber nodes belong to other", "dg-muted", "end", size=11)
    d.text(752, 555, "organizations; Pulse deploys", "dg-muted", "end", size=11)
    d.text(752, 570, "nothing on them.", "dg-muted", "end", size=11)
    d.text(752, 640, "Blue boxes inside nodes are", "dg-muted", "end", size=11)
    d.text(752, 655, "artifacts, the files Pulse deploys.", "dg-muted", "end", size=11)
    d.save(OUT + "w13b-pbms-deployment.svg")


# ------------------------------------------------------ six common errors ---
def badge(d, x, y, n):
    """Draw a small red numbered circle marking a mistake."""
    d._add(f'<circle class="dg-bad" cx="{x}" cy="{y}" r="11"/>')
    d.text(x, y + 5, str(n), weight=700, size=13)


def panel(d, x0, y0, n, title, fix):
    """Draw the frame of one "common error" panel: a numbered title and the fix text at the bottom."""
    d._add(f'<rect class="dg-lane" x="{x0}" y="{y0}" width="364" height="164" rx="6"/>')
    badge(d, x0 + 20, y0 + 20, n)
    d.text(x0 + 40, y0 + 25, title, weight=700, size=13, anchor="start")
    for i, line in enumerate(fix):
        fit(line, 340, 12)
        d.text(x0 + 14, y0 + 138 + i * 15, line, "dg-muted", "start", size=12)


def six_errors():
    """Draw six panels, each with a mistaken deployment drawing (in red) and a one-line fix."""
    d = Diagram(760, 552, title="Six common errors in deployment diagrams, each with its fix",
                desc="Six small panels, each showing a mistaken deployment drawing and a one-line fix. Panel 1: a "
                     "front-desk tablet linked directly to a database with a line labeled SQL, skipping the application "
                     "tier. Panel 2: a software class, BookingService, drawn as a node. Panel 3: a payment gateway "
                     "drawn inside Pulse's cloud boundary. Panel 4: a communication path with no protocol label. "
                     "Panel 5: one node called Server holding the website, the application and the database schema "
                     "side by side. Panel 6: a deploy dependency arrow pointing from the node to the artifact instead "
                     "of from the artifact to the node.")
    d.text(380, 20, "Mistaken drawings (marked in red) and the fix for each", "dg-muted", size=12)
    # Panel grid: two columns (X) by three rows (Y).
    X = [8, 388]
    Y = [32, 204, 376]
    # Panel 1: the tablet must not reach the database directly; go through the application server.
    # 1
    x0, y0 = X[0], Y[0]
    panel(d, x0, y0, 1, "Tablet talks straight to the database",
          ["Fix: route through the application server. Business rules and", "database credentials must not live on a device in a studio."])
    deploy_node(d, x0 + 14, y0 + 44, 120, "Tablet", "device")
    deploy_node(d, x0 + 230, y0 + 44, 120, "Database", "device", cls="dg-bad")
    d.arrow(pt(x0 + 124, y0 + 75), pt(x0 + 230, y0 + 75), kind="plain")
    d.text(x0 + 177, y0 + 67, "SQL", "dg-muted", size=12)
    # Panel 2: a software class (BookingService) is not a hardware node.
    # 2
    x0, y0 = X[1], Y[0]
    panel(d, x0, y0, 2, "A class drawn as a node",
          ["Fix: BookingService is a component. Show the artifact that", "contains it, placed on a node that can run it."])
    deploy_node(d, x0 + 100, y0 + 44, 160, "BookingService", "device", cls="dg-bad")
    # Panel 3: the payment gateway belongs to someone else, so it sits outside the boundary.
    # 3
    x0, y0 = X[0], Y[1]
    panel(d, x0, y0, 3, "Someone else's system inside our boundary",
          ["Fix: draw the gateway outside the boundary, with a labeled", "path. Pulse deploys nothing on it and does not run it."])
    d._add(f'<rect class="dg-boundary" x="{x0 + 10}" y="{y0 + 34}" width="344" height="88" rx="6" stroke-dasharray="7 5"/>')
    d.text(x0 + 18, y0 + 49, "Pulse cloud", "dg-muted", "start", size=11)
    deploy_node(d, x0 + 20, y0 + 54, 140, "App server", "device")
    deploy_node(d, x0 + 200, y0 + 54, 144, "Payment gateway", "external system", cls="dg-bad")
    # Panel 4: every communication path needs a protocol label.
    # 4
    x0, y0 = X[1], Y[1]
    panel(d, x0, y0, 4, "A communication path with no protocol",
          ["Fix: label every path (HTTPS, Wi-Fi, SQL over TLS). The label", "is what lets a reviewer check security and speed."])
    deploy_node(d, x0 + 14, y0 + 44, 120, "Studio router", "device")
    deploy_node(d, x0 + 230, y0 + 44, 120, "Load balancer", "device")
    d._add(f'<path class="dg-bad" d="M{x0 + 134} {y0 + 75}H{x0 + 230}"/>')
    d.text(x0 + 182, y0 + 67, "?", "dg-muted", size=14, weight=700)
    # Panel 5: a single "Server" holding everything hides failure and security boundaries.
    # 5
    x0, y0 = X[0], Y[2]
    panel(d, x0, y0, 5, "One box called Server holds everything",
          ["Fix: separate nodes or execution environments for web, app and", "database, so failure, patching and security can be reasoned about."])
    d._add(f'<path class="dg-bad" d="M{x0 + 20} {y0 + 52}L{x0 + 30} {y0 + 42}H{x0 + 344}V{y0 + 106}L{x0 + 334} {y0 + 116}H{x0 + 20}Z"/>')
    d.text(x0 + 177, y0 + 66, "\u00abdevice\u00bb Server", weight=700, size=13)
    for i, nm in enumerate(["website", "pbms-app", "pbms-schema"]):
        ax = x0 + 30 + i * 102
        d._add(f'<rect class="dg-accent" x="{ax}" y="{y0 + 78}" width="94" height="24" rx="2"/>')
        d.text(ax + 47, y0 + 94, nm, size=11)
    # Panel 6: the deploy arrow must run from the artifact to the node.
    # 6
    x0, y0 = X[1], Y[2]
    panel(d, x0, y0, 6, "The deploy arrow points the wrong way",
          ["Fix: the arrow runs from the artifact to the node it is deployed", "on, or nest the artifact inside the node."])
    d._add(f'<rect class="dg-accent" x="{x0 + 14}" y="{y0 + 62}" width="110" height="26" rx="2"/>')
    d.text(x0 + 69, y0 + 79, "pbms-app", size=12)
    deploy_node(d, x0 + 214, y0 + 44, 136, "App server", "device", cls="dg-bad")
    d.arrow(pt(x0 + 214, y0 + 75), pt(x0 + 124, y0 + 75), kind="dependency")
    d.text(x0 + 169, y0 + 67, "\u00abdeploy\u00bb", "dg-muted", size=11)
    d.save(OUT + "w13b-six-errors.svg")


# ------------------------------------------------------ traceability ---
def trace_matrix():
    # Nonfunctional requirement IDs (columns of the matrix).
    """Draw a grid linking eight architecture decisions to seven nonfunctional requirements (serves or strains)."""
    nfrs = ["N1", "N2", "N3", "N4", "N5", "N6", "N7"]
    legend = [
        "N1  Check-in confirmed within 2 s for 95% of check-ins at the desk",
        "N2  Check-in keeps working through a 30-minute Wi-Fi or Internet outage",
        "N3  Booking and check-in available 99.5% of the minutes in a 30-day month",
        "N4  No card numbers stored in, or passing through, PBMS",
        "N5  A lost tablet exposes at most that day's roster, and that roster is encrypted",
        "N6  A fifth studio is added with no redesign",
        "N7  A new associate checks in unaided after a 15-minute walkthrough",
    ]
    rows = [
        # Each row: (architecture decision, {requirement: "S" serves or "R" strains}).
        ("D1  Roster cache and check-in queue on the tablet", {"N1": "S", "N2": "S", "N5": "R"}),
        ("D2  Two app instances behind a load balancer", {"N3": "S"}),
        ("D3  Database with standby and point-in-time backups", {"N3": "S"}),
        ("D4  Gateway-hosted payment form; PBMS keeps a token", {"N4": "S"}),
        ("D5  Encrypted tablet cache, auto-lock, remote wipe", {"N5": "S", "N7": "R"}),
        ("D6  One shared deployment; a studio is a row of data", {"N6": "S", "N3": "R"}),
        ("D7  Browser console, same look as the booking page", {"N7": "S", "N6": "S", "N2": "R"}),
        ("D8  TLS on every path, role-based access, audit log", {"N4": "S", "N5": "S"}),
    ]
    d = Diagram(760, 466, title="Traceability matrix from nonfunctional requirements to architecture decisions",
                desc="A grid with eight architecture decisions as rows and seven nonfunctional requirements as columns. "
                     "A green cell marks a decision that serves a requirement and an amber cell marks a decision that "
                     "strains it. D1 the tablet roster cache and queue serves N1 response time and N2 outage tolerance "
                     "and strains N5 lost-tablet exposure. D2 two application instances serves N3 availability. D3 the "
                     "standby database serves N3. D4 gateway-hosted payment form serves N4 card data. D5 encrypted "
                     "cache with remote wipe serves N5 and strains N7 ease of learning. D6 one shared deployment serves "
                     "N6 growth and strains N3 because one failure affects every studio. D7 browser console serves N7 "
                     "and N6 and strains N2 because offline use depends on browser storage. D8 encryption in transit, "
                     "roles and audit serves N4 and N5. Below the grid each requirement is stated with its target.")
    # Left edge of the grid (after the row labels), column width, row height and top.
    x0, cw, rh, y0 = 346, 58, 32, 40
    d.text(6, 28, "Architecture decision", weight=700, size=13, anchor="start")
    for i, n in enumerate(nfrs):
        d.text(x0 + i * cw + cw / 2, 28, n, weight=700, size=13)
    for r, (label, cells) in enumerate(rows):
        y = y0 + r * rh
        fit(label, 336, 12)
        d.text(6, y + rh / 2 + 4, label, size=12, anchor="start")
        for i, n in enumerate(nfrs):
            v = cells.get(n)
            # Green = the decision serves the requirement, amber = it strains it, plain = no link.
            cls = "dg-good" if v == "S" else ("dg-warn" if v == "R" else "dg-box")
            d._add(f'<rect class="{cls}" x="{x0 + i * cw + 2}" y="{y + 2}" width="{cw - 4}" height="{rh - 4}" rx="4"/>')
            if v:
                d.text(x0 + i * cw + cw / 2, y + rh / 2 + 4, "serves" if v == "S" else "strains", size=11)
    ly = y0 + len(rows) * rh + 28
    d.text(6, ly, "Requirement targets (illustrative exercise values, to be confirmed with the sponsor)", "dg-muted", "start", size=12)
    for i, line in enumerate(legend):
        fit(line, 740, 12)
        d.text(6, ly + 22 + i * 18, line, "dg-text", "start", size=12)
    d.save(OUT + "w13b-nfr-trace.svg")


# Running this file directly regenerates every diagram it defines.
if __name__ == "__main__":
    pbms_deployment()
    six_errors()
    trace_matrix()
