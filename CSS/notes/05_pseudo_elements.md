# 05 — CSS Pseudo-Elements

> **Level:** Intermediate · **Stage:** Stage 1 — CSS Basics & Selectors  
> **Overview:** Style specific parts of an element or insert decorative content before/after it using double-colon `::` pseudo-elements.  
> **Practice File:** [`psuedo-element-extra.html`](../Basic%20Selectors/psuedo-element-extra.html)

### In This Note (Basic → Advanced)
1. Syntax & The `:` vs `::` Rule
2. Part 1: Text Targeting (`::first-letter`, `::first-line`, `::placeholder`, `::selection`)
3. Part 2: Generated Content (`::before`, `::after`)
4. Quick Reference & `:` vs `::` Table

---

## Syntax & The `:` vs `::` Rule

Pseudo-elements let you style a **specific part** of an element, or **insert content** around it.

> **Key rule:** Pseudo-elements use **`::`** (double colon). Pseudo-classes use **`:`** (single colon).

```
selector::pseudo-element { property: value; }
```

---

## Part 1: Text Targeting

### `::first-letter` — Style First Letter

Styles only the **first letter** of a block element. Classic "drop cap" effect.

```css
p::first-letter {
  font-size: 3em;
  font-weight: bold;
  color: crimson;
  float: left;
  line-height: 1;
  margin-right: 4px;
}
```

**Output:** A large decorative capital letter at the start of a paragraph — like a newspaper drop cap.

---

### `::first-line` — Style First Line of Text

Styles only the **first rendered line** of a block of text. The "first line" adjusts if the window is resized.

```css
p::first-line {
  font-weight: bold;
  color: darkblue;
  font-size: 1.1em;
}
```

**Output:** The first line of every paragraph appears bold, dark blue, and slightly larger.

---

### `::placeholder` — Style Input Placeholder Text

Styles the placeholder text inside `<input>` and `<textarea>`.

```css
input::placeholder {
  color: #aaa;
  font-style: italic;
}
```

```html
<input type="text" placeholder="Enter your name…">
```

**Output:** The placeholder "Enter your name…" appears grey and italic.

---

### `::selection` — Style Highlighted Text

Styles the text the user **highlights/selects** with their mouse.

```css
::selection {
  background-color: dodgerblue;
  color: white;
}
```

**Output:** When the user highlights any text on the page, the highlight is blue with white text instead of the browser default.

---

## Part 2: Generated Content

### `::before` — Insert Content Before

Inserts generated content **before** the element's actual content. Requires `content: ""`.

```css
h2::before {
  content: "★ ";
  color: gold;
}
```

```html
<h2>Section Title</h2>
```

**Output:** `★ Section Title` — the star is injected before the text, not in the HTML.

---

### `::after` — Insert Content After

Inserts generated content **after** the element's actual content.

```css
a::after {
  content: " ↗";
  font-size: 0.8em;
  color: gray;
}
```

**Output:** Every link displays an arrow icon after it: `Visit site ↗`

> [!TIP]
> `::before` and `::after` are not in the DOM — they can't be selected by JavaScript. Use them for decorative content only.

---

## Quick Reference

| Pseudo-element     | What it targets                                |
|--------------------|------------------------------------------------|
| `::first-letter`   | The first letter of a block element            |
| `::first-line`     | The first rendered line of a block element     |
| `::placeholder`    | Placeholder text in inputs / textareas         |
| `::selection`      | Text the user has highlighted/selected         |
| `::before`         | Inserts content before the element's content   |
| `::after`          | Inserts content after the element's content    |

---

## `:` vs `::` — The Single Rule

| Type            | Colon   | Example          |
|-----------------|---------|------------------|
| Pseudo-class    | `:`     | `a:hover`        |
| Pseudo-element  | `::`    | `p::first-line`  |

> [!TIP]
> Browsers accept single `:` for older pseudo-elements (`::before`, `::after`, etc.) for legacy reasons. Always write `::` for pseudo-elements in new code.

---

**Navigation:** ← [Previous: 04 — Pseudo-Classes](04_pseudo_classes.md) | [🏠 Master Index](../../README.md) | [Next: 06 — Colors & Units](06_colors_units.md) →
