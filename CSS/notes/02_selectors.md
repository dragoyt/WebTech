# 02 — CSS Selectors

> **Level:** Basic · **Stage:** Stage 1 — CSS Basics & Selectors  
> **Overview:** Target specific HTML elements using tag, ID, class, group, and universal selectors.  
> **Practice File:** [`selector.html`](../Basic%20Selectors/selector.html)

### In This Note (Basic → Advanced)
1. What are Selectors?
2. Part 1: Single-Target Selectors (Tag, ID `#id`, Class `.class`)
3. Part 2: Multi-Target Selectors (Group `A, B, C`, Universal `*`)
4. Quick Reference

---

## What are Selectors?

Selectors tell CSS **which HTML element(s) to style**.

---

## Part 1: Single-Target Selectors

### 1. Tag / Element Selector

Targets **all elements** of that tag type.

```css
p {
  color: navy;
  font-size: 16px;
}
```

```html
<p>This turns navy.</p>
<p>This also turns navy.</p>
```

**Output:** Every `<p>` on the page becomes navy, 16px.

---

### 2. ID Selector — `#id`

Targets **one unique element** (IDs must be unique per page).

```css
#main-title {
  font-size: 36px;
  color: crimson;
}
```

```html
<h1 id="main-title">Hello World</h1>
<h1>Not affected</h1>
```

**Output:** Only the first `<h1>` is styled.

> [!TIP]
> Use IDs for unique landmark elements (header, hero). Prefer classes for styling — IDs carry high specificity that's hard to override.

---

### 3. Class Selector — `.class`

Targets **any element** with that class. Reusable on multiple elements.

```css
.highlight {
  background-color: yellow;
  font-weight: bold;
}
```

```html
<p class="highlight">I'm highlighted.</p>
<span class="highlight">Me too.</span>
<p>Not me.</p>
```

**Output:** The `<p>` and `<span>` both get a yellow background.

An element can have **multiple classes**:
```html
<p class="highlight large-text">Multiple classes</p>
```

---

## Part 2: Multi-Target Selectors

### 4. Group Selector — `A, B, C`

Applies the **same styles to multiple selectors** at once. Comma-separated.

```css
h1, h2, p {
  font-family: Arial, sans-serif;
  margin: 0;
}
```

```html
<h1>Heading 1</h1>
<h2>Heading 2</h2>
<p>Paragraph</p>
```

**Output:** All three elements get `Arial` font and zero margin.

---

### 5. Universal Selector — `*`

Targets **every element** on the page.

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
```

**Output:** Resets margin and padding on all elements. Commonly used as a CSS reset at the top of a stylesheet.

> [!TIP]
> `* { box-sizing: border-box; }` is a standard best-practice reset — it makes width/height calculations predictable.

---

## Quick Reference

| Selector   | Syntax         | Targets                        |
|------------|----------------|--------------------------------|
| Tag        | `p { }`        | All `<p>` elements             |
| ID         | `#myId { }`    | The element with that ID       |
| Class      | `.myClass { }` | All elements with that class   |
| Group      | `h1, h2 { }`   | All listed selectors           |
| Universal  | `* { }`        | Every element on the page      |

---

**Navigation:** ← [Previous: 01 — CSS Introduction](01_introduction.md) | [🏠 Master Index](../../README.md) | [Next: 03 — Combinators](03_combinators.md) →
