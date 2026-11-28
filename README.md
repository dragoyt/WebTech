# 📚 WebTech Notes — Master Index (Basic → Advanced)

> Your one-stop QSpiders-style revision hub for **HTML**, **CSS**, and **JavaScript**, structured strictly from **Basic → Intermediate → Advanced**.  
> Start at `#1`, follow the **In This Note** roadmap inside each file, check the linked practice file, and click **Next →** at the bottom.

---

## 🗺 Workspace Structure

```text
WebTech/
├── README.md                  ← You are here (Master Index & Study Roadmap)
├── HTML/
│   ├── notes/                 ← 01 → 09 (Core Foundations → Semantic HTML5)
│   └── *.html                 ← Practice files (character_formatting, imgTag, mediaTag, specialChar)
├── CSS/
│   ├── notes/                 ← 01 → 12 (Intro & Selectors → Flexbox, Grid & Animations)
│   └── Basic Selectors/       ← Practice files (selector, combinators, box, transitions, etc.)
└── JavaScripts/
    ├── notes/                 ← 01 → 12 (Variables & Loops → DOM, Events, Promises & Fetch)
    ├── *.js / *.html          ← Core practice scripts & Promise.html
    ├── DOM/                   ← DOM & EventListener practice pages
    ├── SyncAsync/             ← Timer & async practice files
    ├── Weather/               ← Real-world Fetch API project
    └── old/                   ← Original raw class notes kept for reference
```

**Tip:** Open any `.md` file in VS Code and press `Cmd+Shift+V` for clean Markdown preview, or follow the `← Previous | Master Index | Next →` footer at the bottom of every note.

---

## 🌐 HTML (9 Topics — Basic → Advanced)

| # | Stage | Level | Topic | Notes File | Practice File |
|---|-------|-------|-------|------------|---------------|
| 1 | Core Foundations | Basic | Page Basics & Structure | [01_basics.md](HTML/notes/01_basics.md) | — |
| 2 | Core Foundations | Basic | Text & Character Formatting | [02_text_formatting.md](HTML/notes/02_text_formatting.md) | [character_formatting.html](HTML/character_formatting.html) |
| 3 | Core Foundations | Basic | Special Characters (Entities) | [03_special_chars.md](HTML/notes/03_special_chars.md) | [specialChar.html](HTML/specialChar.html) |
| 4 | Content & Media | Basic | Lists (`<ul>`, `<ol>`, `<dl>`) | [04_lists.md](HTML/notes/04_lists.md) | — |
| 5 | Content & Media | Intermediate | Links & Images (`<a>`, `<img>`) | [05_links_images.md](HTML/notes/05_links_images.md) | [imgTag.html](HTML/imgTag.html) |
| 6 | Content & Media | Intermediate | Media (`<video>`, `<audio>`, `<iframe>`) | [06_media.md](HTML/notes/06_media.md) | [mediaTag.html](HTML/mediaTag.html) |
| 7 | Structured Data & Input | Intermediate | Tables | [07_tables.md](HTML/notes/07_tables.md) | — |
| 8 | Structured Data & Input | Advanced | Forms & Input Controls | [08_forms.md](HTML/notes/08_forms.md) | — |
| 9 | Modern HTML5 Layout | Advanced | Semantic HTML & Layout | [09_semantic_html.md](HTML/notes/09_semantic_html.md) | — |

---

## 🎨 CSS (12 Topics — Basic → Advanced)

| # | Stage | Level | Topic | Notes File | Practice File |
|---|-------|-------|-------|------------|---------------|
| 1 | CSS Basics & Selectors | Basic | Introduction & How CSS Works | [01_introduction.md](CSS/notes/01_introduction.md) | — |
| 2 | CSS Basics & Selectors | Basic | Basic Selectors | [02_selectors.md](CSS/notes/02_selectors.md) | [selector.html](CSS/Basic%20Selectors/selector.html) |
| 3 | CSS Basics & Selectors | Basic | Combinators | [03_combinators.md](CSS/notes/03_combinators.md) | [combinators.html](CSS/Basic%20Selectors/combinators.html) |
| 4 | CSS Basics & Selectors | Intermediate | Pseudo-classes (`:`) | [04_pseudo_classes.md](CSS/notes/04_pseudo_classes.md) | [psuedo-element.html](CSS/Basic%20Selectors/psuedo-element.html) |
| 5 | CSS Basics & Selectors | Intermediate | Pseudo-elements (`::`) | [05_pseudo_elements.md](CSS/notes/05_pseudo_elements.md) | [psuedo-element-extra.html](CSS/Basic%20Selectors/psuedo-element-extra.html) |
| 6 | Styling Foundations | Basic | Colors & Units | [06_colors_units.md](CSS/notes/06_colors_units.md) | — |
| 7 | Styling Foundations | Basic | Typography & Text Styling | [07_typography.md](CSS/notes/07_typography.md) | — |
| 8 | Box Model & Positioning | Intermediate | Box Model | [08_box_model.md](CSS/notes/08_box_model.md) | [box.html](CSS/Basic%20Selectors/box.html) · [box-more.html](CSS/Basic%20Selectors/box-more.html) |
| 9 | Box Model & Positioning | Intermediate | Display & Position | [09_display_position.md](CSS/notes/09_display_position.md) | — |
| 10 | Modern Layouts & Motion | Advanced | Flexbox (1D Layout) | [10_flexbox.md](CSS/notes/10_flexbox.md) | — |
| 11 | Modern Layouts & Motion | Advanced | CSS Grid (2D Layout) | [11_grid.md](CSS/notes/11_grid.md) | — |
| 12 | Modern Layouts & Motion | Advanced | Transitions, Transforms & Animations | [12_transitions_animations.md](CSS/notes/12_transitions_animations.md) | [trabsition_properties.html](CSS/Basic%20Selectors/trabsition_properties.html) · [rotate-trasition.html](CSS/Basic%20Selectors/rotate-trasition.html) |

---

## ⚡ JavaScript (12 Topics — Basic → Advanced)

| # | Stage | Level | Topic | Notes File | Practice File |
|---|-------|-------|-------|------------|---------------|
| 1 | Core JS Foundations | Basic | Variables, Data Types & Coercion | [01_variables_datatypes.md](JavaScripts/notes/01_variables_datatypes.md) | — |
| 2 | Core JS Foundations | Basic | Operators | [02_operators.md](JavaScripts/notes/02_operators.md) | [operators.js](JavaScripts/operators.js) |
| 3 | Core JS Foundations | Basic | Loops & Control Flow | [03_loops.md](JavaScripts/notes/03_loops.md) | [looping.js](JavaScripts/looping.js) |
| 4 | Core JS Foundations | Intermediate | Functions & Closures | [04_functions.md](JavaScripts/notes/04_functions.md) | [functions.js](JavaScripts/functions.js) |
| 5 | Built-in Data Types & Methods | Basic / Int. | Strings & Methods | [05_strings.md](JavaScripts/notes/05_strings.md) | [string.js](JavaScripts/string.js) |
| 6 | Built-in Data Types & Methods | Intermediate | Arrays & Methods | [06_arrays.md](JavaScripts/notes/06_arrays.md) | [array.js](JavaScripts/array.js) |
| 7 | Built-in Data Types & Methods | Intermediate | Objects & Methods | [07_objects.md](JavaScripts/notes/07_objects.md) | [objects.js](JavaScripts/objects.js) |
| 8 | Browser DOM & Events | Intermediate | DOM Manipulation | [08_dom.md](JavaScripts/notes/08_dom.md) | [DOM/](JavaScripts/DOM/) |
| 9 | Browser DOM & Events | Intermediate | Events & Event Listeners | [09_events.md](JavaScripts/notes/09_events.md) | [eventListener.html](JavaScripts/DOM/eventListeners/eventListener.html) · [onChange.html](JavaScripts/DOM/onChange.html) · [onSubmit.html](JavaScripts/DOM/onSubmit.html) |
| 10 | Asynchronous JS & APIs | Advanced | Sync vs Async & Timers | [10_sync_async.md](JavaScripts/notes/10_sync_async.md) | [timeFunction.js](JavaScripts/SyncAsync/timeFunction.js) · [example.html](JavaScripts/SyncAsync/example.html) |
| 11 | Asynchronous JS & APIs | Advanced | Promises & Async/Await | [11_promises.md](JavaScripts/notes/11_promises.md) | [Promise.html](JavaScripts/Promise.html) |
| 12 | Asynchronous JS & APIs | Advanced | Fetch API & HTTP Requests | [12_fetch_api.md](JavaScripts/notes/12_fetch_api.md) | [weather.html](JavaScripts/Weather/weather.html) |

---

## 📋 Revision Checklist

Use this to track your progress from **Basic → Advanced**:

### HTML
- [ ] 01 — Page Basics & Structure
- [ ] 02 — Text & Character Formatting
- [ ] 03 — Special Characters (Entities)
- [ ] 04 — Lists (`<ul>`, `<ol>`, `<dl>`)
- [ ] 05 — Links & Images
- [ ] 06 — Media (`<video>`, `<audio>`, `<iframe>`)
- [ ] 07 — Tables
- [ ] 08 — Forms & Input Controls
- [ ] 09 — Semantic HTML & Layout

### CSS
- [ ] 01 — Introduction & How CSS Works
- [ ] 02 — Basic Selectors (Tag, ID, Class, Group, Universal)
- [ ] 03 — Combinators (Descendant, Child, Adjacent, General Sibling)
- [ ] 04 — Pseudo-classes (`:`)
- [ ] 05 — Pseudo-elements (`::`)
- [ ] 06 — Colors & Units
- [ ] 07 — Typography & Text Styling
- [ ] 08 — Box Model
- [ ] 09 — Display & Positioning
- [ ] 10 — Flexbox
- [ ] 11 — CSS Grid
- [ ] 12 — Transitions, Transforms & Animations

### JavaScript
- [ ] 01 — Variables, Data Types & Coercion
- [ ] 02 — Operators
- [ ] 03 — Loops & Control Flow
- [ ] 04 — Functions, Callbacks, HOFs & Closures
- [ ] 05 — Strings & String Methods
- [ ] 06 — Arrays & Array Methods (`map`, `filter`, `reduce`)
- [ ] 07 — Objects & Object Methods
- [ ] 08 — DOM Manipulation
- [ ] 09 — Events & Event Listeners
- [ ] 10 — Synchronous vs Asynchronous JS & Timers
- [ ] 11 — Promises & Async/Await
- [ ] 12 — Fetch API & HTTP Requests

---

## 🔥 Recommended Revision Strategy

Follow the sequential order from start to finish:

```text
HTML (01 → 09) ──▶ CSS (01 → 12) ──▶ JavaScript (01 → 12)
```

If you're short on time before interviews or mocks, focus on these high-weightage topics first:

| Priority | Topic | Why |
|----------|-------|-----|
| 🔴 High | HTML Forms & Semantic Tags | Core interview & project basics |
| 🔴 High | CSS Selectors, Box Model & Flexbox | Asked in almost every frontend round |
| 🔴 High | JS Functions, Arrays (`map`/`filter`/`reduce`) & Objects | Top QSpiders JS mock topics |
| 🔴 High | JS DOM + Events | Core browser interactivity |
| 🔴 High | JS Promises, Async/Await & Fetch API | Modern async JS & API integration |
| 🟡 Medium | CSS Display/Position & Grid | Layout mastery |
| 🟢 Bonus | CSS Transitions & Animations | UI polish |

---

*Last updated: November 2026*
