"""Generate the Week 6 Lecture A diagrams. Run from the repo root:
    python3 course/lectures/diagrams/src/w06a_diagrams.py

Each function below builds one lecture figure with the Diagram class from
scripts/site/svgkit.py (a tiny SVG drawing toolkit) and saves it as an .svg file.
The four figures are: one class versus its many objects, the anatomy of a class
symbol, how to read multiplicity numbers, and an overview class model of the
eleven Pulse Fitness classes.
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


def object_box(d, x, y, w, name, values, lh=17):
    """UML object (instance specification): underlined 'name : Class' header, then attribute values."""
    # Header height; the body height grows with the number of attribute lines.
    head_h = 30
    body_h = len(values) * lh + 12
    # Raw SVG: the outer rectangle, then a divider line under the header.
    d._add(f'<rect class="dg-box" x="{x}" y="{y}" width="{w}" height="{head_h + body_h}"/>')
    d._add(f'<line class="dg-line" x1="{x}" y1="{y + head_h}" x2="{x + w}" y2="{y + head_h}"/>')
    d.text(x + w / 2, y + 20, name, weight=700)
    # Rough half-width of the text (about 4.3px per character), to draw an underline under the name; UML underlines object names.
    half = len(name) * 4.3
    d.line(x + w / 2 - half, y + 24, x + w / 2 + half, y + 24)
    for i, v in enumerate(values):
        d.text(x + 10, y + head_h + 18 + i * lh, v, "dg-mono", "start")
    # Return a handle so arrows can connect to this object.
    return d._box(x, y, w, head_h + body_h)


def object_vs_class():
    """Draw the ClassSession class next to two of its objects, linked by dashed "instantiate" arrows."""
    d = Diagram(760, 300, title="One class, many objects",
                desc="On the left, the class ClassSession drawn as a UML class with attributes topic, startTime, "
                     "capacity and a derived availableSeats, and operations checkCapacity and addBooking. On the "
                     "right, two objects of that class: tueSpin with topic Cycling, start time Tuesday 6:00 pm and "
                     "capacity 20, and satYoga with topic Yoga, start time Saturday 9:00 am and capacity 20. Dashed "
                     "arrows labelled instantiate run from each object to the class.")
    cls = d.class_box(24, 30, 262, "ClassSession",
                      ["- topic : String", "- startTime : DateTime", "- capacity : Integer",
                       "/ availableSeats : Integer"],
                      ["+ checkCapacity() : Boolean", "+ addBooking()"])
    d.text(24, 20, "Class: the description (drawn on the diagram)", "dg-muted", "start", size=12)
    d.text(440, 20, "Objects: the actual things (exist while the system runs)", "dg-muted", "start", size=12)
    o1 = object_box(d, 440, 36, 300, "tueSpin : ClassSession",
                    ["topic = Cycling", "startTime = Tue 6:00 pm", "capacity = 20"])
    o2 = object_box(d, 440, 158, 300, "satYoga : ClassSession",
                    ["topic = Yoga", "startTime = Sat 9:00 am", "capacity = 20"])
    # Dashed arrows from each object to its class; waypoints keep them from crossing the boxes.
    d.arrow(o1, cls, kind="dependency", via=[(380, 92)])
    d.arrow(o2, cls, kind="dependency", via=[(380, 214), (380, 150)])
    d.text(296, 84, "«instantiate»", "dg-muted", "start", size=11)
    d.text(24, 288, "Same attributes and operations, different values. Names and values are illustrative.",
           "dg-muted", "start", size=12)
    d.save(OUT + "w06a-object-vs-class.svg")


def class_anatomy():
    """Draw a Booking class with numbered callouts naming its three compartments, plus a visibility legend."""
    d = Diagram(760, 380, title="Anatomy of a class symbol",
                desc="The Booking class drawn with three compartments. The name compartment holds Booking. The "
                     "attribute compartment holds private bookingId String, status String and createdAt DateTime. "
                     "The operation compartment holds public confirm, waitlist, cancel and checkIn. Callouts give "
                     "the attribute syntax visibility name colon type and the operation syntax visibility name "
                     "parentheses colon return type, and a legend for the four visibility symbols plus, minus, "
                     "hash and tilde.")
    b = d.class_box(24, 24, 250, "Booking",
                    ["- bookingId : String", "- status : String", "- createdAt : DateTime"],
                    ["+ confirm()", "+ waitlist()", "+ cancel()", "+ checkIn()"])
    # Each callout explains one compartment and a dashed line points to it.
    # callouts
    x = 330
    d.text(x, 44, "1  Name compartment", "dg-text", "start", size=13, weight=700)
    d.text(x, 62, "Singular noun, capitalised: Booking, not Bookings.", "dg-muted", "start")
    d.line(274, 40, x - 8, 40, "dg-dash")
    d.text(x, 114, "2  Attribute compartment", "dg-text", "start", size=13, weight=700)
    d.text(x, 132, "visibility  name : type  [multiplicity]  =  default", "dg-mono", "start")
    d.text(x, 150, "Example: - status : String", "dg-muted", "start")
    d.line(274, 100, x - 8, 112, "dg-dash")
    d.text(x, 202, "3  Operation compartment", "dg-text", "start", size=13, weight=700)
    d.text(x, 220, "visibility  name(parameters) : return type", "dg-mono", "start")
    d.text(x, 238, "Example: + checkCapacity() : Boolean", "dg-muted", "start")
    d.line(274, 180, x - 8, 200, "dg-dash")
    # Visibility symbols box at the bottom.
    # legend
    d.rect(24, 262, 712, 100, "dg-accent", rx=8)
    d.text(40, 284, "Visibility symbols", "dg-text", "start", size=13, weight=700)
    # Each entry: (symbol, name, meaning).
    items = [("+", "public", "any class may use it"),
             ("-", "private", "only this class"),
             ("#", "protected", "this class and its subclasses"),
             ("~", "package", "classes in same package")]
    for i, (sym, name, what) in enumerate(items):
        # Space the four legend entries 170px apart.
        cx = 40 + i * 170
        d.text(cx, 314, sym, "dg-mono", "start", size=20)
        d.text(cx + 22, 312, name, "dg-text", "start", size=13, weight=600)
        d.text(cx + 22, 330, what, "dg-muted", "start", size=11)
    d.text(40, 352, "Analysis diagrams often leave visibility out; design diagrams fix it for every member.",
           "dg-muted", "start", size=12)
    d.save(OUT + "w06a-class-anatomy.svg")


def multiplicity_reading():
    """Draw the same Member-Booking association twice, correct and backwards, to show how multiplicity is read."""
    d = Diagram(760, 372, title="Reading multiplicity from the far end",
                desc="Two versions of the Member and Booking association. In the correct version, Member has "
                     "multiplicity 1 and Booking has multiplicity zero to many, which reads: one member has zero "
                     "or more bookings, and each booking belongs to exactly one member. In the backwards version, "
                     "Member has zero to many and Booking has 1, which would say each booking can belong to many "
                     "members.")

    def pair(y, left, right, ml, mr, good):
        """Draw two boxes joined by an association with the given multiplicity at each end; return both handles.

        (`good` is accepted for readability but does not change the drawing.)
        """
        a = d.box(60, y, 150, 44, left, "dg-box")
        b = d.box(500, y, 150, 44, right, "dg-box")
        d.arrow(a, b, kind="association", mult_a=ml, mult_b=mr)
        return a, b

    d.text(24, 22, "Correct", "dg-text", "start", size=14, weight=700)
    # Correct version: the number beside a class says how many of that class go with ONE of the other.
    pair(40, "Member", "Booking", "1", "0..*", True)
    d.text(24, 118, "Toward Booking: one Member has zero or more Bookings.", "dg-text", "start", size=13)
    d.text(24, 138, "Toward Member: one Booking belongs to exactly one Member.", "dg-text", "start", size=13)
    d.text(24, 164, "Rule: the number beside a class says how many of THAT class go with one of the other.",
           "dg-muted", "start", size=12)
    d.line(24, 182, 736, 182, "dg-dash")
    d.rect(14, 198, 100, 24, "dg-bad", rx=4)
    d.text(64, 215, "Backwards", "dg-text", "middle", size=13, weight=700)
    # Backwards version: same line, swapped numbers, so it claims something false.
    pair(236, "Member", "Booking", "0..*", "1", False)
    d.text(24, 314, "Toward Booking: one Member has exactly one Booking. (Wrong for a gym.)", "dg-text", "start", size=13)
    d.text(24, 334, "Toward Member: one Booking belongs to many Members. (Wrong for a reservation.)", "dg-text",
           "start", size=13)
    d.text(24, 358, "The line looks the same; only the numbers decide what the diagram claims.",
           "dg-muted", "start", size=12)
    d.save(OUT + "w06a-multiplicity-reading.svg")


def pulse_model():
    """Draw an overview class diagram of the eleven Pulse Fitness classes with their multiplicities."""
    W, H = 760, 430
    d = Diagram(W, H, title="Pulse Fitness class model overview",
                desc="Overview class diagram of the eleven Pulse Fitness classes with compartments hidden. "
                     "Member has zero to many Memberships, Bookings and PersonalTrainingSessions. ClassSession has "
                     "zero to many Bookings and belongs to one Studio and one Instructor. Studio has zero to many "
                     "ClassSessions and, by aggregation, zero to many pieces of Equipment. Equipment has zero to "
                     "many MaintenanceRecords. PersonalTrainer has zero to many PersonalTrainingSessions. "
                     "Instructor and PersonalTrainer generalize StaffMember.")
    # Grid layout: four columns (x) and four rows (y) of 150x46 boxes.
    xs = [8, 206, 404, 602]
    ys = [24, 124, 224, 324]
    w, h = 150, 46

    def cell(c, r, name):
        # The three core classes are highlighted.
        """Draw one class as a box at grid position (column c, row r); names over 18 characters are split over two lines."""
        cls = "dg-accent" if name in ("Booking", "ClassSession", "Member") else "dg-box"
        if len(name) > 18:
            hd = d.rect(xs[c], ys[r], w, h, cls)
            d.text(xs[c] + w / 2, ys[r] + 20, name[:16], size=13)
            d.text(xs[c] + w / 2, ys[r] + 36, name[16:], size=13)
            return hd
        return d.box(xs[c], ys[r], w, h, name, cls)

    pts = cell(0, 0, "PersonalTrainingSession")
    member = cell(1, 0, "Member")
    booking = cell(2, 0, "Booking")
    membership = cell(1, 1, "Membership")
    session = cell(2, 1, "ClassSession")
    studio = cell(3, 1, "Studio")
    trainer = cell(0, 2, "PersonalTrainer")
    staff = cell(1, 2, "StaffMember")
    instructor = cell(2, 2, "Instructor")
    equipment = cell(3, 2, "Equipment")
    maint = cell(3, 3, "MaintenanceRecord")

    d.arrow(member, pts, mult_a="1", mult_b="0..*")
    d.arrow(member, booking, mult_a="1", mult_b="0..*")
    d.arrow(member, membership, mult_a="1", mult_b="0..*")
    d.arrow(session, booking, mult_a="1", mult_b="0..*")
    d.arrow(studio, session, mult_a="1", mult_b="0..*")
    d.arrow(instructor, session, mult_a="1", mult_b="0..*")
    # Aggregation (hollow diamond): a studio owns equipment but equipment can exist on its own.
    d.arrow(studio, equipment, kind="aggregation", mult_a="1", mult_b="0..*")
    d.arrow(equipment, maint, mult_a="1", mult_b="0..*")
    d.arrow(trainer, pts, mult_a="1", mult_b="0..*")
    # Generalization arrows point from subclass to superclass (StaffMember).
    d.arrow(trainer, staff, kind="generalization")
    d.arrow(instructor, staff, kind="generalization")
    d.text(8, 396, "Hollow diamond: aggregation (Studio is the whole).  Hollow triangle: generalization, pointing to the superclass.",
           "dg-muted", "start", size=11)
    d.text(8, 414, "The number beside a class says how many of that class go with one object at the other end.",
           "dg-muted", "start", size=11)
    d.save(OUT + "w06a-pulse-class-model.svg")


# Running this file directly regenerates every diagram it defines.
if __name__ == "__main__":
    object_vs_class()
    class_anatomy()
    multiplicity_reading()
    pulse_model()
    print("ok")
