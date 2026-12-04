"""Generate the Lecture 11A diagrams. Run from the repo root:
   python3 course/lectures/diagrams/src/w11a_diagrams.py

Each function below builds one lecture figure with the Diagram class from
scripts/site/svgkit.py (a tiny SVG drawing toolkit) and saves it as an .svg file.
The four figures are: sequential versus random file access, the data management
layer between objects and storage, the core Pulse Fitness database tables, and a
map of where the data could live (a central cloud plus a fog node per studio).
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
    """Print a warning when a line of text is probably wider than its shape (0.58 x font size per character)."""
    if len(s) * size * 0.58 > width:
        print(f"WARN too wide ({len(s)} chars for {width}px): {s}")


def rec(d, x, y, w, h, label, cls="dg-box", size=13):
    """Draw a small rounded box with a centered label and return its handle."""
    d.rect(x, y, w, h, cls, rx=4)
    fit(label, w - 6, size)
    d.text(x + w / 2, y + h / 2 + 5, label, size=size)
    return d._box(x, y, w, h)


# ------------------------------------------------- sequential vs random ---
def seq_vs_random():
    """Draw a sequential file (read in order) above a random-access file (jump straight to a byte offset)."""
    d = Diagram(760, 318, title="Sequential access versus random access",
                desc="Two rows of booking records. Top row, a sequential file with records of different lengths: to "
                     "reach booking 6 the program reads booking 1 through booking 5 first and then booking 6. Bottom "
                     "row, a random-access file with eight equal-length records at byte offsets 0, 64, 128 and so on "
                     "(illustrative 64-byte records): an arrow jumps straight to booking 6 at byte offset 320, "
                     "calculated as 5 times 64.")
    d.text(10, 22, "Sequential file: records of any length, read in order", "dg-text", "start", weight=700, size=13)
    # Records in a sequential file can have different lengths, so boxes get different widths.
    widths = [70, 96, 62, 88, 74, 100, 66, 80]
    x = 20
    xs = []
    for i, w in enumerate(widths):
        # Booking 6 (index 5) is the record being looked for, so it is highlighted.
        cls = "dg-good" if i == 5 else "dg-box"
        rec(d, x, 40, w, 44, f"B{i + 1}", cls)
        xs.append((x, w))
        x += w + 8
    for i in range(5):
        d.text(xs[i][0] + xs[i][1] / 2, 102, "read", "dg-muted", size=12)
    d.text(xs[5][0] + xs[5][1] / 2, 102, "found", "dg-text", size=12, weight=700)
    d.text(10, 128, "To reach booking 6 the program reads five records it does not want.", "dg-muted", "start", size=12)
    d.text(10, 146, "Best for jobs that touch every record anyway, such as a nightly report or an append-only log.",
           "dg-muted", "start", size=12)

    d.line(10, 164, 750, 164, "dg-dash")

    d.text(10, 190, "Random-access file: equal-length records, so the position is arithmetic", "dg-text", "start",
           weight=700, size=13)
    # Random-access records are all the same size, so they are spaced evenly.
    step = 88
    for i in range(8):
        cls = "dg-good" if i == 5 else "dg-box"
        rec(d, 20 + i * step, 232, 80, 44, f"B{i + 1}", cls)
        # Byte offset of each record: record number times 64 bytes.
        d.text(20 + i * step + 40, 294, f"byte {i * 64}", "dg-mono", size=11)
    # x of the middle of record 6, where the jump arrow lands.
    tx = 20 + 5 * step + 40
    d.arrow({"cx": 24, "cy": 228, "shape": "point"}, {"cx": tx, "cy": 231, "shape": "point"}, kind="directed",
            via=[(24, 214), (tx, 214)])
    d.text(240, 207, "seek to byte (6 - 1) x 64 = 320, then read one record", "dg-text", size=12)
    d.text(740, 316, "Illustrative 64-byte records.", "dg-muted", "end", size=11)
    d.save(OUT + "w11a-sequential-vs-random.svg")


# ------------------------------------------------------------ data layer ---
def data_layer():
    """Draw memory, the data-access classes and storage formats, with save/load arrows and three numbered steps."""
    d = Diagram(760, 330, title="The data management layer between objects and storage",
                desc="Left, a memory region labeled volatile holding two objects, a Booking and a Member. Middle, the "
                     "data access and manipulation classes. Right, a storage region labeled non-volatile with three "
                     "possible formats: files, a relational DBMS and a NoSQL store. Arrows labeled save and load run "
                     "between memory and the middle box, and read and write arrows run from the middle box to each "
                     "format. Below, three numbered steps: select the storage format, map the problem domain classes "
                     "to it, design the data access classes.")
    # Memory is volatile: its contents are lost when the app closes.
    d.system_boundary(8, 10, 200, 170, "Memory (volatile)")
    b = rec(d, 28, 56, 160, 38, "b1 : Booking", "dg-box")
    m = rec(d, 28, 112, 160, 38, "m1 : Member", "dg-box")
    d.text(108, 170, "gone when the app closes", "dg-muted", size=12)

    # The middle box is the data-access layer, the only place that talks to storage.
    mid = d.rect(278, 56, 204, 94, "dg-accent", rx=6)
    d.text(380, 82, "Data access and", size=13, weight=700)
    d.text(380, 100, "manipulation classes", size=13, weight=700)
    d.text(380, 124, "all storage talk lives here", "dg-muted", size=12)
    d.text(380, 140, "(Lecture 11B)", "dg-muted", size=12)

    d.system_boundary(552, 10, 200, 214, "Storage (non-volatile)")
    f = rec(d, 572, 40, 160, 40, "Files", "dg-box")
    r = rec(d, 572, 100, 160, 40, "Relational DBMS", "dg-box")
    n = rec(d, 572, 160, 160, 40, "NoSQL store", "dg-box")

    d.arrow({"cx": 208, "cy": 80, "shape": "point"}, {"cx": 278, "cy": 80, "shape": "point"}, kind="directed")
    d.text(243, 72, "save", size=12)
    d.arrow({"cx": 278, "cy": 126, "shape": "point"}, {"cx": 208, "cy": 126, "shape": "point"}, kind="directed")
    d.text(243, 146, "load", size=12)
    # One arrow from the data-access layer to each possible storage format.
    for tgt in (f, r, n):
        d.arrow({"cx": 482, "cy": 103, "shape": "point"}, {"cx": 552, "cy": tgt["cy"], "shape": "point"}, kind="directed")
    d.text(380, 172, "read and write, to any one format", "dg-muted", size=12)

    # Three design steps shown as boxes: (title, which lecture covers it).
    steps = [("1  Select the storage format", "this lecture"),
             ("2  Map classes to that format", "Lecture 11B"),
             ("3  Design the data access classes", "Lecture 11B")]
    x = 8
    for i, (a, b2) in enumerate(steps):
        rec(d, x, 252, 236, 56, "", "dg-good" if i == 0 else "dg-box")
        d.text(x + 118, 276, a, size=13, weight=600)
        d.text(x + 118, 296, b2, "dg-muted", size=12)
        if i < 2:
            d.arrow({"cx": x + 236, "cy": 280, "shape": "point"}, {"cx": x + 258, "cy": 280, "shape": "point"},
                    kind="directed")
        x += 258
    d.save(OUT + "w11a-data-layer.svg")


# ------------------------------------------------------------------ schema ---
def table(d, x, y, w, name, cols):
    # Header height; row height is 18px.
    """Draw a database table (name header and one row per column) and return its handle.

    Each column is a (key tag, name) pair where the tag is "PK", "FK" or empty.
    """
    hh = 40
    h = hh + len(cols) * 18 + 10
    d._add(f'<rect class="dg-box" x="{x}" y="{y}" width="{w}" height="{h}"/>')
    d._add(f'<line class="dg-line" x1="{x}" y1="{y + hh}" x2="{x + w}" y2="{y + hh}"/>')
    d.text(x + w / 2, y + 15, "«table»", "dg-muted", size=11)
    d.text(x + w / 2, y + 32, name, weight=700, size=13)
    for i, (tag, col) in enumerate(cols):
        yy = y + hh + 18 + i * 18
        if tag:
            d.text(x + 8, yy, tag, "dg-muted", "start", size=11, weight=700)
        d.text(x + 34, yy, col, "dg-mono", "start", size=12)
    return d._box(x, y, w, h)


def schema():
    """Draw four related tables (members, bookings, class sessions, studios) and a note about the junction table."""
    d = Diagram(760, 372, title="Pulse Fitness core tables: members, bookings, class sessions and studios",
                desc="Four relational tables. members has primary key member_id, name, email and joined_on. bookings "
                     "has primary key booking_id, foreign keys member_id and session_id, status and created_at. "
                     "class_sessions has primary key session_id, foreign key studio_id, topic, starts_at and capacity. "
                     "studios has primary key studio_id, name and address. One member has zero or many bookings, one "
                     "class session has zero or many bookings, and one studio has zero or many class sessions. A note "
                     "says bookings is the junction table that resolves the many-to-many relationship between "
                     "members and class sessions and carries its own columns.")
    # Four tables placed in a row (members, bookings, class sessions), with studios under class_sessions.
    mem = table(d, 8, 39, 190, "members", [("PK", "member_id"), ("", "name"), ("", "email  (unique)"), ("", "joined_on")])
    bk = table(d, 288, 30, 190, "bookings", [("PK", "booking_id"), ("FK", "member_id"), ("FK", "session_id"),
                                             ("", "status"), ("", "created_at")])
    cs = table(d, 568, 30, 184, "class_sessions", [("PK", "session_id"), ("FK", "studio_id"), ("", "topic"),
                                                    ("", "starts_at"), ("", "capacity")])
    st = table(d, 568, 214, 184, "studios", [("PK", "studio_id"), ("", "name"), ("", "address")])
    # One-to-many links: the foreign key sits on the "many" side.
    d.arrow(mem, bk, kind="association", mult_a="1", mult_b="0..*")
    d.arrow(cs, bk, kind="association", mult_a="1", mult_b="0..*")
    d.arrow(st, cs, kind="association", mult_a="1", mult_b="0..*")
    d.text(243, 136, "member_id", "dg-muted", size=11)
    d.text(523, 136, "session_id", "dg-muted", size=11)
    d.text(690, 194, "studio_id", "dg-muted", "start", size=11)
    # Note shape (folded corner) drawn by hand, then the fold line.
    d._add('<path class="dg-note" d="M8 214H536L548 226V320H8Z"/>')
    d._add('<path class="dg-line" d="M536 214V226H548"/>')
    lines = ["bookings is the junction table. One member books many sessions and",
             "one session holds many members, so neither table can hold the link.",
             "The link gets a table of its own, with its own columns (status,",
             "created_at). PK = primary key, FK = foreign key."]
    for i, ln in enumerate(lines):
        fit(ln, 510, 12)
        d.text(20, 242 + i * 22, ln, "dg-text", "start", size=12)
    d.text(8, 352, "Simplified for teaching. Lab 05 stores the class session as text; a full design uses the foreign key.",
           "dg-muted", "start", size=12)
    d.save(OUT + "w11a-pulse-schema.svg")


# ------------------------------------------------------------ storage map ---
def store_box(d, x, y, w, h, title, l2, l3, cls="dg-box"):
    """Draw a titled storage box with two description lines and return its handle."""
    d.rect(x, y, w, h, cls, rx=6)
    fit(title, w - 10, 13)
    d.text(x + w / 2, y + 22, title, size=13, weight=700)
    d.text(x + w / 2, y + 42, l2, "dg-muted", size=12)
    d.text(x + w / 2, y + 58, l3, "dg-muted", size=12)
    fit(l2, w - 10)
    fit(l3, w - 10)
    return d._box(x, y, w, h)


def storage_map():
    """Draw a cloud boundary with four stores and a row of studio fog nodes that sync up to it."""
    d = Diagram(760, 410, title="Where Pulse Fitness data could live",
                desc="Deployment-style sketch. A central cloud boundary holds four stores: a relational database for "
                     "members, memberships, bookings and class sessions; an in-memory cache for the class schedule; a "
                     "time-series store for equipment readings; and an append-only audit log of cancellations. Below, "
                     "four studio fog nodes for Riverside, Uptown, Harbor and Eastgate each hold a local store and a "
                     "check-in queue, with arrows up to the cloud labeled sync when online. A dashed fifth box for the "
                     "planned Northside studio shows that a new studio adds a node rather than a redesign.")
    # The cloud holds four different kinds of store, each suited to its data.
    d.system_boundary(8, 8, 744, 160, "Central cloud")
    w = 168
    # Left x of the four cloud store boxes (each 168px wide).
    xs = [20, 197, 374, 551]
    store_box(d, xs[0], 40, w, 112, "Relational database", "members, memberships,", "bookings, sessions", "dg-accent")
    store_box(d, xs[1], 40, w, 112, "In-memory cache", "class schedule for the", "app home screen")
    store_box(d, xs[2], 40, w, 112, "Time-series store", "equipment readings", "and check-in events")
    store_box(d, xs[3], 40, w, 112, "Audit log", "append-only record of", "cancellations")
    # "Fog nodes" are small local computers in each studio that keep working if the internet link drops.
    # fog layer
    names = ["Riverside", "Uptown", "Harbor", "Eastgate"]
    nx = [8, 156, 304, 452]
    for x, nm in zip(nx, names):
        d.node3d(x, 232, 140, 100, nm, stereotype="fog node")
        d.text(x + 65, 308, "local store +", "dg-muted", size=12)
        d.text(x + 65, 324, "check-in queue", "dg-muted", size=12)
        d.arrow({"cx": x + 65, "cy": 232, "shape": "point"}, {"cx": x + 65, "cy": 168, "shape": "point"}, kind="directed")
    # Dashed outline: the planned Northside studio is not built yet.
    d._add('<rect class="dg-dash" x="600" y="242" width="152" height="90" rx="4"/>')
    d.text(676, 280, "Northside", size=13, weight=700)
    d.text(676, 298, "planned: add one", "dg-muted", size=12)
    d.text(676, 314, "more fog node", "dg-muted", size=12)
    d.text(295, 200, "sync when online", "dg-text", size=12, weight=700)
    d.text(8, 360, "Each studio keeps checking members in on its local copy if the link to the cloud drops, then sends", "dg-muted",
           "start", size=12)
    d.text(8, 378, "the queued records up when it returns. Illustrative layout, not a recommendation of a product.",
           "dg-muted", "start", size=12)
    d.save(OUT + "w11a-storage-map.svg")


# Running this file directly regenerates every diagram it defines.
if __name__ == "__main__":
    seq_vs_random()
    data_layer()
    schema()
    storage_map()
