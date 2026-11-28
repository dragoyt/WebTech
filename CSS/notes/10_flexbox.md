# 10 — CSS Flexbox

> **Level:** Advanced · **Stage:** Stage 4 — Modern Layouts & Motion  
> **Overview:** Build flexible one-dimensional row and column layouts using flex container and flex item properties.

### In This Note (Basic → Advanced)
1. Concept: Flex Container vs Flex Items
2. Part 1: Container Properties (`display: flex`, `flex-direction`, `justify-content`, `align-items`, `flex-wrap`, `gap`)
3. Part 2: Item Properties (`flex-grow`, `flex-shrink`, `flex-basis`, `flex: 1`, `align-self`, `order`)
4. Part 3: Complete Examples (Navbar, Equal Card Row)
5. Quick Reference

---

## Concept: Flex Container vs Flex Items

Flexbox is a **one-dimensional layout system** — it lays items out in a row or a column. Applied to the parent container with `display: flex`.

```
Parent = Flex Container   →   Children = Flex Items
```

---

## Part 1: Container Properties

Applied to the **parent element** (`display: flex`).

### `display: flex` — Enable Flex Container

```css
.container {
  display: flex;
}
```

---

### `flex-direction` — Main Axis Direction

```css
.container {
  display: flex;
  flex-direction: row;            /* → default: left to right */
  /* flex-direction: row-reverse;    ← right to left */
  /* flex-direction: column;         ↓ top to bottom */
  /* flex-direction: column-reverse; ↑ bottom to top */
}
```

---

### `justify-content` — Align Along Main Axis

```css
.container {
  justify-content: flex-start;    /* items at start (default) */
  justify-content: flex-end;      /* items at end */
  justify-content: center;        /* items centered */
  justify-content: space-between; /* equal space between items, none at edges */
  justify-content: space-around;  /* equal space around items */
  justify-content: space-evenly;  /* equal space between AND at edges */
}
```

---

### `align-items` — Align Along Cross Axis

(Cross axis = perpendicular to main axis)

```css
.container {
  align-items: stretch;     /* items fill cross-axis height (default) */
  align-items: flex-start;  /* items at top of cross axis */
  align-items: flex-end;    /* items at bottom of cross axis */
  align-items: center;      /* items centered on cross axis */
  align-items: baseline;    /* items aligned by their text baseline */
}
```

---

### `flex-wrap` — Wrapping

```css
.container {
  flex-wrap: nowrap;   /* all items in one line, may overflow (default) */
  flex-wrap: wrap;     /* items wrap to next line when needed */
}
```

---

### `gap` — Space Between Items

```css
.container {
  gap: 16px;            /* same gap in all directions */
  gap: 10px 20px;       /* row-gap | column-gap */
  row-gap: 10px;
  column-gap: 20px;
}
```

---

## Part 2: Item Properties

Applied to **children** (flex items).

### `flex-grow` — How Much Item Grows

Default `0` (don't grow). `1` means take up remaining space. Items with higher value get proportionally more space.

```css
.item-a { flex-grow: 1; }  /* gets 1 share of free space */
.item-b { flex-grow: 2; }  /* gets 2 shares — twice as wide */
```

---

### `flex-shrink` — How Much Item Shrinks

Default `1` (can shrink). `0` = never shrink below `flex-basis`.

```css
.item { flex-shrink: 0; } /* won't shrink, may cause overflow */
```

---

### `flex-basis` — Default Size Before Growing/Shrinking

```css
.item { flex-basis: 200px; } /* starts at 200px, then grows/shrinks */
.item { flex-basis: auto; }  /* use item's content width (default) */
```

---

### `flex: 1` — Shorthand

Shorthand for `flex-grow: 1; flex-shrink: 1; flex-basis: 0`.

```css
.item { flex: 1; }   /* equal-width items */
```

---

### `align-self` — Override `align-items` for One Item

```css
.special { align-self: flex-end; }  /* this item goes to the bottom */
```

---

### `order` — Visual Order

Default `0`. Lower number = appears first. Can be negative.

```css
.first  { order: -1; } /* moves to front */
.last   { order: 1;  } /* moves to back */
```

---

## Part 3: Complete Examples

### Flexbox Navbar

```html
<nav class="navbar">
  <div class="logo">MyBrand</div>
  <ul class="nav-links">
    <li><a href="#">Home</a></li>
    <li><a href="#">About</a></li>
    <li><a href="#">Contact</a></li>
  </ul>
</nav>
```

```css
.navbar {
  display: flex;
  justify-content: space-between;  /* logo left, links right */
  align-items: center;             /* vertical center */
  padding: 1rem 2rem;
  background: #333;
  color: white;
}

.nav-links {
  display: flex;
  gap: 1.5rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.nav-links a {
  color: white;
  text-decoration: none;
}
```

**Output:** Horizontal navbar with logo on left, links on right, all vertically centered.

---

### Equal Card Row

```html
<div class="card-row">
  <div class="card">Card 1</div>
  <div class="card">Card 2</div>
  <div class="card">Card 3</div>
</div>
```

```css
.card-row {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.card {
  flex: 1;               /* equal width, grow to fill */
  min-width: 200px;      /* wraps on small screens */
  padding: 1.5rem;
  background: #f5f5f5;
  border-radius: 8px;
  text-align: center;
}
```

**Output:** Three equal-width cards in a row; they wrap below each other on narrow screens.

---

## Quick Reference

| Property           | Applies to  | Key values                                           |
|--------------------|-------------|------------------------------------------------------|
| `flex-direction`   | Container   | `row`, `column`, `row-reverse`, `column-reverse`     |
| `justify-content`  | Container   | `center`, `space-between`, `space-evenly`            |
| `align-items`      | Container   | `center`, `flex-start`, `flex-end`, `stretch`        |
| `flex-wrap`        | Container   | `nowrap`, `wrap`                                     |
| `gap`              | Container   | `16px`, `1rem`                                       |
| `flex-grow`        | Item        | `0` (default), `1`, `2`…                             |
| `flex-shrink`      | Item        | `1` (default), `0` (no shrink)                       |
| `flex-basis`       | Item        | `auto`, `200px`, `50%`                               |
| `flex`             | Item        | `1` (shorthand for 1 1 0)                            |
| `align-self`       | Item        | `center`, `flex-end`, `flex-start`                   |
| `order`            | Item        | `0` (default), negative = earlier                    |

---

**Navigation:** ← [Previous: 09 — Display & Position](09_display_position.md) | [🏠 Master Index](../../README.md) | [Next: 11 — CSS Grid](11_grid.md) →
