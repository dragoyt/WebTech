# 09 — CSS Display & Position

> **Level:** Intermediate · **Stage:** Stage 3 — Box Model & Positioning  
> **Overview:** Control how elements participate in layout with `display`, position elements precisely with `position`, and manage overlap with `z-index`.

### In This Note (Basic → Advanced)
1. Part 1: Display (`block`, `inline`, `inline-block`, `none`, `flex`, `grid`)
2. Part 2: Position (`static`, `relative`, `absolute`, `fixed`, `sticky`)
3. Part 3: Stacking (`z-index`)
4. Quick Reference

---

## Part 1: Display

The `display` property controls **how an element participates in layout**.

### `block`

Takes up the **full available width**, always starts on a **new line**. Can set `width` and `height`.

```css
div { display: block; }
```

**Default block elements:** `div`, `p`, `h1`–`h6`, `ul`, `li`, `section`, `header`

```html
<div>Block 1</div>  <!-- line break here automatically -->
<div>Block 2</div>
```

---

### `inline`

Takes up **only as much width as its content**. Does NOT start a new line. Width and height have **no effect**.

```css
span { display: inline; }
```

**Default inline elements:** `span`, `a`, `strong`, `em`, `img`, `input`

```html
<span>Inline 1</span> <span>Inline 2</span>  <!-- side by side -->
```

---

### `inline-block`

**Inline** (sits in a line) but **respects width/height** like a block.

```css
.badge {
  display: inline-block;
  width: 80px;
  height: 30px;
  background: dodgerblue;
  color: white;
  text-align: center;
}
```

**Output:** Elements sit side by side but you can control their size.

---

### `none`

**Hides the element completely** — it is removed from layout (no space reserved).

```css
.hidden { display: none; }
```

> [!TIP]
> `display: none` removes the element from layout. `visibility: hidden` hides it but **keeps the space**. Choose based on whether you need to preserve the gap.

---

### `flex`

Turns the element into a **flex container**. Children become flex items. Covered in detail in [`10_flexbox.md`](10_flexbox.md).

```css
.container { display: flex; }
```

---

### `grid`

Turns the element into a **grid container**. Covered in detail in [`11_grid.md`](11_grid.md).

```css
.container { display: grid; }
```

---

## Part 2: Position

The `position` property controls **how an element is placed** in the document.

### `static` — Default

Normal document flow. `top`/`right`/`bottom`/`left` have **no effect**.

```css
div { position: static; } /* this is the default */
```

---

### `relative` — Offset from Normal Position

Element stays in the normal flow but can be **nudged** using `top`/`left`/`right`/`bottom`. The original space is preserved.

```css
.nudged {
  position: relative;
  top: 10px;    /* moves down 10px from its normal position */
  left: 20px;   /* moves right 20px from its normal position */
}
```

**Output:** Element moves visually, but its original space in the layout remains.

---

### `absolute` — Positioned to Nearest Ancestor

Removed from normal flow. Positioned relative to the **nearest ancestor with `position` other than `static`** (or the viewport if none exists).

```css
.parent {
  position: relative; /* creates the reference point */
}

.child {
  position: absolute;
  top: 0;
  right: 0;    /* pins to top-right corner of .parent */
}
```

**Output:** Child floats to corner of its positioned parent. No space is reserved in the layout.

---

### `fixed` — Fixed to Viewport

Removed from normal flow. **Stays in place even when scrolling**. Positioned relative to the browser window.

```css
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  background: white;
  z-index: 100;
}
```

**Output:** Navigation bar stays at the top of the screen as the user scrolls.

---

### `sticky` — Relative Until Scroll Threshold

Acts like `relative` until the scroll position reaches a threshold, then acts like `fixed`.

```css
.section-header {
  position: sticky;
  top: 0;             /* sticks when it reaches 0px from the top */
  background: white;
}
```

**Output:** Element scrolls normally then "sticks" to the top of the viewport when reached.

> [!TIP]
> `sticky` requires a defined `top`, `bottom`, `left`, or `right` to work. It also needs a scrollable ancestor with defined height.

---

## Part 3: Stacking

### `z-index` — Stacking Order

Controls which element appears **on top** when elements overlap. Higher value = closer to viewer. Only works on positioned elements (`relative`, `absolute`, `fixed`, `sticky`).

```css
.modal-overlay { position: fixed; z-index: 100; }
.modal-box     { position: fixed; z-index: 101; }
.tooltip       { position: absolute; z-index: 50; }
```

**Output:** Modal box appears above its overlay, both above most other content.

---

## Quick Reference

| `display`      | Behavior                                         |
|----------------|--------------------------------------------------|
| `block`        | Full width, new line, respects width/height      |
| `inline`       | Content width only, no new line, ignores W/H     |
| `inline-block` | Inline placement, respects width/height          |
| `none`         | Element removed from layout entirely             |

| `position`  | Reference point                              | In flow? |
|-------------|----------------------------------------------|----------|
| `static`    | Normal flow (default)                        | ✅       |
| `relative`  | Its own normal position                      | ✅       |
| `absolute`  | Nearest positioned ancestor (or viewport)    | ❌       |
| `fixed`     | Viewport                                     | ❌       |
| `sticky`    | Normal flow → viewport on scroll threshold   | ✅       |

---

**Navigation:** ← [Previous: 08 — Box Model](08_box_model.md) | [🏠 Master Index](../../README.md) | [Next: 10 — Flexbox](10_flexbox.md) →
