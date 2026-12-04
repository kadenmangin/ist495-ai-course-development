"""Generate the Lecture 11B diagrams. Run from the repo root:
   python3 course/lectures/diagrams/src/w11b_diagrams.py

Each function below builds one lecture figure with the Diagram class from
scripts/site/svgkit.py (a tiny SVG drawing toolkit) and saves it as an .svg file.
The three figures are: how a request flows from the screen through the domain and
data access layers to the database and back, how UML classes map to database tables
(in the style of Lab 05), and three ways to store a class hierarchy
(single-table, class-table and concrete-table inheritance).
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


def fit(s, width, size=12, mono=False):
    # Average character width as a fraction of the font size: monospace text is wider.
    """Print a warning when a line of text is probably wider than its shape (mono=True uses a wider per-character estimate)."""
    k = 0.62 if mono else 0.56
    if len(s) * size * k > width:
        print(f"WARN too wide ({len(s)} chars for {width}px): {s}")


def rec(d, x, y, w, h, label, cls="dg-box", size=13, weight=None):
    """Draw a small rounded box with a centered label and return its handle."""
    d.rect(x, y, w, h, cls, rx=4)
    fit(label, w - 6, size)
    d.text(x + w / 2, y + h / 2 + 5, label, size=size, weight=weight)
    return d._box(x, y, w, h)


def table(d, x, y, w, name, cols, rowh=17, sub=None):
    """A relational table: header with name, then one row per column. cols = [(tag, text)]."""
    # Header height of the table box (name row).
    hh = 28
    h = hh + len(cols) * rowh + 8
    d._add(f'<rect class="dg-box" x="{x}" y="{y}" width="{w}" height="{h}"/>')
    d._add(f'<line class="dg-line" x1="{x}" y1="{y + hh}" x2="{x + w}" y2="{y + hh}"/>')
    d.text(x + w / 2, y + 19, name, weight=700, size=13)
    for i, (tag, col) in enumerate(cols):
        yy = y + hh + 15 + i * rowh
        if tag:
            d.text(x + 6, yy, tag, "dg-muted", "start", size=11, weight=700)
        # Column names start further right when the key tag is long (for example "PK,FK").
        off = 50 if len(tag) > 2 else 32
        fit(col, w - off - 6, 12, True)
        d.text(x + off, yy, col, "dg-mono", "start", size=12)
    return d._box(x, y, w, h)


# ------------------------------------------------------------ request flow ---
def request_flow():
    """Draw the four-layer request flow with request and answer arrows, the data access layer's five jobs, and the interface that keeps the domain independent of storage."""
    d = Diagram(760, 366, title="A request flowing from the screen to the database and back",
                desc="Four boxes in a row: the screen, the domain layer, the data access layer and the database. "
                     "Solid arrows to the right carry the request: a booking request data transfer object from the "
                     "screen to the domain, a Booking entity from the domain to the data access layer, and SQL with "
                     "parameters from the data access layer to the database. Dashed arrows to the left carry the "
                     "answer: rows, a Booking entity, and a booking summary data transfer object. Under the data "
                     "access layer a strip lists its five jobs: connect, run SQL, map rows to objects, handle errors, "
                     "and support transactions. A realization arrow shows BookingDal implementing a BookingStore "
                     "interface owned by the domain.")
    # The four layers, each as (name, example, left x).
    names = [("Screen", "member taps Book", 4), ("Domain layer", "BookingService, Booking", 200),
             ("Data access layer", "BookingDal", 396), ("Database", "members, bookings", 592)]
    boxes = []
    for i, (n, sub, x) in enumerate(names):
        # The data access layer (third box) is highlighted because it is the topic.
        cls = "dg-accent" if i == 2 else "dg-box"
        d.rect(x, 12, 164, 76, cls, rx=6)
        d.text(x + 82, 40, n, size=14, weight=700)
        d.text(x + 82, 62, sub, "dg-muted", size=12)
        boxes.append(d._box(x, 12, 164, 76))
    # Between each pair of neighbors: a solid arrow to the right (the request) and a dashed one to the left (the answer).
    for i in range(3):
        a, b = boxes[i], boxes[i + 1]
        x1, x2 = a["x"] + a["w"], b["x"]
        d.arrow({"cx": x1, "cy": 38, "shape": "point"}, {"cx": x2, "cy": 38, "shape": "point"}, kind="directed")
        d.arrow({"cx": x2, "cy": 66, "shape": "point"}, {"cx": x1, "cy": 66, "shape": "point"}, kind="return")
        d.text((x1 + x2) / 2, 30, str(i + 1), "dg-text", size=12, weight=700)
    # The gaps are too narrow for text, so the numbered meanings are listed beneath.
    # arrow captions live under each gap, inside a 8px gap there is no room, so use a legend row
    d.text(8, 122, "Request (solid):", "dg-text", "start", size=12, weight=700)
    d.text(130, 122, "1  BookingRequest, a DTO from the screen", "dg-muted", "start", size=12)
    d.text(130, 140, "2  Booking, an entity the domain rules have checked", "dg-muted", "start", size=12)
    d.text(130, 158, "3  INSERT with ? placeholders, plus the values", "dg-muted", "start", size=12)
    d.text(455, 122, "Answer (dashed):", "dg-text", "start", size=12, weight=700)
    d.text(570, 122, "rows from the database", "dg-muted", "start", size=12)
    d.text(570, 140, "Booking rebuilt from a row", "dg-muted", "start", size=12)
    d.text(570, 158, "BookingSummary DTO to screen", "dg-muted", "start", size=12)

    d.line(8, 176, 752, 176, "dg-dash")
    d.text(8, 198, "The data access layer's five jobs", "dg-text", "start", size=13, weight=700)
    # Each job name has two lines, split on the newline.
    jobs = ["Connect and\nmanage connections", "Build and run\nSQL commands", "Map rows to objects\nand back",
            "Handle errors\nand exceptions", "Support\ntransactions"]
    w = 140
    for i, j in enumerate(jobs):
        x = 8 + i * (w + 11)
        d.rect(x, 210, w, 52, "dg-box", rx=4)
        l1, l2 = j.split("\n")
        fit(l1, w - 4)
        fit(l2, w - 4)
        d.text(x + w / 2, 232, l1, size=12)
        d.text(x + w / 2, 250, l2, size=12)

    d.line(8, 282, 752, 282, "dg-dash")
    d.text(8, 304, "Keeping the domain independent of storage", "dg-text", "start", size=13, weight=700)
    store = d.rect(196, 318, 180, 40, "dg-box", rx=4)
    d.text(286, 335, "«interface»", "dg-muted", size=11)
    d.text(286, 351, "BookingStore", size=13, weight=700)
    dal = d.rect(384, 318, 180, 40, "dg-accent", rx=4)
    d.text(474, 343, "BookingDal", size=13, weight=700)
    # Realization arrow: BookingDal implements the BookingStore interface that the domain owns (dependency inversion).
    d.arrow(d._box(384, 318, 180, 40), d._box(196, 318, 180, 40), kind="realization")
    d.text(580, 330, "The domain owns the interface.", "dg-muted", "start", size=12)
    d.text(580, 348, "The DAL implements it.", "dg-muted", "start", size=12)
    d.save(OUT + "w11b-request-flow.svg")


# --------------------------------------------------------- class to tables ---
def class_to_tables():
    """Draw three UML classes above the three database tables they map to, with the foreign keys on the "many" side."""
    d = Diagram(760, 466, title="Mapping the Pulse Fitness classes to Lab 05 style tables",
                desc="Top row: three UML classes. Member has memberId, name, email and joinDate. Booking has "
                     "bookingId, status and createdAt. ClassSession has sessionId, topic, startTime and capacity. "
                     "Member to Booking is one to zero or many, and ClassSession to Booking is one to zero or many. "
                     "Bottom row: three tables, members, bookings and class_sessions. Dashed arrows labeled maps to "
                     "run from each class to its table. The bookings table holds the foreign keys member_id and "
                     "session_id because it is the many side of both associations, and a check constraint limits "
                     "status to the seven Booking states.")
    mem = d.class_box(8, 8, 216, "Member", ["memberId : String", "name : String", "email : String", "joinDate : Date"],
                      ["purchaseMembership()"])
    bk = d.class_box(272, 8, 216, "Booking", ["bookingId : String", "status : String", "createdAt : DateTime"],
                     ["confirm()", "cancel()"])
    cs = d.class_box(536, 8, 216, "ClassSession", ["sessionId : String", "topic : String", "startTime : DateTime",
                                                    "capacity : Integer"], ["checkCapacity()"])
    d.arrow(mem, bk, kind="association", mult_a="1", mult_b="0..*")
    d.arrow(cs, bk, kind="association", mult_a="1", mult_b="0..*")

    # Top y of the table row.
    ty = 262
    members = table(d, 8, ty, 216, "members", [("PK", "id"), ("", "name  NOT NULL"), ("", "email  UNIQUE"),
                                               ("", "joined_on")])
    bookings = table(d, 272, ty, 216, "bookings", [("PK", "id"), ("FK", "member_id  NOT NULL"),
                                                   ("FK", "session_id  NOT NULL"), ("", "status  CHECK"),
                                                   ("", "created_at")])
    csess = table(d, 536, ty, 216, "class_sessions", [("PK", "id"), ("", "topic"), ("", "starts_at"),
                                                      ("", "capacity")])
    # Dashed "maps to" arrows from each class (top) to its table (bottom).
    for cx in (116, 380, 644):
        d.arrow({"cx": cx, "cy": 190, "shape": "point"}, {"cx": cx, "cy": ty - 2, "shape": "point"}, kind="dependency")
        d.text(cx + 8, 224, "maps to", "dg-muted", "start", size=12)
    # Foreign keys: many bookings point to one member and to one session.
    d.arrow(bookings, members, kind="association", mult_a="0..*", mult_b="1")
    d.arrow(bookings, csess, kind="association", mult_a="0..*", mult_b="1")
    d.rect(8, 394, 744, 62, "dg-note", rx=4)
    d.text(18, 414, "The foreign key sits on the many side: each booking row names its one member and its one session.",
           "dg-text", "start", size=12)
    d.text(18, 432, "status CHECK limits the column to the seven Booking states. Operations such as confirm() do not map", "dg-text",
           "start", size=12)
    d.text(18, 450, "to columns: behavior stays in the domain class. Lab 05 simplifies: class_session is TEXT, no created_at.",
           "dg-text", "start", size=12)
    d.save(OUT + "w11b-class-to-tables.svg")


# ------------------------------------------------------------ generalization ---
def generalization():
    """Draw one class hierarchy and the three table layouts that can store it, each with pros and cons."""
    d = Diagram(760, 552, title="Three ways to store the StaffMember generalization",
                desc="Top: a UML generalization where Instructor and PersonalTrainer inherit from StaffMember. "
                     "StaffMember has staffId, name, contactInfo and employmentType. Instructor adds certifications. "
                     "PersonalTrainer adds hourlyRate. Below, three columns. Single-table: one staff_members table "
                     "with a role column and nullable certifications and hourly_rate columns. Class-table: a "
                     "staff_members table plus an instructors table and a personal_trainers table, each keyed by a "
                     "staff_id that is also a foreign key to staff_members. Concrete-table: separate instructors and "
                     "personal_trainers tables that each repeat the shared columns, with no table for the superclass.")
    sm = d.class_box(8, 8, 238, "StaffMember", ["staffId : String", "name : String", "contactInfo : String",
                                                "employmentType : String"], [])
    ins = d.class_box(380, 8, 220, "Instructor", ["certifications : String"], ["teachClass()"])
    pt = d.class_box(380, 98, 220, "PersonalTrainer", ["hourlyRate : Decimal"], ["bookSession()"])
    d.arrow(ins, sm, kind="generalization")
    d.arrow(pt, sm, kind="generalization")
    d.text(618, 40, "Each subclass adds", "dg-muted", "start", size=12)
    d.text(618, 58, "one attribute.", "dg-muted", "start", size=12)

    # Top of the three storage-strategy columns; xs and cw are their left edges and common width.
    y0 = 200
    cw = 240
    xs = [8, 260, 512]
    titles = ["Single-table", "Class-table", "Concrete-table"]
    for x, t in zip(xs, titles):
        d.text(x + cw / 2, y0, t, "dg-text", size=14, weight=700)
    # Single-table: one table for the whole hierarchy, with a role column and NULLs for fields that do not apply.
    # single table
    table(d, xs[0], y0 + 12, cw, "staff_members", [("PK", "id"), ("", "name"), ("", "contact_info"),
                                                     ("", "employment_type"), ("", "role  discriminator"),
                                                     ("", "certifications  NULL"), ("", "hourly_rate  NULL")])
    # Class-table: a shared table plus one table per subclass whose key is also a foreign key to the shared table.
    # class table
    table(d, xs[1], y0 + 12, cw, "staff_members", [("PK", "id"), ("", "name"), ("", "contact_info"),
                                                     ("", "employment_type")])
    table(d, xs[1], y0 + 12 + 112, cw, "instructors", [("PK,FK", "staff_id"), ("", "certifications")])
    table(d, xs[1], y0 + 12 + 112 + 78, cw, "personal_trainers", [("PK,FK", "staff_id"), ("", "hourly_rate")])
    # Concrete-table: one table per concrete subclass, each repeating the shared columns.
    # concrete table
    table(d, xs[2], y0 + 12, cw, "instructors", [("PK", "id"), ("", "name"), ("", "contact_info"),
                                                   ("", "employment_type"), ("", "certifications")])
    table(d, xs[2], y0 + 12 + 132, cw, "personal_trainers", [("PK", "id"), ("", "name"), ("", "contact_info"),
                                                               ("", "employment_type"), ("", "hourly_rate")])
    # Pros (+) and cons (-) of each strategy.
    notes = [["+ one read, no join", "- NULLs in unused columns", "- weak per-type rules"],
             ["+ no NULLs, clean rules", "- a join to build one object", "- insert writes two tables"],
             ["+ each table stands alone", "- shared columns repeated", "- all staff needs a UNION"]]
    for x, ns in zip(xs, notes):
        for i, n in enumerate(ns):
            fit(n, cw, 12)
            d.text(x + 4, y0 + 12 + 284 + i * 17, n, "dg-text", "start", size=12)
    d.save(OUT + "w11b-generalization.svg")


# Running this file directly regenerates every diagram it defines.
if __name__ == "__main__":
    request_flow()
    class_to_tables()
    generalization()
    print("ok")
