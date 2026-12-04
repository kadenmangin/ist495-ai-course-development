"""Generate the Week 6 Lecture B diagrams. Run from the repo root:
    python3 course/lectures/diagrams/src/w06b_diagrams.py

Each function below builds one lecture figure with the Diagram class from
scripts/site/svgkit.py (a tiny SVG drawing toolkit) and saves it as an .svg file.
The five figures are: CRC cards turning into a class diagram fragment, aggregation
versus composition versus generalization, a class diagram next to a database (ERD)
diagram, the full Pulse Fitness class model, and two flawed fragments with their
repairs.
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


def diamond_mults(d, whole, part, m_whole="1", m_part="0..*"):
    """Place multiplicities beside a vertical diamond link, clear of the diamond."""
    # Put the whole-end number just below the diamond and the part-end number just above the part, on either side of the line, so neither sits on the diamond.
    x = whole["cx"]
    d.text(x - 9, whole["y"] + whole["h"] + 16, m_whole, "dg-muted", "end", size=12)
    d.text(x + 9, part["y"] - 8, m_part, "dg-muted", "start", size=12)


def crc_to_class():
    """Draw two CRC (Class-Responsibility-Collaborator) cards and the class-diagram association they imply."""
    d = Diagram(760, 332, title="From CRC cards to a class diagram fragment",
                desc="Two CRC cards for Pulse Fitness. The Booking card lists responsibilities (know its status, "
                     "confirm, waitlist or cancel itself, check itself in) and collaborators Member and ClassSession. "
                     "The ClassSession card lists responsibilities (know capacity and start time, say whether a seat "
                     "is free, know its studio and instructor) and collaborators Studio, Instructor and Booking. A "
                     "dashed arrow between the cards shows the collaboration. Below, the collaboration becomes one "
                     "association: one ClassSession has zero or more Bookings.")

    def card(x, y, name, resp, collab):
        # Card size; a vertical rule at x+232 splits it into two columns.
        """Draw one CRC card: a class name over a Responsibilities column and a Collaborators column."""
        w, h = 360, 150
        d.rect(x, y, w, h, "dg-box", rx=4)
        d.text(x + w / 2, y + 24, name, weight=700)
        d.line(x, y + 36, x + w, y + 36)
        d.line(x + 232, y + 36, x + 232, y + h)
        d.text(x + 10, y + 56, "Responsibilities", "dg-muted", "start", size=12)
        d.text(x + 242, y + 56, "Collaborators", "dg-muted", "start", size=12)
        for i, r in enumerate(resp):
            d.text(x + 10, y + 82 + i * 26, r, "dg-text", "start", size=12)
        for i, c in enumerate(collab):
            d.text(x + 242, y + 82 + i * 26, c, "dg-text", "start", size=12)

    card(10, 16, "Booking",
         ["Know its status and timestamps", "Confirm, waitlist, cancel itself", "Check itself in on class day"],
         ["Member", "ClassSession"])
    card(390, 16, "ClassSession",
         ["Know capacity and start time", "Say whether a seat is free", "Know its studio and instructor"],
         ["Studio", "Instructor", "Booking"])
    # Dashed link: the two classes collaborate.
    # collaboration arrow between the two cards
    d.line(370, 100, 390, 100, "dg-dash")
    # Dashed drop lines lead from the cards to the resulting association below.
    # arrow from cards down to the fragment
    d.line(190, 166, 190, 218, "dg-dash")
    d.line(570, 166, 570, 218, "dg-dash")
    d.text(380, 198, "each collaborator pair is a candidate association", "dg-muted", size=12)
    b = d.box(100, 218, 180, 46, "Booking", "dg-box")
    c = d.box(480, 218, 180, 46, "ClassSession", "dg-box")
    # Multiplicity reads from the far end: one ClassSession has zero or more Bookings.
    d.arrow(b, c, kind="association", mult_a="0..*", mult_b="1")
    d.text(380, 304, "Responsibilities become attributes (know) and operations (do). Collaborators become associations.",
           "dg-muted", size=12)
    d.save(OUT + "w06b-crc-to-class.svg")


def whole_part():
    """Draw three panels comparing aggregation, composition and generalization."""
    d = Diagram(760, 398, title="Aggregation, composition and generalization side by side",
                desc="Three panels. Aggregation: Studio is the whole with a hollow diamond at its end, linked to "
                     "Equipment, multiplicity one to zero or more; the equipment can be moved or sold. Composition: "
                     "Equipment is the whole with a filled diamond at its end, linked to MaintenanceRecord, one to "
                     "zero or more; the records cannot outlive their equipment item. Generalization: Instructor and "
                     "PersonalTrainer each have a hollow triangle arrow pointing at the superclass StaffMember.")
    # Width of each of the three panels (xs holds their left edges).
    pw = 240
    xs = [8, 260, 512]
    heads = ["Aggregation (has-a, weak)", "Composition (has-a, strong)", "Generalization (is-a)"]
    for x, h in zip(xs, heads):
        d.rect(x, 8, pw, 382, "dg-boundary", rx=6)
        d.text(x + pw / 2, 32, h, weight=700, size=13)
    # Hollow diamond: the part can live on without the whole.
    # panel 1 aggregation
    s = d.box(xs[0] + 50, 60, 140, 40, "Studio")
    e = d.box(xs[0] + 50, 170, 140, 40, "Equipment")
    d.arrow(s, e, kind="aggregation")
    diamond_mults(d, s, e)
    d.lines(xs[0] + 12, 252, ["Hollow diamond at the whole.",
                              "A treadmill can be moved to",
                              "another studio or sold; its",
                              "record does not vanish when",
                              "the association ends."], "dg-muted", lh=17, size=12)
    d.lines(xs[0] + 12, 350, ["Test: can the part live on", "without this whole?  Yes."], "dg-text", lh=17, size=12)
    # Filled diamond: the part cannot outlive the whole.
    # panel 2 composition
    e2 = d.box(xs[1] + 50, 60, 140, 40, "Equipment")
    m = d.box(xs[1] + 50, 170, 140, 40, "MaintenanceRecord")
    d.arrow(e2, m, kind="composition")
    diamond_mults(d, e2, m)
    d.lines(xs[1] + 12, 252, ["Filled diamond at the whole.",
                              "A repair note means nothing",
                              "without its machine, and it",
                              "belongs to exactly one item.",
                              "Delete the item, delete notes."], "dg-muted", lh=17, size=12)
    d.lines(xs[1] + 12, 350, ["Test: does the part's life depend", "on this one whole?  Yes."], "dg-text", lh=17, size=12)
    # Hollow triangle: "is-a" inheritance from a superclass.
    # panel 3 generalization
    st = d.box(xs[2] + 50, 52, 140, 40, "StaffMember")
    i = d.rect(xs[2] + 6, 160, 100, 40, "dg-box")
    d.text(xs[2] + 56, 185, "Instructor", size=12)
    p = d.rect(xs[2] + 114, 160, 120, 40, "dg-box")
    d.text(xs[2] + 174, 185, "PersonalTrainer", size=12)
    d.arrow(i, st, kind="generalization")
    d.arrow(p, st, kind="generalization")
    d.lines(xs[2] + 12, 242, ["Hollow triangle at the superclass.",
                              "Each subclass inherits name,",
                              "contact data and employment",
                              "type, and adds its own:",
                              "certifications or hourlyRate."], "dg-muted", lh=17, size=12)
    d.lines(xs[2] + 12, 350, ["Test: is a PersonalTrainer a", "kind of StaffMember?  Yes."], "dg-text", lh=17, size=12)
    d.save(OUT + "w06b-whole-part-is-a.svg")


def class_vs_erd():
    """Draw the same facts as a UML class diagram (left) and a database ER diagram (right)."""
    d = Diagram(760, 440, title="Class diagram versus database diagram for the same facts",
                desc="Left: a UML class diagram with ClassSession and Booking. Each class shows visibility markers, "
                     "typed attributes and operations such as checkCapacity and confirm, and a one to zero-or-more "
                     "association. Right: an entity-relationship diagram of the same facts as tables, with primary "
                     "keys and foreign keys, column types, no operations, and a crow's foot at the Booking end of the "
                     "relationship.")
    d.rect(8, 8, 360, 424, "dg-boundary", rx=6)
    d.rect(392, 8, 360, 424, "dg-boundary", rx=6)
    d.text(188, 32, "Class diagram: structure and behavior", weight=700, size=13)
    d.text(572, 32, "Database (ERD): stored data and keys", weight=700, size=13)
    cs = d.class_box(78, 52, 220, "ClassSession",
                     ["- sessionId : String", "- startTime : DateTime", "- capacity : Integer"],
                     ["+ checkCapacity() : Boolean", "+ addBooking() : void"])
    bk = d.class_box(78, 244, 220, "Booking",
                     ["- bookingId : String", "- status : String", "- createdAt : DateTime"],
                     ["+ confirm() : void", "+ cancel() : void"])
    d.arrow(cs, bk, kind="association", mult_a="1", mult_b="0..*")

    def table(x, y, name, rows):
        """Draw one database table box (name, key marker and column per row) and return its handle."""
        w = 224
        # Table height: 32px header + 20px per column row + 8px padding.
        h = 32 + len(rows) * 20 + 8
        d.rect(x, y, w, h, "dg-box", rx=4)
        d.text(x + w / 2, y + 21, name, "dg-mono", weight=700)
        d.line(x, y + 30, x + w, y + 30)
        for i, (key, col) in enumerate(rows):
            d.text(x + 8, y + 50 + i * 20, key, "dg-muted", "start", size=11)
            d.text(x + 40, y + 50 + i * 20, col, "dg-mono", "start", size=11)
        return {"x": x, "y": y, "w": w, "h": h, "cx": x + w / 2, "cy": y + h / 2, "shape": "rect"}
    # Each row: (key marker PK = primary key / FK = foreign key, column name and type).
    t1 = table(460, 62, "CLASS_SESSION", [("PK", "session_id  VARCHAR(12)"), ("", "start_time  TIMESTAMP"),
                                          ("", "capacity    INTEGER"), ("FK", "studio_id   VARCHAR(8)")])
    t2 = table(460, 252, "BOOKING", [("PK", "booking_id  VARCHAR(12)"), ("FK", "session_id  VARCHAR(12)"),
                                     ("FK", "member_id   VARCHAR(12)"), ("", "status      VARCHAR(12)")])
    x = t1["x"] + t1["w"] / 2
    y1 = t1["y"] + t1["h"]
    y2 = t2["y"]
    d.line(x, y1, x, y2)
    # Crow's-foot notation: a single bar marks the "one" side; three prongs and a ring mark "zero or many" at the child end.
    # one-bar at the parent end, crow's foot with a ring at the child end
    d.line(x - 8, y1 + 12, x + 8, y1 + 12)
    d.line(x, y2 - 16, x - 9, y2)
    d.line(x, y2 - 16, x + 9, y2)
    d.line(x, y2 - 16, x, y2)
    d._add(f'<circle class="dg-box" cx="{x}" cy="{y2 - 24}" r="5"/>')
    d.text(x + 14, (y1 + y2) / 2 + 4, "one to many", "dg-muted", "start", size=11)
    d.text(572, 410, "No operations or visibility. Keys and column types.", "dg-muted", size=11)
    d.text(188, 410, "Operations and visibility. No keys or column types.", "dg-muted", size=11)
    d.save(OUT + "w06b-class-vs-erd.svg")


def pulse_model():
    """Draw the full class model of eleven Pulse Fitness classes on a 3x4 grid."""
    d = Diagram(760, 590, title="Canonical Pulse Fitness class model",
                desc="Class diagram of eleven Pulse Fitness classes and their relationships. Member is linked to "
                     "Membership (one to zero or more), Booking (one to zero or more) and PersonalTrainingSession "
                     "(one to zero or more). ClassSession has one to zero or more Bookings, belongs to one Studio and "
                     "is taught by one Instructor. Studio has a hollow aggregation diamond to Equipment, and "
                     "Equipment has zero or more MaintenanceRecords. Instructor and PersonalTrainer generalize "
                     "StaffMember, and PersonalTrainer has zero or more PersonalTrainingSessions.")
    # Grid for the model: column x positions, row y positions and the box width W.
    X = [4, 278, 552]
    Y = [10, 158, 306, 454]
    W = 204

    def cb(col, row, name, attrs, ops):
        """Draw one class box at grid position (col, row) using the shared column and row coordinates."""
        return d.class_box(X[col], Y[row], W, name, attrs, ops)
    # Eleven classes placed on the grid; each call passes (column, row, name, attributes, operations).
    membership = cb(0, 0, "Membership", ["- tier : String", "- status : String"], ["+ renew() : void"])
    member = cb(1, 0, "Member", ["- memberId : String", "- name : String"], ["+ freezeMembership()"])
    pts = cb(2, 0, "PersonalTrainingSession", ["- scheduledTime : DateTime", "- status : String"], ["+ confirm() : void"])
    booking = cb(1, 1, "Booking", ["- bookingId : String", "- status : String"], ["+ cancel() : void"])
    trainer = cb(2, 1, "PersonalTrainer", ["- hourlyRate : Decimal"], ["+ bookSession() : void"])
    studio = cb(0, 2, "Studio", ["- studioId : String", "- name : String"], ["+ scheduleClass() : void"])
    session = cb(1, 2, "ClassSession", ["- startTime : DateTime", "- capacity : Integer"], ["+ checkCapacity()"])
    staff = cb(2, 2, "StaffMember", ["- staffId : String", "- name : String"], [])
    equipment = cb(0, 3, "Equipment", ["- equipmentId : String", "- status : String"], ["+ markNeedsMaintenance()"])
    record = cb(1, 3, "MaintenanceRecord", ["- reportedAt : DateTime", "- resolvedAt : DateTime"], [])
    instructor = cb(2, 3, "Instructor", ["- certifications : String"], ["+ teachClass() : void"])
    d.arrow(member, membership, mult_a="1", mult_b="0..*")
    d.arrow(member, pts, mult_a="1", mult_b="0..*")
    d.arrow(member, booking, mult_a="1", mult_b="0..*")
    d.arrow(session, booking, mult_a="1", mult_b="0..*")
    d.arrow(trainer, pts, mult_a="1", mult_b="0..*")
    d.arrow(studio, session, mult_a="1", mult_b="0..*")
    d.arrow(instructor, session, mult_a="1", mult_b="0..*")
    # Aggregation from Studio to Equipment; the multiplicities are placed by diamond_mults.
    d.arrow(studio, equipment, kind="aggregation")
    diamond_mults(d, studio, equipment)
    d.arrow(equipment, record, mult_a="1", mult_b="0..*")
    d.arrow(trainer, staff, kind="generalization")
    d.arrow(instructor, staff, kind="generalization")
    d.text(380, 580, "Read each end as: how many of the class at this end go with one instance at the other end.",
           "dg-muted", size=12)
    d.save(OUT + "w06b-pulse-class-model.svg")


def before_after():
    """Draw two flawed class-diagram fragments on the left and their corrected versions on the right."""
    d = Diagram(760, 372, title="Two flawed class diagram fragments and their repairs",
                desc="Two rows, each with a flawed fragment on the left and the corrected fragment on the right. "
                     "Row one: Booking and ClassSession joined by two associations that contradict each other, one "
                     "reading one session to many bookings and the other reading one booking to many sessions; the "
                     "repair keeps a single association with ClassSession one and Booking zero or more. Row two: a "
                     "generalization triangle between Equipment and MaintenanceRecord claiming an is-a relationship; "
                     "the repair is a plain association, Equipment one to MaintenanceRecord zero or more, with a note "
                     "that a filled diamond at Equipment is a defensible stronger reading.")
    d.rect(8, 8, 366, 356, "dg-boundary", rx=6)
    d.rect(386, 8, 366, 356, "dg-boundary", rx=6)
    d.text(191, 32, "Before (flawed)", weight=700, size=13)
    d.text(569, 32, "After (fixed)", weight=700, size=13)
    # Flaw: two contradictory associations between the same pair of classes. Fix: keep just one.
    # row 1
    b1 = d.box(28, 70, 116, 40, "Booking", "dg-bad")
    c1 = d.box(238, 70, 116, 40, "ClassSession", "dg-bad")
    # Two arrows routed above and below (waypoints) so both can be seen.
    d.arrow(b1, c1, via=[(191, 56)], mult_a="0..*", mult_b="1")
    d.arrow(b1, c1, via=[(191, 124)], mult_a="1", mult_b="0..*")
    d.lines(28, 156, ["Two lines, one fact, opposite answers:", "a booking cannot belong to one session",
                      "and to many sessions at once."], "dg-muted", lh=16, size=12)
    b2 = d.box(406, 70, 116, 40, "Booking", "dg-good")
    c2 = d.box(616, 70, 116, 40, "ClassSession", "dg-good")
    d.arrow(b2, c2, mult_a="0..*", mult_b="1")
    d.lines(406, 156, ["One association. One ClassSession has", "zero or more Bookings; each Booking",
                       "belongs to exactly one ClassSession."], "dg-muted", lh=16, size=12)
    d.line(20, 206, 366, 206, "dg-dash")
    d.line(398, 206, 744, 206, "dg-dash")
    # Flaw: a generalization where no "is-a" relationship exists. Fix: a plain association.
    # row 2
    e1 = d.rect(20, 236, 112, 40, "dg-bad")
    d.text(76, 261, "Equipment", size=13)
    m1 = d.rect(222, 236, 142, 40, "dg-bad")
    d.text(293, 261, "MaintenanceRecord", size=12)
    d.arrow(e1, m1, kind="generalization")
    d.lines(24, 306, ["Triangle at MaintenanceRecord says Equipment", "is a kind of MaintenanceRecord. A treadmill",
                      "is not a repair note; the test fails."], "dg-muted", lh=16, size=12)
    e2 = d.rect(398, 236, 112, 40, "dg-good")
    d.text(454, 261, "Equipment", size=13)
    m2 = d.rect(600, 236, 142, 40, "dg-good")
    d.text(671, 261, "MaintenanceRecord", size=12)
    d.arrow(e2, m2, mult_a="1", mult_b="0..*")
    d.lines(402, 306, ["Plain association: one Equipment item has", "zero or more records. A filled diamond at",
                       "Equipment is a defensible stronger reading."], "dg-muted", lh=16, size=12)
    d.save(OUT + "w06b-before-after.svg")


# Running this file directly regenerates every diagram it defines.
if __name__ == "__main__":
    crc_to_class()
    whole_part()
    class_vs_erd()
    pulse_model()
    before_after()
    print("ok")
