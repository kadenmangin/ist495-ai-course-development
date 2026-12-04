"""Generate the Lecture 11B diagrams. Run from the repo root:
   python3 course/lectures/diagrams/src/w11b_diagrams.py"""
import sys
sys.path.insert(0, "scripts/site")
from svgkit import Diagram

OUT = "course/lectures/diagrams/"


def fit(s, width, size=12, k=0.6):
    if len(s) * size * k > width:
        print(f"WARN too wide ({len(s)} chars for {width}px): {s}")


def pt(x, y):
    return {"cx": x, "cy": y, "shape": "point"}


def layer_box(d, x, y, w, h, title, sub, cls="dg-box"):
    d.rect(x, y, w, h, cls, rx=6)
    fit(title, w - 10, 13)
    fit(sub, w - 10, 12)
    d.text(x + w / 2, y + 26, title, size=13, weight=700)
    d.text(x + w / 2, y + 46, sub, "dg-muted", size=12)
    return d._box(x, y, w, h)


# ----------------------------------------------------------- request path ---
def request_path():
    d = Diagram(760, 500, title="A booking request passing through four layers",
                desc="Four boxes stacked top to bottom: the member app screen, the BookingService in the problem "
                     "domain, the BookingRepository in the data access layer, and the database. Between each pair, a "
                     "downward arrow and an upward arrow with labels. Screen to service: a BookingRequest data "
                     "transfer object going down and a BookingResult coming back. Service to repository: a Booking "
                     "entity going down and a Booking entity coming back. Repository to database: SQL text with "
                     "parameters going down and rows coming back. At the right of each box, a note says what that "
                     "layer knows and what it never touches. The note on the data access row says that changing the "
                     "database product changes only that layer.")
    bx, bw, bh = 12, 250, 62
    ys = [10, 140, 270, 400]
    boxes = [
        ("Member app screen", "human-computer interaction layer", "dg-box"),
        ("BookingService", "problem domain layer", "dg-box"),
        ("BookingRepository", "data access layer", "dg-accent"),
        ("Database", "SQLite file or server DBMS", "dg-box"),
    ]
    notes = [
        ["Knows: screens, taps, wording of messages.", "Never: SQL, table names, connections."],
        ["Knows: booking rules, Booking states, capacity.", "Never: SQL, connections, table layout."],
        ["Knows: SQL, the connection, row-to-object mapping,", "and how to translate database errors.",
         "Swap the database product: only this layer changes."],
        ["Knows: tables, constraints, transactions, storage.", "Knows nothing about Pulse booking rules."],
    ]
    for (t, s, c), y, nt in zip(boxes, ys, notes):
        layer_box(d, bx, y, bw, bh, t, s, c)
        for i, n in enumerate(nt):
            fit(n, 450, 12, 0.56)
            d.text(290, y + 22 + i * 17, n, "dg-muted" if i < 2 else "dg-text", "start", size=12,
                   weight=None if i < 2 else 600)
    downs = [("book(BookingRequest)", "a data transfer object (DTO)"),
             ("add(Booking)", "an entity: identity plus state"),
             ("INSERT ... VALUES (?, ?, ?)", "SQL text, values sent separately")]
    ups = [("BookingResult", "status and a message"),
           ("Booking", "the entity, with its new id"),
           ("rows, or an error", "the new key, or a constraint failure")]
    for i, (dn, up) in enumerate(zip(downs, ups)):
        y1 = ys[i] + bh
        y2 = ys[i + 1]
        d.arrow(pt(60, y1), pt(60, y2), kind="directed")
        d.arrow(pt(96, y2), pt(96, y1), kind="return")
        fit(dn[0], 220, 12, 0.62)
        d.text(114, y1 + 24, "down: " + dn[0], "dg-mono", "start", size=12)
        d.text(114, y1 + 40, dn[1], "dg-muted", "start", size=11)
        d.text(114, y1 + 58, "up: " + up[0], "dg-mono", "start", size=12)
        d.text(330, y1 + 58, up[1], "dg-muted", "start", size=11)
    d.text(12, 490, "Solid arrows are calls going down. Dashed arrows are results coming back. Names are illustrative.",
           "dg-muted", "start", size=12)
    d.save(OUT + "w11b-request-path.svg")


# ------------------------------------------------------- dal structure UML ---
def cbox(d, x, y, w, name, attrs):
    h = 30 + len(attrs) * 18 + 8
    d._add(f'<rect class="dg-box" x="{x}" y="{y}" width="{w}" height="{h}"/>')
    d._add(f'<line class="dg-line" x1="{x}" y1="{y + 28}" x2="{x + w}" y2="{y + 28}"/>')
    d.text(x + w / 2, y + 19, name, weight=700, size=13)
    for i, a in enumerate(attrs):
        d.text(x + 8, y + 28 + 18 + i * 18 - 3, a, "dg-mono", "start", size=12)
    return d._box(x, y, w, h)


def dal_structure():
    d = Diagram(760, 462, title="Data access layer structure: a service, a repository interface and a SQL implementation",
                desc="UML class diagram. BookingService has a dashed dependency arrow to the interface "
                     "BookingRepository, which declares add, get, updateStatus and rosterFor. SqlBookingRepository has "
                     "a dashed realization arrow with a hollow triangle to BookingRepository and a dependency arrow to "
                     "the database. The interface refers to two classes: Booking, an entity with an id and a status, "
                     "and RosterRow, a data transfer object with a member name and a status only. Two outlines mark "
                     "which classes belong to the problem domain side and which belong to the data access layer side.")
    d.system_boundary(8, 8, 392, 446, "Problem domain side")
    d.system_boundary(412, 8, 340, 446, "Data access layer side")
    svc = d.class_box(24, 40, 212, "BookingService", [], ["+ book(r) : BookingResult", "+ cancel(id) : void"], lh=17)
    iface = d.class_box(160, 184, 232, "BookingRepository", [],
                        ["+ add(b) : int", "+ get(id) : Booking", "+ updateStatus(id, s)", "+ rosterFor(sid) : RosterRow[]"],
                        stereotype="interface", lh=17)
    ent = cbox(d, 24, 362, 160, "Booking", ["- id : int", "- status : Status"])
    dto = cbox(d, 204, 362, 176, "RosterRow", ["+ memberName : String", "+ status : String"])
    impl = d.class_box(466, 191, 242, "SqlBookingRepository", ["- conn : Connection"],
                       ["+ add(b) : int", "+ get(id) : Booking", "+ updateStatus(id, s)", "+ rosterFor(sid) : RosterRow[]"],
                       lh=17)
    db = d.component(520, 390, 150, 46, "Database")
    d.arrow(svc, iface, kind="dependency")
    d.arrow(impl, iface, kind="realization")
    d.arrow(impl, db, kind="dependency")
    d.arrow(iface, ent, kind="dependency")
    d.arrow(iface, dto, kind="dependency")
    d.text(404, 452, "", "dg-muted")
    d.save(OUT + "w11b-dal-structure.svg")


# --------------------------------------------------------- class to table ---
def table(d, x, y, w, name, cols, hh=30, coloff=40):
    h = hh + len(cols) * 18 + 8
    d._add(f'<rect class="dg-box" x="{x}" y="{y}" width="{w}" height="{h}"/>')
    d._add(f'<line class="dg-line" x1="{x}" y1="{y + hh}" x2="{x + w}" y2="{y + hh}"/>')
    d.text(x + w / 2, y + 20, name, weight=700, size=13)
    for i, (tag, col, hl) in enumerate(cols):
        yy = y + hh + 18 + i * 18 - 3
        if hl:
            d._add(f'<rect class="dg-warn" x="{x + 1}" y="{yy - 13}" width="{w - 2}" height="17"/>')
        if tag:
            d.text(x + 6, yy, tag, "dg-muted", "start", size=11, weight=700)
        fit(col, w - coloff, 12, 0.62)
        d.text(x + coloff, yy, col, "dg-mono", "start", size=12)
    return d._box(x, y, w, h)


def class_to_table():
    d = Diagram(760, 440, title="Mapping four Pulse Fitness classes to four tables",
                desc="Top row, a class diagram strip: Studio, ClassSession, Booking and Member, joined left to right "
                     "by associations. Studio to ClassSession is one to zero-or-many, ClassSession to Booking is one "
                     "to zero-or-many, and Member to Booking is one to zero-or-many. A down arrow leads to the bottom "
                     "row of four tables: studios, class_sessions, bookings and members. class_sessions holds "
                     "studio_id as a foreign key, and bookings holds session_id and member_id as foreign keys. "
                     "Foreign key columns are highlighted. Foreign key arrows point from the table on the many side "
                     "to the table on the one side. A note says the foreign key always sits on the many side and is "
                     "NOT NULL when the one end is exactly one.")
    w = 150
    xs = [8, 208, 408, 608]
    st = cbox(d, xs[0], 10, w, "Studio", ["studioId", "name", "address"])
    cs = cbox(d, xs[1], 10, w, "ClassSession", ["sessionId", "topic", "startTime", "capacity"])
    bk = cbox(d, xs[2], 10, w, "Booking", ["bookingId", "status", "createdAt"])
    mb = cbox(d, xs[3], 10, w, "Member", ["memberId", "name", "email"])
    d.arrow(st, cs, kind="association", mult_a="1", mult_b="0..*")
    d.arrow(cs, bk, kind="association", mult_a="1", mult_b="0..*")
    d.arrow(mb, bk, kind="association", mult_a="1", mult_b="0..*")
    d.text(380, 142, "becomes tables", "dg-text", size=13, weight=700)
    for x in xs:
        d.arrow(pt(x + w / 2, 126), pt(x + w / 2, 164), kind="directed")
    t1 = table(d, xs[0], 170, w, "studios", [("PK", "studio_id", False), ("", "name", False), ("", "address", False)])
    t2 = table(d, xs[1], 170, w, "class_sessions", [("PK", "session_id", False), ("FK", "studio_id", True),
                                                      ("", "topic", False), ("", "starts_at", False),
                                                      ("", "capacity", False)])
    t3 = table(d, xs[2], 170, w, "bookings", [("PK", "booking_id", False), ("FK", "session_id", True),
                                                ("FK", "member_id", True), ("", "status", False),
                                                ("", "created_at", False)])
    t4 = table(d, xs[3], 170, w, "members", [("PK", "member_id", False), ("", "name", False), ("", "email", False)])
    d.arrow(t2, t1, kind="directed", via=[(283, 300), (83, 300)])
    d.arrow(t3, t2, kind="directed", via=[(483, 322), (283, 322)])
    d.arrow(t3, t4, kind="directed", via=[(483, 344), (683, 344)])
    d.text(183, 316, "studio_id", "dg-muted", size=11)
    d.text(383, 338, "session_id", "dg-muted", size=11)
    d.text(583, 360, "member_id", "dg-muted", size=11)
    d._add('<path class="dg-note" d="M8 376H740L752 388V432H8Z"/>')
    d._add('<path class="dg-line" d="M740 376V388H752"/>')
    d.text(20, 400, "The foreign key (FK) sits in the table on the many side and points at the primary key (PK)", "dg-text",
           "start", size=12)
    d.text(20, 420, "of the one side. Each booking has exactly one member and one session, so both FKs are NOT NULL.",
           "dg-text", "start", size=12)
    d.save(OUT + "w11b-class-to-table.svg")


# ----------------------------------------------------------- generalization ---
def generalization():
    d = Diagram(760, 470, title="Three ways to store the StaffMember hierarchy",
                desc="Three panels side by side. Single-table mapping: one staff table with columns staff_id, name, "
                     "email, staff_type, certifications and hourly_rate, where certifications is empty for trainers "
                     "and hourly_rate is empty for instructors. Class-table mapping: a staff table with the shared "
                     "columns, an instructors table keyed by staff_id with certifications, and a personal_trainers "
                     "table keyed by staff_id with hourly_rate, each linked to staff by a foreign key. Concrete-table "
                     "mapping: an instructors table and a personal_trainers table that each repeat name and email, "
                     "with no staff table at all. Under each panel, a short list of advantages and drawbacks.")
    w = 232
    xs = [4, 264, 524]
    for x, title in zip(xs, ["Single table", "Class table", "Concrete table"]):
        d.text(x + w / 2, 20, title, size=14, weight=700)
    table(d, xs[0], 34, w, "staff", [("PK", "staff_id", False), ("", "name", False), ("", "email", False),
                                      ("", "staff_type", False), ("", "certifications *", True),
                                      ("", "hourly_rate *", True)])
    d.text(xs[0] + w / 2, 202, "* empty (NULL) for the other type", "dg-muted", size=11)
    ta = table(d, xs[1], 34, w, "staff", [("PK", "staff_id", False), ("", "name", False), ("", "email", False)])
    tb = table(d, xs[1], 166, w, "instructors", [("PK,FK", "staff_id", False), ("", "certifications", False)], coloff=52)
    tc = table(d, xs[1], 272, w, "personal_trainers", [("PK,FK", "staff_id", False), ("", "hourly_rate", False)], coloff=52)
    d.arrow(pt(xs[1] + 80, 166), pt(xs[1] + 80, 34 + 30 + 3 * 18 + 8), kind="directed")
    d.arrow(pt(xs[1], 272 + 40), pt(xs[1], 34 + 60), kind="directed", via=[(xs[1] - 12, 312), (xs[1] - 12, 94)])
    d.text(xs[1] + 92, 150, "FK to staff", "dg-muted", "start", size=11)
    td = table(d, xs[2], 34, w, "instructors", [("PK", "staff_id", False), ("", "name", False), ("", "email", False),
                                                 ("", "certifications", False)])
    te = table(d, xs[2], 168, w, "personal_trainers", [("PK", "staff_id", False), ("", "name", False),
                                                        ("", "email", False), ("", "hourly_rate", False)])
    d.text(xs[2] + w / 2, 154, "name and email repeated", "dg-muted", size=11)
    notes = [
        ["+ one table, no joins", "+ all staff in one query", "- many NULL columns", "- a CHECK rule per type"],
        ["+ clean columns, real rules", "+ all staff in one query", "- a join to build one object", "- an insert writes two tables"],
        ["+ no NULLs, no join", "- shared columns repeated", "- all staff needs a UNION", "- a rule on name is kept twice"],
    ]
    for x, ns in zip(xs, notes):
        for i, n in enumerate(ns):
            fit(n, w, 12, 0.56)
            d.text(x + 4, 366 + i * 20, n, "dg-text" if n.startswith("+") else "dg-muted", "start", size=12)
    d.text(4, 464, "Pulse model: StaffMember is the superclass of Instructor and PersonalTrainer. Column names are illustrative.",
           "dg-muted", "start", size=12)
    d.save(OUT + "w11b-generalization.svg")


if __name__ == "__main__":
    request_path()
    dal_structure()
    class_to_table()
    generalization()
