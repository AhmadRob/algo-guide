"""Clean typesetting for generated pages.

Unicode superscript and subscript letters (n², xᵢ, n₀, aⁿ⁻¹) come from a different
font on every device and sit at odd sizes next to real <sup>/<sub>. This module
rewrites them, in page text only, as <sup>/<sub> so they all share one size.
It also turns a combining overline (π̄, Ḡ) into a styled overline.
Text inside <script>, <style>, <svg>, <math>, <title>, <textarea> and attributes
is left alone.
"""
import re

SUP = dict(zip("⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾ⁿⁱᵃᵇᶜᵈᵉᶠᵍʰʲᵏˡᵐᵒᵖʳˢᵗᵘᵛʷˣʸᶻ",
               "0123456789+−=()niabcdefghjklmoprstuvwxyz"))
SUB = dict(zip("₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎ₐₑₒₓₕₖₗₘₙₚₛₜᵢⱼᵣᵤᵥ",
               "0123456789+−=()aeoxhklmnpstijruv"))
PRECOMPOSED = {"Ḡ": "G", "Ē": "E", "Ā": "A", "Ō": "O", "Ū": "U", "Ī": "I"}
SKIP = {"script", "style", "svg", "math", "title", "textarea"}

_sup = re.compile("[" + "".join(SUP) + "]+")
_sub = re.compile("[" + "".join(SUB) + "]+")
_bar = re.compile(r"(\S)̄")
_pre = re.compile("[" + "".join(PRECOMPOSED) + "]")


MARK = {"✓": ('ok', 'yes', 'M3.5 8.5l3 3 6-7'), "✔": ('ok', 'yes', 'M3.5 8.5l3 3 6-7'),
        "✗": ('no', 'no', 'M4.5 4.5l7 7M11.5 4.5l-7 7'), "✘": ('no', 'no', 'M4.5 4.5l7 7M11.5 4.5l-7 7')}
_mark = re.compile("[✓✔✗✘]")


def text(s):
    s = s.replace("R∞", "R<sub>∞</sub>")
    s = _mark.sub(lambda m: '<svg class="mk {0}" viewBox="0 0 16 16" role="img" aria-label="{1}"><path d="{2}"/></svg>'.format(*MARK[m.group(0)]), s)
    s = _pre.sub(lambda m: f'<span class="ol">{PRECOMPOSED[m.group(0)]}</span>', s)
    s = _bar.sub(lambda m: f'<span class="ol">{m.group(1)}</span>', s)
    s = _sup.sub(lambda m: "<sup>" + "".join(SUP[c] for c in m.group(0)) + "</sup>", s)
    s = _sub.sub(lambda m: "<sub>" + "".join(SUB[c] for c in m.group(0)) + "</sub>", s)
    return s


_tok = re.compile(r"(<!--.*?-->|<[^>]*>)", re.S)


def page(doc):
    out, skip = [], []
    for part in _tok.split(doc):
        if part.startswith("<"):
            m = re.match(r"<(/?)([a-zA-Z0-9]+)", part)
            if m:
                name = m.group(2).lower()
                if name in SKIP:
                    if m.group(1):
                        if skip and skip[-1] == name: skip.pop()
                    elif not part.endswith("/>"):
                        skip.append(name)
            out.append(part)
        else:
            out.append(part if skip else text(part))
    return "".join(out)
