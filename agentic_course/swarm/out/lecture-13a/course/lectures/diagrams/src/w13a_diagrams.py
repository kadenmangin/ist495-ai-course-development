"""Generate the Lecture 13A diagrams. Run from the repo root:
   python3 course/lectures/diagrams/src/w13a_diagrams.py"""
import sys
sys.path.insert(0, "scripts/site")
from svgkit import Diagram

OUT = "course/lectures/diagrams/"
LAQ, RAQ = "«", "»"


def pt(x, y):
    return {"cx": x, "cy": y, "shape": "point"}


def fit(s, width, size=12):
    if len(s) * size * 0.58 > width:
        print(f"WARN too wide ({len(s)} chars for {width}px): {s}")


def node_box(d, x, y, w, h, title, sub=None, cls="dg-box"):
    d.rect(x, y, w, h, cls, rx=6)
    fit(title, w - 8, 12)
    if sub:
        fit(sub, w - 8, 11)
        d.text(x + w / 2, y + h / 2 - 2, title, weight=700, size=12)
        d.text(x + w / 2, y + h / 2 + 14, sub, "dg-muted", size=11)
    else:
        d.text(x + w / 2, y + h / 2 + 4, title, weight=700, size=12)


# ------------------------------------------------ where the functions run ---
def architectures():
    d = Diagram(760, 574, title="Where the four software functions run in each architecture",
                desc="A grid with four columns for the four software functions: presentation logic, application logic, "
                     "data access logic and data storage. Five rows show five architectures. Server-based: one host "
                     "server runs all four functions and the terminal only displays and takes keystrokes. "
                     "Client-based: the client runs presentation, application and data access logic and a file server "
                     "holds data storage. Two-tier client-server: the client runs presentation and application logic "
                     "and a database server runs data access logic and storage. Three-tier: the client runs "
                     "presentation, an application server runs application logic, and a database server runs data "
                     "access and storage. N-tier: the client runs presentation, a web server and an application "
                     "server share application logic, and the database server runs data access and storage. A caption "
                     "under each row says what crosses the network.")
    X0, CW, GAP = 152, 138, 4
    heads = ["Presentation", "Application logic", "Data access logic", "Data storage"]
    for i, h in enumerate(heads):
        x = X0 + i * (CW + GAP)
        d.rect(x, 8, CW, 26, "dg-lane", rx=4)
        d.text(x + CW / 2, 26, h, weight=700, size=12)
    d.text(8, 26, "Function", "dg-muted", "start", size=12)

    def span(c0, c1):
        return X0 + c0 * (CW + GAP), (c1 - c0 + 1) * CW + (c1 - c0) * GAP

    rows = [
        ("Server-based", "terminal and host", 56,
         [(0, 3, "Host server", "all four functions", "dg-accent")],
         "Terminal shows screens only. Network: keystrokes in, screen text out."),
        ("Client-based", "clients and file server", 56,
         [(0, 2, "Client", "does the work on its own PC", "dg-accent"), (3, 3, "File server", "stores files only", "dg-box")],
         "Network: whole files, or large blocks of one, travel to the client to be searched."),
        ("Two-tier", "client-server", 56,
         [(0, 1, "Client (thick)", "screens and business rules", "dg-accent"), (2, 3, "Database server", "answers queries", "dg-box")],
         "Network: a database request goes out, only the matching rows come back."),
        ("Three-tier", "client-server", 56,
         [(0, 0, "Client", "browser or app", "dg-accent"), (1, 1, "Application server", "business rules", "dg-good"),
          (2, 3, "Database server", "queries and storage", "dg-box")],
         "Network: requests to the application server, then database requests from it."),
    ]
    y = 46
    for name, sub, h, nodes, cap in rows:
        d.text(8, y + h / 2 - 2, name, weight=700, size=13, anchor="start")
        d.text(8, y + h / 2 + 15, sub, "dg-muted", "start", size=11)
        for c0, c1, t, s, cls in nodes:
            x, w = span(c0, c1)
            node_box(d, x, y, w, h, t, s, cls)
        for k in range(1, len(nodes)):
            xx = span(nodes[k][0], nodes[k][1])[0] - GAP / 2
            d.line(xx, y - 4, xx, y + h + 4, "dg-dash")
        fit(cap, 600, 12)
        d.text(X0, y + h + 17, cap, "dg-muted", "start", size=12)
        y += h + 32
    # n-tier row (taller)
    h = 104
    d.text(8, y + h / 2 - 2, "N-tier", weight=700, size=13, anchor="start")
    d.text(8, y + h / 2 + 15, "client-server", "dg-muted", "start", size=11)
    x, w = span(0, 0)
    node_box(d, x, y, w, h, "Client", "browser or app", "dg-accent")
    x, w = span(1, 1)
    node_box(d, x, y, w, 48, "Web server", "web-facing rules", "dg-good")
    node_box(d, x, y + 56, w, 48, "Application server", "other business rules", "dg-good")
    x, w = span(2, 3)
    node_box(d, x, y, w, h, "Database server", "queries and storage", "dg-box")
    for c in (1, 2):
        xx = span(c, c)[0] - GAP / 2
        d.line(xx, y - 4, xx, y + h + 4, "dg-dash")
    cap = "Network: web requests, calls between the servers, then database requests."
    fit(cap, 600, 12)
    d.text(X0, y + h + 17, cap, "dg-muted", "start", size=12)
    d.text(8, 566, "Dashed lines are network links between machines. Colors repeat the labels and never carry meaning alone.",
           "dg-muted", "start", size=11)
    d.save(OUT + "w13a-architectures.svg")


# ------------------------------------------------------------ cloud stack ---
def cloud_stack():
    d = Diagram(760, 372, title="Who manages each layer in on-premises, IaaS, PaaS and SaaS",
                desc="A grid of six layers against four options. Layers from top to bottom: application and data, "
                     "runtime and middleware, operating system, virtualization, servers and storage, data-center "
                     "network. On-premises: you manage all six. Infrastructure as a service: you manage application "
                     "and data, runtime and operating system; the provider manages virtualization, servers and "
                     "storage, and the network. Platform as a service: you manage application and data; the provider "
                     "manages the rest. Software as a service: the provider manages all six, and you configure the "
                     "service and own your data. A bottom row names a Pulse Fitness example for each option.")
    layers = ["Application and data", "Runtime and middleware", "Operating system", "Virtualization",
              "Servers and storage", "Data-center network"]
    cols = ["On-premises", "IaaS", "PaaS", "SaaS"]
    mine = {  # True = you manage
        "On-premises": [1, 1, 1, 1, 1, 1],
        "IaaS": [1, 1, 1, 0, 0, 0],
        "PaaS": [1, 0, 0, 0, 0, 0],
        "SaaS": [0, 0, 0, 0, 0, 0],
    }
    X0, CW, GAP, RH = 170, 138, 6, 36
    for i, c in enumerate(cols):
        x = X0 + i * (CW + GAP)
        d.rect(x, 8, CW, 28, "dg-lane", rx=4)
        d.text(x + CW / 2, 27, c, weight=700, size=13)
    for r, name in enumerate(layers):
        y = 44 + r * (RH + 4)
        d.text(8, y + 23, name, size=12, anchor="start")
        for i, c in enumerate(cols):
            x = X0 + i * (CW + GAP)
            you = mine[c][r]
            label = "You manage" if you else "Provider manages"
            if c == "SaaS" and r == 0:
                label = "Provider manages*"
            d.rect(x, y, CW, RH, "dg-accent" if you else "dg-box", rx=4)
            d.text(x + CW / 2, y + 23, label, size=12, weight=600 if you else None)
    yb = 44 + len(layers) * (RH + 4) + 8
    d.text(8, yb + 16, "Pulse example", weight=700, size=12, anchor="start")
    ex = [["Own server", "room per studio"], ["Rented virtual", "machines"], ["Managed app", "platform"],
          ["Hosted booking", "subscription"]]
    for i, (a, b) in enumerate(ex):
        x = X0 + i * (CW + GAP)
        d.text(x + CW / 2, yb + 12, a, "dg-muted", size=12)
        d.text(x + CW / 2, yb + 28, b, "dg-muted", size=12)
    d.text(8, yb + 56, "*You still own your data and your settings. Blue cells are your team's work, plain cells are the provider's.",
           "dg-muted", "start", size=11)
    d.text(8, yb + 72, "Moving right, you manage less, control less, and have fewer people to staff.", "dg-muted", "start", size=11)
    d.save(OUT + "w13a-cloud-stack.svg")


# ---------------------------------------------------- spec and selection ---
def spec_selection():
    d = Diagram(760, 396, title="Four steps of hardware and software specification and seven selection factors",
                desc="A left-to-right flow of four steps: define the software on each component, list the hardware "
                     "needed, describe minimum requirements for each piece of hardware, and evaluate vendor "
                     "proposals. Under the first three steps are Pulse Fitness examples: the three artifacts, the "
                     "list of tablets and servers, and a tablet minimum of 4 GB memory and 64 GB storage. Under the "
                     "fourth step are seven factors used to judge proposals: functions and features, performance, "
                     "legacy systems, hardware and operating system strategy, cost of ownership, political "
                     "preferences and vendor performance.")
    steps = [("1", "Define the software", "that runs on each", "component"), ("2", "List the hardware", "needed to support", "the system"),
             ("3", "Describe minimum", "requirements for", "each piece"), ("4", "Evaluate vendor", "proposals", "with metrics")]
    hs = []
    for i, (n, a, b, c) in enumerate(steps):
        x = 8 + i * 190
        hs.append(d.rect(x, 12, 164, 74, "dg-accent" if i == 3 else "dg-box", rx=8))
        d._add(f'<circle class="dg-bad" cx="{x + 18}" cy="30" r="11"/>')
        d.text(x + 18, 35, n, weight=700, size=13)
        d.text(x + 96, 46, a, weight=700, size=12)
        d.text(x + 96, 62, b, size=12)
        d.text(x + 96, 78, c, size=12)
    for i in range(3):
        d.arrow(hs[i], hs[i + 1], kind="directed")
    notes = [["pbms-app, schema,", "checkin-console"], ["tablets, app server,", "database server"],
             ["tablet: 4 GB memory,", "64 GB storage, encryption"]]
    for i, (a, b) in enumerate(notes):
        x = 8 + i * 190
        d.rect(x, 104, 164, 52, "dg-lane", rx=6)
        d.text(x + 82, 124, a, "dg-muted", size=11)
        d.text(x + 82, 140, b, "dg-muted", size=11)
        fit(a, 160, 11)
        fit(b, 160, 11)
    d.text(8 + 3 * 190 + 82, 124, "Score each proposal on", "dg-muted", size=11)
    d.text(8 + 3 * 190 + 82, 140, "the seven factors below", "dg-muted", size=11)
    d.text(380, 190, "Seven selection factors", weight=700, size=13)
    factors = [("Functions and", "features"), ("Performance", "under real load"), ("Legacy", "systems"),
               ("Hardware and", "OS strategy"), ("Cost of", "ownership"), ("Political", "preferences"),
               ("Vendor", "performance")]
    for i, (a, b) in enumerate(factors):
        row, col = divmod(i, 4)
        x = 8 + col * 190 if row == 0 else 103 + col * 190
        y = 204 + row * 66
        d.rect(x, y, 164, 54, "dg-box", rx=6)
        d.text(x + 82, y + 24, a, size=12, weight=600)
        d.text(x + 82, y + 41, b, size=12, weight=600)
    d.text(8, 358, "Cost of ownership counts license fees, upkeep, training and support staff, not only the purchase price.",
           "dg-muted", "start", size=11)
    d.text(8, 376, "Each step needs a metric the organization writes down before vendors reply, so proposals compare fairly.",
           "dg-muted", "start", size=11)
    d.save(OUT + "w13a-spec-selection.svg")


# ----------------------------------------------- deployment notation key ---
def device_node(d, x, y, w, label, stereotype, env, artifacts, cls="dg-box"):
    dd = 10
    env_h = 34 + len(artifacts) * 26 + 6
    h = 54 + env_h + 8
    d._add(f'<path class="{cls}" d="M{x} {y + dd}L{x + dd} {y}H{x + w}V{y + h - dd}L{x + w - dd} {y + h}H{x}Z"/>')
    d._add(f'<path class="dg-line" d="M{x} {y + dd}H{x + w - dd}V{y + h}M{x + w - dd} {y + dd}L{x + w} {y}"/>')
    fw = w - dd
    d.text(x + fw / 2, y + dd + 14, f"{LAQ}{stereotype}{RAQ}", "dg-muted", size=11)
    fit(label, fw, 13)
    d.text(x + fw / 2, y + dd + 31, label, weight=700, size=13)
    ex, ey, ew = x + 10, y + 52, fw - 20
    d._add(f'<rect class="dg-box" x="{ex}" y="{ey}" width="{ew}" height="{env_h}" rx="4"/>')
    d.text(ex + ew / 2, ey + 14, f"{LAQ}executionEnvironment{RAQ}", "dg-muted", size=10)
    d.text(ex + ew / 2, ey + 28, env, weight=600, size=12)
    ar = []
    for i, a in enumerate(artifacts):
        ay = ey + 34 + i * 26
        d._add(f'<rect class="dg-accent" x="{ex + 8}" y="{ay}" width="{ew - 16}" height="22" rx="2"/>')
        fit(f"{LAQ}artifact{RAQ} " + a, ew - 16, 11)
        d.text(ex + ew / 2, ay + 15, f"{LAQ}artifact{RAQ} " + a, size=11)
        ar.append({"x": ex + 8, "y": ay, "w": ew - 16, "h": 22, "cx": ex + ew / 2, "cy": ay + 11, "shape": "rect"})
    return {"x": x, "y": y, "w": w, "h": h, "cx": x + w / 2, "cy": y + h / 2, "shape": "rect", "artifacts": ar}


def deployment_notation():
    d = Diagram(760, 528, title="Deployment diagram notation and a small Pulse Fitness example",
                desc="Top: the five elements of a deployment diagram. A node is a three-dimensional box. An artifact "
                     "is a rectangle marked artifact. A component is a rectangle with two small tabs. An interface "
                     "is a circle on a short line, called a lollipop. A communication path is a line between nodes "
                     "labeled with a protocol. Bottom: a Pulse Fitness example. A front-desk tablet device, one or "
                     "more per studio, runs a web browser with the checkin-console artifact. It reaches an "
                     "application server device over HTTPS. The application server runs an application runtime "
                     "with the pbms-app artifact, which manifests a BookingService component shown below it. The "
                     "application server reaches a database server device over SQL. The database server runs a "
                     "relational DBMS with the schema artifact.")
    # ----- key row
    d.text(8, 16, "The five elements", weight=700, size=13, anchor="start")
    cw = 150
    ys = 30
    # node
    x = 8
    d.node3d(x + 14, ys, 100, 50, "Server", "device")
    d.text(x + 64, ys + 70, "Node", weight=700, size=13)
    d.text(x + 64, ys + 86, "hardware or platform", "dg-muted", size=11)
    d.text(x + 64, ys + 100, "that runs software", "dg-muted", size=11)
    # artifact
    x = 8 + cw
    d._add(f'<rect class="dg-accent" x="{x + 10}" y="{ys + 10}" width="110" height="34" rx="2"/>')
    d.text(x + 65, ys + 24, f"{LAQ}artifact{RAQ}", "dg-muted", size=10)
    d.text(x + 65, ys + 38, "pbms-app", size=12)
    d.text(x + 65, ys + 70, "Artifact", weight=700, size=13)
    d.text(x + 65, ys + 86, "a deployed file: program,", "dg-muted", size=11)
    d.text(x + 65, ys + 100, "library or schema", "dg-muted", size=11)
    # component
    x = 8 + 2 * cw
    d.component(x + 26, ys + 6, 90, 40, "Booking")
    d.text(x + 71, ys + 70, "Component", weight=700, size=13)
    d.text(x + 71, ys + 86, "replaceable software", "dg-muted", size=11)
    d.text(x + 71, ys + 100, "part with interfaces", "dg-muted", size=11)
    # interface (lollipop)
    x = 8 + 3 * cw
    d.component(x + 22, ys + 8, 44, 36, "")
    d.line(x + 66, ys + 26, x + 92, ys + 26)
    d._add(f'<circle class="dg-box" cx="{x + 100}" cy="{ys + 26}" r="8"/>')
    d.text(x + 100, ys + 56, "BookingApi", "dg-muted", size=10)
    d.text(x + 65, ys + 70, "Interface", weight=700, size=13)
    d.text(x + 65, ys + 86, "a contract a component", "dg-muted", size=11)
    d.text(x + 65, ys + 100, "provides or requires", "dg-muted", size=11)
    # communication path
    x = 8 + 4 * cw
    a = d.rect(x + 4, ys + 12, 44, 28, "dg-box", rx=3)
    b = d.rect(x + 100, ys + 12, 44, 28, "dg-box", rx=3)
    d.line(x + 48, ys + 26, x + 100, ys + 26)
    d.text(x + 74, ys + 20, f"{LAQ}HTTPS{RAQ}", "dg-muted", size=10)
    d.text(x + 72, ys + 70, "Communication path", weight=700, size=13)
    d.text(x + 72, ys + 86, "a line between nodes,", "dg-muted", size=11)
    d.text(x + 72, ys + 100, "labeled with a protocol", "dg-muted", size=11)
    d.line(8, 148, 752, 148, "dg-dash")
    # ----- example
    d.text(8, 172, "Example: one Pulse Fitness studio, the booking and check-in path", weight=700, size=13, anchor="start")
    tab = device_node(d, 8, 188, 218, "Front-desk tablet", "device", "Web browser", ["checkin-console"])
    app = device_node(d, 290, 188, 214, "Application server", "device", "Application runtime", ["pbms-app"])
    db = device_node(d, 570, 188, 182, "Database server", "device", "Relational DBMS", ["schema"])
    ymid = 188 + tab["h"] / 2
    d.arrow(pt(226, ymid), pt(290, ymid), kind="plain")
    d.text(258, ymid - 8, f"{LAQ}HTTPS{RAQ}", "dg-muted", size=11)
    d.text(234, ymid + 16, "1..*", "dg-muted", size=12)
    d.text(282, ymid + 16, "1", "dg-muted", size=12)
    d.arrow(pt(504, ymid), pt(570, ymid), kind="plain")
    d.text(537, ymid - 8, f"{LAQ}SQL{RAQ}", "dg-muted", size=11)
    d.text(512, ymid + 16, "1", "dg-muted", size=12)
    d.text(562, ymid + 16, "1", "dg-muted", size=12)
    # component manifested by artifact
    comp = d.component(338, 420, 120, 44, "BookingService")
    art = app["artifacts"][0]
    d.arrow(pt(art["cx"], art["y"] + art["h"]), pt(398, 420), kind="dependency", label=None)
    d.text(408, 408, f"{LAQ}manifest{RAQ}", "dg-muted", "start", size=11)
    d.text(8, 440, "Nesting an artifact inside a node says it is", "dg-muted", "start", size=12)
    d.text(8, 456, "deployed there. A dashed deploy arrow says the", "dg-muted", "start", size=12)
    d.text(8, 472, "same thing when the drawing has no room to nest.", "dg-muted", "start", size=12)
    d.text(520, 440, "The tablet never talks to the", "dg-muted", "start", size=12)
    d.text(520, 456, "database: the application server", "dg-muted", "start", size=12)
    d.text(520, 472, "sits between them.", "dg-muted", "start", size=12)
    d.text(8, 512, "1..* beside the tablet means a studio can have several. Lecture 13B builds the full PBMS diagram.",
           "dg-muted", "start", size=11)
    d.save(OUT + "w13a-deployment-notation.svg")


if __name__ == "__main__":
    architectures()
    cloud_stack()
    spec_selection()
    deployment_notation()
    print("wrote 4 diagrams")
