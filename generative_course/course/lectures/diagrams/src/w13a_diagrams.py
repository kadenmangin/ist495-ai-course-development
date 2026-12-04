"""Generate the Lecture 13A diagrams. Run from the repo root:
   python3 course/lectures/diagrams/src/w13a_diagrams.py

Each function below builds one lecture figure with the Diagram class from
scripts/site/svgkit.py (a tiny SVG drawing toolkit) and saves it as an .svg file.
The four figures are: where the four software functions (presentation, application
logic, data access, data storage) run in each architecture, who manages each layer
in on-premises, IaaS, PaaS and SaaS hosting, the UML deployment-diagram notation,
and the Pulse Fitness deployment diagram (three-tier, hosted in the cloud).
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


def fit(s, width, size=12):
    """Print a warning when a line of text is probably wider than its shape."""
    if len(s) * size * 0.56 > width:
        print(f"WARN too wide ({len(s)} chars for {width}px): {s}")


def cell(d, x, y, w, h, lines, cls="dg-box", size=12, weight=None):
    """Draw a rounded box with one or more centered text lines inside it."""
    d.rect(x, y, w, h, cls, rx=5)
    n = len(lines)
    # Vertical start so the block of lines is centered in the box (16px per line; the +4 aligns text baselines).
    top = y + h / 2 - (n - 1) * 8 + 4
    for i, ln in enumerate(lines):
        fit(ln, w - 8, size)
        d.text(x + w / 2, top + i * 16, ln, "dg-text", "middle", size=size, weight=weight)


# ------------------------------------------------ where each function runs ---
def function_placement():
    """Draw a 4x5 grid showing which machine runs each function in five architectures, plus what crosses the network."""
    d = Diagram(750, 392, title="Where the four software functions run in each architecture",
                desc="A grid with five columns (server-based, client-based, two-tier client-server, three-tier "
                     "client-server, n-tier client-server) and four rows (presentation logic, application logic, "
                     "data access logic, data storage). In server-based, the server runs all four. In client-based, the "
                     "client runs presentation, application and data access logic and a file server holds the data. "
                     "In two-tier, the client runs presentation and application logic and the database server runs data "
                     "access and storage. In three-tier, an application server takes the application logic. In n-tier, "
                     "web and application servers share the application logic. A bottom row says what crosses the "
                     "network in each: keystrokes and screens, whole files, queries and results, requests then queries, "
                     "and the same over more hops.")
    # Column headings (a list of lines each) and row names for the grid.
    heads = [["Server-based"], ["Client-based"], ["Two-tier", "client-server"], ["Three-tier", "client-server"],
             ["N-tier", "client-server"]]
    rows = ["Presentation logic", "Application logic", "Data access logic", "Data storage"]
    # Which machine runs each function in each architecture (rows = functions, columns = architectures).
    grid = [
        ["Server", "Client", "Client", "Client", "Client"],
        ["Server", "Client", "Client", "Application server", "Web + app servers"],
        ["Server", "Client", "Database server", "Database server", "Database server"],
        ["Server", "File server", "Database server", "Database server", "Database server"],
    ]
    # What crosses the network in each architecture.
    cross = [["Keystrokes in,", "screens out"], ["Whole files,", "even to read", "one record"],
             ["Queries out,", "results back"], ["Requests, then", "queries and", "results"],
             ["Same, with", "more hops", "between servers"]]
    # Left margin, cell width and gap; lw (below) is the width of the row-label column.
    x0, cw, gap = 6, 116, 6
    lw = 118
    xs = [x0 + lw + gap + i * (cw + gap) for i in range(5)]
    for i, h in enumerate(heads):
        cell(d, xs[i], 8, cw, 46, h, "dg-box", 12, 700)
    y = 62
    for r, name in enumerate(rows):
        d.text(x0 + 2, y + 30, name, "dg-text", "start", size=12, weight=700)
        for c in range(5):
            v = grid[r][c]
            # Cells that run on the user's own device are shaded.
            cls = "dg-accent" if v == "Client" else "dg-box"
            if v == "Web + app servers":
                cell(d, xs[c], y, cw, 46, ["Web + app", "servers"], cls)
            elif v == "Application server":
                cell(d, xs[c], y, cw, 46, ["Application", "server"], cls)
            elif v == "Database server":
                cell(d, xs[c], y, cw, 46, ["Database", "server"], cls)
            else:
                cell(d, xs[c], y, cw, 46, [v], cls)
        y += 54
    y += 4
    d.text(x0 + 2, y + 36, "Crosses the", "dg-text", "start", size=12, weight=700)
    d.text(x0 + 2, y + 52, "network", "dg-text", "start", size=12, weight=700)
    for c in range(5):
        cell(d, xs[c], y, cw, 70, cross[c], "dg-box", 12)
    d.text(375, y + 96, "Blue cells run on the user's own device. Plain cells run on a server.", "dg-muted", size=12)
    d.save(OUT + "w13a-function-placement.svg")


# --------------------------------------------- cloud responsibility stack ---
def cloud_stack():
    """Draw a 6x4 grid showing who manages each layer for on-premises, IaaS, PaaS and SaaS."""
    d = Diagram(752, 300, title="Who manages each layer: on premises, IaaS, PaaS and SaaS",
                desc="A grid with four columns (on premises, IaaS, PaaS, SaaS) and six rows (application, data, "
                     "runtime and middleware, operating system, servers and virtualization, storage and network). "
                     "On premises, the customer manages every row. With IaaS, the customer manages application, data, "
                     "runtime and operating system, and the provider manages servers and virtualization and storage and "
                     "network. With PaaS, the customer manages application and data and the provider manages the rest. "
                     "With SaaS, the provider manages everything except the customer's own content and settings.")
    cols = ["On premises", "IaaS", "PaaS", "SaaS"]
    rows = ["Application", "Data", "Runtime, middleware", "Operating system", "Servers, virtualization",
            "Storage, network"]
    # Key for the grid below: Y = you manage, P = provider manages, C = only your content and settings.
    # Y = you manage, P = provider manages, C = customer content/settings only
    # Rows are layers (top to bottom); columns are on premises, IaaS, PaaS, SaaS. Moving right shifts responsibility to the provider.
    g = [
        ["Y", "Y", "Y", "P"],
        ["Y", "Y", "Y", "C"],
        ["Y", "Y", "P", "P"],
        ["Y", "Y", "P", "P"],
        ["Y", "P", "P", "P"],
        ["Y", "P", "P", "P"],
    ]
    lw, cw, gap = 176, 136, 5
    xs = [6 + lw + gap + i * (cw + gap) for i in range(4)]
    for i, c in enumerate(cols):
        cell(d, xs[i], 8, cw, 34, [c], "dg-box", 13, 700)
    y = 48
    for r, name in enumerate(rows):
        d.text(8, y + 24, name, "dg-text", "start", size=12, weight=700)
        for c in range(4):
            v = g[r][c]
            if v == "Y":
                cell(d, xs[c], y, cw, 34, ["You manage"], "dg-accent")
            elif v == "P":
                cell(d, xs[c], y, cw, 34, ["Provider manages"], "dg-box")
            else:
                cell(d, xs[c], y, cw, 34, ["You: content only"], "dg-warn")
        y += 39
    d.text(375, y + 14, "More control to the left, less work to the right. Your data and who may see it stay your responsibility everywhere.",
           "dg-muted", size=12)
    d.save(OUT + "w13a-cloud-responsibility.svg")


# ------------------------------------------------- deployment notation ---
def notation():
    """Draw eight deployment-diagram symbols (node, device, execution environment, artifact, component, interface, communication path, dependency) with captions."""
    d = Diagram(750, 360, title="Deployment diagram notation",
                desc="Eight notation elements for UML deployment diagrams. Row one: a node, a device, an execution "
                     "environment and an artifact. Row two: a component, an interface drawn as a lollipop and a socket, "
                     "a communication path (a solid line labeled with a protocol), and a dashed arrow labeled deploy "
                     "from an artifact to a node.")
    # Each notation sample sits in a column 180px wide.
    cw = 180
    xs = [6, 6 + cw + 6, 6 + 2 * (cw + 6), 6 + 3 * (cw + 6)]

    def cap(x, y, title, l1, l2):
        """Draw a caption: a bold title and two muted description lines, centered under a symbol."""
        d.text(x + cw / 2, y, title, "dg-text", "middle", size=13, weight=700)
        d.text(x + cw / 2, y + 17, l1, "dg-muted", "middle", size=12)
        d.text(x + cw / 2, y + 33, l2, "dg-muted", "middle", size=12)

    # Top row: node, device, execution environment, artifact.
    # row 1
    y1 = 10
    d.node3d(xs[0] + 20, y1, 140, 76, "Server", "node")
    cap(xs[0], y1 + 112, "Node", "Any computing resource", "that can host artifacts")
    d.node3d(xs[1] + 20, y1, 140, 76, "Tablet", "device")
    cap(xs[1], y1 + 112, "Device", "A physical node: phone,", "tablet, laptop, sensor")
    d.node3d(xs[2] + 10, y1, 160, 76, "Web browser", "executionEnvironment")
    cap(xs[2], y1 + 112, "Execution environment", "Software that runs other", "software: OS, browser")
    d.rect(xs[3] + 25, y1 + 10, 130, 56, "dg-box", rx=2)
    d.text(xs[3] + 90, y1 + 31, "«artifact»", "dg-muted", size=11)
    d.text(xs[3] + 90, y1 + 51, "pulse-db", "dg-mono", size=13)
    cap(xs[3], y1 + 112, "Artifact", "A physical file: executable,", "library, script, config")
    # Bottom row: component, interface, communication path, dependency.
    # row 2
    y2 = 190
    d.component(xs[0] + 40, y2 + 10, 110, 50, "Booking")
    cap(xs[0], y2 + 112 - 10, "Component", "A modular part of the", "system; artifacts realize it")
    # A provided interface is a circle on a stick (lollipop); a required interface is a half-circle (socket). They fit together.
    # interface: provided (lollipop) and required (socket)
    ax, ay = xs[1] + 8, y2 + 14
    d.rect(ax, ay, 56, 44, "dg-box", rx=2)
    d.text(ax + 28, ay + 26, "App", "dg-text", size=12)
    d.line(ax + 56, ay + 22, ax + 84, ay + 22)
    d._add(f'<circle class="dg-box" cx="{ax + 92}" cy="{ay + 22}" r="8"/>')
    d._add(f'<path class="dg-line" d="M{ax + 100} {ay + 8}A15 15 0 0 0 {ax + 100} {ay + 36}"/>')
    d.line(ax + 100, ay + 22, ax + 112, ay + 22)
    d.rect(ax + 112, ay, 56, 44, "dg-box", rx=2)
    d.text(ax + 140, ay + 26, "API", "dg-text", size=12)
    cap(xs[1], y2 + 112 - 10, "Interface", "Lollipop: provides it.", "Socket: needs it.")
    # A solid line between two nodes, labelled with the protocol they use.
    # communication path
    px = xs[2]
    d._add(f'<rect class="dg-box" x="{px + 4}" y="{y2 + 10}" width="52" height="44" rx="4"/>')
    d._add(f'<rect class="dg-box" x="{px + 124}" y="{y2 + 10}" width="52" height="44" rx="4"/>')
    d.text(px + 30, y2 + 36, "Phone", "dg-text", size=12)
    d.text(px + 150, y2 + 36, "Server", "dg-text", size=12)
    d.line(px + 56, y2 + 32, px + 124, y2 + 32)
    d.text(px + 90, y2 + 24, "«HTTPS»", "dg-muted", size=11)
    cap(xs[2], y2 + 112 - 10, "Communication path", "A solid line between nodes;", "label the protocol")
    # Dashed arrow from the artifact to the node it is deployed on, labelled with the stereotype "deploy".
    # deploy dependency
    qx = xs[3]
    d.rect(qx + 2, y2 + 12, 62, 40, "dg-box", rx=2)
    d.text(qx + 33, y2 + 36, "app.bin", "dg-mono", size=12)
    d.arrow({"x": qx + 2, "y": y2 + 12, "w": 62, "h": 40, "cx": qx + 33, "cy": y2 + 32, "shape": "rect"},
            {"x": qx + 130, "y": y2 + 12, "w": 48, "h": 40, "cx": qx + 154, "cy": y2 + 32, "shape": "rect"},
            kind="dependency")
    d.rect(qx + 130, y2 + 12, 48, 40, "dg-box", rx=4)
    d.text(qx + 154, y2 + 36, "Server", "dg-text", size=12)
    d.text(qx + 97, y2 + 24, "«deploy»", "dg-muted", size=11)
    cap(xs[3], y2 + 112 - 10, "Dependency", "Dashed arrow: this depends", "on that. «deploy» is one kind")
    d.save(OUT + "w13a-deployment-notation.svg")


# ---------------------------------------------------- Pulse deployment ---
def pulse_deployment():
    """Draw the Pulse deployment: client devices, a cloud-hosted application and database server, and two outside services."""
    d = Diagram(760, 440, title="Pulse Fitness deployment diagram: three-tier, cloud-hosted",
                desc="UML deployment diagram for the Pulse Booking and Membership System. On the left, three device "
                     "nodes: a member phone running member-app, a front-desk tablet running frontdesk-console and "
                     "local-cache, and a manager laptop whose browser opens the web pages. Each device connects over "
                     "HTTPS to an application server node inside a cloud provider node. The application server holds "
                     "pbms-web, pbms-services and pbms-gateways. It connects over SQL on a private link to a database "
                     "server node that holds pulse-db. Two external nodes on the right, a payment gateway and a "
                     "message provider, connect to the application server by HTTPS API calls.")
    # Three client devices on the left, each with the software that runs on it.
    # clients
    d.node3d(8, 14, 154, 108, "Member phone", "device")
    d.rect(22, 68, 124, 34, "dg-box", rx=2)
    d.text(84, 90, "member-app", "dg-mono", size=12)
    d.node3d(8, 146, 154, 150, "Front-desk tablet", "device")
    d.rect(22, 200, 124, 30, "dg-box", rx=2)
    d.text(84, 220, "frontdesk-console", "dg-mono", size=11)
    d.rect(22, 238, 124, 30, "dg-box", rx=2)
    d.text(84, 258, "local-cache.db", "dg-mono", size=12)
    d.node3d(8, 320, 154, 108, "Manager laptop", "device")
    d.rect(22, 374, 124, 34, "dg-box", rx=2)
    d.text(84, 396, "web browser", "dg-mono", size=12)
    # The cloud provider hosts an application server (web, services, gateways) and a database server.
    # cloud node
    d.node3d(252, 10, 318, 422, "Cloud hosting provider", "node")
    d.node3d(268, 76, 286, 196, "Application server", "node")
    for i, nm in enumerate(["pbms-web", "pbms-services", "pbms-gateways"]):
        d.rect(284, 134 + i * 44, 254, 34, "dg-box", rx=2)
        d.text(411, 156 + i * 44, nm, "dg-mono", size=12)
    d.node3d(268, 312, 286, 108, "Database server", "node")
    d.rect(284, 366, 254, 34, "dg-box", rx=2)
    d.text(411, 388, "pulse-db", "dg-mono", size=12)
    # Two services outside Pulse's control.
    # externals
    d.node3d(626, 80, 130, 84, "Payment gateway", "node")
    d.node3d(626, 200, 130, 84, "Message provider", "node")

    def path(x1, y1, x2, y2, label, chip_w=48):
        """Draw a communication path between two points with a small label chip (for example HTTPS) at its middle."""
        d.line(x1, y1, x2, y2)
        mx, my = (x1 + x2) / 2, (y1 + y2) / 2
        d._add(f'<rect class="dg-box" x="{mx - chip_w / 2}" y="{my - 9}" width="{chip_w}" height="17" rx="4"/>')
        d.text(mx, my + 4, label, "dg-muted", "middle", size=11)

    # Every client talks to the application server over HTTPS; the app server talks to the database over a private SQL link.
    path(162, 68, 268, 130, "HTTPS")
    path(162, 220, 268, 190, "HTTPS")
    path(162, 374, 268, 250, "HTTPS")
    path(411, 272, 411, 312, "SQL over TLS", 86)
    path(554, 140, 626, 126, "HTTPS", 44)
    path(554, 220, 626, 242, "HTTPS", 44)
    d.text(690, 322, "Outside Pulse's", "dg-muted", "middle", size=12)
    d.text(690, 338, "control: the payment", "dg-muted", "middle", size=12)
    d.text(690, 354, "and message nodes,", "dg-muted", "middle", size=12)
    d.text(690, 370, "and members' phones", "dg-muted", "middle", size=12)
    d.save(OUT + "w13a-pulse-deployment.svg")


# Running this file directly regenerates every diagram it defines.
if __name__ == "__main__":
    function_placement()
    cloud_stack()
    notation()
    pulse_deployment()
    print("ok")
