# 08 — CSS Box Model

> **Level:** Intermediate · **Stage:** Stage 3 — Box Model & Positioning  
> **Overview:** Understand the 4 layers of every HTML box (content, padding, border, margin), `box-sizing: border-box`, and `outline` vs `border`.  
> **Practice Files:** [`box.html`](../Basic%20Selectors/box.html) · [`box-more.html`](../Basic%20Selectors/box-more.html)

### In This Note (Basic → Advanced)
1. The 4 Layers Diagram
2. Content (`width` & `height`)
3. Padding
4. Border (`border` & `border-radius`)
5. Margin
6. Box Sizing (`content-box` vs `border-box`)
7. `outline` vs `border`
8. Quick Reference

---

Every HTML element is a **rectangular box**. The box model describes the 4 layers around content.

---

## The 4 Layers (Outside → In)

```text
+-----------------------------------------------+
|                   MARGIN                       |  ← Space outside the border (transparent)
|   +---------------------------------------+   |
|   |               BORDER                 |   |  ← Visible line around the element
|   |   +-------------------------------+  |   |
|   |   |           PADDING             |  |   |  ← Space inside border (inherits background)
|   |   |   +-----------------------+   |  |   |
|   |   |   |       CONTENT         |   |  |   |  ← Actual text/image (width × height)
|   |   |   +-----------------------+   |  |   |
|   |   +-------------------------------+  |   |
|   +---------------------------------------+   |
+-----------------------------------------------+
```

---

## 1. Content — `width` and `height`

By default, `width` and `height` apply to the **content area only**.

```css
div {
  width: 300px;
  height: 150px;
}
```

**Actual rendered size** = width + padding + border (unless `box-sizing: border-box` is set).

---

## 2. Padding — `padding` (Inner Space)

Space between content and the border. Inherits the element's background color.

```css
/* 1 value  — all sides */
padding: 20px;

/* 2 values — top/bottom | left/right */
padding: 10px 20px;

/* 3 values — top | left/right | bottom */
padding: 10px 20px 15px;

/* 4 values — top | right | bottom | left (clockwise) */
padding: 10px 20px 15px 5px;
```

---

## 3. Border — `border` & `border-radius`

### `border` — The Edge

```css
/* Shorthand: width | style | color */
border: 2px solid red;

/* Individual sides */
border-top: 1px dashed gray;
border-right: none;

/* Common styles */
border-style: solid | dashed | dotted | double | none;
```

### `border-radius` — Rounded Corners

```css
border-radius: 8px;         /* all corners */
border-radius: 50%;         /* circle (on a square element) */
border-radius: 8px 0 8px 0; /* top-left, top-right, bottom-right, bottom-left */
```

---

## 4. Margin — `margin` (Outer Space)

Space outside the border, pushing other elements away. Always transparent.

```css
/* Same shorthand as padding */
margin: 20px;
margin: 10px 20px;

/* Center a block element horizontally */
margin: 0 auto;
```

> [!TIP]
> `margin: 0 auto` centers a block element only if it has an explicit `width`. It does nothing on inline elements.

---

## 5. Box Sizing — `box-sizing` (The Most Important Property)

| Value          | `width` includes…                  | Default? |
|----------------|------------------------------------|----------|
| `content-box`  | Content only (padding & border add to total) | ✅ Yes |
| `border-box`   | Content + Padding + Border (width is the final size) | ❌ No |

```css
/* content-box (default) */
div {
  width: 300px;
  padding: 20px;
  border: 2px solid;
  /* Actual rendered width = 300 + 40 + 4 = 344px */
}

/* border-box (recommended) */
div {
  box-sizing: border-box;
  width: 300px;
  padding: 20px;
  border: 2px solid;
  /* Actual rendered width = exactly 300px */
}
```

**Standard reset (use at top of every CSS file):**
```css
* {
  box-sizing: border-box;
}
```

> [!TIP]
> `border-box` makes layout math predictable. Always use it.

---

## 6. `outline` vs `border`

| Feature         | `border`                        | `outline`                            |
|-----------------|---------------------------------|--------------------------------------|
| Takes up space  | ✅ Yes (affects layout)          | ❌ No (drawn outside, no layout shift)|
| Shorthand       | `border: 2px solid red`         | `outline: 2px solid blue`            |
| Per-side        | ✅ `border-top`, `border-left`   | ❌ Not possible                       |
| Common use      | Decorative box edges            | Focus indicators (accessibility)      |

```css
input:focus {
  outline: 2px solid dodgerblue;
  outline-offset: 2px; /* gap between element and outline */
}
```

> [!TIP]
> Never set `outline: none` on focusable elements without providing an alternative — it breaks keyboard accessibility.

---

## Quick Reference

| Property         | Layer / Role             | Key Value / Shorthand                                    |
|------------------|--------------------------|----------------------------------------------------------|
| `width` / `height` | Content area           | `300px`, `150px`                                         |
| `padding`        | Space inside border      | `10px 20px` (clockwise: top, right, bottom, left)        |
| `border`         | Visible edge             | `2px solid red` (`width \| style \| color`)              |
| `border-radius`  | Corner rounding          | `8px`, `50%` (circle)                                    |
| `margin`         | Space outside border     | `0 auto` (centers block with explicit width)             |
| `box-sizing`     | How `width` is calculated| `border-box` (recommended), `content-box` (default)      |
| `outline`        | Non-layout focus line    | `2px solid dodgerblue` + `outline-offset: 2px`           |

---

**Navigation:** ← [Previous: 07 — Typography](07_typography.md) | [🏠 Master Index](../../README.md) | [Next: 09 — Display & Position](09_display_position.md) →
