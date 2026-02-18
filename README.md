# random-project

A minimalist schoolwork tracker concept built with:
- **HTML + CSS + JavaScript** for the front-end list/calendar UI.
- **Java** for parsing text-message style updates into structured assignment data.

## What it does
- Shows assignment deadlines in a muted-color, minimalist layout.
- Supports both a **list view** and **calendar view**.
- Documents an SMS update format you can send every other day:

`CLASS | Assignment title | YYYY-MM-DD | status`

## Run the front-end demo
From the repo root:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Java parser
`src/main/java/tracker/TextUpdateParser.java` includes a small parser that can convert incoming text updates to a typed Java `Assignment` record.
