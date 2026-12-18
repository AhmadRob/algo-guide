"""Small static drawings for Algo.guide.

Used in two places:
  * glossary hover cards ("fig" key in src/gloss_tips.json), drawn small;
  * page figures, with <gfig k="name" cap="caption"/> in a page source.
Every drawing is plain SVG with the same classes as the other figures
(.dg .tn / .te / .lab-*), so it follows the light and dark themes.
"""
import math

R = 13  # node radius


def _f(v):
    return f"{v:.1f}".rstrip("0").rstrip(".")


def N(x, y, lb="", cls="", r=R):
    return (f'<g class="tn {cls}"><circle cx="{_f(x)}" cy="{_f(y)}" r="{r}"/>'
            f'<text x="{_f(x)}" y="{_f(y)}" dominant-baseline="central" text-anchor="middle">{lb}</text></g>')


def E(p, q, cls="te", r=R, arrow=False, bend=0):
    (x1, y1), (x2, y2) = p, q
    dx, dy = x2 - x1, y2 - y1
    L = math.hypot(dx, dy) or 1
    ux, uy = dx / L, dy / L
    a = (x1 + ux * r, y1 + uy * r)
    b = (x2 - ux * (r + (3 if arrow else 0)), y2 - uy * (r + (3 if arrow else 0)))
    mk = ' marker-end="url(#gfa)"' if arrow else ""
    if bend:
        mx, my = (a[0] + b[0]) / 2 - uy * bend, (a[1] + b[1]) / 2 + ux * bend
        return f'<path class="{cls}" d="M{_f(a[0])} {_f(a[1])} Q{_f(mx)} {_f(my)} {_f(b[0])} {_f(b[1])}"{mk}/>'
    return f'<line class="{cls}" x1="{_f(a[0])}" y1="{_f(a[1])}" x2="{_f(b[0])}" y2="{_f(b[1])}"{mk}/>'


def T(x, y, t, cls="lab-cap", anchor="middle", size=None):
    st = f' style="font-size:{size}px"' if size else ""
    return f'<text class="{cls}" x="{_f(x)}" y="{_f(y)}" dominant-baseline="central" text-anchor="{anchor}"{st}>{t}</text>'


ARROW = ('<defs><marker id="gfa" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto">'
         '<path class="arrow-fill" d="M0,0L10,5L0,10z"/></marker></defs>')


def svg(w, h, inner, label, cls=""):
    return (f'<svg class="dg {cls}" viewBox="0 0 {w} {h}" role="img" aria-label="{label}">{inner}</svg>')


def graph(P, edges, cls_n=None, lbl=None, r=R):
    """P: {id: (x, y)}; edges: [(u, v, cls)]; cls_n: {id: cls}; lbl: {id: text}."""
    cls_n, lbl = cls_n or {}, lbl or {}
    s = "".join(E(P[u], P[v], c or "te", r) for u, v, c in edges)
    s += "".join(N(*P[k], lbl.get(k, k), cls_n.get(k, ""), r) for k in P)
    return s


# ---------------------------------------------------------------- hover drawings
def bipartite():
    P = {"1": (40, 26), "2": (110, 26), "3": (180, 26), "a": (70, 92), "b": (150, 92)}
    ed = [("1", "a", "te on"), ("1", "b", "te on"), ("2", "a", "te on"), ("3", "b", "te on"), ("3", "a", "te on")]
    c = {k: "h-blue" for k in "123"} | {k: "h-amber" for k in "ab"}
    s = graph(P, ed, c) + T(212, 26, "X", "lab-h h-blue", "start") + T(212, 92, "Y", "lab-h h-amber", "start")
    return svg(230, 118, s, "Bipartite graph: X on top, Y below, every edge goes from X to Y")


def planar():
    # K4 drawn with no crossing next to a crossing drawing of the same graph
    A = {"a": (52, 14), "b": (14, 100), "c": (90, 100), "d": (52, 68)}
    ed = [(u, v, "te on") for u, v in ["ab", "ac", "bc", "ad", "bd", "cd"]]
    s = graph(A, ed, {k: "h-green" for k in A}, {k: "" for k in A}, 9)
    B = {"a": (140, 18), "b": (210, 18), "c": (140, 92), "d": (210, 92)}
    ed2 = [(u, v, "te") for u, v in ["ab", "ac", "bd", "cd", "ad", "bc"]]
    s += graph(B, ed2, {}, {k: "" for k in B}, 9)
    s += f'<circle cx="175" cy="55" r="6" class="te h-rose" style="stroke-width:2"/>'
    s += T(52, 122, "no crossing", "lab-h h-green", size=10) + T(175, 122, "same graph, crossed", "lab-cap", size=10)
    return svg(230, 132, s, "The same graph drawn twice: once with no crossing edges (planar), once with a crossing")


def complete():
    P = {f"{i}": (60 + 42 * math.cos(math.pi / 2 + i * 2 * math.pi / 5), 56 - 42 * math.sin(math.pi / 2 + i * 2 * math.pi / 5)) for i in range(5)}
    ed = [(str(i), str(j), "te on") for i in range(5) for j in range(i + 1, 5)]
    s = graph(P, ed, {k: "h-blue" for k in P}, {k: "" for k in P}, 8)
    s += T(150, 44, "K₅: 5 vertices,", "lab-cap", "start", 10) + T(150, 62, "every pair joined:", "lab-cap", "start", 10) + T(150, 80, "5·4/2 = 10 edges", "lab-h h-blue", "start", 10)
    return svg(240, 112, s, "Complete graph K5: every pair of the 5 vertices has an edge")


def clique():
    P = {"a": (30, 30), "b": (100, 30), "c": (30, 96), "d": (100, 96), "e": (180, 63)}
    ed = [(u, v, "te on h-blue") for u, v in ["ab", "ac", "ad", "bc", "bd", "cd"]] + [("b", "e", "te"), ("d", "e", "te")]
    s = graph(P, ed, {k: "h-blue" for k in "abcd"})
    s += T(208, 40, "{a, b, c, d}", "lab-h h-blue", "start", 10) + T(208, 58, "all joined:", "lab-cap", "start", 10) + T(208, 76, "a 4-clique", "lab-cap", "start", 10)
    return svg(270, 124, s, "A clique of size 4: a, b, c and d are all joined to each other")


def _small_graph(chosen, cls, cap1, cap2, label, edge_cls=None):
    P = {"a": (30, 30), "b": (100, 30), "c": (170, 30), "d": (65, 96), "e": (135, 96)}
    ed = [("a", "b"), ("b", "c"), ("a", "d"), ("b", "d"), ("b", "e"), ("c", "e")]
    edges = [(u, v, (edge_cls(u, v) if edge_cls else "te")) for u, v in ed]
    s = graph(P, edges, {k: cls for k in chosen})
    s += T(210, 50, cap1, "lab-h " + cls.split()[-1], "start", 10) + T(210, 70, cap2, "lab-cap", "start", 10)
    return svg(300, 124, s, label)


def vertex_cover():
    return _small_graph("be", "solid h-blue", "C = {b, e}", "touches all 6 edges",
                        "Vertex cover: b and e together touch every edge",
                        lambda u, v: "te on h-blue")


def independent_set():
    return _small_graph("acd", "solid h-green", "S = {a, c, d}", "no edge inside S",
                        "Independent set: no two of a, c and d are joined")


def coloring():
    P = {"a": (30, 30), "b": (100, 30), "c": (170, 30), "d": (65, 96), "e": (135, 96)}
    ed = [("a", "b"), ("b", "c"), ("a", "d"), ("b", "d"), ("b", "e"), ("c", "e")]
    col = {"a": "solid h-blue", "b": "solid h-amber", "c": "solid h-blue", "d": "solid h-green", "e": "solid h-green"}
    s = graph(P, [(u, v, "te") for u, v in ed], col)
    s += T(210, 50, "3 colors", "lab-h h-amber", "start", 10) + T(210, 70, "no edge joins", "lab-cap", "start", 10) + T(210, 88, "two of the same", "lab-cap", "start", 10)
    return svg(300, 124, s, "A proper 3-coloring: every edge joins two different colors")


def matching():
    P = {"1": (30, 26), "2": (95, 26), "3": (160, 26), "a": (30, 94), "b": (95, 94), "c": (160, 94)}
    ed = [("1", "a", "te thick h-blue"), ("1", "b", "te"), ("2", "b", "te thick h-blue"), ("2", "c", "te"), ("3", "c", "te")]
    s = graph(P, ed, {"1": "h-blue", "2": "h-blue", "a": "h-blue", "b": "h-blue"})
    s += T(196, 48, "M = {1a, 2b}", "lab-h h-blue", "start", 10) + T(196, 66, "no shared vertex", "lab-cap", "start", 10) + T(196, 84, "3 and c are free", "lab-cap", "start", 10)
    return svg(300, 120, s, "A matching of size 2; vertices 3 and c are free")


def perfect_matching():
    P = {"1": (30, 26), "2": (95, 26), "3": (160, 26), "a": (30, 94), "b": (95, 94), "c": (160, 94)}
    ed = [("1", "a", "te thick h-blue"), ("1", "b", "te"), ("2", "b", "te thick h-blue"), ("2", "c", "te"), ("3", "c", "te thick h-blue")]
    s = graph(P, ed, {k: "h-blue" for k in P})
    s += T(196, 48, "M = {1a, 2b, 3c}", "lab-h h-blue", "start", 11) + T(196, 68, "every vertex is", "lab-cap", "start", 10) + T(196, 84, "matched once", "lab-cap", "start", 10)
    return svg(310, 120, s, "A perfect matching: every vertex is matched")


def alternating():
    xs = [20, 70, 120, 170, 220]
    P = {str(i): (x, 40) for i, x in enumerate(xs)}
    ed = [("0", "1", "te dash"), ("1", "2", "te thick h-blue"), ("2", "3", "te dash"), ("3", "4", "te thick h-blue")]
    s = graph(P, ed, {"1": "h-blue", "2": "h-blue", "3": "h-blue", "4": "h-blue"}, {k: "" for k in P}, 9)
    s += T(120, 74, "dashed, thick, dashed, thick…", "lab-cap", size=10)
    return svg(240, 90, s, "An alternating path: dashed unmatched edges and thick matched edges take turns")


def aug_path_m():
    xs = [20, 70, 120, 170]
    P = {str(i): (x, 34) for i, x in enumerate(xs)}
    ed = [("0", "1", "te dash h-rose"), ("1", "2", "te thick h-blue"), ("2", "3", "te dash h-rose")]
    s = graph(P, ed, {"0": "h-rose", "1": "h-blue", "2": "h-blue", "3": "h-rose"}, {"0": "free", "3": "free", "1": "", "2": ""}, 11)
    s = s.replace(">free<", ' style="font-size:7px">free<')
    s += T(205, 26, "flip it:", "lab-cap", "start", 10) + T(205, 44, "1 edge → 2", "lab-h h-blue", "start", 10)
    s += T(95, 70, "both ends free, odd length", "lab-cap", size=10)
    return svg(270, 84, s, "Augmenting path: free, matched edge, free. Flipping it gives one more matched edge")


def hamiltonian():
    P = {f"{i}": (62 + 46 * math.cos(-math.pi / 2 + i * 2 * math.pi / 5), 58 + 46 * math.sin(-math.pi / 2 + i * 2 * math.pi / 5)) for i in range(5)}
    cyc = [("0", "2"), ("2", "4"), ("4", "1"), ("1", "3"), ("3", "0")]
    ed = [(u, v, "te thick h-rose") for u, v in cyc] + [("0", "1", "te"), ("2", "3", "te")]
    s = graph(P, ed, {k: "h-rose" for k in P}, {"0": "a", "1": "b", "2": "c", "3": "d", "4": "e"}, 11)
    s += T(130, 46, "a → c → e → b → d → a", "lab-h h-rose", "start", 10) + T(130, 64, "every vertex once", "lab-cap", "start", 10)
    return svg(270, 116, s, "A Hamiltonian cycle visits every vertex exactly once")


def euler():
    P = {"a": (30, 30), "b": (100, 30), "c": (100, 96), "d": (30, 96)}
    ed = [("a", "b", "te thick h-green"), ("b", "c", "te thick h-green"), ("c", "d", "te thick h-green"), ("d", "a", "te thick h-green")]
    s = graph(P, ed, {}, None)
    s += T(130, 44, "a → b → c → d → a", "lab-h h-green", "start", 10) + T(130, 62, "every edge once;", "lab-cap", "start", 10) + T(130, 80, "all degrees even", "lab-cap", "start", 10)
    return svg(260, 124, s, "An Euler cycle uses every edge exactly once")


def triangle():
    a, b, c = (20, 96), (190, 96), (70, 16)
    s = (f'<path class="te on h-blue" d="M{a[0]} {a[1]}L{b[0]} {b[1]}" style="stroke-width:3"/>'
         f'<path class="te dash" d="M{a[0]} {a[1]}L{c[0]} {c[1]}L{b[0]} {b[1]}"/>')
    s += N(*a, "u", "solid h-blue", 9) + N(*b, "v", "solid h-blue", 9) + N(*c, "w", "", 9)
    s += T(105, 112, "direct: 5", "lab-h h-blue", size=10) + T(30, 50, "3", "lab-cap", size=10) + T(142, 50, "4", "lab-cap", size=10)
    s += T(215, 50, "5 ≤ 3 + 4", "lab-h h-blue", "start", 11) + T(215, 68, "no detour is", "lab-cap", "start", 10) + T(215, 84, "shorter", "lab-cap", "start", 10)
    return svg(300, 124, s, "Triangle inequality: the direct side u to v is never longer than going through w")


def euclid():
    # grid with two points and the straight-line distance
    g = "".join(f'<line class="te" x1="{14 + 22 * i}" y1="10" x2="{14 + 22 * i}" y2="108" style="stroke-width:.6;opacity:.45"/>' for i in range(6))
    g += "".join(f'<line class="te" x1="14" y1="{20 + 22 * j}" x2="124" y2="{20 + 22 * j}" style="stroke-width:.6;opacity:.45"/>' for j in range(5))
    p, q = (14 + 22 * 1, 20 + 22 * 4), (14 + 22 * 4, 20 + 22 * 0)
    s = g + f'<path class="te dash" d="M{p[0]} {p[1]}H{q[0]}V{q[1]}"/>' + f'<line class="te on h-blue" x1="{p[0]}" y1="{p[1]}" x2="{q[0]}" y2="{q[1]}" style="stroke-width:3"/>'
    s += N(*p, "", "solid h-blue", 5) + N(*q, "", "solid h-blue", 5)
    s += T(p[0] + 33, p[1] + 10, "3", "lab-cap", size=10) + T(q[0] + 9, 64, "4", "lab-cap", "start", size=10)
    s += T(146, 36, "straight line", "lab-h h-blue", "start", 10) + T(146, 54, "√(3² + 4²) = 5", "lab-cap", "start", 10) + T(146, 76, "like a ruler", "lab-cap", "start", 10)
    return svg(260, 116, s, "Euclidean distance: the straight-line length between two points, here 5")


def prime():
    # 7 dots only fit in one row; 6 dots make a 2 × 3 rectangle
    s = "".join(f'<circle cx="{16 + 17 * i}" cy="22" r="6" class="area h-green" style="fill-opacity:.9"/>' for i in range(7))
    s += T(140, 22, "7: one row only", "lab-h h-green", "start", 10)
    s += "".join(f'<circle cx="{16 + 17 * i}" cy="{60 + 17 * j}" r="6" class="area h-amber" style="fill-opacity:.9"/>' for i in range(3) for j in range(2))
    s += T(140, 68, "6 = 2 × 3: a box", "lab-h h-amber", "start", 10)
    return svg(270, 100, s, "7 dots fit only in one row (prime); 6 dots make a 2 by 3 rectangle (composite)")


def composite():
    s = "".join(f'<circle cx="{16 + 17 * i}" cy="{16 + 17 * j}" r="6" class="area h-amber" style="fill-opacity:.9"/>' for i in range(4) for j in range(3))
    s += T(96, 32, "12 = 3 × 4", "lab-h h-amber", "start", 11) + T(96, 52, "dots form a box,", "lab-cap", "start", 10) + T(96, 68, "so 12 is composite", "lab-cap", "start", 10)
    return svg(240, 84, s, "12 dots arranged as a 3 by 4 rectangle: 12 is composite")


def tree():
    P = {"r": (100, 16), "a": (55, 56), "b": (145, 56), "c": (25, 96), "d": (85, 96), "e": (145, 96)}
    ed = [("r", "a", "te on"), ("r", "b", "te on"), ("a", "c", "te on"), ("a", "d", "te on"), ("b", "e", "te on")]
    s = graph(P, ed, {"c": "h-green", "d": "h-green", "e": "h-green"}, {k: "" for k in P}, 10)
    s += T(185, 40, "connected,", "lab-cap", "start", 10) + T(185, 58, "no cycle", "lab-cap", "start", 10) + T(185, 82, "leaves", "lab-h h-green", "start", 10)
    return svg(260, 112, s, "A tree: connected with no cycle; the green nodes at the bottom are leaves")


def leaf():
    return tree().replace('aria-label="A tree', 'aria-label="Leaves: the nodes with no children. A tree')


def spanning():
    P = {"a": (30, 30), "b": (110, 30), "c": (190, 30), "d": (70, 96), "e": (150, 96)}
    t = {("a", "b"), ("b", "c"), ("b", "d"), ("c", "e")}
    ed = [("a", "b"), ("b", "c"), ("a", "d"), ("b", "d"), ("b", "e"), ("c", "e"), ("d", "e")]
    s = graph(P, [(u, v, "te thick h-green" if (u, v) in t else "te dash") for u, v in ed], {k: "h-green" for k in P})
    s += T(222, 50, "thick edges:", "lab-h h-green", "start", 10) + T(222, 68, "a tree that", "lab-cap", "start", 10) + T(222, 84, "reaches all 5", "lab-cap", "start", 10)
    return svg(310, 124, s, "A spanning tree: the thick edges join all vertices with no cycle")


def mst():
    P = {"a": (30, 30), "b": (120, 30), "c": (75, 100), "d": (175, 100)}
    ed = [("a", "b", 4, False), ("a", "c", 1, True), ("b", "c", 2, True), ("b", "d", 5, False), ("c", "d", 3, True)]
    s = "".join(E(P[u], P[v], "te thick h-green" if on else "te dash", 11) for u, v, w, on in ed)
    s += "".join(T((P[u][0] + P[v][0]) / 2 + 8, (P[u][1] + P[v][1]) / 2 - 6, str(w), "lab-h h-green" if on else "lab-cap", size=10) for u, v, w, on in ed)
    s += "".join(N(*P[k], k, "h-green", 11) for k in P)
    s += T(205, 44, "1 + 2 + 3 = 6", "lab-h h-green", "start", 10) + T(205, 62, "the lightest tree", "lab-cap", "start", 10) + T(205, 78, "joining all 4", "lab-cap", "start", 10)
    return svg(300, 120, s, "Minimum spanning tree: edges 1, 2 and 3 join all vertices with total weight 6")


def cut():
    P = {"s": (24, 60), "a": (92, 24), "c": (92, 96), "b": (176, 24), "t": (240, 60)}
    ed = [("s", "a"), ("s", "c"), ("a", "b"), ("c", "b"), ("b", "t"), ("c", "t")]
    s = ARROW + "".join(E(P[u], P[v], "te on" if (u, v) in {("a", "b"), ("c", "b"), ("c", "t")} else "te", 12, True) for u, v in ed)
    s += '<path class="te dash h-rose" d="M136 4 C 118 50, 150 80, 128 116" style="stroke-width:2.4"/>'
    s += "".join(N(*P[k], k, "h-blue" if k in "sac" else "h-amber", 12) for k in P)
    s += T(60, 122, "S", "lab-h h-blue") + T(210, 122, "T", "lab-h h-amber")
    return svg(264, 132, s, "A cut: a line that puts s on one side S and t on the other side T")


def directed():
    P = {"a": (24, 60), "b": (96, 20), "c": (96, 100), "d": (168, 60)}
    ed = [("a", "b"), ("a", "c"), ("b", "d"), ("c", "b"), ("d", "c")]
    s = ARROW + "".join(E(P[u], P[v], "te on", 12, True) for u, v in ed) + "".join(N(*P[k], k, "", 12) for k in P)
    s += T(196, 50, "each edge has", "lab-cap", "start", 10) + T(196, 68, "a direction", "lab-cap", "start", 10)
    return svg(280, 120, s, "A directed graph: every edge is an arrow")


def infimum():
    s = '<line class="te on" x1="14" y1="40" x2="226" y2="40"/>'
    s += '<line class="te thick h-blue" x1="78" y1="40" x2="226" y2="40"/>'
    s += "".join(f'<line class="te on" x1="{x}" y1="34" x2="{x}" y2="46"/>' + T(x, 60, str(v), "lab-cap", size=10) for x, v in [(14, 0), (72, 1), (130, 2), (188, 3)])
    s += '<circle cx="72" cy="40" r="6" class="tn" style="fill:var(--d-node);stroke:var(--d-blue);stroke-width:2.2"/>'
    s += T(72, 16, "inf = 1, but 1 ∉ set", "lab-h h-blue", size=10)
    return svg(240, 72, s, "The set of numbers greater than 1: it has no smallest member, yet its infimum is 1")


TIPS = {k: v for k, v in globals().items() if callable(v) and k not in {"N", "E", "T", "svg", "graph", "_f", "_small_graph"}}

PAGE = {}  # page figures, filled in below


def _curve(fn, x0, x1, X, Y, steps=60):
    pts = [(X(x0 + (x1 - x0) * i / steps), Y(fn(x0 + (x1 - x0) * i / steps))) for i in range(steps + 1)]
    return "M" + " L".join(f"{_f(a)} {_f(b)}" for a, b in pts)


def theta():
    W, H, L, B = 600, 250, 46, 214
    X = lambda x: L + x * 44
    Y = lambda y: B - y * 1.0
    g = lambda x: x * x
    f = lambda x: 1.6 * x * x + 6 * math.sin(x * 1.1) ** 2 + 22 * math.exp(-x)
    s = ARROW + f'<line class="te on" x1="{L}" y1="{B}" x2="{L + 10.6 * 44}" y2="{B}" marker-end="url(#gfa)"/><line class="te on" x1="{L}" y1="{B}" x2="{L}" y2="10" marker-end="url(#gfa)"/>'
    s += T(L + 10.6 * 44, B + 16, "n", "lab-cap", "end") + T(L - 10, 14, "time", "lab-cap", "end")
    n0 = 2.3
    s += f'<line class="te dash" x1="{_f(X(n0))}" y1="{B}" x2="{_f(X(n0))}" y2="22"/>' + T(X(n0), B + 16, "n₀", "lab-h h-rose")
    s += f'<path class="te thick h-amber" d="{_curve(lambda x: 2.6 * g(x), 0, 7.6, X, Y)}"/>'
    s += f'<path class="te thick h-blue" d="{_curve(f, 0, 9.0, X, Y)}"/>'
    s += f'<path class="te thick h-green" d="{_curve(lambda x: 1.0 * g(x), 0, 10.4, X, Y)}"/>'
    s += T(X(7.6) + 6, Y(2.6 * g(7.6)) + 4, "c₂·g(n)", "lab-h h-amber", "start")
    s += T(X(9.0) + 6, Y(f(9.0)) + 4, "f(n)", "lab-h h-blue", "start")
    s += T(X(10.4) + 6, Y(1.0 * g(10.4)) + 4, "c₁·g(n)", "lab-h h-green", "start")
    s += T(X(1.3), 40, "before n₀:", "lab-cap", size=10) + T(X(1.3), 55, "any shape", "lab-cap", size=10)
    return svg(W, H, s, "f(n) squeezed between c1 g(n) and c2 g(n) for every n beyond n0")


PAGE.update(theta=theta)


def cell(x, y, w, h, txt="", cls="h-blue", fill=.14):
    return (f'<rect class="area {cls}" x="{_f(x)}" y="{_f(y)}" width="{_f(w)}" height="{_f(h)}" rx="3" style="fill-opacity:{fill}"/>'
            + (T(x + w / 2, y + h / 2, txt, "lab-big", size=11) if txt != "" else ""))


def doubling():
    s, y = "", 14
    for k, size in enumerate([1, 2, 4, 8]):
        for i in range(size):
            s += cell(96 + i * 30, y, 26, 24, str(i + 1), "h-blue" if i < size // 2 or size == 1 else "h-amber", .14 if i < size // 2 or size == 1 else .3)
        s += T(84, y + 12, f"size {size}", "lab-cap", "end")
        s += T(96 + size * 30 + 8, y + 12, f"{size} writes" if size > 1 else "1 write", "lab-h h-blue", "start", 11)
        y += 36
    s += cell(96, y - 4, 14, 14, "", "h-blue") + T(116, y + 3, "copied from the old array", "lab-cap", "start", 10)
    s += cell(290, y - 4, 14, 14, "", "h-amber", .3) + T(310, y + 3, "new element", "lab-cap", "start", 10)
    return svg(470, y + 20, s, "Doubling array: sizes 1, 2, 4 and 8, each filled once")


def rectree():
    W, s = 630, ""
    levels = [(1, "n"), (2, "n/2"), (4, "n/4"), (8, "n/8")]
    y = 20
    for d, (k, lb) in enumerate(levels):
        w = (W - 200) / k
        for i in range(k):
            x = 44 + i * w
            s += cell(x + 3, y, w - 6, 26, lb, "h-blue", .12 + .05 * d)
            if d < 3:
                for j in (0, 1):
                    cx = x + w / 4 + j * w / 2
                    s += f'<line class="te" x1="{_f(x + w / 2)}" y1="{y + 26}" x2="{_f(cx)}" y2="{y + 44}"/>'
        s += T(W - 120, y + 13, f"{k} × {lb} = n", "lab-h h-blue", "start", 11)
        y += 44
    s += T((W - 200) / 2 + 44, y + 4, "⋮", "lab-big") + cell(44 + 3, y + 18, W - 206, 22, "n leaves of size 1", "h-green", .18)
    s += T(W - 120, y + 29, "n·T(1)", "lab-h h-green", "start", 11)
    s += f'<path class="te h-rose" d="M38 20 h-6 V{y + 40} h6" style="stroke-width:2"/>'
    s += T(16, (y + 60) / 2, "log n levels", "lab-h h-rose", "middle", 11).replace("dominant-baseline", f'transform="rotate(-90 16 {(y + 60) / 2})" dominant-baseline')
    return svg(W, y + 52, s, "Recursion tree of merge sort: each level costs n, log n levels")


PAGE.update(doubling=doubling, rectree=rectree)


def split():
    vals = [5, 3, 1, 4, 8, 9, 7, 2, 6]
    zone = ["h-rose", "h-green", "h-green", "h-green", "h-amber", "h-amber", "h-amber", "", ""]
    s, x0, w = ARROW, 40, 44
    for k, (v, z) in enumerate(zip(vals, zone)):
        s += cell(x0 + k * w, 40, w - 4, 34, str(v), z or "h-violet", .25 if z else .04)
    def ptr(k, lb, cls):
        x = x0 + k * w + (w - 4) / 2
        return f'<line class="te on" x1="{x}" y1="104" x2="{x}" y2="80" marker-end="url(#gfa)"/>' + T(x, 116, lb, "lab-h " + cls)
    s += ptr(3, "i", "h-green") + ptr(6, "j", "h-amber")
    br = lambda a, b, lb, cls: (f'<path class="te {cls}" d="M{x0 + a * w} 32 v-6 H{x0 + b * w - 4} v6" style="stroke-width:2"/>'
                                + T((x0 + a * w + x0 + b * w - 4) / 2, 14, lb, "lab-h " + cls))
    s += br(0, 1, "pivot x", "h-rose") + br(1, 4, "≤ x", "h-green") + br(4, 7, "&gt; x", "h-amber") + br(7, 9, "not seen yet", "h-violet")
    return svg(x0 * 2 + 9 * w, 128, s, "Split: pivot, then elements at most x, then elements larger than x, then the unscanned part")


def heaparr():
    H = [17, 10, 15, 6, 9, 8, 12]
    pos = {1: (150, 24), 2: (80, 74), 3: (220, 74), 4: (44, 124), 5: (116, 124), 6: (184, 124), 7: (256, 124)}
    s = "".join(E(pos[j // 2], pos[j], "te on h-blue" if j in (4, 5) else "te", 15) for j in range(2, 8))
    s += "".join(N(*pos[j], str(H[j - 1]), "h-blue" if j in (2, 4, 5) else "", 15) for j in pos)
    s += "".join(T(pos[j][0] + 19, pos[j][1] - 14, str(j), "lab-cap", "start", 9) for j in pos)
    x0 = 320
    for j in range(1, 8):
        s += cell(x0 + (j - 1) * 38, 60, 34, 32, str(H[j - 1]), "h-blue" if j in (2, 4, 5) else "h-violet", .25 if j in (2, 4, 5) else .05)
        s += T(x0 + (j - 1) * 38 + 17, 104, str(j), "lab-cap", size=10)
    s += f'<path class="te h-blue" d="M{x0 + 38 + 17} 56 C {x0 + 38 + 17} 30, {x0 + 3 * 38 + 17} 30, {x0 + 3 * 38 + 17} 56" style="stroke-width:1.8"/>'
    s += f'<path class="te h-blue" d="M{x0 + 38 + 17} 56 C {x0 + 38 + 17} 18, {x0 + 4 * 38 + 17} 18, {x0 + 4 * 38 + 17} 56" style="stroke-width:1.8"/>'
    s += T(x0 + 130, 128, "children of j: 2j and 2j + 1", "lab-h h-blue", size=11)
    return svg(x0 + 7 * 38 + 10, 150, s, "A heap drawn as a tree and stored in an array")


PAGE.update(split=split, heaparr=heaparr)


def box(x, y, w, h, lines, cls="h-blue", fill=.12):
    s = f'<rect class="area {cls}" x="{_f(x)}" y="{_f(y)}" width="{_f(w)}" height="{_f(h)}" rx="8" style="fill-opacity:{fill}"/>'
    n = len(lines)
    for i, ln in enumerate(lines):
        s += T(x + w / 2, y + h / 2 + (i - (n - 1) / 2) * 16, ln, "lab-big" if i == 0 else "lab-cap", size=12 if i == 0 else 10)
    return s


def arrow(x1, y1, x2, y2, lb="", cls="te on"):
    s = f'<line class="{cls}" x1="{_f(x1)}" y1="{_f(y1)}" x2="{_f(x2)}" y2="{_f(y2)}" marker-end="url(#gfa)" style="stroke-width:2"/>'
    if lb: s += T((x1 + x2) / 2, min(y1, y2) - 10, lb, "lab-cap", size=10)
    return s


def reduce():
    s = ARROW
    s += box(10, 30, 110, 56, ["instance of A", "x"], "h-blue")
    s += arrow(124, 58, 178, 58)
    s += box(182, 22, 128, 72, ["convert", "polynomial", "time"], "h-amber")
    s += arrow(314, 58, 368, 58)
    s += box(372, 30, 110, 56, ["instance of B", "f(x)"], "h-green")
    s += arrow(486, 58, 540, 58)
    s += box(544, 30, 100, 56, ["B solver", "yes / no"], "h-violet")
    s += f'<path class="te on" d="M594 90 V120 H65 V92" marker-end="url(#gfa)" style="stroke-width:2" fill="none"/>'
    s += T(330, 134, "the same answer is the answer for x", "lab-h h-violet", size=11)
    return svg(656, 148, s, "A reduction: convert an instance of A into an instance of B, solve B, use its answer for A")


PAGE.update(reduce=reduce)


def iscover():
    P = {"1": (40, 40), "2": (130, 30), "3": (220, 40), "4": (60, 120), "5": (150, 110), "6": (240, 120)}
    ed = [("1", "2"), ("2", "3"), ("1", "4"), ("2", "5"), ("3", "6"), ("4", "5"), ("5", "6"), ("2", "4")]
    S = {"1", "3", "5"}
    s = graph(P, [(u, v, "te on") for u, v in ed], {k: ("solid h-green" if k in S else "solid h-blue") for k in P}, None, 15)
    s += T(300, 56, "S = {1, 3, 5}", "lab-h h-green", "start", 12) + T(300, 74, "independent", "lab-cap", "start", 10)
    s += T(300, 100, "V − S = {2, 4, 6}", "lab-h h-blue", "start", 12) + T(300, 118, "vertex cover", "lab-cap", "start", 10)
    return svg(430, 150, s, "Independent set S and vertex cover V minus S in the same graph")


def complement():
    P = {"a": (40, 30), "b": (130, 30), "c": (85, 100), "d": (175, 100)}
    allp = [("a", "b"), ("a", "c"), ("b", "c"), ("b", "d"), ("a", "d"), ("c", "d")]
    Eg = {("a", "b"), ("a", "c"), ("b", "c"), ("c", "d")}
    cl = {"a": "solid h-blue", "b": "solid h-blue", "c": "solid h-blue"}
    s = graph(P, [(u, v, "te thick h-blue" if (u, v) in Eg and "d" not in (u, v) else "te on") for u, v in allp if (u, v) in Eg], cl, None, 14)
    s += T(108, 136, "G", "lab-big")
    Q = {k: (x + 260, y) for k, (x, y) in P.items()}
    s += graph(Q, [(u, v, "te on") for u, v in allp if (u, v) not in Eg], cl, None, 14)
    s += T(368, 136, "Ḡ (complement)", "lab-big")
    s += T(230, 64, "→", "lab-big", size=22)
    return svg(470, 150, s, "Graph G with clique a, b, c, and its complement where a, b, c are independent")


PAGE.update(iscover=iscover, complement=complement)


def numline(x0, x1, y, lo, hi, step, X):
    s = f'<line class="te on" x1="{x0}" y1="{y}" x2="{x1}" y2="{y}"/>'
    v = lo
    while v <= hi + 1e-9:
        s += f'<line class="te on" x1="{_f(X(v))}" y1="{y - 4}" x2="{_f(X(v))}" y2="{y + 4}"/>' + T(X(v), y + 16, f"{v:g}", "lab-cap", size=10)
        v += step
    return s


def diffbound():
    X = lambda v: 40 + (v - 18) * 38
    s = ""
    for row, (lim, lb, cls) in enumerate([(28, "difference bound: A ≤ Opt + 8 = 28", "h-green"), (25, "ratio 1.25: A ≤ 1.25 · Opt = 25", "h-blue")]):
        y = 40 + row * 64
        s += numline(X(18), X(31), y, 18, 31, 1, X)
        s += f'<rect class="area {cls}" x="{_f(X(20))}" y="{y - 9}" width="{_f(X(lim) - X(20))}" height="18" rx="4" style="fill-opacity:.25"/>'
        s += T(X(20), y - 22, lb, "lab-h " + cls, "start", 11)
        s += N(X(20), y, "", "solid h-violet", 5) + N(X(lim), y, "", f"solid {cls}", 5)
    s += T(X(20), 140, "Opt = 20", "lab-h h-violet", "middle", 11)
    return svg(X(31) + 30, 152, s, "Allowed answers for Opt 20: up to 28 with difference bound 8, up to 25 with ratio 1.25")


def asym():
    W, H, L, B = 560, 230, 52, 190
    X = lambda o: L + (o - 1) * 24
    Y = lambda r: B - (r - 1) * 58
    s = ARROW + f'<line class="te on" x1="{L}" y1="{B}" x2="{X(21)}" y2="{B}" marker-end="url(#gfa)"/><line class="te on" x1="{L}" y1="{B}" x2="{L}" y2="14" marker-end="url(#gfa)"/>'
    for r in (1, 1.7, 2, 3, 3.7):
        s += T(L - 8, Y(r), f"{r:g}", "lab-cap", "end", 10)
    for o in (1, 5, 10, 15, 20):
        s += T(X(o), B + 15, str(o), "lab-cap", size=10)
    s += T(X(21), B + 15, "Opt", "lab-cap", "start", 10) + T(L + 6, 12, "ratio bound", "lab-cap", "start", 10)
    s += f'<line class="te dash h-green" x1="{L}" y1="{_f(Y(1.7))}" x2="{X(20.5)}" y2="{_f(Y(1.7))}" style="stroke-width:2"/>' + T(X(20.5), Y(1.7) + 14, 'R<tspan baseline-shift="sub" font-size="8">∞</tspan> = 1.7', "lab-h h-green", "end", 11)
    pts = [(o / 4) for o in range(4, 81)]
    s += f'<path class="te thick h-blue" d="{"M" + " L".join(f"{_f(X(o))} {_f(Y(1.7 + 2 / o))}" for o in pts)}"/>'
    s += N(X(1), Y(3.7), "", "solid h-blue", 5) + T(X(1) + 12, Y(3.7), "1.7 + 2/1 = 3.7", "lab-h h-blue", "start", 11)
    s += T(X(8), Y(1.7 + 2 / 8) - 16, "1.7 + 2/Opt", "lab-h h-blue", "start", 11)
    return svg(W, H, s, "The ratio bound 1.7 plus 2 over Opt falls toward 1.7 as Opt grows")


PAGE.update(diffbound=diffbound, asym=asym)


def window():
    X = "1011010011"
    s, x0, w = ARROW, 30, 34
    for k, b in enumerate(X):
        cls = "h-blue" if 2 <= k <= 5 else ("h-rose" if k == 1 else ("h-green" if k == 6 else "h-violet"))
        fill = .25 if cls != "h-violet" else .04
        s += cell(x0 + k * w, 46, w - 4, 30, b, cls, fill)
        s += T(x0 + k * w + 15, 90, str(k + 1), "lab-cap", size=9)
    br = lambda a, b, y, lb, cls: (f'<path class="te {cls}" d="M{x0 + a * w} {y + 8} v-6 H{x0 + b * w - 4} v6" style="stroke-width:2"/>' + T((x0 + a * w + x0 + b * w - 4) / 2, y - 6, lb, "lab-h " + cls, size=11))
    s += br(1, 6, 30, "window X(j)", "h-rose")
    s += f'<path class="te h-green" d="M{x0 + 2 * w} 112 v6 H{x0 + 7 * w - 4} v-6" style="stroke-width:2"/>' + T(x0 + 4.5 * w, 132, "window X(j + 1)", "lab-h h-green", size=11)
    s += T(x0 + 10 * w + 14, 52, "drop x<tspan baseline-shift=\"sub\" font-size=\"8\">j</tspan>", "lab-h h-rose", "start", 11)
    s += T(x0 + 10 * w + 14, 72, "add x<tspan baseline-shift=\"sub\" font-size=\"8\">j+m</tspan>", "lab-h h-green", "start", 11)
    s += T(x0 + 10 * w + 14, 92, "O(1) per step", "lab-cap", "start", 10)
    return svg(x0 + 10 * w + 140, 144, s, "A window of m bits sliding one place right over the text")


def qsel():
    A1, A2, A3 = [3, 1, 4, 2], [5], [9, 7, 8, 6]
    s, x0, w = "", 20, 40
    k = 0
    for grp, cls, lb in [(A1, "h-blue", "A₁ (&lt; 5)"), (A2, "h-rose", "A₂ (= 5)"), (A3, "h-green", "A₃ (&gt; 5)")]:
        start = k
        for v in grp:
            s += cell(x0 + k * w, 40, w - 4, 32, str(v), cls, .25 if cls != "h-green" else .3)
            k += 1
        s += T(x0 + (start + k) * w / 2 - 2, 24, lb, "lab-h " + cls, size=11)
        k += .5
    s += T(x0 + 6.5 * w + 18, 94, "the 6th smallest is in here: 6", "lab-h h-green", size=11)
    return svg(int(x0 * 2 + 10 * w), 108, s, "QuickSelect partition into A1, A2 and A3 around pivot 5")


PAGE.update(window=window, qsel=qsel)


def board(x0, y0, n, queens, sz=34, bad=()):
    s = ""
    for r in range(n):
        for c in range(n):
            dark = (r + c) % 2
            s += f'<rect x="{x0 + c * sz}" y="{y0 + r * sz}" width="{sz}" height="{sz}" class="area h-violet" style="fill-opacity:{.16 if dark else .03};stroke-width:.6"/>'
    for r, c in queens:
        cls = "h-rose" if (r, c) in bad else "h-blue"
        s += N(x0 + (c - .5) * sz, y0 + (r - .5) * sz, "Q", "solid " + cls, sz * .34)
    for i in range(n):
        s += T(x0 + (i + .5) * sz, y0 - 10, str(i + 1), "lab-cap", size=9) + T(x0 - 10, y0 + (i + .5) * sz, str(i + 1), "lab-cap", size=9)
    return s


def qdiag():
    sz = 34
    s = board(30, 30, 4, [(1, 2), (3, 4)], sz, bad={(1, 2), (3, 4)})
    s += f'<line class="te dash h-rose" x1="{30 + 1.5 * sz}" y1="{30 + .5 * sz}" x2="{30 + 3.5 * sz}" y2="{30 + 2.5 * sz}" style="stroke-width:2.4"/>'
    s += T(30 + 2 * sz, 30 + 4 * sz + 18, "clash on a diagonal", "lab-h h-rose", size=11)
    s += board(250, 30, 4, [(1, 2), (2, 4), (3, 1), (4, 3)], sz)
    s += T(250 + 2 * sz, 30 + 4 * sz + 18, "x = (2, 4, 1, 3)", "lab-h h-blue", size=11)
    return svg(420, 204, s, "Two queens clashing on a diagonal, and the 4-queens solution")


PAGE.update(qdiag=qdiag)


def levels():
    P = {"s": (50, 110), "a": (200, 40), "b": (200, 180), "c": (350, 40), "d": (350, 180), "t": (500, 110)}
    ed = [("s", "a", 16, 1), ("s", "b", 13, 1), ("a", "b", 10, 0), ("b", "a", 4, 0), ("a", "c", 12, 1), ("c", "b", 9, 0),
          ("b", "d", 14, 1), ("d", "c", 7, 0), ("c", "t", 20, 1), ("d", "t", 4, 1)]
    s = ARROW
    for x, lv in [(50, 0), (200, 1), (350, 2), (500, 3)]:
        s += f'<rect class="area h-violet" x="{x - 34}" y="10" width="68" height="200" rx="12" style="fill-opacity:.05;stroke-width:1;stroke-dasharray:4 4"/>' + T(x, 228, f"level {lv}", "lab-h h-violet", size=11)
    for u, v, c, keep in ed:
        bend = 18 if (u, v) in {("a", "b"), ("b", "a")} else 0
        s += E(P[u], P[v], "te thick h-blue" if keep else "te dash", 16, True, bend)
        mx, my = (P[u][0] + P[v][0]) / 2, (P[u][1] + P[v][1]) / 2
        off = {("a", "b"): -26, ("b", "a"): 26, ("c", "b"): 14, ("d", "c"): 14}.get((u, v), 0)
        s += T(mx + off, my - (8 if not off else 0), str(c), "lab-h h-blue" if keep else "lab-cap", size=10)
    s += "".join(N(*P[k], k, "h-blue", 16) for k in P)
    return svg(550, 240, s, "Level graph: vertices grouped by distance from s; only forward edges between neighbouring levels are kept")


PAGE.update(levels=levels)


def _grid(ox, M, P_red=(), title=""):
    names = "abcdefghijkl"
    P = {names[r * 4 + c]: (ox + 24 + c * 56, 30 + r * 56) for r in range(3) for c in range(4)}
    ed = [(names[r * 4 + c], names[r * 4 + c + 1]) for r in range(3) for c in range(3)] + [(names[r * 4 + c], names[(r + 1) * 4 + c]) for r in range(2) for c in range(4)]
    red = {frozenset(e) for e in P_red}
    Ms = {frozenset(e) for e in M}
    s = ""
    for u, v in ed:
        k = frozenset((u, v))
        if k in Ms and k in red: cls = "te thick h-rose"
        elif k in Ms: cls = "te thick h-blue"
        elif k in red: cls = "te dash h-rose"
        else: cls = "te"
        s += E(P[u], P[v], cls, 13)
    matched = {x for e in M for x in e}
    s += "".join(N(*P[k], k, "h-blue" if k in matched else "", 13) for k in P)
    s += T(ox + 108, 176, title, "lab-h h-blue", size=11)
    return s


def mflip():
    M = [("b", "c"), ("f", "g"), ("h", "l"), ("i", "j")]
    p = [("a", "b"), ("b", "c"), ("c", "g"), ("g", "f"), ("f", "e")]
    M2 = [("a", "b"), ("c", "g"), ("e", "f"), ("i", "j"), ("h", "l")]
    s = _grid(0, M, p, "M, |M| = 4") + T(250, 86, "⊕ p →", "lab-big", size=14) + _grid(290, M2, (), "M ⊕ p, |M| = 5")
    return svg(520, 192, s, "Flipping an augmenting path on the 3 by 4 grid grows the matching from 4 to 5 edges")


def bflow():
    X = {"x₁": (170, 30), "x₂": (170, 100), "x₃": (170, 170)}
    Y = {"y₁": (330, 30), "y₂": (330, 100), "y₃": (330, 170)}
    S, Tt = (40, 100), (460, 100)
    s = ARROW
    for p in X.values(): s += E(S, p, "te on", 15, True)
    for p in Y.values(): s += E(p, Tt, "te on", 15, True)
    for u, v, on in [("x₁", "y₁", 1), ("x₁", "y₂", 0), ("x₂", "y₁", 0), ("x₂", "y₃", 1), ("x₃", "y₂", 1)]:
        s += E(X[u], Y[v], "te thick h-blue" if on else "te on", 15, True)
    s += N(*S, "s", "solid h-violet", 16) + N(*Tt, "t", "solid h-violet", 16)
    s += "".join(N(*p, k, "h-blue", 15) for k, p in X.items()) + "".join(N(*p, k, "h-amber", 15) for k, p in Y.items())
    s += T(170, 202, "X", "lab-h h-blue") + T(330, 202, "Y", "lab-h h-amber")
    s += T(250, 226, "every capacity = 1; thick edges carry flow 1", "lab-cap", size=10)
    return svg(500, 240, s, "Matching as a flow network: source to X, X to Y, Y to sink, all capacity 1")


def apt():
    P = {"r": (60, 100), "y1": (170, 40), "y2": (170, 160), "z1": (280, 40), "z2": (280, 160), "y3": (390, 40), "y4": (390, 160)}
    lb = {"r": "r", "y1": "y₁", "y2": "y₂", "z1": "x₁", "z2": "x₂", "y3": "y₃", "y4": "y₄"}
    s = E(P["r"], P["y1"], "te dash", 15) + E(P["r"], P["y2"], "te dash", 15)
    s += E(P["y1"], P["z1"], "te thick h-blue", 15) + E(P["y2"], P["z2"], "te thick h-blue", 15)
    s += E(P["z1"], P["y3"], "te dash", 15) + E(P["z2"], P["y4"], "te dash h-rose", 15)
    cls = {"r": "solid h-green", "z1": "solid h-green", "z2": "solid h-green", "y1": "h-amber", "y2": "h-amber", "y3": "h-amber", "y4": "solid h-rose"}
    s += "".join(N(*P[k], lb[k], cls[k], 15) for k in P)
    s += T(60, 136, "free root", "lab-cap", size=9) + T(390, 196, "free: augment!", "lab-h h-rose", size=10)
    for x, t, c in [(60, "outer", "h-green"), (170, "inner", "h-amber"), (280, "outer", "h-green"), (390, "inner", "h-amber")]:
        s += T(x, 12, t, "lab-h " + c, size=10)
    s += T(460, 80, "dashed: unmatched", "lab-cap", "start", 10) + T(460, 98, "thick: matched", "lab-h h-blue", "start", 10)
    return svg(590, 210, s, "An alternating path tree with outer and inner levels and a free leaf")


PAGE.update(mflip=mflip, bflow=bflow, apt=apt)
