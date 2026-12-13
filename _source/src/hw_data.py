"""Source for src/homework.json: the five ICS 553 homework sets as exercises.
Run `python3 hw_data.py` inside src/ to regenerate the JSON. Each item:
 hw, q, slug (topic page), t (short title), q (question html), a (answer html),
 final (one-line result), fig (optional figure spec, drawn by build.py)."""
import json

# ---------- figures ----------
MST_G = {"w": 360, "h": 190, "nodes": {"1": [40, 36], "3": [180, 36], "5": [320, 36], "2": [40, 154], "4": [180, 154], "6": [320, 154]},
         "edges": [["1", "3", "6"], ["1", "2", "1"], ["1", "4", "2", -0.2], ["2", "3", "7", 0.78], ["3", "4", "9"], ["2", "4", "2"],
                   ["3", "5", "4"], ["3", "6", "3", -0.22], ["4", "5", "7", 0.22], ["4", "6", "6"], ["5", "6", "3"]]}
LP_G = {"w": 380, "h": 170, "nodes": {"1": [36, 86], "2": [120, 30], "3": [120, 142], "4": [250, 30], "5": [250, 142], "6": [340, 86]},
        "edges": [["1", "2", "1"], ["1", "3", "2"], ["2", "3", "6"], ["2", "4", "11"], ["3", "4", "9", 0.62], ["4", "5", "7"],
                  ["3", "5", "13"], ["4", "6", "3"], ["5", "6", "4"]]}
IS_G = {"w": 230, "h": 200, "nodes": {"a": [92, 28], "b": [182, 46], "e": [36, 92], "c": [182, 128], "d": [96, 156]},
        "edges": [["a", "b"], ["a", "e"], ["b", "e"], ["b", "c"], ["c", "e"], ["d", "e"]], "cap": "G"}
IS_G2 = {"w": 230, "h": 200, "nodes": {"a": [120, 28], "b": [196, 52], "e": [40, 92], "c": [196, 132], "d": [116, 156]},
         "edges": [["a", "d"], ["a", "c"], ["b", "d"], ["c", "d"]], "cap": "G′"}
FLOW_POS = {"s": [34, 120], "a": [128, 36], "c": [218, 120], "b": [128, 204], "d": [318, 36], "e": [318, 204], "t": [408, 120]}
def flow(caps, fl=None):
    order = [("s", "a"), ("s", "c"), ("s", "b"), ("a", "d"), ("a", "c"), ("c", "d"), ("d", "e"), ("d", "t"), ("b", "c"), ("c", "e"), ("b", "e"), ("e", "t")]
    E = []
    for (u, v) in order:
        c = caps[(u, v)]
        lab = f"({c},{fl.get((u, v), 0)})" if fl is not None else str(c)
        E.append([u, v, lab])
    return {"w": 442, "h": 240, "nodes": FLOW_POS, "edges": E, "dir": True}
CAP3 = {("s", "a"): 8, ("s", "c"): 10, ("s", "b"): 5, ("a", "d"): 4, ("a", "c"): 3, ("c", "d"): 6, ("d", "e"): 6, ("d", "t"): 7,
        ("b", "c"): 5, ("c", "e"): 5, ("b", "e"): 3, ("e", "t"): 12}
CAP2 = dict(CAP3); CAP2[("b", "e")] = 2
MATCH6 = {"w": 300, "h": 140, "nodes": {"1": [40, 32], "3": [150, 32], "5": [260, 32], "2": [40, 110], "4": [150, 110], "6": [260, 110]},
          "edges": [["1", "3"], ["3", "5"], ["1", "2"], ["3", "4"], ["5", "6"], ["2", "4"], ["4", "6"]]}
HUNG = {"w": 470, "h": 150, "nodes": {**{str(x): [30 + 58 * i, 28] for i, x in enumerate(range(1, 16, 2))},
                                      **{str(y): [30 + 58 * i, 122] for i, y in enumerate(range(2, 17, 2))}},
        "edges": [[str(u), str(v)] for u, v in [(1, 2), (1, 4), (3, 6), (3, 8), (5, 2), (5, 10), (5, 12), (7, 4), (7, 10), (7, 14),
                                                (9, 6), (9, 10), (11, 8), (11, 16), (13, 12), (15, 16)]], "dash": True, "small": True}
ETSP = {"grid": [17, 9], "w": 400, "h": 245, "pts": {"a": [0, 7], "b": [1, 6], "c": [5, 3], "d": [10, 3], "e": [10, 0], "f": [12, 5], "g": [12, 8], "h": [16, 5]}}

BUBBLE = ('<div class="algo"><div class="algo-h"><span class="mono">Algorithm 1.17</span>BUBBLESORT</div><ol class="code">'
          '<li>i ← 1; sorted ← false</li><li>while i ≤ n − 1 and not sorted</li><li>  sorted ← true</li><li>  for j ← n downto i + 1</li>'
          '<li>    if A[j] &lt; A[j − 1] then</li><li>      interchange A[j] and A[j − 1]</li><li>      sorted ← false</li><li>    end if</li>'
          '<li>  end for</li><li>  i ← i + 1</li><li>end while</li></ol></div>')
COUNT6 = ('<div class="algo"><div class="algo-h"><span class="mono">Algorithm 1.18</span>COUNT6</div><ol class="code">'
          '<li>count ← 0</li><li>for i ← 1 to ⌊log n⌋</li><li>  for j ← i to i + 5</li><li>    for k ← 1 to i²</li>'
          '<li>      count ← count + 1</li><li>    end for</li><li>  end for</li><li>end for</li></ol></div>')

I = []
def add(hw, q, slug, t, qq, a, final, fig=None):
    I.append({"hw": hw, "q": q, "slug": slug, "t": t, "q_html": qq, "a": a, "final": final, **({"fig": fig} if fig else {})})

# ---------------- HW 1 · Alsuwaiyel ch. 1 ----------------
add(1, "1", "binary-search", "Binary search comparisons",
    "Let A[1..60] = 11, 12, …, 70. How many comparisons does BINARYSEARCH make when searching for (a) x = 33 and (b) x = 7?",
    "<p>(a) mid = 30 (A = 40 &gt; 33), mid = 15 (25 &lt; 33), mid = 22 (32 &lt; 33), mid = 26 (36 &gt; 33), mid = 24 (34 &gt; 33), mid = 23 (33: found). Six comparisons.</p>"
    "<p>(b) mid = 30, 15, 7, 3, 1 give 40, 25, 17, 13, 11, all larger than 7. Then low &gt; high and the search stops. Five comparisons.</p>",
    "(a) 6 comparisons; (b) 5 comparisons, not found")
add(1, "2", "insertion-sort", "Insertion sort comparisons",
    "How many element comparisons does INSERTIONSORT perform on 4, 3, 12, 5, 6, 7, 2, 9?",
    "<p>Count the comparisons made while inserting each A[i]: 3 → 1, 12 → 1, 5 → 2, 6 → 2, 7 → 2, 2 → 6 (it moves to the front), 9 → 2.</p>",
    "1 + 1 + 2 + 2 + 2 + 6 + 2 = 16 comparisons")
add(1, "3", "bottom-up-merge-sort", "Bottom-up merge sort trace",
    "Illustrate BOTTOMUPSORT on A[1..11] = 2, 17, 19, 5, 13, 11, 4, 8, 15, 12, 7 and count the element comparisons.",
    "<p>Pass 1 (size 2): 2 17 | 5 19 | 11 13 | 4 8 | 12 15 | 7, with 5 comparisons.</p><p>Pass 2 (size 4): 2 5 17 19 | 4 8 11 13 | 7 12 15, with 3 + 3 = 6.</p>"
    "<p>Pass 3 (size 8): 2 4 5 8 11 13 17 19 | 7 12 15, with 6. Pass 4: 2 4 5 7 8 11 12 13 15 17 19, with 9.</p>",
    "Sorted after 4 passes; 5 + 6 + 6 + 9 = 26 comparisons")
add(1, "4", "bottom-up-merge-sort", "Best and worst input for BOTTOMUPSORT",
    "Give an array A[1..8] on which BOTTOMUPSORT performs (a) the minimum and (b) the maximum number of element comparisons.",
    "<p>(a) A sorted array, such as 1, 2, …, 8. Every merge of two runs of size k stops after k comparisons, so each pass costs n/2 = 4. Three passes give 12 = (n log n)/2.</p>"
    "<p>(b) Make every merge interleave fully, so a merge of size 2k costs 2k − 1. Work backwards from 1 3 5 7 | 2 4 6 8 to get 1 5 3 7 2 6 4 8. The passes cost 4 + 6 + 7 = 17 = n log n − n + 1.</p>",
    "(a) 1, 2, …, 8 → 12; (b) 1, 5, 3, 7, 2, 6, 4, 8 → 17")
add(1, "5", "asymptotic-notation", "O, Ω or Θ?",
    "For each pair, is f = O(g), f = Ω(g), f = Θ(g)? (1) f = 2n³ + 3n, g = 100n² + 2n + 100. (2) 50n + log n vs 10n + log log n. (3) 50n log n vs 10n log log n. (4) log n vs log² n. (5) n! vs 5<sup>n</sup>.",
    "<p>Compare the dominant terms. (1) n³ beats n². (2) both are Θ(n). (3) n log n beats n log log n. (4) log² n beats log n. (5) n! beats every c<sup>n</sup>.</p>",
    "(1) F T F; (2) T T T; (3) F T F; (4) T F F; (5) F T F")
add(1, "6", "asymptotic-notation", "Θ of a sum",
    "Express in Θ-notation: (a) 18n³ + log n⁸, (b) (n³ + n)/(n + 5), (c) log² n + √n + log log n, (d) n!/2<sup>n</sup> + n<sup>n</sup>.",
    "<p>Keep the fastest-growing term. (a) log n⁸ = 8 log n ≺ n³. (b) The quotient behaves like n³/n. (c) Every power of log grows slower than √n. (d) n!/2<sup>n</sup> ≤ n<sup>n</sup>.</p>",
    "(a) Θ(n³); (b) Θ(n²); (c) Θ(√n); (d) Θ(n<sup>n</sup>)")
add(1, "7", "bubble-sort", "BUBBLESORT: assignments and bounds",
    "For Algorithm BUBBLESORT below, (d) what is the maximum number of element assignments, and when is it reached? (e) Give its running time in O and Ω." + BUBBLE,
    "<p>(d) Each interchange costs 3 assignments. In the worst case every comparison swaps: (n − 1) + (n − 2) + … + 1 = n(n − 1)/2 swaps. This happens when the input is in strictly decreasing order.</p>"
    "<p>(e) On a sorted array the first pass makes no swap, sorted stays true and the loop stops: Ω(n). The worst case is O(n²).</p>",
    "(d) 3n(n − 1)/2, on a decreasing array; (e) Ω(n) and O(n²)")
add(1, "8", "asymptotic-notation", "Two increasing functions that are not comparable",
    "Find two monotonically increasing functions f(n) and g(n) such that f(n) ≠ O(g(n)) and g(n) ≠ O(f(n)).",
    "<p>Let them take turns being far ahead, while neither ever drops. Use blocks [a<sub>k</sub>, a<sub>k+1</sub>) with a<sub>0</sub> = 2 and a<sub>k+1</sub> = a<sub>k</sub>².</p>"
    "<p>In even blocks let f(n) = n and g(n) = a<sub>k</sub>. In odd blocks swap them: f(n) = a<sub>k</sub> and g(n) = n. Both functions are nondecreasing: each starts a block at least as high as it ended the last one.</p>"
    "<p>At the end of an even block f/g ≈ a<sub>k+1</sub>/a<sub>k</sub> = a<sub>k</sub>, which is unbounded, so f ≠ O(g). Odd blocks give g ≠ O(f) the same way.</p>"
    "<p class=\"mono\">Note: alternating n² and n by the parity of ⌊log n⌋ is not monotone. It drops from n² to n at each block edge.</p>",
    "Alternate f = n, g = a<sub>k</sub> and f = a<sub>k</sub>, g = n on blocks with a<sub>k+1</sub> = a<sub>k</sub>²")
add(1, "9", "asymptotic-notation", "Is n! = Θ(nⁿ)?",
    "Is n! = Θ(n<sup>n</sup>)? Prove your answer.",
    "<p>Use the limit test: n!/n<sup>n</sup> = (1/n)(2/n)⋯(n/n) ≤ 1/n → 0. A limit of 0 means n! = o(n<sup>n</sup>): n! = O(n<sup>n</sup>) but not Ω(n<sup>n</sup>).</p>",
    "No: n!/nⁿ → 0, so n! = o(nⁿ)")
add(1, "10", "asymptotic-notation", "Growth of ⌊log n⌋!",
    "Is ⌊log n⌋! O(n), Ω(n) or Θ(n)? Prove your answer.",
    "<p>Let k = ⌊log n⌋, so 2<sup>k</sup> ≤ n &lt; 2<sup>k+1</sup>. The ratio k!/2<sup>k</sup> → ∞, because the factors 3, 4, …, k keep growing while 2<sup>k</sup> multiplies by 2 each time. So k!/n ≥ k!/2<sup>k+1</sup> → ∞.</p>",
    "Ω(n) but not O(n), so not Θ(n)")
add(1, "11", "asymptotic-notation", "Order by growth rate",
    "Order by ≺: n<sup>1/100</sup>, √n, log n<sup>100</sup>, n log n, 5, log log n, log² n, (√n)<sup>n</sup>, (1/2)<sup>n</sup>, 2<sup>n²</sup>, n!.",
    "<p>log n<sup>100</sup> = 100 log n is Θ(log n). Any power of log grows slower than any n<sup>ε</sup>. (√n)<sup>n</sup> = n<sup>n/2</sup> ≺ n! ≈ (n/e)<sup>n</sup> ≺ 2<sup>n²</sup>.</p>",
    "(1/2)ⁿ ≺ 5 ≺ log log n ≺ log n¹⁰⁰ ≺ log² n ≺ n<sup>1/100</sup> ≺ √n ≺ n log n ≺ (√n)ⁿ ≺ n! ≺ 2<sup>n²</sup>")
add(1, "12", "estimating-running-time", "Counting COUNT6",
    "For Algorithm COUNT6 below: (a) how many times is step 5 (count ← count + 1) executed? (b) Is O or Θ more appropriate? (c) What is the time complexity?" + COUNT6,
    "<p>(a) For each i the j-loop runs 6 times and the k-loop i² times. With L = ⌊log n⌋, the count is Σ<sub>i=1</sub><sup>L</sup> 6i² = 6 · L(L + 1)(2L + 1)/6 = L(L + 1)(2L + 1).</p>"
    "<p>(b) Θ, because the count is exact for every input. (c) L(L + 1)(2L + 1) = 2L³ + 3L² + L.</p>",
    "⌊log n⌋(⌊log n⌋ + 1)(2⌊log n⌋ + 1) times; Θ(log³ n)")
add(1, "13", "what-is-an-algorithm", "Neither max nor min in O(1)",
    "A[1..n] holds distinct integers, n &gt; 2. Give an O(1) algorithm that returns an element that is neither the maximum nor the minimum.",
    "<p>Look only at A[1], A[2], A[3] and return their median. With 3 distinct values the median is above one of them and below another, so it cannot be the max or the min of the whole array. This takes at most 3 comparisons.</p>",
    "Return the median of A[1], A[2], A[3]: O(1)")

# ---------------- HW 2 ----------------
add(2, "1", "recurrences", "Master Theorem, four cases (CLRS 4.5-1)",
    "Solve with the Master Theorem: (a) T(n) = 2T(n/4) + 1, (b) 2T(n/4) + √n, (c) 2T(n/4) + n, (d) 2T(n/4) + n².",
    "<p>Here n<sup>log<sub>b</sub> a</sup> = n<sup>log<sub>4</sub> 2</sup> = n<sup>1/2</sup>. (a) f = 1 is polynomially smaller: case 1. (b) f = n<sup>1/2</sup> matches: case 2.</p>"
    "<p>(c) f = n is polynomially larger, and 2(n/4) = n/2 ≤ ½·n: case 3. (d) Likewise, with 2(n/4)² = n²/8 ≤ ⅛·n²: case 3.</p>",
    "(a) Θ(√n); (b) Θ(√n log n); (c) Θ(n); (d) Θ(n²)")
add(2, "2", "recurrences", "When the basic Master Theorem fails (CLRS 4.5-4)",
    "Can the Master Theorem solve T(n) = 4T(n/2) + n² lg n? If not, give an asymptotic bound.",
    "<p>n<sup>log<sub>2</sub> 4</sup> = n². f(n) = n² lg n is larger than n² but not polynomially larger, so it falls in the gap between cases 2 and 3 of the basic theorem.</p>"
    "<p>An upper bound: n² lg n ≤ n³ gives T(n) ≤ 4T(n/2) + n³ = O(n³) by case 3. The <a href=\"recurrences.html#master-with-logs\">version with log factors</a> gives the tight answer: f = Θ(n² log¹ n), so T(n) = Θ(n² log² n).</p>",
    "Not the basic theorem; T(n) = Θ(n² log² n) (so also O(n³))")
add(2, "3", "p-and-np", "Graph coloring is in NP (Alsuwaiyel 9.4)",
    "Show that GRAPH COLORING (is G k-colorable?) is in NP.",
    "<p>Certificate: a color s(v) ∈ {1, …, k} for each vertex. The verifier checks that every vertex has a color in range, then checks every edge (a, b) for s(a) ≠ s(b). This takes O(|V| + |E|), polynomial in the input size.</p>",
    "A coloring is verified in O(|V| + |E|), so the problem is in NP")
add(2, "4", "reductions", "Directed HC is NP-complete (Alsuwaiyel 9.8)",
    "Show that HAMILTONIAN CYCLE for directed graphs is NP-complete, given that it is NP-complete for undirected graphs.",
    "<p><b>In NP:</b> check that a vertex sequence lists every vertex once and that each consecutive pair, and the last back to the first, is a directed edge.</p>"
    "<p><b>NP-hard:</b> replace every undirected edge {a, b} by the two arcs (a, b) and (b, a). This takes O(|E|). A Hamiltonian cycle in G uses edges that exist in both directions, so it is one in G′. A directed Hamiltonian cycle in G′ uses arcs whose undirected versions are edges of G, so it is one in G.</p>",
    "HC ∝ Directed HC by doubling each edge, plus a polynomial check")
add(2, "5", "vertex-cover", "SAT ∝ VERTEX COVER on a formula (Alsuwaiyel 9.13)",
    "For f = (x₁ ∨ x₂ ∨ ¬x₃) ∧ (¬x₁ ∨ x₃) ∧ (¬x₂ ∨ x₃) ∧ (¬x₁ ∨ ¬x₂): (a) build the VERTEX COVER instance; (b) find a cover of size k and turn it into a satisfying assignment.",
    "<p>(a) Variable gadgets: edges x₁–¬x₁, x₂–¬x₂, x₃–¬x₃. Clause gadgets: a triangle on the 3 literals of clause 1, and a single edge for each 2-literal clause. Join each clause vertex to the variable vertex with the <b>same</b> literal.</p>"
    "<p>Then k = n + Σ(|c<sub>j</sub>| − 1) = 3 + (2 + 1 + 1 + 1) = 8.</p>"
    "<p>(b) Take x₁, ¬x₂ and x₃ from the variable gadgets. In each clause gadget, leave out one vertex whose literal is true and take the rest: x₂ and ¬x₃ in clause 1, then ¬x₁, ¬x₂ and ¬x₁ in clauses 2 to 4. That is 3 + 2 + 1 + 1 + 1 = 8 vertices, and they cover every edge.</p>",
    "k = 8; x₁ = T, x₂ = F, x₃ = T satisfies f")
add(2, "6", "p-and-np", "Binary vs linear search for the optimum (Alsuwaiyel 9.18)",
    "Optimization reduces to decision by binary search on the answer. Would linear search over the possible values keep the algorithm polynomial?",
    "<p>No. If the answer is at most C, written in b bits, binary search makes O(log C) = O(b) calls: polynomial in the input size. Linear search can make O(C) calls, and C can be as large as 2<sup>b</sup>, which is exponential in the input size.</p>",
    "No: O(C) calls can be 2ᵇ, exponential; binary search needs only O(b)")
add(2, "7", "reductions", "P = NP iff an NP-complete problem is in P (Alsuwaiyel 9.20)",
    "Prove that P = NP if and only if some NP-complete problem is in P.",
    "<p>(⇒) An NP-complete problem is in NP = P.</p>"
    "<p>(⇐) Let R be NP-complete with R ∈ P, and let L ∈ NP. Then L ∝ R, so solve L by reducing to R and running R's polynomial algorithm. A polynomial reduction followed by a polynomial algorithm is polynomial, so L ∈ P and NP ⊆ P. Since P ⊆ NP, P = NP.</p>",
    "Both directions hold, using the reduction L ∝ R for every L in NP")
add(2, "8", "vertex-cover", "3SAT ∝ VERTEX COVER (Alsuwaiyel 9.26)",
    "Give a polynomial reduction from 3-SAT to VERTEX COVER.",
    "<p>For n variables and m clauses: for each variable add an edge x<sub>i</sub>–¬x<sub>i</sub>. For each clause add a triangle on its 3 literals. Join each triangle vertex to the variable vertex with the <b>same</b> literal. Set k = n + 2m.</p>"
    "<p>Any cover needs one vertex per variable edge and two per triangle, so it has at least n + 2m vertices. A satisfying assignment gives a cover: take the true literal of each variable, and in each triangle leave out one true literal. That vertex's third edge is covered from the variable side. The converse reads the assignment from the variable gadgets. The graph has 2n + 3m vertices and is built in polynomial time.</p>",
    "Graph with 2n + 3m vertices, k = n + 2m")

# ---------------- HW 3 ----------------
add(3, "1", "p-and-np", "Brute-force CLIQUE",
    "To decide whether G has a clique of size k, try all k-subsets of V and check whether each induces a complete graph. (a) What is the running time? (b) Is it polynomial?",
    "<p>(a) There are C(n, k) = O(n<sup>k</sup>) subsets, and checking one takes O(k²) pairs.</p>"
    "<p>(b) No. k is part of the input, so n<sup>k</sup> has no fixed exponent: with k = n/2 it is exponential. For any fixed constant k it is polynomial, but that only solves k-CLIQUE for that k.</p>",
    "O(n<sup>k</sup> k²); not polynomial, since k is an input")
add(3, "2", "approximate-etsp", "Kruskal and Prim on one graph",
    "Find a minimum spanning tree of the graph below with (a) Kruskal's algorithm and (b) Prim's algorithm. (c) Compare their running times.",
    "<p>(a) Kruskal, in weight order: 1–2 (1), 1–4 (2), skip 2–4 (2, cycle), 3–6 (3), 5–6 (3), skip 3–5 (4, cycle), 1–3 (6). Weight 1 + 2 + 3 + 3 + 6 = 15.</p>"
    "<p>(b) Prim from 1: 1–2 (1), 1–4 (2), then the cheapest edge leaving {1, 2, 4} costs 6 (1–3 or 4–6). Take 1–3, then 3–6 (3), then 6–5 (3). Weight 15. Every MST has the same weight, so a Prim tree of weight 16 has a mistake: after 1–3, edge 3–6 (3) beats 3–5 (4).</p>"
    "<p>(c) Kruskal: O(m log m) for sorting. Prim with a binary heap: O(m log n), and O(n²) with an array, which is better for dense graphs.</p>",
    "MST weight 15 by both algorithms", MST_G)
add(3, "3", "p-and-np", "2-SAT is in P",
    "(a) What is class P? (b) Is 2-SAT in P? If so, give a polynomial algorithm.",
    "<p>(a) The decision problems that a deterministic algorithm solves in polynomial time.</p>"
    "<p>(b) Yes. Build the implication graph: for each clause (x ∨ y), add arcs ¬x → y and ¬y → x. Find the strongly connected components. The formula is unsatisfiable exactly when some x and ¬x lie in the same component. Otherwise an assignment can be read off a topological order of the components. The graph has 2n vertices and 2m arcs, so this is O(n + m).</p>",
    "2-SAT ∈ P via strongly connected components of the implication graph, O(n + m)")
add(3, "4", "p-and-np", "Longest path: decision vs optimization",
    "For the graph below, with s = 2 and t = 5: (a) is there a simple s–t path of length at least 18? (b) State the optimization version. (c) Solve it.",
    "<p>(a) Yes: 2 → 1 → 3 → 4 → 6 → 5 has length 1 + 2 + 9 + 3 + 4 = 19.</p>"
    "<p>(b) Given a weighted graph G and vertices s, t, find a simple s–t path of maximum total weight. (c) Checking all simple 2–5 paths gives 2 → 4 → 3 → 5 = 11 + 9 + 13 = 33.</p>",
    "(a) Yes (19 ≥ 18); (c) longest path 2 → 4 → 3 → 5 = 33", LP_G)
add(3, "5", "clique", "SAT ∝ CLIQUE on a formula",
    "For f = (x₁ ∨ x₂ ∨ ¬x₃) ∧ (¬x₁ ∨ x₃) ∧ (¬x₂ ∨ x₃) ∧ (¬x₁ ∨ ¬x₂): (a) build the CLIQUE instance; (b) find a clique of size 4 and read off a satisfying assignment.",
    "<p>(a) One vertex per literal occurrence: 3 + 2 + 2 + 2 = 9 vertices. Join two vertices when they are in different clauses and are not complementary. Set k = m = 4.</p>"
    "<p>(b) {x₁ in C₁, x₃ in C₂, x₃ in C₃, ¬x₂ in C₄} is a clique: one vertex per clause, and no pair is x / ¬x. Making those literals true gives x₁ = T, x₂ = F, x₃ = T, and every clause is true.</p>",
    "Clique {x₁, x₃, x₃, ¬x₂} → x₁ = T, x₂ = F, x₃ = T")
add(3, "6", "independent-set", "Independent set and clique in the complement",
    "G and G′ below have the same vertices, and G′ is the complement of G. (a) Find an independent set of size 3 in G. (b) Find a clique of size 3 in G′. (c) Prove CLIQUE is NP-complete from INDEPENDENT SET.",
    "<p>(a) {a, c, d}: no two are adjacent in G. (b) The same set is a clique in G′.</p>"
    "<p>(c) CLIQUE ∈ NP: check all pairs of the k vertices. For hardness, map (G, k) to (G′, k), with G′ the complement of G, built in O(n²). S is independent in G exactly when S is a clique in G′. So IS ∝ CLIQUE, and CLIQUE is NP-complete.</p>",
    "{a, c, d} in both; IS ∝ CLIQUE by taking the complement", [IS_G, IS_G2])
add(3, "7", "co-np", "P, NP and co-NP: true, false or unknown?",
    "(a) If P ≠ NP, then every problem in co-NP is in P. (b) If A is NP-complete and A ∝ B, then B is NP-hard. (c) P ≠ NP if and only if co-P ≠ co-NP. (d) If TAUTOLOGY is in NP, then co-NP = NP.",
    "<p>(a) False. co-NP ⊆ P would give NP ⊆ P, because P is closed under complement, so P = NP. (b) True: every L in NP reduces to A, and therefore to B. (c) True: co-P = P, and P = NP ⇔ P = co-NP. (d) True: TAUTOLOGY is co-NP-complete, so co-NP ⊆ NP, and taking complements gives NP ⊆ co-NP.</p>",
    "(a) F; (b) T; (c) T; (d) T")
add(3, "8", "co-np", "2-colorable is in P; 3-colorable is NP-complete",
    "(a) Show that 2-COLORABLE is in P. (b) Show that 3-COLORABLE is NP-complete.",
    "<p>(a) Run BFS from any uncolored vertex, alternating colors by level. Answer no if an edge joins two vertices with the same color. Repeat for each component: O(n + m).</p>"
    "<p>(b) In NP: check every edge of a given 3-coloring. NP-hard: <a href=\"co-np.html#3sat-to-3color\">3SAT ∝ 3-COLOR</a>. A palette triangle T, F, B; for each variable a triangle x, ¬x, B; and for each clause an OR gadget whose output is joined to F and B. The graph is 3-colorable exactly when the formula is satisfiable.</p>",
    "2-COLOR by BFS in O(n + m); 3SAT ∝ 3-COLOR")

# ---------------- HW 4 ----------------
add(4, "1a–c", "approximation-algorithms", "Difference bounds and ratios",
    "(a) Give an approximation algorithm for coloring planar graphs with difference bound K = 1. (b) How do the absolute and the asymptotic performance ratio differ? (c) Why does R<sup>∞</sup> use the infimum rather than the minimum?",
    "<p>(a) If G has no edges, use 1 color. If G is bipartite (BFS), use 2. Both are optimal. Otherwise χ(G) ≥ 3, so 4-color it with the O(n²) four-color algorithm: A − Opt ≤ 1.</p>"
    "<p>(b) The absolute ratio must hold for every instance. The asymptotic ratio only for instances with Opt(I) ≥ N, so R<sup>∞</sup> ≤ R. FFD: R = 3/2 but R<sup>∞</sup> = 11/9.</p>"
    "<p>(c) The valid ratios may form an open set. If A(I) ≤ Opt(I) + 1, then every r &gt; 1 works for large N, but r = 1 never does. The set (1, ∞) has no minimum, but its infimum is 1, so R<sup>∞</sup> = 1.</p>",
    "K = 1 by 1, 2 or 4 colors; R∞ ≤ R; the infimum exists even when the minimum does not")
add(4, "1d–e", "approximation-schemes", "PAS vs FPAS",
    "(d) How does a PAS differ from an FPAS? (e) A subset-sum FPAS A<sub>ε</sub> has ratio 1.2. What is its running time?",
    "<p>(d) Both reach ratio 1 + ε. A PAS is polynomial in n for each fixed ε, but may be exponential in 1/ε, such as O(n<sup>1/ε</sup>). An FPAS is polynomial in both n and 1/ε.</p>"
    "<p>(e) 1 + ε = 1.2 gives ε = 0.2. The guide's subset-sum FPAS runs in Θ(n²/ε) = Θ(5n²). The CLRS trimming version, O(n² ln t / ε), gives O(n² log t).</p>",
    "ε = 0.2: Θ(n²/ε) = Θ(5n²) = Θ(n²)")
add(4, "2", "approximation-algorithms", "Bin packing heuristics",
    "Items 0.50, 0.52, 0.55, 0.41, 0.40, 0.10, 0.42. (a) Pack with FF, BF and FFD and give each ratio. (b) Give an instance with FF(I) ≥ 1.5·Opt(I). (c) Find the smallest N so that BFD has ratio 1.25 whenever Opt(I) ≥ N.",
    "<p>The sizes sum to 2.90, so Opt ≥ 3, and {0.55, 0.42}, {0.52, 0.41}, {0.50, 0.40, 0.10} shows Opt = 3.</p>"
    "<p>(a) FF: {0.50, 0.41}, {0.52, 0.40}, {0.55, 0.10}, {0.42} = 4. BF: {0.50, 0.10}, {0.52, 0.40}, {0.55, 0.41}, {0.42} = 4. FFD packs the optimal 3 bins.</p>"
    "<p>(b) 0.3, 0.3, 0.7, 0.7: FF uses 3 bins, Opt = 2. (c) BFD ≤ (11/9)·Opt + 4 ≤ (5/4)·Opt ⇔ 4 ≤ Opt/36 ⇔ Opt ≥ 144.</p>",
    "FF = BF = 4 (ratio 4/3), FFD = 3 (ratio 1); N = 144")
add(4, "3", "approximate-vertex-cover", "Ratio-2 vertex cover, and why greedy fails",
    "(a) Give a vertex cover algorithm with R = 2, and an instance that reaches 2. (b) Show that repeatedly taking a vertex of highest degree is not always optimal.",
    "<p>(a) While edges remain, pick an edge (u, v), add both ends, and delete their edges. The picked edges form a matching M. Any cover needs one end of each, so Opt ≥ |M|, while the algorithm takes 2|M|. A single edge gives 2 against Opt = 1.</p>"
    "<p>(b) Center x joined to y₁, y₂, y₃, and each yᵢ joined to a leaf ℓᵢ. Greedy takes x (degree 3) and then one vertex for each of the 3 remaining edges: 4 in total. {y₁, y₂, y₃} is a cover of size 3.</p>",
    "Take both ends of a maximal matching (R = 2); greedy gives 4 where 3 suffice")
add(4, "4", "approximate-etsp", "MST heuristic for Euclidean TSP",
    "For the points below (one grid square = 1 unit): (a) find an MST with Kruskal; (b) build the MST-heuristic tour; (c) give the ratio against the optimal tour; (d) prove R &lt; 2.",
    "<p>Points a(0,7), b(1,6), c(5,3), d(10,3), e(10,0), f(12,5), g(12,8), h(16,5). (a) Accept ab ≈ 1.41, df ≈ 2.83, de = 3, fg = 3, fh = 4, bc = 5, cd = 5, and reject gh = 5. MST weight ≈ 24.24.</p>"
    "<p>(b) Preorder from a: a, b, c, d, e, f, g, h, then back to a. The tour costs 1.41 + 5 + 5 + 3 + 5.39 + 3 + 5 + 16.12 ≈ 43.92.</p>"
    "<p>(c) The optimal tour a b c e d f h g a costs ≈ 39.12, so the ratio is ≈ 1.12.</p>"
    "<p>(d) Dropping one edge of the optimal tour leaves a spanning tree, so w(MST) &lt; Opt. The full walk costs 2·w(MST), and shortcuts never add length (triangle inequality). So tour ≤ 2·w(MST) &lt; 2·Opt.</p>",
    "MST ≈ 24.24; tour ≈ 43.92; Opt ≈ 39.12; ratio ≈ 1.12", ETSP)
add(4, "5", "randomized-algorithms", "Random permutation from a fair coin",
    "Using only a fair coin, generate a uniformly random permutation of 1, …, n. Analyze the time.",
    "<p>Fisher–Yates: for i = n down to 2, pick j uniform in {1, …, i} and swap A[i], A[j]. To pick j, flip ⌈log₂ i⌉ coins to form r, and retry if r ≥ i. Each try succeeds with probability above ½, so it takes fewer than 2 tries on average.</p>"
    "<p>Each permutation has probability (1/n)(1/(n − 1))⋯(1/2) = 1/n!. The expected number of flips is O(n log n), which is optimal, since log₂ n! = Θ(n log n).</p>",
    "Fisher–Yates with rejection sampling: expected O(n log n) flips")
add(4, "6", "randomized-algorithms", "Amplifying a Monte Carlo algorithm",
    "A Monte Carlo algorithm is correct with probability at least 1 − ε. How many independent runs raise this to at least 1 − ε′, where 0 &lt; ε′ &lt; ε &lt; 1?",
    "<p>Assume a one-sided error, so a run's mistake can be detected or outvoted. k independent runs all fail with probability at most ε<sup>k</sup>. Require ε<sup>k</sup> ≤ ε′.</p>",
    "k = ⌈log(1/ε′) / log(1/ε)⌉ runs")
add(4, "7", "primality-test", "Fermat test on 1387 and 1729",
    "Using Fermat's theorem with bases 2 and 3, guess whether (a) 1387 and (b) 1729 are prime.",
    "<p>(a) 2<sup>1386</sup> ≡ 1 (mod 1387), so base 2 is fooled. But 3<sup>1386</sup> ≡ 875 ≢ 1, so 1387 is composite: 19 × 73.</p>"
    "<p>(b) 2<sup>1728</sup> ≡ 3<sup>1728</sup> ≡ 1 (mod 1729), so the test says \"probably prime\". In fact 1729 = 7 × 13 × 19 is a Carmichael number and fools every base coprime to it.</p>",
    "1387 composite (base 3 exposes it); 1729 passes but is Carmichael")
add(4, "8", "primality-test", "Pseudoprimes and Carmichael numbers",
    "Give n that is (a) a base-2 pseudoprime but not a base-5 pseudoprime; (b) a Carmichael number divisible by 3 and 11; (c) both, if possible.",
    "<p>(a) 341 = 11 × 31: 2<sup>340</sup> ≡ 1 but 5<sup>340</sup> ≡ 67 (mod 341). (b) 561 = 3 × 11 × 17 is square-free, and 2, 10 and 16 all divide 560 (Korselt).</p>"
    "<p>(c) Impossible. A Carmichael n with 11 | n has 10 | n − 1, so n ≡ 1 (mod 5) and gcd(n, 5) = 1. Then 5<sup>n−1</sup> ≡ 1 (mod n), so n is always a base-5 pseudoprime.</p>",
    "(a) 341; (b) 561; (c) impossible")
add(4, "9", "approximation-algorithms", "Greedy Max-Cut with ratio ½",
    "Max-Cut: split V into V₁, V₂ to maximize the number of edges between them. (a) Give a greedy algorithm with ratio ½. (b) Prove it. (c) Give its time.",
    "<p>(a) Place the vertices one at a time, each on the side where it has fewer already-placed neighbours.</p>"
    "<p>(b) Each edge is decided when its later endpoint is placed, and at least half of those edges cross. So the cut has at least |E|/2 ≥ Opt/2 edges. (c) Each vertex scans its neighbours once: O(n + m).</p>",
    "Cut ≥ |E|/2 ≥ Opt/2; O(n + m)")
add(4, "10", "randomized-algorithms", "Random probing vs linear search",
    "A list of n elements holds k copies of x. Random search picks a random index until it finds x. Is it faster on average than linear search?",
    "<p>Each random probe succeeds with probability k/n, so the expected number of probes is n/k (geometric). Linear search finds the first copy at expected position (n + 1)/(k + 1). The difference is n/k − (n + 1)/(k + 1) = (n − k)/(k(k + 1)) ≥ 0.</p>",
    "Linear search is faster on average (equal only when k = n)")
add(4, "11", "randomized-algorithms", "Verifying AB = C in Θ(n²)",
    "Give a Θ(n²) randomized test of AB = C for n × n matrices. How likely is it to answer True when AB ≠ C?",
    "<p>Pick X ∈ {0, 1}<sup>n</sup> at random and compare A(BX) with CX: three matrix–vector products, Θ(n²). If AB = C it always answers True.</p>"
    "<p>Otherwise let D = AB − C with d<sub>ij</sub> ≠ 0. Then (DX)<sub>i</sub> = d<sub>ij</sub>x<sub>j</sub> + S, where S does not depend on x<sub>j</sub>, and at most one value of x<sub>j</sub> makes it 0. k repetitions give error ≤ 2<sup>−k</sup>.</p>",
    "Freivalds' test: wrong \"True\" with probability ≤ ½ per run")

# ---------------- HW 5 ----------------
add(5, "1a–d", "network-flow", "Capacity, conservation, max-flow min-cut",
    "Explain (a) the capacity constraint, (b) flow conservation, (c) the max-flow min-cut theorem, (d) how to handle several sources and sinks.",
    "<p>(a) 0 ≤ f(u, v) ≤ c(u, v) on every edge. (b) For every v ≠ s, t, the flow into v equals the flow out of v.</p>"
    "<p>(c) For a flow f these are equivalent: f is maximum; the residual graph has no augmenting path; |f| = c(S, T) for some cut. Every flow is at most every cut, so max flow = min cut.</p>"
    "<p>(d) Add a super source with ∞ arcs to every source, and a super sink with ∞ arcs from every sink. Then solve one s–t problem.</p>",
    "Max flow = min cut; super source and super sink for many terminals")
add(5, "1e", "dinic-mpm", "Blocking in the level graph, not in the residual graph",
    "Show by example that a blocking flow in the level graph need not be blocking in the residual graph.",
    "<p>V = {s, a, b, t} with c(s, a) = c(s, b) = c(b, a) = 1 and c(a, t) = 2. BFS levels: s 0, a 1, b 1, t 2, so the level graph drops (b, a). Pushing 1 on s → a → t saturates (s, a): this is blocking in the level graph. The residual graph still has s → b → a → t with room 1.</p>",
    "Push 1 on s–a–t; s–b–a–t still augments in R")
add(5, "2", "mca", "Ford–Fulkerson from a given flow",
    "Each edge is labelled (capacity, flow). Starting from this flow, run Ford–Fulkerson, listing each augmenting path and amount, and give the maximum flow.",
    "<p>The current flow is 4 on s → a → d → t. Augment: s c e t by 5; s b c d e t by 5; s c d t by 1; s c b e t by 2, where c → b cancels 2 units on b → c.</p>"
    "<p>Total 4 + 5 + 5 + 1 + 2 = 17. Min cut S = {s, a, b, c}: c(a,d) + c(c,d) + c(c,e) + c(b,e) = 4 + 6 + 5 + 2 = 17.</p>",
    "|f*| = 17, min cut {s, a, b, c}", flow(CAP2, {("s", "a"): 4, ("a", "d"): 4, ("d", "t"): 4}))
add(5, "3", "mpla", "Shortest-path augmentation, phase by phase",
    "Find the maximum flow with the shortest augmenting path method (Edmonds–Karp / MPLA), showing each level graph.",
    "<p>Phase 1 (t at level 3): s a d t 4, s c d t 3, s c e t 5, s b e t 3 → 15.</p><p>Phase 2 (level 4): s c d e t 2 → 17.</p><p>Phase 3 (level 5): s a c d e t 1 → 18.</p><p>Phase 4: t is unreachable. Min cut S = {s, a, b, c}: 4 + 3 + 6 + 5 = 18.</p>",
    "|f*| = 18 after 3 phases", flow(CAP3))
add(5, "4", "mca", "Maximum capacity augmentation on the same network",
    "Run MCA on the network of the previous exercise, giving the bottleneck of each augmenting path.",
    "<p>Always augment along the path with the largest bottleneck: s c d t (6), s b c e t (5), s a d e t (4), s c b e t (3, using c → b backward). The total is 18, the same value as before but a different flow.</p>",
    "6 + 5 + 4 + 3 = 18")
add(5, "5", "dinic-mpm", "MPLA, Dinic or MPM?",
    "With MPLA O(nm²), Dinic O(mn²) and MPM O(n³), which is best when (a) m &gt; n<sup>1.5</sup>, (b) m = log² n, (c) m = √n?",
    "<p>(a) MPLA &gt; n⁴ and Dinic &gt; n<sup>3.5</sup>, while MPM is n³. (b) MPLA O(n log⁴ n), Dinic O(n² log² n), MPM O(n³). (c) MPLA O(n²), Dinic O(n<sup>2.5</sup>), MPM O(n³). In general MPLA beats Dinic when m &lt; n, and MPM beats Dinic when m &gt; n.</p>",
    "(a) MPM; (b) MPLA; (c) MPLA")
add(5, "6", "matching", "Maximum matching by network flow",
    "Use the network flow method to find a maximum matching in the graph below.",
    "<p>The graph is bipartite: X = {1, 4, 5}, Y = {2, 3, 6}. Add s → x and y → t, direct the edges X → Y, and give every arc capacity 1. Augment s 1 2 t, then s 4 3 t, then s 5 6 t. All s-arcs are now saturated.</p>",
    "M = {1–2, 4–3, 5–6}, perfect, |M| = 3", MATCH6)
add(5, "7", "residual-graphs", "Building the residual graph in O(m)",
    "Give an O(m) algorithm that builds the residual graph of a network with flow f.",
    "<p>Scan each edge (u, v) once. If c(u, v) − f(u, v) &gt; 0, add u → v with that capacity. If f(u, v) &gt; 0, add v → u with capacity f(u, v). Each edge costs O(1) and creates at most 2 arcs.</p>",
    "One pass over E: O(m) time, at most 2m arcs")
add(5, "8", "mca", "Maximum-bottleneck path in a DAG",
    "Give an efficient algorithm for an s–t path of maximum bottleneck capacity in a directed acyclic graph.",
    "<p>Topologically sort. Set B[s] = ∞ and B[v] = 0 otherwise. For each u in order and each edge (u, v): if min(B[u], c(u, v)) &gt; B[v], set B[v] to it and pred[v] = u. Follow pred from t. Every edge into u comes earlier in the order, so B[u] is final when it is used.</p>",
    "DP in topological order: O(n + m)")
add(5, "9", "matching-algorithms", "Hungarian tree method",
    "Apply the Hungarian tree method to the bipartite graph below (X = odd, Y = even).",
    "<p>Roots in order 1, 3, …, 15. Trees 1, 3, 5 and 7 reach free vertices directly: 1–2, 3–6, 5–10, 7–4. Root 9 reaches 8 through 9 6 3 8. Roots 11 and 13 take 16 and 12.</p>"
    "<p>Root 15 needs the long path 15 16 11 8 3 6 9 10 5 2 1 4 7 14, and M ⊕ p gives |M| = 8. No tree got stuck, so no Hungarian tree occurred.</p>",
    "Perfect matching {1–4, 3–6, 5–2, 7–14, 9–10, 11–8, 13–12, 15–16}", HUNG)

json.dump(I, open("homework.json", "w"), ensure_ascii=False, indent=1)
print(len(I), "items")
