"""Generate the Lecture 13B diagrams. Run from the repo root:
   python3 course/lectures/diagrams/src/w13b_diagrams.py"""
import sys
sys.path.insert(0, "scripts/site")
from svgkit import Diagram

OUT = "course/lectures/diagrams/"


def chip(d, cx, cy, label, w):
    d._add(f'<rect class="dg-box" x="{cx - w / 2}" y="{cy - 9}" width="{w}" height="17" rx="4"/>')
    d.text(cx, cy + 4, label, "dg-muted", "middle", size=11)


def path(d, x1, y1, x2, y2, label, w=48):
    d.line(x1, y1, x2, y2)
    chip(d, (x1 + x2) / 2, (y1 + y2) / 2, label, w)


# ------------------------------------------- requirement to decision trace ---
def trace():
    d = Diagram(760, 440, title="Tracing four requirements to architecture decisions",
                desc="Two columns. On the left, four nonfunctional requirements, each with its test: NFR-05 offline "
                     "check-in, NFR-06 no oversold seats, NFR-07 role-based access and NFR-04 monthly availability. "
                     "On the right, seven architecture decisions: tablet cache and queue, monitoring and alerts, one "
                     "transaction for the seat decision, a central application tier, role rules on that tier, two "
                     "application copies and a database standby. Solid lines mean a decision serves a requirement. "
                     "Dashed lines mean a decision strains a requirement: the tablet cache strains seat integrity and "
                     "access control, and the database standby strains seat integrity through failover lag.")
    d.text(158, 22, "Requirement and its test", "dg-text", "middle", size=13, weight=700)
    d.text(612, 22, "Architecture decision", "dg-text", "middle", size=13, weight=700)
    reqs = [
        ("NFR-05  Offline check-in", "Check-in works 4 h with the link down", "Test: unplug the studio link"),
        ("NFR-06  No oversold seats", "Never more bookings than seats", "Test: 50 requests, 1 seat left"),
        ("NFR-07  Role-based access", "Staff see only what their role needs", "Test: desk login, other studio"),
        ("NFR-04  Availability", "99.9% of each month", "Test: uptime monitor report"),
    ]
    decs = [
        ("D4  Tablet cache and check-in queue", "dg-accent"),
        ("D9  Monitoring and alerts", "dg-accent"),
        ("D5  One transaction per seat decision", "dg-accent"),
        ("D1  Central application tier", "dg-accent"),
        ("D7  Role rules on that tier", "dg-accent"),
        ("D2  Two application copies", "dg-accent"),
        ("D3  Database standby", "dg-accent"),
    ]
    rx, rw, rh, rgap = 8, 300, 82, 14
    ry0 = 36
    dx, dw, dh, dgap = 470, 282, 40, 14
    dy0 = 36
    rbox, dbox = [], []
    for i, (t, m, tst) in enumerate(reqs):
        y = ry0 + i * (rh + rgap)
        d.rect(rx, y, rw, rh, "dg-box", rx=6)
        d.text(rx + 10, y + 22, t, "dg-text", "start", size=13, weight=700)
        d.text(rx + 10, y + 42, m, "dg-text", "start", size=12)
        d.text(rx + 10, y + 62, tst, "dg-muted", "start", size=12)
        rbox.append((y, rh))
    for i, (t, cls) in enumerate(decs):
        y = dy0 + i * (dh + dgap)
        d.rect(dx, y, dw, dh, cls, rx=6)
        d.text(dx + dw / 2, y + 25, t, "dg-text", "middle", size=12)
        dbox.append((y, dh))
    # (requirement index, decision index, serves?)
    links = [(0, 0, True), (0, 1, True), (1, 2, True), (1, 3, True), (2, 3, True), (2, 4, True),
             (3, 1, True), (3, 5, True), (3, 6, True), (1, 0, False), (2, 0, False), (1, 6, False)]
    from collections import defaultdict
    rs, ds = defaultdict(list), defaultdict(list)
    for k, (r, dd, _) in enumerate(links):
        rs[r].append(k)
        ds[dd].append(k)
    ry, dyy = {}, {}
    for r, ks in rs.items():
        ks.sort(key=lambda k: links[k][1])
        y, h = rbox[r]
        for j, k in enumerate(ks):
            ry[k] = y + 10 + (h - 20) * (j + 0.5) / len(ks)
    for dd, ks in ds.items():
        ks.sort(key=lambda k: links[k][0])
        y, h = dbox[dd]
        for j, k in enumerate(ks):
            dyy[k] = y + 8 + (h - 16) * (j + 0.5) / len(ks)
    for k, (r, dd, serves) in enumerate(links):
        d.line(rx + rw, round(ry[k], 1), dx, round(dyy[k], 1), "dg-line" if serves else "dg-dash")
    d.line(8, 418, 40, 418, "dg-line")
    d.text(46, 422, "serves", "dg-muted", "start", size=12)
    d.line(110, 418, 142, 418, "dg-dash")
    d.text(148, 422, "strains (a cost to manage and test)", "dg-muted", "start", size=12)
    d.save(OUT + "w13b-requirement-to-decision.svg")


# ------------------------------------------ deployment diagram with Northside ---
def deployment():
    d = Diagram(760, 500, title="PBMS deployment diagram after the workshop, with Northside",
                desc="UML deployment diagram. On the left, a dashed boundary labeled each studio, four now and five "
                     "with Northside, holds one or more front-desk tablets running frontdesk-console and "
                     "local-cache.db. Outside it are members' phones running member-app and the manager laptop with a "
                     "browser. All three connect over HTTPS to a load balancer inside a cloud hosting provider node. "
                     "The load balancer forwards to an application server node drawn with two copies, holding "
                     "pbms-web, pbms-services and pbms-gateways. The application server connects over SQL over TLS to "
                     "a primary database server holding pulse-db, which replicates to a standby database server in a "
                     "second zone. On the right, three nodes outside Pulse's control: a payment gateway and a message "
                     "provider reached over HTTPS, and a monitoring service that receives metrics.")
    # studio boundary
    d._add('<rect class="dg-boundary" x="8" y="8" width="176" height="236" rx="6" style="stroke-dasharray:6 4"/>')
    d.text(18, 26, "Each studio (4, then 5)", "dg-text", "start", size=12, weight=700)
    d.node3d(18, 38, 156, 134, "Front-desk tablet", "device")
    d.rect(32, 92, 128, 30, "dg-box", rx=2)
    d.text(96, 112, "frontdesk-console", "dg-mono", size=11)
    d.rect(32, 130, 128, 30, "dg-box", rx=2)
    d.text(96, 150, "local-cache.db", "dg-mono", size=12)
    d.text(18, 196, "Studio Wi-Fi is the weakest", "dg-muted", "start", size=12)
    d.text(18, 212, "link, so the tablet keeps", "dg-muted", "start", size=12)
    d.text(18, 228, "a cache and a queue.", "dg-muted", "start", size=12)
    # members and managers
    d.node3d(18, 270, 156, 96, "Member phone", "device")
    d.rect(32, 324, 128, 30, "dg-box", rx=2)
    d.text(96, 344, "member-app", "dg-mono", size=12)
    d.node3d(18, 396, 156, 96, "Manager laptop", "device")
    d.rect(32, 450, 128, 30, "dg-box", rx=2)
    d.text(96, 470, "web browser", "dg-mono", size=12)
    # cloud
    d.node3d(250, 8, 316, 484, "Cloud hosting provider", "node")
    d.node3d(264, 64, 288, 58, "Load balancer", "node")
    d.node3d(264, 150, 288, 164, "Application server (2 copies)", "node")
    for i, nm in enumerate(["pbms-web", "pbms-services", "pbms-gateways"]):
        d.rect(280, 206 + i * 34, 256, 28, "dg-box", rx=2)
        d.text(408, 225 + i * 34, nm, "dg-mono", size=12)
    d.text(408, 462, "Database servers in two zones", "dg-muted", "middle", size=12)
    d.node3d(264, 346, 118, 96, "Primary", "node")
    d.rect(274, 400, 98, 28, "dg-box", rx=2)
    d.text(323, 419, "pulse-db", "dg-mono", size=12)
    d.node3d(434, 346, 118, 96, "Standby", "node")
    d.rect(444, 400, 98, 28, "dg-box", rx=2)
    d.text(493, 419, "pulse-db copy", "dg-mono", size=11)
    # external
    d.node3d(626, 60, 130, 84, "Payment gateway", "node")
    d.node3d(626, 166, 130, 84, "Message provider", "node")
    d.node3d(626, 272, 130, 84, "Monitoring service", "node")
    # paths from clients
    path(d, 174, 90, 264, 84, "HTTPS")
    path(d, 174, 318, 264, 100, "HTTPS")
    path(d, 174, 444, 264, 112, "HTTPS")
    d.text(178, 72, "1..*", "dg-muted", "start", size=11)
    d.text(178, 300, "0..*", "dg-muted", "start", size=11)
    d.text(178, 426, "1..*", "dg-muted", "start", size=11)
    d.text(258, 72, "1", "dg-muted", "end", size=11)
    path(d, 408, 122, 408, 150, "HTTPS", 48)
    path(d, 323, 314, 323, 346, "SQL over TLS", 86)
    path(d, 382, 394, 434, 394, "copies", 50)
    path(d, 552, 200, 626, 106, "HTTPS", 44)
    path(d, 552, 240, 626, 214, "HTTPS", 44)
    path(d, 552, 280, 626, 316, "metrics", 54)
    d.text(690, 392, "Outside Pulse's", "dg-muted", "middle", size=12)
    d.text(690, 408, "control: payment,", "dg-muted", "middle", size=12)
    d.text(690, 424, "messages, monitoring", "dg-muted", "middle", size=12)
    d.text(690, 440, "and members' phones", "dg-muted", "middle", size=12)
    d.save(OUT + "w13b-pulse-deployment-northside.svg")


# --------------------------------------------------- availability chain ---
def chain():
    d = Diagram(760, 330, title="Availability of parts in a chain: single copies versus two copies",
                desc="Two rows. The top row shows an application server at 99.5 percent and a database server at "
                     "99.5 percent in a chain, giving 99.0 percent, about 431 minutes of downtime in a 30-day month. "
                     "The bottom row shows a load balancer at 99.99 percent, an application tier with two copies at "
                     "99.9975 percent and a database with a standby at 99.9975 percent, giving about 99.985 percent, "
                     "about 6.5 minutes of downtime in a 30-day month. A note says the bottom row assumes failures are "
                     "independent and failover works. The target of 99.9 percent allows 43.2 minutes.")
    d.text(380, 22, "Parts in a chain multiply. Copies in parallel share the risk.", "dg-text", "middle", size=13, weight=700)

    def boxrow(y, parts, cls_res, res_lines):
        x = 8
        for i, (t1, t2) in enumerate(parts):
            d.rect(x, y, 150, 70, "dg-box", rx=6)
            d.text(x + 75, y + 28, t1, "dg-text", "middle", size=12)
            d.text(x + 75, y + 50, t2, "dg-text", "middle", size=13, weight=700)
            if i < len(parts) - 1:
                d.line(x + 150, y + 35, x + 172, y + 35)
            x += 172
        d.line(x - 22, y + 35, x - 4 + 8, y + 35)
        rxp = x + 8
        d.rect(rxp, y, 760 - rxp - 8, 70, cls_res, rx=6)
        for j, ln in enumerate(res_lines):
            d.text(rxp + (760 - rxp - 8) / 2, y + 26 + j * 17, ln, "dg-text", "middle", size=12 if j else 13,
                   weight=None if j else 700)

    d.text(8, 52, "Single copies", "dg-muted", "start", size=12)
    boxrow(60, [("Application server", "99.5%"), ("Database server", "99.5%")], "dg-bad",
           ["Chain: 99.0%", "about 431 min", "down per month"])
    d.text(8, 170, "Two copies and a standby", "dg-muted", "start", size=12)
    boxrow(178, [("Load balancer", "99.99%"), ("App tier, 2 copies", "99.9975%"), ("Database + standby", "99.9975%")],
           "dg-good", ["Chain: 99.985%", "about 6.5 min", "down per month"])
    # fix: bottom row has three parts, results box position handled in boxrow
    d.text(380, 276, "Target NFR-04: 99.9% allows 43.2 minutes in a 30-day month.", "dg-text", "middle", size=12)
    d.text(380, 296, "Bottom row assumes the two copies fail independently and failover works.", "dg-muted", "middle", size=12)
    d.text(380, 314, "A shared bug or a bad release can take both copies down together.", "dg-muted", "middle", size=12)
    d.save(OUT + "w13b-availability-chain.svg")


if __name__ == "__main__":
    trace()
    deployment()
    chain()
    print("ok")
