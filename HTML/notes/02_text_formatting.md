# 02 — Text Formatting

> **Level:** Basic · **Stage:** Stage 1 — Core Foundations  
> **Overview:** Format text in HTML using basic breaks and dividers, visual vs. semantic emphasis, highlights, scientific notation, quotes, and abbreviations.  
> **Practice File:** [`character_formatting.html`](../character_formatting.html)

### In This Note (Basic → Advanced)
1. Basic Line & Divider Tags (`<br>`, `<hr>`)
2. Bold (`<b>` vs `<strong>`)
3. Italic (`<i>` vs `<em>`)
4. Underline (`<u>`, `<ins>`)
5. Strikethrough (`<strike>`, `<del>`)
6. Highlight & Size (`<mark>`, `<big>`, `<small>`)
7. Subscript & Superscript (`<sub>`, `<sup>`)
8. Quotes & Abbreviations (`<q>`, `<abbr>`)
9. Quick Reference

---

## Basic Line & Divider Tags (`<br>`, `<hr>`)

### `<br>` — Line Break

```html
<p>Line one<br>Line two</p>
```

**Output:**
```text
Line one
Line two
```

### `<hr>` — Horizontal Rule

```html
<p>Section one</p>
<hr>
<p>Section two</p>
```

**Output:**
```text
Section one
────────────────────────────
Section two
```

---

## `<b>` vs `<strong>` — Bold

| Tag | Type | Meaning |
|-----|------|---------|
| `<b>` | Visual | Just bold styling, no semantic weight |
| `<strong>` | Semantic | Important content — screen readers emphasize it |

```html
<b>Bold text</b>
<strong>Important text</strong>
```

**Output:**
```text
Bold text
Important text
(both look bold; <strong> carries meaning)
```

---

## `<i>` vs `<em>` — Italic

| Tag | Type | Meaning |
|-----|------|---------|
| `<i>` | Visual | Italic styling only (terms, titles) |
| `<em>` | Semantic | Stressed emphasis — screen readers stress it |

```html
<i>Italicized text</i>
<em>Emphasized text</em>
```

**Output:**
```text
Italicized text
Emphasized text
(both look italic; <em> carries stress meaning)
```

---

## `<u>` and `<ins>` — Underline

```html
<u>Underlined text</u>
<ins>Inserted/added text</ins>
```

**Output:**
```text
Underlined text   (styled underline)
Inserted text     (underline — semantically means "newly inserted")
```

> [!TIP] Avoid `<u>` for general underlines — users mistake it for a hyperlink. Use CSS instead.

---

## `<strike>` / `<del>` — Strikethrough

```html
<strike>Old price: ₹999</strike>
<del>Deleted text</del>
```

**Output:**
```text
~~Old price: ₹999~~   (visual only, deprecated)
~~Deleted text~~      (semantic: content was removed)
```

---

## Highlight & Size (`<mark>`, `<big>`, `<small>`)

### `<mark>` — Highlight

```html
<p>The answer is <mark>42</mark>.</p>
```

**Output:**
```text
The answer is [42].   (yellow background highlight)
```

### `<big>` / `<small>`

```html
<big>Larger text</big>
<small>Fine print / copyright</small>
```

**Output:**
```text
Larger text   (one size up)
Fine print    (one size down)
```

---

## `<sub>` and `<sup>` — Subscript & Superscript

```html
<p>Water: H<sub>2</sub>O</p>
<p>Power: 2<sup>10</sup> = 1024</p>
```

**Output:**
```text
Water: H₂O
Power: 2¹⁰ = 1024
```

---

## Quotes & Abbreviations (`<q>`, `<abbr>`)

### `<q>` — Inline Quote

```html
<p>Einstein said <q>Imagination is more important than knowledge.</q></p>
```

**Output:**
```text
Einstein said "Imagination is more important than knowledge."
(browser adds quotation marks automatically)
```

### `<abbr>` — Abbreviation

```html
<p><abbr title="HyperText Markup Language">HTML</abbr> is easy.</p>
```

**Output:**
```text
HTML is easy.
(hover over "HTML" → tooltip shows "HyperText Markup Language")
```

---

## Quick Reference

| Tag | Effect |
|-----|--------|
| `<br>` | Line break |
| `<hr>` | Horizontal divider line |
| `<b>` | Bold (visual) |
| `<strong>` | Bold (semantic — important) |
| `<i>` | Italic (visual) |
| `<em>` | Italic (semantic — emphasis) |
| `<u>` | Underline |
| `<ins>` | Underline (inserted content) |
| `<strike>` / `<del>` | Strikethrough |
| `<mark>` | Highlighted text |
| `<big>` / `<small>` | Larger / smaller text |
| `<sub>` | Subscript (H₂O) |
| `<sup>` | Superscript (2¹⁰) |
| `<q>` | Inline quotation |
| `<abbr title="">` | Abbreviation with tooltip |

---

**Navigation:** ← [Previous: 01 — HTML Basics](01_basics.md) | [🏠 Master Index](../../README.md) | [Next: 03 — Special Characters (HTML Entities)](03_special_chars.md) →
