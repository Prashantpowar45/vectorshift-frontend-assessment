# Solution Notes

## Part 1 — Node Abstraction
`frontend/src/nodes/BaseNode.js` is a single component driven by a `spec` object
(`title`, `category`, `inputs`, `outputs`, `fields`, optional `renderBody`).
Every node — old and new — is now a small file that just describes itself:

- `inputNode.js`, `outputNode.js`, `llmNode.js` — refactored onto BaseNode.
- Five new nodes demonstrating the abstraction's range:
  - `mathNode.js` — 2 inputs, 1 output, a select field
  - `filterNode.js` — 1 input, 1 output, a text field
  - `delayNode.js` — a numeric field
  - `conditionalNode.js` — 1 input, **2 outputs** (branching)
  - `noteNode.js` — **0 handles**, a checkbox + textarea

Field values are wired to `updateNodeField` in the zustand store (the starter
code's nodes tracked field values in local `useState` only and never actually
persisted them to the store — fixed this along the way).

## Part 2 — Styling
`nodes/BaseNode.css` gives every node a consistent card look (header, body,
handles) with a per-category accent color. `index.css` restyles the toolbar,
draggable node chips, canvas, and submit bar to match.

## Part 3 — Text Node Logic
`nodes/textNode.js`:
- Width grows with the longest line typed (capped at 420px); height grows via
  the textarea's own `scrollHeight`, recalculated in a `useLayoutEffect`.
- A regex (`/\{\{\s*([A-Za-z_$][A-Za-z0-9_$]*)\s*\}\}/g`) extracts unique
  `{{ variableName }}` tokens from the text on every keystroke and turns each
  into a target Handle on the left edge of the node.

## Part 4 — Backend Integration
- `frontend/src/submit.js` reads `nodes`/`edges` from the zustand store and
  POSTs them as JSON to `http://localhost:8000/pipelines/parse`, then shows
  the result in a plain `alert(...)`.
- `backend/main.py` accepts that payload, returns
  `{num_nodes, num_edges, is_dag}`. `is_dag` uses a classic 3-color
  (white/gray/black) DFS cycle check — a back edge to a GRAY node means a
  cycle, so the graph isn't a DAG.
- Added `CORSMiddleware` (dev server on :3000, API on :8000) and a
  `backend/requirements.txt`.
- **Note:** `zustand` was imported in the starter's `store.js` but missing
  from `package.json` — added it as a dependency.

## Running it
```
cd backend && pip install -r requirements.txt && uvicorn main:app --reload
cd frontend && npm i && npm start
```
