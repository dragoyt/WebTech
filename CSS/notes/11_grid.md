# 11 — CSS Grid

> **Level:** Advanced · **Stage:** Stage 4 — Modern Layouts & Motion  
> **Overview:** Create two-dimensional row-and-column layouts using grid tracks, `fr` units, line spanning, and named template areas.

### In This Note (Basic → Advanced)
1. Concept: 2D Grid Container vs Grid Items
2. Part 1: Container Properties (`display: grid`, `grid-template-columns`, `grid-template-rows`, `gap`, `justify-items`/`align-items`, `justify-content`/`align-content`)
3. Part 2: Item Properties (`grid-column`, `grid-row`, `grid-area`)
4. Part 3: Complete Examples (3-Column Card Layout, Holy Grail Layout)
5. Quick Reference

---

## Concept: 2D Grid Container vs Grid Items

CSS Grid is a **two-dimensional layout system** — it handles both rows and columns simultaneously. Applied to the parent with `display: grid`.

```
Parent = Grid Container   →   Children = Grid Items
```

---

## Part 1: Container Properties

### `display: grid`

```css
.container {
  display: grid;
}
```

---

### `grid-template-columns` — Define Columns

```css
.container {
  /* 3 equal columns using fr (fraction unit) */
  grid-template-columns: 1fr 1fr 1fr;

  /* Shorthand using repeat() */
  grid-template-columns: repeat(3, 1fr);

  /* Mixed: fixed sidebar + flexible main */
  grid-template-columns: 200px auto;

  /* 4 columns: two fixed, two flexible */
  grid-template-columns: 100px 1fr 1fr 100px;
}
```

**`fr`** = fraction of remaining space after fixed sizes are allocated.

---

### `grid-template-rows` — Define Rows

```css
.container {
  grid-template-rows: 80px 1fr 60px;    /* header / main / footer heights */
  grid-template-rows: repeat(3, 200px); /* 3 rows each 200px */
  grid-template-rows: auto;             /* rows size to content */
}
```

---

### `gap` / `column-gap` / `row-gap`

```css
.container {
  gap: 16px;           /* same gap between rows and columns */
  gap: 20px 10px;      /* row-gap | column-gap */
  row-gap: 20px;
  column-gap: 10px;
}
```

---

### `justify-items` and `align-items`

Align items **within their grid cell**.

```css
.container {
  justify-items: start | end | center | stretch; /* horizontal (default: stretch) */
  align-items:   start | end | center | stretch; /* vertical   (default: stretch) */
}
```

---

### `justify-content` and `align-content`

Align the **entire grid** within the container (when grid is smaller than container).

```css
.container {
  justify-content: start | end | center | space-between | space-evenly;
  align-content:   start | end | center | space-between | space-evenly;
}
```

---

## Part 2: Item Properties

### `grid-column` — Column Span

Specifies which grid lines the item starts and ends on.

```css
.item {
  grid-column: 1 / 3;  /* from line 1 to line 3 → spans 2 columns */
  grid-column: 1 / -1; /* from first to last line → spans ALL columns */
  grid-column: span 2; /* span 2 columns from wherever it starts */
}
```

---

### `grid-row` — Row Span

```css
.item {
  grid-row: 1 / 3;    /* from row line 1 to 3 → spans 2 rows */
  grid-row: span 2;   /* span 2 rows */
}
```

---

### `grid-area` — Named Area Placement

```css
.item {
  grid-area: 1 / 1 / 3 / 3;  /* row-start / col-start / row-end / col-end */
}

/* Or with named template areas (see Holy Grail example below) */
.header { grid-area: header; }
```

---

## Part 3: Complete Examples

### Example 1: 3-Column Card Layout

```html
<div class="grid-container">
  <div class="card">Card 1</div>
  <div class="card">Card 2</div>
  <div class="card">Card 3</div>
  <div class="card">Card 4</div>
  <div class="card">Card 5</div>
  <div class="card">Card 6</div>
</div>
```

```css
.grid-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.card {
  background: #f0f0f0;
  padding: 1.5rem;
  border-radius: 8px;
  text-align: center;
}
```

**Output:**
```text
[ Card 1 ]  [ Card 2 ]  [ Card 3 ]
[ Card 4 ]  [ Card 5 ]  [ Card 6 ]
```

---

### Example 2: Holy Grail Layout

Classic layout: full-width header, sidebar + main + aside, full-width footer.

```html
<div class="page">
  <header>Header</header>
  <nav>Sidebar</nav>
  <main>Main Content</main>
  <aside>Aside</aside>
  <footer>Footer</footer>
</div>
```

```css
.page {
  display: grid;
  grid-template-columns: 200px 1fr 160px;
  grid-template-rows: 60px 1fr 50px;
  grid-template-areas:
    "header  header  header"
    "nav     main    aside"
    "footer  footer  footer";
  min-height: 100vh;
  gap: 0;
}

header { grid-area: header; background: #333; color: white; }
nav    { grid-area: nav;    background: #eee; }
main   { grid-area: main;   padding: 1rem;   }
aside  { grid-area: aside;  background: #f5f5f5; }
footer { grid-area: footer; background: #333; color: white; }
```

**Output:**
```text
+-------------------------------------+
|           HEADER (full width)       |
+----------+--------------+-----------+
| Sidebar  |     Main     |   Aside   |
| (200px)  |    (1fr)     |  (160px)  |
+----------+--------------+-----------+
|           FOOTER (full width)       |
+-------------------------------------+
```

---

## Quick Reference

| Property                  | Applies to  | Example value                   |
|---------------------------|-------------|---------------------------------|
| `grid-template-columns`   | Container   | `repeat(3, 1fr)`, `200px auto`  |
| `grid-template-rows`      | Container   | `80px 1fr 60px`                 |
| `gap`                     | Container   | `16px`, `20px 10px`             |
| `justify-items`           | Container   | `center`, `stretch`             |
| `align-items`             | Container   | `center`, `stretch`             |
| `justify-content`         | Container   | `center`, `space-between`       |
| `align-content`           | Container   | `center`, `space-evenly`        |
| `grid-column`             | Item        | `1 / 3`, `span 2`, `1 / -1`    |
| `grid-row`                | Item        | `1 / 3`, `span 2`              |
| `grid-area`               | Item        | `header`, `1 / 1 / 3 / 3`      |

> [!TIP]
> Use **Flexbox** for one-dimensional layouts (a row of buttons, a navbar). Use **Grid** for two-dimensional layouts (page structure, card grids).

---

**Navigation:** ← [Previous: 10 — Flexbox](10_flexbox.md) | [🏠 Master Index](../../README.md) | [Next: 12 — Transitions, Transforms & Animations](12_transitions_animations.md) →
