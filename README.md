A drag-and-drop pipeline builder (React + reactflow) with a FastAPI backend that validates the pipeline is a DAG.

What's implemented

Part 1 — Node Abstraction frontend/src/nodes/BaseNode.js is a single shared component driven by a spec object (title, category, inputs, outputs, fields). Every node — Input, Output, LLM, and 5 new ones (Math, Filter, Delay, Conditional, Note) — is a small file that just describes itself.

Part 2 — Styling frontend/src/nodes/BaseNode.css gives every node a consistent card look with a per-category accent color; frontend/src/index.css restyles the toolbar, draggable node chips, canvas, and submit bar to match.

Part 3 — Text Node Logic frontend/src/nodes/textNode.js:

The node's width/height grow as you type.
Typing {{ variableName }} creates a new target Handle on the left edge of the node for each unique variable name.

Part 4 — Backend Integration

frontend/src/submit.js sends { nodes, edges } to POST /pipelines/parse.
backend/main.py returns { num_nodes, num_edges, is_dag }, computing is_dag via a DFS cycle check (white/gray/black coloring).
Result is shown in an alert after clicking Submit.
Running it

Backend

bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload

Runs on http://localhost:8000

Frontend (in a separate terminal)

bash
cd frontend
npm i
npm start

Runs on http://localhost:3000 and opens automatically.

Start the backend first — the Submit button calls http://localhost:8000/pipelines/parse directly.

Notes
zustand is used for state management (frontend/src/store.js) — it was already imported in the starter code but missing from package.json; added it as a dependency.
See SOLUTION_NOTES.md for a more detailed breakdown of each part.
