# Algo.guide · algorithms, simply

A free study guide to design and analysis of algorithms, built from my notes for **ICS 553 Algorithms and Analysis** at KFUPM (Dr. Sultan Almuhammadi, Fall 2026).

**Live site:** https://ahmadrob.github.io/algo-guide/

## What's inside

- 50 topic pages in five parts, one idea per page: foundations and analysis, searching and sorting, hardness (P, NP, reductions), coping with hardness (backtracking and branch and bound, randomization, approximation, in Alsuwaiyel's order), and network flow and matching.
- Every topic: why it matters, the rules and algorithms, worked examples, common mistakes, practice with answers and a short quiz. A **Quick revision** switch hides the background sections.
- 35 step-by-step labs: the twelve searching and sorting visualizers (SIFT-DOWN, MAKEHEAP and heapsort included), ten NP-completeness reductions, bin packing, vertex cover, XETSP, knapsack DP, 3-coloring and n-queens backtracking, QuickSelect, fingerprint matching, ModExp, residual graphs, Ford–Fulkerson, MCA, MPLA and the Hungarian tree method.
- 119 worked problems with full answers, a 133-question quiz bank and a 154-term glossary.
- The five ICS 553 homework sets as 51 exercises with redrawn figures and full worked answers: on a Homework page and on each topic page.
- **Story mode**: the Heist Edition stories for the after-midterm topics, closed by default.
- Glossary, every bound on one page, a practice page with a random quiz, flashcards, the class presentations, the full notes PDF and a 2-page cheat sheet.
- Light and dark theme, search (press `/`), and layouts that work on phones.

## Run locally

Open `index.html` in a browser. There is no build step for the published site. Fonts load from Google Fonts and fall back to system fonts offline.

## Editing

The pages are generated. The source is in `_source/` (Jekyll does not publish folders that start with `_`):

- `_source/src/pages/*.html`: one content file per page, with a small JSON header and `<sec>` blocks.
- `_source/src/topics.json`: parts and topic order (drives the sidebar, home page and pager).
- `_source/src/gloss/*.json`: glossary terms by part.
- `_source/src/hw_data.py`: the homework exercises; run it inside `src/` to regenerate `homework.json`.
- `_source/src/js/*.js` and `*.css`: the labs and styles.
- `_source/src/static/`: files copied as they are: icons, the link-preview image `og.png` and the cheat sheet PDF.

Edit, then run `python3 build.py` inside `_source/`; it writes the site to `_source/site/`. Copy those files to the repository root.

## Credit

Based on the course ICS 553 Algorithms and Analysis taught by Dr. Sultan Almuhammadi at King Fahd University of Petroleum and Minerals (KFUPM). Prepared by Ahmed Abu Alrob ([@AhmadRob](https://github.com/AhmadRob)). The earlier version of this guide is [ics553-algorithms](https://ahmadrob.github.io/ics553-algorithms/).
