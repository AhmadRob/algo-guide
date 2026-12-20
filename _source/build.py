#!/usr/bin/env python3
"""Algo.guide builder.
Source fragments live in src/pages/<slug>.html. Each starts with a JSON meta comment:
  <!--meta {"ghost":"r", "lede":"...", "meta":["..."], "diff":2}-->
Body markup shortcuts:
  <sec id="x" t="Title" [deep] [noprint] [kind="practice"|"check"]> ... </sec>
  <story t="The heist, part 9½"> ... </story>
  <g k="g-key">term</g>   -> glossary tooltip (key must exist in src/glossary.json)
Output goes to site/.
"""
import shutil, json, re, html, os, glob
import typeset

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC, OUT = os.path.join(ROOT, "src"), os.path.join(ROOT, "site")

PARTS = json.load(open(os.path.join(SRC, "topics.json")))
for _i, _p in enumerate(PARTS):
    if "subs" in _p:
        _p["topics"] = []
        for _j, _s in enumerate(_p["subs"]):
            _s["n"] = f"{_i+1}.{_j+1}"
            for _t in _s["topics"]:
                _t["sub"], _t["subn"], _t["subch"] = _s["title"], _s["n"], _s["ch"]
                _p["topics"].append(_t)
def sub_head(t, cls="sub-h", tag="li"):
    """Heading before the first topic of a sub-part."""
    for _s in next((p for p in PARTS if t in p["topics"]), {}).get("subs", []):
        if _s["topics"] and _s["topics"][0] is t:
            return f'<{tag} class="{cls}"><span class="mono">{_s["n"]}</span><span class="t">{esc(_s["title"])}</span><span class="mono ch">{_s["ch"]}</span></{tag}>'
    return ""
GLOSS = json.load(open(os.path.join(SRC, "glossary.json")))
GPART = {k: 5 for k in GLOSS}
for _f in sorted(glob.glob(os.path.join(SRC, "gloss", "*.json"))):
    _d = json.load(open(_f)); GLOSS.update(_d)
    for _k in _d: GPART[_k] = int(re.search(r"part(\d)", _f).group(1))
EXTRA = json.load(open(os.path.join(SRC, "extras.json")))  # non-topic pages
import sys; sys.path.insert(0, SRC); import figs  # small static drawings (hover cards and page figures)
AUTO = {}  # glossary key -> compiled pattern: the first plain use on a page gets a hover card
for _k, _v in json.load(open(os.path.join(SRC, "gloss_tips.json"))).items():
    if _k not in GLOSS: raise SystemExit(f"gloss_tips: unknown key {_k}")
    if _v.get("ex"): GLOSS[_k]["ex"] = _v["ex"]
    if _v.get("fig"): GLOSS[_k]["f"] = figs.TIPS[_v["fig"]]()
    if _v.get("auto"): AUTO[_k] = re.compile(r"(?<![\w-])(" + "|".join(_v["auto"]) + r")(?![\w-])", re.I)


TOPICS = [dict(t, part=i + 1, ptitle=p["title"]) for i, p in enumerate(PARTS) for t in p["topics"]]
BY = {t["slug"]: t for t in TOPICS}

CREDIT = ('Based on the course <b>ICS 553 Algorithms and Analysis</b> taught by <b>Dr. Sultan Almuhammadi</b> '
          'at King Fahd University of Petroleum and Minerals (KFUPM). Prepared by Ahmed Abu Alrob.')
NOTES_PDF = "ICS-553-Notes-by-Ahmed-Abu-Alrob.pdf"
CHEAT_PDF = "Algorithms-Cheat-Sheet.pdf"
SITE_URL = "https://ahmadrob.github.io/algo-guide/"

def esc(s):
    s = html.escape(s, quote=True)
    for t in ("sub", "sup"): s = s.replace(f"&lt;{t}&gt;", f"<{t}>").replace(f"&lt;/{t}&gt;", f"</{t}>")
    return s

def built(slug): return os.path.exists(os.path.join(SRC, "pages", slug + ".html"))

def sidebar(cur):
    links = [("index.html", "Home"), ("glossary.html", "Glossary"), ("complexities.html", "Complexities"),
             ("practice.html", "Practice"), ("homework.html", "Homework"), ("flashcards.html", "Flashcards"),
             ("class-presentations.html", "Class presentations"), (NOTES_PDF, "Notes (PDF) ↓"), (CHEAT_PDF, "Cheat sheet (PDF) ↓")]
    h = ['<nav class="side" id="side" aria-label="All topics"><div class="side-links">']
    for u, t in links:
        h.append(f'<a href="{u}"{" aria-current=\"page\"" if u == cur + ".html" else ""}>{t}</a>')
    h.append('</div>')
    for i, p in enumerate(PARTS):
        h.append(f'<div class="part"><h4><span class="mono">Part {i+1}</span>{esc(p["title"])}</h4><ul>')
        for t in p["topics"]:
            h.append(sub_head(t))
            a = ' aria-current="page"' if t["slug"] == cur else ""
            soon = "" if built(t["slug"]) else ' class="soon"'
            h.append(f'<li{soon}><a href="{t["slug"]}.html"{a}>{esc(t["title"])}</a></li>')
        h.append('</ul></div>')
    h.append(f'<p class="note">{CREDIT}</p></nav>')
    return "".join(h)

def topnav(cur=""):
    items = [("glossary", "Glossary"), ("complexities", "Complexities"), ("practice", "Practice"), ("flashcards", "Flashcards")]
    return ('<nav class="topnav" aria-label="Guide pages">' +
            "".join(f'<a href="{u}.html"{" aria-current=page" if u == cur else ""}>{t}</a>' for u, t in items) + '</nav>')

def head(title, desc, cur=""):
    return f'''<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(title)}</title>
<meta name="claude:search" content="A free study guide to design and analysis of algorithms with one page per topic: pseudocode, step-by-step visualizers, worked examples, common mistakes, practice and a glossary. Minimal off-white and deep blue design with array cells and pointers, like a modern textbook or field guide.">
<meta name="description" content="{esc(desc)}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,300..900&family=IBM+Plex+Mono:wght@400;500;600&family=Noto+Sans+Math&display=swap" rel="stylesheet">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="icon" href="assets/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="assets/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Algo.guide">
<meta property="og:title" content="{esc(title)}">
<meta property="og:description" content="{esc(desc)}">
<meta property="og:image" content="{SITE_URL}og.png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Algo.guide: Algorithms, simply. A free study guide for KFUPM ICS 553.">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#f6f7f9">
<link rel="stylesheet" href="assets/site.css?v=7">
<script>try{{var t=localStorage.getItem('ag-theme');if(t)document.documentElement.dataset.theme=t;else if(matchMedia('(prefers-color-scheme: dark)').matches)document.documentElement.dataset.theme='dark'}}catch(e){{}}</script><script>try{{if(localStorage.getItem('ag-side')==='1')document.documentElement.classList.add('side-hidden')}}catch(e){{}}</script><script>try{{var s=document.documentElement.style,w=localStorage.getItem('ag-sidew'),u=localStorage.getItem('ag-tocw');if(w)s.setProperty('--side-w',w+'px');if(u)s.setProperty('--toc-w',u+'px')}}catch(e){{}}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1 L9 5 L1 9 Z" fill="var(--d-edge-strong)"/></marker>
<marker id="arrA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1 L9 5 L1 9 Z" fill="var(--red)"/></marker>
<marker id="arrU" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1 L9 5 L1 9 Z" fill="var(--amber)"/></marker>
</defs></svg>
<div class="ruler" aria-hidden="true"><i id="prog"></i></div>
<header class="top">
  <button class="iconbtn menu-btn" id="menuBtn" aria-label="Open topics" aria-expanded="false" aria-controls="side"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"/></svg></button>
  <a class="brand" href="index.html"><b>Algo<em>.</em>guide</b><span class="mono">algorithms, simply</span></a>
  {topnav(cur)}
  <div class="search" role="search"><svg viewBox="0 0 24 24" fill="none" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg><input id="q" type="search" placeholder="Search topics and terms…" autocomplete="off" aria-label="Search the guide"><div class="results" id="res"></div></div>
  <button class="iconbtn" id="theme" aria-label="Switch light or dark"><svg class="tg" viewBox="0 0 24 24" aria-hidden="true"><mask id="tgm"><rect x="-6" y="-6" width="36" height="36" fill="#fff"/><circle class="tg-cut" cx="18.5" cy="5.5" r="7" fill="#000"/></mask><circle class="tg-core" cx="12" cy="12" r="8.5" mask="url(#tgm)"/><path class="tg-rays" d="M12 1.6v2.2M12 20.2v2.2M1.6 12h2.2M20.2 12h2.2M4.65 4.65l1.55 1.55M17.8 17.8l1.55 1.55M4.65 19.35l1.55-1.55M17.8 6.2l1.55-1.55"/></svg></button>
</header>
<div class="scrim" id="scrim"></div>
'''

FOOT = (f'<footer class="foot"><p class="credit">{CREDIT}</p><div class="links"><a href="index.html">Algo.guide</a>'
        f'<a href="glossary.html">Glossary</a><a href="complexities.html">Complexities</a><a href="practice.html">Practice</a>'
        f'<a href="{NOTES_PDF}">Notes (PDF)</a><a href="{CHEAT_PDF}">Cheat sheet (PDF)</a><a href="about.html">About</a></div></footer>')

TAIL = '''<script>window.MG={base:"",lang:"en",t:{"more":"More","right":"Correct.","wrong":"Not quite.","noHits":"No match for “%s”.","k_topic":"TOPIC","k_section":"SECTION","k_term":"TERM","k_page":"PAGE"}}</script>
<script src="assets/data.en.js?v=3"></script>
<script src="assets/site.js?v=7"></script>
</body>
</html>'''

ALGOS = {a["id"]: a for a in json.load(open(os.path.join(SRC, "algos.json")))}

def pseudo_block(k):
    a = ALGOS[k]
    io = "".join(f'<p><b>{lab}:</b> {esc(x)}</p>' for lab, x in zip(["Input", "Output"], a.get("io", [])))
    lines = "".join(f'<li>{"    " * ind}{esc(t)}</li>' for ind, t in a["pseudo"])
    return (f'<div class="algo"><div class="algo-h"><span class="mono">{esc(a["tag"])}</span>{esc(a["name"])}</div>'
            f'<div class="algo-io">{io}</div><ol class="code">{lines}</ol></div>')

RD = json.load(open(os.path.join(SRC, "red_data.json")))
REDS = {r["id"]: r for r in RD["RED"] + RD["HWRED"]}

def items(lst):
    out, ol = [], []
    for x in lst:
        if isinstance(x, str): out.append(f"<p>{esc(x)}</p>")
        elif "nt" in x: out.append(f'<div class="tip"><p><b>{esc(x["nt"])}.</b> {esc(x["b"])}</p></div>')
        elif "h" in x: out.append(f"<h5>{esc(x['h'])}</h5>")
        elif "ul" in x: out.append("<ul>" + "".join(f"<li>{esc(y)}</li>" for y in x["ul"]) + "</ul>")
    return "".join(out)

def red_card(rid, viz=True):
    r = REDS[rid]; cx = RD["CX"].get(rid, {})
    h = [f'<div class="redcard" id="{rid}"><div class="rc-head"><span class="mono">{esc(r["tag"])}</span><h3>{esc(r["name"])}</h3><p>{esc(r["tagline"])}</p>'
         f'<div class="rc-ft"><span>{esc(r["from"])}</span><b>→</b><span>{esc(r["to"])}</span></div></div><div class="rc-body">']
    def part(title, body, cls=""):
        h.append(f'<div class="rc-part {cls}"><div class="rc-lab mono">{title}</div><div>{body}</div></div>')
    part("Problems", items(r["problem"]))
    if r.get("idea"): part("Idea", items(r["idea"]))
    if r.get("lemma"): part("Lemma", f'<p><b>{esc(r["lemma"][0])}</b></p><ol>' + "".join(f"<li>{esc(x)}</li>" for x in r["lemma"][1:]) + "</ol>")
    con = (f'<p>{esc(r["cintro"])}</p>' if r.get("cintro") else "") + "<ol>" + "".join(f"<li>{esc(x)}</li>" for x in r["construction"]) + "</ol>" + items(r.get("after", []))
    part("Construction", con)
    part("Value of k", items(r["k"]))
    part("In NP", items(r["inNP"]))
    part("(⇒)", items(r["fwd"]), "fwd")
    part("(⇐)", items(r["bwd"]), "bwd")
    part("Time", items(r["time"]))
    if cx:
        part("Exact bounds", f'<div class="tbl-wrap"><table><thead><tr><th>Step</th><th>Bound</th><th>Why</th></tr></thead><tbody>'
             f'<tr><td>Verify a witness</td><td>{esc(cx["ver"][0])}</td><td>{esc(cx["ver"][1])}</td></tr>'
             f'<tr><td>Build f(x)</td><td>{esc(cx["con"][0])}</td><td>{esc(cx["con"][1])}</td></tr></tbody></table></div>'
             f'<p class="mono rc-size">k: {esc(cx["k"])} · size of f(x): {esc(cx["size"])}</p>')
    part("Example", items(r["example"]))
    if r.get("note"): h.append(items(r["note"]))
    h.append("</div></div>")
    if viz and r.get("viz"):
        h.append(f'<div class="lab no-print" data-widget="redviz" data-red="{r["viz"]}" data-title="{esc(r["name"])} · step by step"></div>')
    return "".join(h)


# ---------- homework exercises ----------
HW = json.load(open(os.path.join(SRC, "homework.json")))
HW_NAMES = {1: "Analysis, searching and sorting", 2: "Recurrences and NP-completeness", 3: "P, NP and reductions",
            4: "Approximation and randomized algorithms", 5: "Network flow and matching"}

def hw_fig(f, uid):
    if isinstance(f, list):
        return '<div class="hwf-row">' + "".join(hw_fig(x, f"{uid}-{i}") for i, x in enumerate(f)) + "</div>"
    W, H = f["w"], f["h"]
    out = [f'<svg class="hwf{" sm" if f.get("small") else ""}" viewBox="0 0 {W} {H}" role="img" aria-label="Exercise figure">']
    if "pts" in f:                                   # points on a grid (Euclidean TSP)
        gx, gy = f["grid"]; sx = (W - 40) / (gx - 1); sy = (H - 42) / (gy - 1)
        X = lambda x: 20 + x * sx; Y = lambda y: H - 15 - y * sy
        out += [f'<line class="hwf-grid" x1="{X(i):.1f}" y1="{Y(0):.1f}" x2="{X(i):.1f}" y2="{Y(gy-1):.1f}"/>' for i in range(gx)]
        out += [f'<line class="hwf-grid" x1="{X(0):.1f}" y1="{Y(j):.1f}" x2="{X(gx-1):.1f}" y2="{Y(j):.1f}"/>' for j in range(gy)]
        for k, (x, y) in f["pts"].items():
            out.append(f'<circle class="hwf-pt" cx="{X(x):.1f}" cy="{Y(y):.1f}" r="4.5"/><text class="hwf-pl" x="{X(x)+7:.1f}" y="{Y(y)-7:.1f}">{k}</text>')
        return "".join(out) + "</svg>"
    N, d = f["nodes"], f.get("dir")
    if d:
        out.append(f'<defs><marker id="ar{uid}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="hwf-ah"/></marker></defs>')
    R = 12 if f.get("small") else 14
    for e in f["edges"]:
        u, v = e[0], e[1]; lab = e[2] if len(e) > 2 else None; t = e[3] if len(e) > 3 else 0.5
        (x1, y1), (x2, y2) = N[u], N[v]; dx, dy = x2 - x1, y2 - y1; L = (dx * dx + dy * dy) ** .5 or 1
        ax, ay, bx, by = x1 + dx / L * R, y1 + dy / L * R, x2 - dx / L * (R + (2 if d else 0)), y2 - dy / L * (R + (2 if d else 0))
        out.append(f'<line class="hwf-e{" dash" if f.get("dash") else ""}" x1="{ax:.1f}" y1="{ay:.1f}" x2="{bx:.1f}" y2="{by:.1f}"{f" marker-end=\"url(#ar{uid})\"" if d else ""}/>')
        if lab:
            tt = t if t > 0 else 0.5; off = 11 if t >= 0 else -11
            mx, my = x1 + dx * (abs(tt) if abs(tt) != 0.5 else .5), y1 + dy * (abs(tt) if abs(tt) != 0.5 else .5)
            nx, ny = -dy / L, dx / L
            out.append(f'<text class="hwf-el" x="{mx + nx*off:.1f}" y="{my + ny*off:.1f}">{lab}</text>')
    for k, (x, y) in N.items():
        out.append(f'<g class="hwf-n"><circle cx="{x}" cy="{y}" r="{R}"/><text x="{x}" y="{y}">{k}</text></g>')
    if f.get("cap"): out.append(f'<text class="hwf-cap" x="{W/2}" y="{H-2}">{f["cap"]}</text>')
    return "".join(out) + "</svg>"

def hw_item(x, link=False):
    uid = f'{x["hw"]}-{re.sub(r"[^0-9a-z]", "", x["q"])}'
    fig = f'<figure class="hwf-wrap">{hw_fig(x["fig"], uid)}</figure>' if x.get("fig") else ""
    to = ""
    if link:
        t = BY[x["slug"]]; to = f'<p class="hw-to mono"><a href="{x["slug"]}.html#practice">Topic: {esc(t["title"])} →</a></p>'
    return (f'<div class="q hw" id="hw{uid}"><span class="qn">HW {x["hw"]} · Q{x["q"]}</span><span class="tag">{esc(x["t"])}</span>'
            f'<p>{x["q_html"]}</p>{fig}<details><summary>Answer</summary><div class="ans">{x["a"]}<p class="final">{x["final"]}</p></div></details>{to}</div>')

def hw_block(slug):
    xs = [x for x in HW if x["slug"] == slug]
    if not xs: return ""
    return ('<div class="hw-h"><span class="mono">From the homework</span><a class="mono" href="homework.html">All five sets →</a></div>'
            + "".join(hw_item(x) for x in xs))

def gen_homework():
    h = ['<div class="hero"><div class="ghost" aria-hidden="true">HW</div><div class="crumb"><span class="mono">Homework</span></div><h1>Homework</h1>'
         f'<p class="lede">The five ICS 553 homework sets, Fall 2026: {len(HW)} exercises with full worked answers. Each one also appears on the topic page it belongs to. Figures are redrawn from the assignments.</p></div>'
         '<div class="tip"><p><b>How to use these.</b> Try each exercise before opening the answer. Where the submitted answer had a mistake, the answer here is corrected and says what to watch for.</p></div>']
    for n in range(1, 6):
        xs = [x for x in HW if x["hw"] == n]
        h.append(f'<section class="blk reveal" id="hw{n}"><div class="sh"><span class="mono">HW {n}</span><h2>{HW_NAMES[n]}</h2><span class="toolbar" style="margin:0 0 0 auto"><button class="chip" type="button" data-open-all="1">Show all answers</button><button class="chip" type="button" data-open-all="0">Hide all</button></span></div>'
                 + "".join(hw_item(x, True) for x in xs) + "</section>")
    return "".join(h)

SKIP_AUTO = {"dt", "a", "dfn", "h1", "h2", "h3", "h4", "h5", "summary", "code", "var", "script", "style", "svg", "button", "story", "th", "figcaption", "b"}
def autolink(body, used):
    """Give the first plain mention of a hover term on each page a hover card (if the page has none yet)."""
    out, stack = [], []
    for part in re.split(r"(<[^>]+>)", body):
        if part.startswith("<"):
            m = re.match(r"<(/?)([a-zA-Z0-9]+)", part)
            if m:
                name = m.group(2).lower()
                if m.group(1): 
                    if name in stack: del stack[len(stack) - 1 - stack[::-1].index(name)]
                elif name in SKIP_AUTO and not part.endswith("/>"): stack.append(name)
            out.append(part); continue
        if not stack:
            for k, rx in AUTO.items():
                if k in used: continue
                mm = rx.search(part)
                if mm:
                    used.add(k)
                    part = part[:mm.start()] + f'<dfn data-g="{k}">{mm.group(0)}</dfn>' + part[mm.end():]
                    break
        out.append(part)
    return "".join(out)

def gfig(m):
    f = figs.PAGE.get(m.group(1)) or figs.TIPS.get(m.group(1))
    if not f: raise SystemExit(f"unknown figure {m.group(1)}")
    cap = f"<figcaption>{m.group(2)}</figcaption>" if m.group(2) else ""
    return f'<figure class="gfig">{f()}{cap}</figure>'

def expand(body, used, auto=True):
    body = re.sub(r'<redcard id="([\w-]+)"\s*/>', lambda m: red_card(m.group(1)), body)
    body = re.sub(r'<pseudo k="(\w+)"\s*/>', lambda m: pseudo_block(m.group(1)), body)
    def g(m):
        k = m.group(1)
        if k not in GLOSS: raise SystemExit(f"unknown glossary key {k}")
        used.add(k)
        return f'<dfn data-g="{k}">{m.group(2)}</dfn>'
    body = re.sub(r'<g k="([\w-]+)">(.*?)</g>', g, body, flags=re.S)
    if auto: body = autolink(body, used)
    body = re.sub(r'<gfig k="(\w+)"(?: cap="([^"]*)")?\s*/>', gfig, body)
    body = re.sub(r'<story t="([^"]*)">', lambda m: f'<details class="story"><summary><span class="mono">Story mode</span><b>{m.group(1)}</b></summary><div class="story-body">', body)
    body = body.replace('</story>', '</div></details>')
    return body

GARROW = ('<svg class="garr" viewBox="0 0 100 40" aria-hidden="true"><path d="M4 20H92M72 6L94 20L72 34" '
          'fill="none" vector-effect="non-scaling-stroke"/></svg>')
def ghost(g):
    """Outlined hero word; an arrow is drawn as a clean outline, since font arrows overlap when stroked."""
    return g.replace("→", GARROW)

def topic_page(t):
    raw = open(os.path.join(SRC, "pages", t["slug"] + ".html")).read()
    m = re.match(r'\s*<!--meta (.*?)-->', raw, re.S)
    meta = json.loads(m.group(1)); body = raw[m.end():]
    used = set(); body = expand(body, used)
    hb = hw_block(t["slug"])
    if hb:
        i0 = body.find('kind="practice"'); j0 = body.find("</sec>", i0)
        if i0 < 0: raise SystemExit("no practice section in " + t["slug"])
        body = body[:j0] + hb + body[j0:]
    t["hw"] = sum(1 for x in HW if x["slug"] == t["slug"])
    secs, toc, n = [], [], 0
    def sec(m):
        nonlocal n
        attrs = m.group(1)
        kind = (re.search(r'kind="([^"]+)"', attrs) or [None, ""])[1]
        sid = re.search(r'id="([^"]+)"', attrs).group(1); title = re.search(r't="([^"]+)"', attrs).group(1); title = html.unescape(title)
        quick_hide = " deep" in attrs or "noprint" in attrs or kind in ("practice", "check") or sid == "why-it-matters"
        cls = "blk reveal" + (" deep" if quick_hide else "") + (" no-print" if "noprint" in attrs else "")
        n += 1; secs.append((sid, title))
        toc.append(f'<a href="#{sid}"{" class=deep" if quick_hide else ""}>{esc(title)}</a>')
        extra = ""
        if kind == "practice":
            extra = '<span class="toolbar" style="margin:0 0 0 auto"><button class="chip" type="button" data-open-all="1">Show all answers</button><button class="chip" type="button" data-open-all="0">Hide all</button></span>'
        if kind == "check": extra = '<span class="score"></span>'
        return f'<section class="{cls}" id="{sid}"><div class="sh"><span class="mono">{n:02d}</span><h2>{esc(title)}</h2>{extra}</div>'
    body = re.sub(r'<sec\b([^>]*)>', sec, body).replace('</sec>', '</section>')
    body = re.sub(r'<p>(?!\s*<(?:b|strong)>)', '<p class="ex">', body)  # explanation paragraphs, hidden in Quick revision
    words = len(re.sub(r'<[^>]+>', ' ', body).split())
    mins = max(3, round(words / 190))
    t["mins"] = mins; t["secs"] = secs; t["lede_txt"] = re.sub(r'<[^>]+>', '', meta["lede"])
    t["used"] = used
    t["qs"] = re.findall(r'<div class="q">.*?</details></div>', body, re.S)
    t["quiz"] = [dict(q, p=f'Part {t["part"]} · {t["ptitle"]}', u=t["slug"] + ".html", tt=t["title"]) for raw_q in re.findall(r"data-quiz='(.*?)'", body, re.S) for q in json.loads(html.unescape(raw_q))]
    i = TOPICS.index(t)
    prv = next((x for x in reversed(TOPICS[:i]) if built(x["slug"])), None)
    nxt = next((x for x in TOPICS[i+1:] if built(x["slug"])), None)
    pager = '<nav class="pager" aria-label="Previous and next topic">'
    pager += f'<a href="{prv["slug"]}.html"><span class="mono">← Previous</span><b>{esc(prv["title"])}</b></a>' if prv else '<span></span>'
    pager += f'<a class="nx" href="{nxt["slug"]}.html"><span class="mono">Next →</span><b>{esc(nxt["title"])}</b></a>' if nxt else ''
    pager += '</nav>'
    d = meta.get("diff", 2)
    dots = "".join(f'<i class="{"f" if k < d else ""}"></i>' for k in range(3))
    metas = "".join(f'<span class="mono">{esc(x)}</span>' for x in meta.get("meta", []))
    hero = (f'<div class="hero"><div class="ghost" aria-hidden="true">{ghost(meta.get("ghost",""))}</div>'
            f'<div class="crumb"><span class="mono">Part {t.get("subn", t["part"])}</span><span class="mono">{esc(t["ptitle"])}{(" · " + esc(t["sub"])) if t.get("sub") else ""}</span></div>'
            f'<h1>{esc(t["title"])}</h1><p class="lede">{meta["lede"]}</p>'
            f'<div class="meta"><span class="mono">≈ {mins} min read</span><span class="mono dots" aria-label="Difficulty {d} of 3">{dots} difficulty</span>{metas}</div>'
            '<div class="layers" role="group" aria-label="Reading depth"><button type="button" id="lvQuick" aria-pressed="false">Quick revision</button><button type="button" id="lvFull" aria-pressed="true">Full guide</button></div></div>')
    page = (head(f'{t["title"]} · Algo.guide', t["lede_txt"]) + '<div class="shell has-toc">' + sidebar(t["slug"]) +
            f'<main id="main" tabindex="-1"><div class="col">{hero}{body}{pager}{FOOT}</div></main>'
            f'<aside class="toc" id="toc" aria-label="On this page"><div class="mono" style="margin-bottom:10px">On this page</div>{"".join(toc)}</aside></div>' + TAIL)
    open(os.path.join(OUT, t["slug"] + ".html"), "w").write(page)

GEN = {"glossary": lambda: gen_glossary(), "practice": lambda: gen_practice(), "flashcards": lambda: gen_flashcards(), "homework": lambda: gen_homework()}

def plain_page(slug, title, desc, wide=False):
    raw = GEN[slug]() if slug in GEN else open(os.path.join(SRC, "pages", slug + ".html")).read()
    used = set(); body = expand(raw, used, slug not in ("glossary", "flashcards"))
    body = body.replace('<section class="blk"', '<section class="blk reveal"')
    body = body.replace("{{STATS}}", stats()).replace("{{PARTS}}", parts_cards())
    page = (head(title, desc, slug) + '<div class="shell">' + sidebar(slug) +
            f'<main id="main" tabindex="-1"><div class="col{" wide" if wide else ""}">{body}{FOOT}</div></main></div>' + TAIL)
    open(os.path.join(OUT, slug + ".html"), "w").write(page)

SUB = {"XVC": "Approximate vertex cover", "XETSP": "Approximate Euclidean TSP", "XKS": "Approximate knapsack",
       "PAS": "Polynomial approximation scheme", "FPAS": "Fully polynomial approximation scheme", "P": "Polynomial time",
       "NP": "Nondeterministic polynomial time", "UNSAT": "Unsatisfiable formulas", "SAT": "Satisfiability",
       "3SAT": "SAT with three literals per clause", "Prime-Test": "Fermat primality test", "sample(A)": "Random element of A"}

def gl_name(t):
    m = re.match(r"^(.*?) \(([^)]+)\)$", t)
    if m:
        a, b = m.group(1), m.group(2)
        return (a, b[:1].upper() + b[1:]) if len(b) > len(a) else (a, b)
    return t, SUB.get(t, "")

def gen_glossary():
    first = {}
    for t in TOPICS:
        for k in t.get("used", ()): first.setdefault(k, t)
    sk = lambda k: GLOSS[k]["t"].lower().lstrip("0123456789/ |(")
    keys = sorted(GLOSS, key=lambda k: (not sk(k)[:1].isascii() or not sk(k)[:1].isalpha(), sk(k)))
    letters = []
    h = ['<div class="hero"><div class="crumb"><span class="mono">Glossary</span></div><h1>Glossary</h1>'
         f'<p class="lede">Every term in the guide, in plain words. {len(GLOSS)} entries, each linked to the page that explains it.</p></div>'
         '<input class="gl-filter" id="glf" type="search" placeholder="Filter terms…" aria-label="Filter the glossary">']
    cur = None; body = ['<div class="gl">']
    for k in keys:
        L = sk(k)[:1].upper()
        if not (L.isascii() and L.isalpha()): L = "Θ…"
        gid = "gl-sym" if L == "Θ…" else "gl-" + L
        if L != cur:
            if cur is not None: body.append("</dl></div>")
            body.append(f'<div class="gl-group" id="{gid}"><h3>{L}</h3><dl>'); letters.append((L, gid)); cur = L
        t = first.get(k)
        link = f' <a href="{t["slug"]}.html">→ {esc(t["title"])}</a>' if t else ""
        nm, sub = gl_name(GLOSS[k]["t"])
        small = f'<small>{esc(sub)}</small>' if sub else ""
        ex = f'<span class="gl-ex"><i>Example</i> {esc(GLOSS[k]["ex"])}</span>' if GLOSS[k].get("ex") else ""
        fg = f'<span class="gl-fig">{GLOSS[k]["f"]}</span>' if GLOSS[k].get("f") else ""
        body.append(f'<div class="ent" id="{k}"><dt>{esc(nm)}{small}</dt><dd>{esc(GLOSS[k]["d"])}{ex}{fg}{link}</dd></div>')
    body.append("</dl></div></div>")
    nav = '<nav class="gl-letters" aria-label="Letters">' + "".join(f'<a href="#{gid}">{L}</a>' for L, gid in letters) + "</nav>"
    js = ("<script>{const f=document.getElementById('glf');f.addEventListener('input',()=>{const v=f.value.toLowerCase().trim();"
          "document.querySelectorAll('.gl .ent').forEach(e=>{e.style.display=!v||e.textContent.toLowerCase().includes(v)?'':'none'});"
          "document.querySelectorAll('.gl-group').forEach(g=>{g.style.display=[...g.querySelectorAll('.ent')].some(e=>e.style.display!=='none')?'':'none'})})}</script>")
    return "".join(h) + nav + "".join(body) + js

def gen_practice():
    h = ['<div class="hero"><div class="ghost" aria-hidden="true">?</div><div class="crumb"><span class="mono">Practice</span></div><h1>Practice</h1>'
         f'<p class="lede">All {sum(len(t.get("qs", [])) for t in TOPICS)} worked problems in the guide, in order, with full answers. Try each one first, then open the answer. Or take a random mixed quiz from {sum(len(t.get("quiz", [])) for t in TOPICS)} questions.</p></div>',
         '<section class="blk" id="test-me"><div class="sh"><h2>Test me: a random mixed quiz</h2></div><div class="lab no-print" data-widget="testme"></div></section>']
    for i, p in enumerate(PARTS):
        h.append(f'<section class="blk" id="part-{i+1}"><div class="sh"><span class="mono">Part {i+1}</span><h2>{esc(p["title"])}</h2><span class="toolbar" style="margin:0 0 0 auto"><button class="chip" type="button" data-open-all="1">Show all answers</button><button class="chip" type="button" data-open-all="0">Hide all</button></span></div>')
        for x in p["topics"]:
            h.append(sub_head(x, "pr-sub", "h3"))
            t = BY[x["slug"]]
            if not t.get("qs"): continue
            h.append(f'<h3 class="pr-t"><a href="{t["slug"]}.html">{esc(t["title"])}</a></h3>' + "".join(t["qs"]))
        h.append("</section>")
    return "".join(h)

def gen_flashcards():
    return ('<div class="hero"><div class="ghost" aria-hidden="true">↻</div><div class="crumb"><span class="mono">Flashcards</span></div><h1>Flashcards</h1>'
            f'<p class="lede">{len(GLOSS)} cards, one per glossary term. Flip a card, then mark it <b>known</b> or <b>review again</b>. Your progress stays in this browser. Use ← and → to move.</p></div>'
            '<div class="lab-pad" style="padding:0"><div data-widget="flashcards"></div></div>')

def stats():
    n_terms = len(GLOSS)
    labs = sum(len(re.findall(r'data-widget="(?!fig|flowfig)', open(os.path.join(SRC, "pages", t["slug"] + ".html")).read())) for t in TOPICS if built(t["slug"]))
    nq = sum(len(t.get("qs", [])) for t in TOPICS)
    return (f'<div class="stat-row"><div><b>{len(TOPICS)}</b><span>topics</span></div><div><b>{labs}</b><span>step-by-step labs</span></div>'
            f'<div><b>{nq}</b><span>worked problems</span></div><div><b>{n_terms}</b><span>glossary terms</span></div></div>')

def parts_cards():
    h = ['<div class="parts">']
    for i, p in enumerate(PARTS):
        h.append(f'<div class="pcard reveal"><div><span class="pn">PART {i+1}</span><h3>{esc(p["title"])}</h3><p>{esc(p["blurb"])}</p></div><ol>')
        for x in p["topics"]:
            h.append(sub_head(x))
            t = BY[x["slug"]]
            mins = f'<span>{t["mins"]} min</span>' if t.get("mins") else '<span>soon</span>'
            h.append(f'<li><a href="{t["slug"]}.html">{esc(t["title"])}{mins}</a></li>')
        h.append(f'</ol><div class="pg" aria-hidden="true">{i+1}</div></div>')
    h.append('</div>')
    return "".join(h)

# ---------- old topic URLs that were split into several pages ----------
SPLIT = {
    "searching": ("Linear and binary search", ["linear-search", "binary-search"]),
    "merge-sort": ("Merge and bottom-up merge sort", ["merge", "bottom-up-merge-sort"]),
    "simple-sorts": ("Selection, insertion and bubble sort", ["selection-sort", "insertion-sort", "bubble-sort"]),
    "sat-3sat": ("Circuit-SAT, SAT and 3SAT", ["circuit-sat", "sat-to-3sat"]),
    "clique-vc-is": ("Clique, vertex cover and independent set", ["clique", "independent-set", "vertex-cover"]),
    "pattern-matching-selection": ("Pattern matching and selection", ["pattern-matching", "quickselect"]),
    "matching-algorithms": ("Bipartite matching algorithms", ["matching-by-flow", "hungarian-tree"]),
}

def gen_hubs():
    for old, (title, news) in SPLIT.items():
        anchors = {}
        for n in news:
            raw = open(os.path.join(SRC, "pages", n + ".html")).read()
            for i in re.findall(r'<sec id="([^"]+)"', raw) + re.findall(r'<redcard id="([^"]+)"', raw):
                anchors.setdefault(i, n)
        cards = "".join(f'<a class="path" href="{n}.html"><span class="mono">PAGE {k+1} OF {len(news)}</span><b>{esc(BY[n]["title"])}</b><span>{BY[n]["lede_txt"]}</span></a>' for k, n in enumerate(news))
        body = (f'<div class="hero"><div class="crumb"><span class="mono">Part {BY[news[0]]["part"]}</span><span class="mono">{esc(BY[news[0]]["ptitle"])}</span></div>'
                f'<h1>{esc(title)}</h1><p class="lede">This topic now has its own page for each idea, so each one can be read, practised and linked on its own.</p></div>'
                f'<section class="blk"><div class="paths">{cards}</div></section>'
                f'<script>{{const m={json.dumps(anchors)},h=location.hash.slice(1);if(h&&m[h])location.replace(m[h]+".html#"+h)}}</script>')
        page = (head(f"{title} · Algo.guide", f"{title}: now split into {len(news)} pages.") + '<div class="shell">' + sidebar(old) +
                f'<main id="main" tabindex="-1"><div class="col">{body}{FOOT}</div></main></div>' + TAIL)
        open(os.path.join(OUT, old + ".html"), "w").write(page)

def ts_quiz(q):
    q = dict(q)
    for k in ("q", "w"):
        if k in q: q[k] = typeset.text(q[k])
    if "o" in q: q["o"] = [typeset.text(o) for o in q["o"]]
    return q

def ts_attr(m):
    items = [ts_quiz(q) for q in json.loads(html.unescape(m.group(1)))]
    return "data-quiz='" + html.escape(json.dumps(items, ensure_ascii=False), quote=True) + "'"

def typeset_site():
    for f in glob.glob(os.path.join(OUT, "*.html")):
        doc = open(f).read()
        doc = re.sub(r"data-quiz='(.*?)'", ts_attr, doc, flags=re.S)
        open(f, "w").write(typeset.page(doc))

def data_js():
    idx = []
    for t in TOPICS:
        if not built(t["slug"]): continue
        idx.append({"t": t["title"], "d": t["lede_txt"], "u": t["slug"] + ".html", "k": "topic"})
        for sid, st in t["secs"]:
            idx.append({"t": st, "d": t["title"], "u": f'{t["slug"]}.html#{sid}', "k": "section"})
    for k, g in GLOSS.items():
        idx.append({"t": g["t"], "d": g["d"], "u": "glossary.html#" + k, "k": "term"})
    for e in EXTRA:
        idx.append({"t": e["title"], "d": e["desc"], "u": e["slug"] + ".html", "k": "page"})
    gl = {k: dict(v, u="glossary.html#" + k) for k, v in GLOSS.items()}
    cards = [[f'Part {GPART[k]} · {PARTS[GPART[k]-1]["title"]}', g["t"], g["d"], ""] for k, g in sorted(GLOSS.items(), key=lambda kv: (GPART[kv[0]], kv[1]["t"].lower()))]
    quiz = [ts_quiz(q) for t in TOPICS for q in t.get("quiz", [])]
    js = ("window.MG_GLOSS=" + json.dumps(gl, ensure_ascii=False) + ";\nwindow.MG_INDEX=" + json.dumps(idx, ensure_ascii=False) +
          ";\nwindow.MG_CARDS=" + json.dumps(cards, ensure_ascii=False) + ";\nwindow.MG_QUIZ=" + json.dumps(quiz, ensure_ascii=False) + ";\n" +
          "window.AG_PT=" + json.dumps(json.load(open(os.path.join(SRC, "pt_data.json"))), ensure_ascii=False) + ";\n")
    open(os.path.join(OUT, "assets", "data.en.js"), "w").write(js)

if __name__ == "__main__":
    os.makedirs(os.path.join(OUT, "assets"), exist_ok=True)
    css = open(os.path.join(SRC, "base.css")).read() + "\n" + open(os.path.join(SRC, "extra.css")).read() + "\n" + open(os.path.join(SRC, "reduce.css")).read()
    open(os.path.join(OUT, "assets", "site.css"), "w").write(css)
    js = open(os.path.join(SRC, "base.js")).read() + "\n" + "".join(open(f).read() + "\n" for f in sorted(glob.glob(os.path.join(SRC, "js", "*.js")))) + open(os.path.join(SRC, "run.js")).read()
    open(os.path.join(OUT, "assets", "site.js"), "w").write(js)
    shutil.copytree(os.path.join(SRC, "static"), OUT, dirs_exist_ok=True)
    for t in TOPICS:
        if built(t["slug"]): topic_page(t)
    for e in EXTRA:
        if e["slug"] in GEN or built(e["slug"]): plain_page(e["slug"], e["ptitle"], e["desc"], e.get("wide", False))
    data_js()
    gen_hubs()
    typeset_site()
    print("built", sum(built(t["slug"]) for t in TOPICS), "topics,", sum(built(e["slug"]) for e in EXTRA), "pages")
