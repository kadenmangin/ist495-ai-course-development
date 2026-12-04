"""Generate the Lecture 11A diagrams. Run from the repo root:
   python3 course/lectures/diagrams/src/w11a_diagrams.py"""
import sys
sys.path.insert(0, "scripts/site")
from svgkit import Diagram

OUT = "course/lectures/diagrams/"


def fit(s, width, size=12, mono=False):
    k = 0.62 if mono else 0.56
    if len(s) * size * k > width:
        print(f"WARN too wide ({len(s)} chars for {width}px at {size}px): {s}")


def rec(d, x, y, w, h, label, sub=None, cls="dg-box", size=13):
    d.rect(x, y, w, h, cls, rx=5)
    fit(label, w - 8, size)
    if sub:
        d.text(x + w / 2, y + 17, label, size=size, weight=700)
        fit(sub, w - 8, 11)
        d.text(x + w / 2, y + 33, sub, "dg-muted", size=11)
    else:
        d.text(x + w / 2, y + h / 2 + 5, label, size=size, weight=700)
    return d._box(x, y, w, h)


def table(d, x, y, w, name, cols, rowh=17):
    hh = 28
    h = hh + len(cols) * rowh + 8
    d._add(f'<rect class="dg-box" x="{x}" y="{y}" width="{w}" height="{h}"/>')
    d._add(f'<line class="dg-line" x1="{x}" y1="{y + hh}" x2="{x + w}" y2="{y + hh}"/>')
    d.text(x + w / 2, y + 19, name, weight=700, size=13)
    for i, (tag, col) in enumerate(cols):
        yy = y + hh + 15 + i * rowh
        if tag:
            d.text(x + 6, yy, tag, "dg-muted", "start", size=11, weight=700)
        fit(col, w - 40, 12, True)
        d.text(x + 34, yy, col, "dg-mono", "start", size=12)
    return d._box(x, y, w, h)


def rows(d, x, y, heads, data, xs, rowh=17):
    """Sample rows: a muted header line, then one line per record, cells placed at offsets xs."""
    for hx, h in zip(xs, heads):
        d.text(x + hx, y, h, "dg-muted", "start", size=11)
    for i, r in enumerate(data):
        for hx, v in zip(xs, r):
            d.text(x + hx, y + 17 + i * rowh, v, "dg-mono", "start", size=12)


# ----------------------------------------------------------- format family ---
def formats():
    d = Diagram(760, 372, title="Families of object persistence formats",
                desc="A tree. The root is persistence format. It splits into files and database management systems. "
                     "Files have two kinds: sequential-access and random-access. Database management systems have four "
                     "kinds: relational, object-relational, object-oriented and NoSQL. NoSQL splits again into five "
                     "families: key-value, document, graph, time-series and in-memory. Under each box a short note says "
                     "what it is best at. A bar at the bottom runs from fixed structure with strong guarantees on the "
                     "left to flexible structure with easy scale-out on the right, and says these are tendencies.")
    rec(d, 300, 6, 160, 32, "Persistence format")
    rec(d, 64, 58, 120, 30, "Files")
    rec(d, 418, 58, 180, 30, "Database systems")
    d.line(380, 38, 380, 48)
    d.line(124, 48, 508, 48)
    d.line(124, 48, 124, 58)
    d.line(508, 48, 508, 58)
    # level 2
    l2 = [("Sequential file", ["scan in order", "batch, logs"], 8, 112),
          ("Random access", ["jump to a record", "by position"], 128, 112),
          ("Relational", ["tables, keys, SQL", "transactions"], 264, 112),
          ("Object-relational", ["tables plus user-", "defined types"], 384, 124),
          ("Object-oriented", ["stores objects,", "ids, inheritance"], 516, 116),
          ("NoSQL", ["five families", "see the row below"], 640, 112)]
    centers = []
    for name, notes, x, w in l2:
        rec(d, x, 110, w, 34, name, size=12)
        d.text(x + w / 2, 162, notes[0], "dg-muted", size=11)
        d.text(x + w / 2, 177, notes[1], "dg-muted", size=11)
        centers.append(x + w / 2)
    d.line(124, 88, 124, 98)
    d.line(centers[0], 98, centers[1], 98)
    d.line(centers[0], 98, centers[0], 110)
    d.line(centers[1], 98, centers[1], 110)
    d.line(508, 88, 508, 98)
    d.line(centers[2], 98, centers[5], 98)
    for c in centers[2:]:
        d.line(c, 98, c, 110)
    # NoSQL families
    d.line(centers[5], 184, centers[5], 198)
    d.line(76, 198, centers[5], 198)
    fam = [("Key-value", "key to value", "cache, sessions"),
           ("Document", "JSON-like documents", "flexible fields"),
           ("Graph", "nodes and edges", "relationships"),
           ("Time-series", "time-stamped data", "ranges over time"),
           ("In-memory", "data held in RAM", "speed, caching")]
    for i, (n, a, b) in enumerate(fam):
        x = 8 + i * 152
        d.line(x + 68, 198, x + 68, 210)
        d.rect(x, 210, 136, 66, "dg-accent", rx=5)
        d.text(x + 68, 230, n, size=13, weight=700)
        fit(a, 128, 11)
        fit(b, 128, 11)
        d.text(x + 68, 249, a, "dg-muted", size=11)
        d.text(x + 68, 265, b, "dg-muted", size=11)
    # spectrum
    d.line(8, 322, 752, 322, "dg-line")
    d.text(8, 306, "Fixed structure, strong guarantees", "dg-text", "start", size=12, weight=700)
    d.text(752, 306, "Flexible structure, easy scale-out", "dg-text", "end", size=12, weight=700)
    d.text(380, 346, "Tendencies, not laws: many products blur the line, and the best format depends on the data.",
           "dg-muted", size=12)
    d.save(OUT + "w11a-persistence-formats.svg")


# --------------------------------------------------------- relational schema ---
def schema():
    d = Diagram(760, 352, title="A small Pulse Fitness relational schema with keys and sample rows",
                desc="Three tables. members has a primary key member_id, name, email and joined_on. class_sessions has "
                     "a primary key session_id, topic, starts_at and capacity. bookings has a primary key booking_id and "
                     "two foreign keys, member_id and session_id, plus status. Arrows run from the foreign keys in "
                     "bookings to the primary keys they refer to. Sample rows show member 12 Priya, member 31 Marcus, "
                     "session 812 Cycling and four bookings. At the bottom two inserts are tested: a booking for "
                     "member 12 is accepted, and a booking for member 99 is rejected because no such member exists, "
                     "which is referential integrity at work.")
    members = table(d, 4, 6, 210, "members", [("PK", "member_id"), ("", "name"), ("", "email  UNIQUE"),
                                              ("", "joined_on")])
    bookings = table(d, 244, 6, 270, "bookings", [("PK", "booking_id"), ("FK", "member_id"), ("FK", "session_id"),
                                                  ("", "status")])
    csess = table(d, 544, 6, 212, "class_sessions", [("PK", "session_id"), ("", "topic"), ("", "starts_at"),
                                                     ("", "capacity")])
    d.arrow(bookings, members, kind="directed")
    d.arrow(bookings, csess, kind="directed")
    d.text(229, 128, "FK refers to PK", "dg-muted", size=11)
    d.text(529, 128, "FK refers to PK", "dg-muted", size=11)

    rows(d, 8, 156, ["member_id", "name"], [("12", "Priya"), ("31", "Marcus"), ("47", "Dana")], [0, 76])
    rows(d, 248, 156, ["booking_id", "member_id", "session_id", "status"],
         [("4172", "12", "812", "Confirmed"), ("4173", "31", "812", "Confirmed"),
          ("4174", "12", "813", "Cancelled")], [0, 74, 140, 206])
    rows(d, 548, 156, ["session_id", "topic", "capacity"], [("812", "Cycling", "20"), ("813", "Yoga", "20")],
         [0, 76, 140])

    d.line(8, 244, 752, 244, "dg-dash")
    d.text(8, 266, "Referential integrity: the DBMS checks every foreign key before it stores the row", "dg-text",
           "start", size=13, weight=700)
    d.rect(8, 280, 350, 54, "dg-good", rx=5)
    d.text(18, 300, "INSERT booking (member_id 12, session_id 812)", "dg-mono", "start", size=12)
    d.text(18, 320, "Accepted: member 12 and session 812 exist.", "dg-text", "start", size=12)
    d.rect(386, 280, 366, 54, "dg-bad", rx=5)
    d.text(396, 300, "INSERT booking (member_id 99, session_id 812)", "dg-mono", "start", size=12)
    d.text(396, 320, "Rejected: members has no member_id 99.", "dg-text", "start", size=12)
    d.save(OUT + "w11a-relational-schema.svg")


# ------------------------------------------------------- relational vs document ---
def sql_vs_doc():
    d = Diagram(760, 438, title="One Pulse Fitness booking stored relationally and as a document",
                desc="Left panel: the relational design spreads one booking over three small tables, members, bookings "
                     "and class_sessions, linked by keys, and a SELECT with two joins puts them back together. Right "
                     "panel: the document design stores one JSON-like document that already contains the booking "
                     "status, the member's id and name and the class's id, topic and studio. Under each panel three "
                     "short points give a strength or cost: the relational design changes a member's name in one row "
                     "and lets the database enforce rules, but a read needs joins; the document design reads the whole "
                     "booking in one step and accepts new fields without a schema change, but copies the member's name "
                     "into many documents.")
    d.text(8, 20, "Relational: each fact lives once", "dg-text", "start", size=14, weight=700)
    d.text(412, 20, "Document store: one self-contained record", "dg-text", "start", size=14, weight=700)

    def mini(x, y, w, name, lines):
        h = 30 + len(lines) * 16 + 6
        d.rect(x, y, w, h, "dg-box", rx=4)
        d.text(x + w / 2, y + 19, name, size=12, weight=700)
        d.line(x, y + 26, x + w, y + 26)
        for i, l in enumerate(lines):
            fit(l, w - 10, 11, True)
            d.text(x + 6, y + 41 + i * 16, l, "dg-mono", "start", size=11)
        return d._box(x, y, w, h)

    m = mini(8, 34, 104, "members", ["member_id 12", "name Priya"])
    b = mini(134, 34, 124, "bookings", ["booking_id 4172", "member_id 12", "session_id 812", "status Confirmed"])
    c = mini(276, 34, 108, "class_sessions", ["session_id 812", "topic Cycling"])
    d.arrow(b, m, kind="directed")
    d.arrow(b, c, kind="directed")
    sql = ["SELECT m.name, c.topic, b.status", "FROM bookings b",
           "JOIN members m ON m.member_id = b.member_id",
           "JOIN class_sessions c ON c.session_id = b.session_id",
           "WHERE b.booking_id = 4172;"]
    d.rect(8, 144, 376, 108, "dg-note", rx=4)
    for i, l in enumerate(sql):
        fit(l, 360, 11, True)
        d.text(16, 164 + i * 18, l, "dg-mono", "start", size=11)

    doc = ['{', '  "bookingId": 4172,', '  "status": "Confirmed",',
           '  "member": { "id": 12, "name": "Priya" },',
           '  "class": { "id": 812, "topic": "Cycling",', '             "studio": "Uptown" },',
           '  "createdAt": "2026-03-02T07:15:00"', '}']
    d.rect(412, 34, 340, 218, "dg-box", rx=4)
    for i, l in enumerate(doc):
        fit(l, 324, 12, True)
        d.text(424, 58 + i * 22, l, "dg-mono", "start", size=12)

    d.line(8, 270, 752, 270, "dg-dash")
    left = ["+ Rename a member in one row.", "+ The database enforces the rules.", "- A read may need joins."]
    right = ["+ One read returns the booking.", "+ New fields need no schema change.", "- Priya's name is copied into many documents."]
    for i, t in enumerate(left):
        fit(t, 380, 12)
        d.text(8, 296 + i * 22, t, "dg-text", "start", size=12)
    for i, t in enumerate(right):
        fit(t, 340, 12)
        d.text(412, 296 + i * 22, t, "dg-text", "start", size=12)
    d.rect(8, 372, 744, 54, "dg-accent", rx=5)
    d.text(380, 394, "Neither design is better in general.", "dg-text", size=13, weight=700)
    d.text(380, 414, "Pick by how the data is shaped, how it is read, and how much consistency it needs.",
           "dg-text", size=12)
    d.save(OUT + "w11a-sql-vs-document.svg")


# --------------------------------------------------------- where data lives ---
def where():
    d = Diagram(760, 400, title="Where Pulse Fitness data could live: cloud database and local nodes",
                desc="At the top, a cloud database service holds a primary database that decides writes and a replica "
                     "that serves reports, joined by a replication arrow. Below, four studios, Riverside, Uptown, "
                     "Harbor and Eastgate, each have a front-desk tablet and a local node that caches today's bookings "
                     "and queues check-ins. Solid lines link each studio to the primary database. A label says the "
                     "internet link between a studio and the cloud may drop, and a note says the local nodes are the "
                     "fog layer near the data source and keep check-in working. A note at the "
                     "bottom says a fifth studio, Northside, is added as one more box, and that a shard key such as "
                     "studio would only matter if one database became too large.")
    d._add('<rect class="dg-dash" x="120" y="6" width="520" height="132" rx="8" fill="none"/>')
    d.text(130, 24, "Cloud database service", "dg-text", "start", size=13, weight=700)
    prim = rec(d, 150, 42, 190, 56, "Primary database", sub="decides seats, takes writes", cls="dg-accent")
    rep = rec(d, 420, 42, 190, 56, "Replica", sub="serves reports, may lag")
    d.arrow(prim, rep, kind="directed")
    d.text(380, 36, "replication", "dg-muted", size=11)
    d.text(380, 124, "Reads from a replica can be a few moments behind the primary.", "dg-muted", size=11)

    names = ["Riverside", "Uptown", "Harbor", "Eastgate"]
    for i, n in enumerate(names):
        x = 8 + i * 192
        d.rect(x, 218, 176, 118, "dg-box", rx=6)
        d.text(x + 88, 238, n + " studio", size=13, weight=700)
        d.text(x + 88, 258, "Front-desk tablet", "dg-muted", size=12)
        d.rect(x + 10, 270, 156, 56, "dg-accent", rx=5)
        d.text(x + 88, 290, "Local node", size=12, weight=700)
        d.text(x + 88, 308, "cache + check-in queue", "dg-muted", size=11)
        d.line(x + 88, 218, x + 88, 190, "dg-line")
    d.line(96, 190, 664, 190, "dg-line")
    d.line(380, 138, 380, 190, "dg-line")
    d.text(388, 166, "internet link, may drop", "dg-muted", "start", size=12)
    d.text(8, 360, "Fog layer: local nodes sit near the data source and keep working when the link drops.", "dg-text",
           "start", size=12)
    d.text(8, 380, "Northside, planned, is one more box. A shard key such as studio matters only if one database grows too large.",
           "dg-muted", "start", size=12)
    d.save(OUT + "w11a-where-data-lives.svg")


if __name__ == "__main__":
    formats()
    schema()
    sql_vs_doc()
    where()
    print("ok")
