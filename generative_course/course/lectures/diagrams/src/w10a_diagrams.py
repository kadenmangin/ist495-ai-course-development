"""Generate the Lecture 10A diagrams. Run from the repo root:
   python3 course/lectures/diagrams/src/w10a_diagrams.py

Each function below builds one lecture figure with the Diagram class from
scripts/site/svgkit.py (a tiny SVG drawing toolkit) and saves it as an .svg file.
The five figures are: a class after its specification (visibility, signature and
OCL constraints), a design-by-contract diagram, and three sets of design-pattern
sketches (creational: Singleton, Builder, Factory; structural: Adapter, Facade;
behavioral: Strategy, Observer). Several local helpers (uml, plain, note, dash,
badge, wrap) draw the repeated shapes.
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
# Line height, in pixels, of one attribute or operation row in a class box.
LH = 17
# Approximate width of one character in the 12px monospace font, used for fit checks and underline lengths.
MONO = 7.25   # approximate width of one 12 px monospace character


def fit(s, width, size=12, per=MONO):
    """Print a warning when a line of monospace text is probably wider than its box (`per` = pixels per character)."""
    if len(s) * per > width:
        print(f"WARN too wide ({len(s)} chars for {width}px): {s}")


def uml(d, x, y, w, name, attrs=None, ops=None, static=(), stereotype=None, cls="dg-box", italic=False):
    """UML class or interface symbol. attrs/ops of None omit that compartment.
    Members listed in `static` are underlined."""
    # Header height: room for the name, plus an extra line for a stereotype such as <<interface>>.
    head = 30 + (14 if stereotype else 0)
    # Only the compartments that were provided are drawn (None omits one).
    comps = [c for c in (attrs, ops) if c is not None]
    # Total box height: header plus each compartment (at least one row, plus 10px padding).
    h = head + sum(max(len(c), 1) * LH + 10 for c in comps)
    d._add(f'<rect class="{cls}" x="{x}" y="{y}" width="{w}" height="{h}"/>')
    # y of the class name; moves down when a stereotype line is shown above it.
    ty = y + 20
    if stereotype:
        d.text(x + w / 2, y + 15, f"«{stereotype}»", "dg-muted", size=11)
        ty = y + 33
    d.text(x + w / 2, ty, name, "dg-text dg-italic" if italic else "dg-text", weight=700)
    cy = y + head
    for c in comps:
        d._add(f'<line class="dg-line" x1="{x}" y1="{cy}" x2="{x + w}" y2="{cy}"/>')
        for i, m in enumerate(c):
            fit(m, w - 16)
            d.text(x + 8, cy + 17 + i * LH, m, "dg-mono", "start")
            # Static members are underlined, as UML requires.
            if m in static:
                d._add(f'<line class="dg-line" style="stroke-width:1" x1="{x + 8}" y1="{cy + 20 + i * LH}" '
                       f'x2="{x + 8 + len(m) * MONO:.1f}" y2="{cy + 20 + i * LH}"/>')
        cy += max(len(c), 1) * LH + 10
    return d._box(x, y, w, h)


def plain(d, x, y, w, h, name, cls="dg-box", size=14):
    """Draw a plain labelled rectangle and return its handle (no compartments)."""
    d._add(f'<rect class="{cls}" x="{x}" y="{y}" width="{w}" height="{h}"/>')
    d.text(x + w / 2, y + h / 2 + 5, name, weight=700, size=size)
    return d._box(x, y, w, h)


def note(d, x, y, w, lines, mono=False, lh=16):
    # Note height from the number of lines.
    """Draw a UML note (a box with a folded corner) holding text lines and return its handle.

    A line may be a (indent, text) tuple to indent it; mono=True uses the monospace font.
    """
    h = len(lines) * lh + 14
    # Outline with the top-right corner cut off, like a folded page; the second path draws the fold.
    d._add(f'<path class="dg-note" d="M{x} {y}H{x + w - 12}L{x + w} {y + 12}V{y + h}H{x}Z"/>')
    d._add(f'<path class="dg-line" d="M{x + w - 12} {y}V{y + 12}H{x + w}"/>')
    for i, s in enumerate(lines):
        # A line is plain text or an (indent level, text) tuple.
        ind = 0
        if isinstance(s, tuple):
            ind, s = s
        if mono:
            fit(s, w - 16 - ind * 2 * MONO)
        d.text(x + 10 + ind * 2 * MONO, y + 20 + i * lh, s, "dg-mono" if mono else "dg-text", "start", size=12 if not mono else None)
    return d._box(x, y, w, h)


def dash(d, x1, y1, x2, y2):
    """Draw a dashed line from (x1, y1) to (x2, y2), for example from a callout to what it explains."""
    d.line(x1, y1, x2, y2, "dg-dash")


def badge(d, cx, cy, n):
    """Draw a small numbered circle that ties a callout to a part of the diagram."""
    d._add(f'<circle class="dg-accent" cx="{cx}" cy="{cy}" r="9"/>')
    d.text(cx, cy + 4, str(n), size=12, weight=700)


def wrap(s, width):
    """Break `s` into lines of at most `width` characters at word boundaries; return the list of lines."""
    words, line, out = s.split(), "", []
    # Greedy word wrap: add words to the current line until the next would exceed the width.
    for w_ in words:
        if len(line) + len(w_) + 1 > width and line:
            out.append(line)
            line = w_
        else:
            line = (line + " " + w_).strip()
    if line:
        out.append(line)
    return out


# ------------------------------------------------------------ specified class ---
def class_specified():
    """Draw a Booking class with numbered callouts and a note holding OCL pre/post conditions and an invariant."""
    d = Diagram(720, 376, title="A class after the specification passes",
                desc="UML class Booking with three typed private attributes and four public operations, followed by "
                     "numbered callouts for visibility, a method signature and constraints, and a note holding two "
                     "Object Constraint Language contracts: a precondition and postcondition for cancel, and an "
                     "invariant for ClassSession.")
    uml(d, 20, 14, 340, "Booking",
        ["- bookingId : String", "- status : BookingStatus", "- createdAt : DateTime"],
        ["+ confirm() : void", "+ waitlist() : Integer", "+ cancel(requestedAt : DateTime) : void",
         "+ checkIn(at : DateTime) : void"])
    # Numbers worked out by hand: where each attribute and operation line is drawn, used to place the badges.
    # member baselines: attrs start 14+30+17 = 61 ; ops start 14+30+61+17 = 122
    badge(d, 376, 74, 1)       # status attribute
    badge(d, 376, 115, 2)      # first operation
    badge(d, 376, 152, 3)      # cancel
    # Each callout: (badge number, y position, explanation text).
    callouts = [
        (1, 30, "Visibility, minus: private. Only Booking's own code can change status, so nothing outside can skip the state machine."),
        (2, 92, "Visibility, plus: public. These four operations are the only doors in, so they are the contract other classes rely on."),
        (3, 150, "Signature: the name plus the ordered, typed parameter list. The return type is written beside it but does not tell overloads apart in Java or C++."),
    ]
    for n, y, txt in callouts:
        badge(d, 408, y, n)
        # Wrap each explanation to 46 characters per line.
        for i, ln in enumerate(wrap(txt, 46)):
            d.text(426, y + 4 + i * 15, ln, "dg-text", "start", size=12)
    # OCL (Object Constraint Language) contracts in a monospace note: pre = precondition, post = postcondition, inv = invariant.
    # constraint note
    lines = ["context Booking::cancel(requestedAt : DateTime)",
             (1, "pre:  status = Waitlisted or"),
             (4, "(status = Confirmed and session.startTime > requestedAt)"),
             (1, "post: status = Cancelled"),
             "context ClassSession",
             (1, "inv:  bookings->select(b | b.status = Confirmed or b.status = CheckedIn)"),
             (5, "->size() <= capacity")]
    nb = note(d, 20, 226, 680, lines, mono=True)
    dash(d, 190, 183, 190, 226)
    badge(d, 678, 244, 4)
    d.text(20, 364, "4  Constraints in Object Constraint Language: pre and post for one operation, an invariant for one class.",
           "dg-muted", "start", size=12)
    d.save(OUT + "w10a-class-specified.svg")


# -------------------------------------------------------------------- contract ---
def contract():
    """Draw a caller and supplier plus three cards: precondition, postcondition and invariant."""
    d = Diagram(720, 330, title="A contract between a caller and a supplier",
                desc="Diagram of a client calling Booking.cancel on a supplier. Three cards beneath show the "
                     "precondition owed by the caller, the postcondition owed by the supplier and the invariant owed "
                     "by the class before and after every call, each with its Pulse Fitness wording and what a "
                     "violation means.")
    c = plain(d, 20, 24, 150, 54, "MemberApp")
    s = plain(d, 550, 24, 150, 54, "Booking")
    d.text(95, 96, "client (caller)", "dg-muted")
    d.text(625, 96, "supplier", "dg-muted")
    d.arrow({"cx": 170, "cy": 42, "shape": "point"}, {"cx": 550, "cy": 42, "shape": "point"}, kind="message")
    d.text(360, 36, "cancel(requestedAt)", size=13)
    d.arrow({"cx": 550, "cy": 66, "shape": "point"}, {"cx": 170, "cy": 66, "shape": "point"}, kind="return")
    d.text(360, 86, "returns normally, or the call is refused", "dg-muted", size=12)
    # Each card: (left x, title, who owes it, color class, text lines). The last three lines say what a violation means.
    cards = [
        (20, "Precondition", "owed by the caller", "dg-accent",
         ["The booking is Waitlisted, or", "Confirmed with class not yet", "started.",
          "Violated: the caller broke the", "contract. Refuse the call and", "leave the object unchanged."]),
        (253, "Postcondition", "owed by the supplier", "dg-good",
         ["status is Cancelled, and a", "Confirmed seat has been given", "back to the class.",
          "Violated: the supplier has a", "bug. The caller did nothing", "wrong."]),
        (486, "Invariant", "owed by the class", "dg-warn",
         ["Seats taken never exceed", "capacity, before the call and", "after it returns.",
          "Violated: the class lets its", "own state become illegal.", "Treat as a defect."]),
    ]
    for x, t, who, cls, ls in cards:
        d._add(f'<rect class="{cls}" x="{x}" y="128" width="214" height="188" rx="6"/>')
        d.text(x + 12, 152, t, "dg-text", "start", weight=700)
        d.text(x + 12, 170, who, "dg-muted", "start", size=12)
        for i, ln in enumerate(ls):
            # Add 10px extra space before the "Violated:" lines (index 3 and up), which are also shown in a bolder weight.
            d.text(x + 12, 198 + i * 17 + (10 if i >= 3 else 0), ln, "dg-text", "start", size=12.5,
                   weight=600 if i == 3 else None)
    d.save(OUT + "w10a-contract.svg")


# ------------------------------------------------------------------ creational ---
def creational():
    """Draw three sketches stacked vertically: Singleton, Builder and Factory."""
    d = Diagram(760, 514, title="Singleton, Builder and Factory for Pulse Fitness",
                desc="Three UML structure sketches stacked vertically. Singleton: a client calls the static getInstance "
                     "operation of AppSettings, which holds one private static instance and a private constructor. "
                     "Builder: a client calls a ClassSessionBuilder that collects parts and has a build operation that "
                     "creates a ClassSession. Factory: a client calls the static create operation of MembershipFactory, "
                     "which creates a Membership configured with the right tier rules.")
    # Singleton: one shared instance reached through a static getInstance(); the constructor is private.
    # --- Singleton
    d.text(10, 18, "Singleton", weight=700, anchor="start", size=15)
    d.text(10, 36, "One shared instance, one way to get it", "dg-muted", "start")
    cl = plain(d, 10, 80, 120, 36, "SettingsScreen", size=13)
    a = uml(d, 250, 44, 270, "AppSettings",
            ["- instance : AppSettings"],
            ["- AppSettings()", "+ getInstance() : AppSettings", "+ value(key : String) : String"],
            static=["- instance : AppSettings", "+ getInstance() : AppSettings"])
    d.arrow(cl, a, kind="dependency", label="getInstance()", label_dy=-8)
    note(d, 548, 54, 200, ["Callers never write", "new AppSettings(). Each", "call to getInstance()", "returns the same object."])
    # Builder: set parts step by step, then call build() to produce the finished object.
    # --- Builder
    # oy is the top y of this section; each pattern block is positioned relative to it.
    oy = 190
    d.line(10, oy - 8, 750, oy - 8, "dg-dash")
    d.text(10, oy + 14, "Builder", weight=700, anchor="start", size=15)
    d.text(10, oy + 32, "Build a complex object in steps", "dg-muted", "start")
    cl = plain(d, 10, oy + 66, 120, 36, "ScheduleScreen", size=13)
    b = uml(d, 250, oy + 22, 220, "ClassSessionBuilder", None,
            ["+ studio(s : Studio)", "+ topic(t : String)", "+ startsAt(t : DateTime)", "+ capacity(n : Integer)",
             "+ build() : ClassSession"])
    cs = uml(d, 556, oy + 40, 192, "ClassSession", ["- topic : String", "- startTime : DateTime", "- capacity : Integer"], None)
    d.arrow(cl, b, kind="dependency")
    d.arrow(b, cs, kind="dependency", label="\u00abcreate\u00bb", label_dy=-8)
    d.text(250, oy + 22 + 133 + 16, "Each setter returns the builder so calls chain. build() checks the invariants first.",
           "dg-muted", "start", size=12)
    # Factory: callers ask for a result and the factory decides which class to create.
    # --- Factory
    oy = 380
    d.line(10, oy - 8, 750, oy - 8, "dg-dash")
    d.text(10, oy + 14, "Factory", weight=700, anchor="start", size=15)
    d.text(10, oy + 32, "Ask for a result, not a class", "dg-muted", "start")
    cl = plain(d, 10, oy + 56, 120, 36, "SignUpScreen", size=13)
    f = uml(d, 170, oy + 40, 372, "MembershipFactory", None,
            ["+ create(tier : String, m : Member) : Membership"],
            static=["+ create(tier : String, m : Member) : Membership"])
    mm = uml(d, 596, oy + 34, 156, "Membership", ["- tier : String", "- rules : TierRules"], None)
    d.arrow(cl, f, kind="dependency")
    d.arrow(f, mm, kind="dependency", label="\u00abcreate\u00bb", label_dy=-8)
    d.text(170, oy + 40 + 56 + 24, "The tier branching lives here once, not in every screen and import job.",
           "dg-muted", "start", size=12)
    d.save(OUT + "w10a-patterns-creational.svg")


# ------------------------------------------------------------------ structural ---
def structural():
    """Draw two sketches: Adapter (wrap a vendor SDK behind our own interface) and Facade (one front door to many classes)."""
    d = Diagram(720, 470, title="Adapter and Facade for Pulse Fitness",
                desc="Two UML structure sketches. Adapter: BillingService depends on a PaymentPort interface with a "
                     "charge operation. PaymentGatewayAdapter realizes PaymentPort and holds a GatewaySdk, translating "
                     "charge into the vendor's createCharge with cents and a token. Facade: MemberApp and "
                     "FrontDeskConsole depend only on BookingFacade, which depends on Membership, ClassSession, "
                     "Booking and NotificationGateway.")
    d.text(10, 18, "Adapter", weight=700, anchor="start", size=15)
    d.text(10, 36, "Make an interface you do not control look like the one you want", "dg-muted", "start")
    bs = plain(d, 10, 70, 130, 38, "BillingService")
    port = uml(d, 190, 50, 260, "PaymentPort", None, ["+ charge(m : Member, amt : Money)"], stereotype="interface")
    ad = uml(d, 190, 160, 260, "PaymentGatewayAdapter", None, ["+ charge(m : Member, amt : Money)"])
    sdk = uml(d, 498, 160, 214, "GatewaySdk", None, ["+ createCharge(cents, token)"])
    d.arrow(bs, port, kind="directed")
    d.arrow(ad, port, kind="realization")
    d.arrow(ad, sdk, kind="directed")
    d.text(10, 150, "Vendor types stay", "dg-muted", "start", size=12)
    d.text(10, 166, "behind the adapter.", "dg-muted", "start", size=12)
    d.text(498, 232, "The adaptee: the vendor's own", "dg-muted", "start", size=12)
    d.text(498, 248, "cents and card-token types.", "dg-muted", "start", size=12)
    # Facade: clients talk to one simple class instead of many collaborators.
    # --- Facade
    oy = 270
    d.line(10, oy - 10, 710, oy - 10, "dg-dash")
    d.text(10, oy + 12, "Facade", weight=700, anchor="start", size=15)
    d.text(10, oy + 30, "One simple front door onto a group of collaborating classes", "dg-muted", "start")
    ma = plain(d, 10, oy + 56, 140, 36, "MemberApp")
    fd = plain(d, 10, oy + 120, 140, 36, "FrontDeskConsole", size=13)
    fa = uml(d, 215, oy + 56, 230, "BookingFacade", None,
             ["+ bookClass(m, s)", "+ cancelBooking(b)", "+ checkIn(b)"])
    subs = []
    for i, nm in enumerate(["Membership", "ClassSession", "Booking", "NotificationGateway"]):
        subs.append(plain(d, 520, oy + 40 + i * 42, 192, 32, nm, size=13))
    d.arrow(ma, fa, kind="directed")
    d.arrow(fd, fa, kind="directed")
    for sh in subs:
        # Each arrow leaves the facade, runs to a shared x (482), then straight across to its class.
        d.arrow(fa, sh, kind="dependency", via=[(482, sh["cy"])])
    d.save(OUT + "w10a-patterns-structural.svg")


# ------------------------------------------------------------------ behavioral ---
def behavioral():
    """Draw two sketches: Strategy (swappable algorithms) and Observer (a subject notifying listeners)."""
    d = Diagram(760, 520, title="Strategy and Observer for Pulse Fitness",
                desc="Two UML structure sketches. Strategy: a Notifier holds one NotificationStrategy; "
                     "EmailNotification, SmsNotification and PushNotification each realize the interface and implement "
                     "send. Observer: Booking keeps a list of zero or more BookingObserver objects and calls onChange "
                     "on each when its status changes; MemberNotifier, RosterView and FillRateCounter realize the "
                     "BookingObserver interface.")
    d.text(10, 18, "Strategy", weight=700, anchor="start", size=15)
    d.text(10, 36, "Swap one algorithm for another behind a shared interface", "dg-muted", "start")
    no = uml(d, 10, 56, 316, "Notifier", ["- channel : NotificationStrategy"],
             ["+ notifyMember(m : Member, text : String)"])
    st = uml(d, 410, 50, 330, "NotificationStrategy", None, ["+ send(m : Member, text : String)"], stereotype="interface")
    d.arrow(no, st, kind="directed", label="channel", label_dy=-8)
    for i, nm in enumerate(["EmailNotification", "SmsNotification", "PushNotification"]):
        b = plain(d, 392 + i * 122, 172, 118, 34, nm, size=12)
        d.arrow(b, st, kind="realization")
    d.text(10, 196, "The caller holds the interface,", "dg-muted", "start", size=12)
    d.text(10, 212, "never a concrete channel.", "dg-muted", "start", size=12)
    # Observer: the subject keeps a list of listeners and calls each one when it changes.
    # --- Observer
    oy = 262
    d.line(10, oy - 10, 750, oy - 10, "dg-dash")
    d.text(10, oy + 12, "Observer", weight=700, anchor="start", size=15)
    d.text(10, oy + 30, "A subject announces changes without knowing who is listening", "dg-muted", "start")
    bk = uml(d, 10, oy + 44, 280, "Booking",
             ["- status : BookingStatus", "- observers : List"],
             ["+ attach(o : BookingObserver)", "+ detach(o : BookingObserver)", "+ confirm() : void",
              "- notifyObservers() : void"])
    ob = uml(d, 420, oy + 38, 320, "BookingObserver", None, ["+ onChange(e : BookingChanged)"], stereotype="interface")
    d.arrow(bk, ob, kind="directed", label="observers", label_dy=-10)
    d.text(414, oy + 52, "0..*", "dg-muted", "end", size=12)
    for i, nm in enumerate(["MemberNotifier", "RosterView", "FillRateCounter"]):
        b = plain(d, 400 + i * 118, oy + 158, 114, 34, nm, size=12)
        d.arrow(b, ob, kind="realization")
    d.text(10, oy + 232, "BookingChanged carries the booking, the old status and the new status.", "dg-muted", "start", size=12)
    d.save(OUT + "w10a-patterns-behavioral.svg")


# Running this file directly regenerates every diagram it defines.
if __name__ == "__main__":
    class_specified()
    contract()
    creational()
    structural()
    behavioral()
    print("ok")
