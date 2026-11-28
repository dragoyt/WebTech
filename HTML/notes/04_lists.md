# 04 — Lists

> **Level:** Basic · **Stage:** Stage 2 — Content & Media  
> **Overview:** Organize items cleanly using unordered bullet lists (`<ul>`), ordered numbered lists (`<ol>`), nested lists, and definition lists (`<dl>`).

### In This Note (Basic → Advanced)
1. Unordered List `<ul>`
2. Ordered List `<ol>`
3. Nested Lists
4. Definition List `<dl>`
5. Quick Reference

---

## Unordered List `<ul>`

**Purpose:** A bullet-point list where order doesn't matter.

```html
<ul>
  <li>HTML</li>
  <li>CSS</li>
  <li>JavaScript</li>
</ul>
```

**Output:**
```text
• HTML
• CSS
• JavaScript
```

### `type` Attribute (visual bullet style)

| Value | Bullet |
|-------|--------|
| `disc` (default) | ● filled circle |
| `circle` | ○ hollow circle |
| `square` | ■ filled square |

```html
<ul type="square">
  <li>Item A</li>
  <li>Item B</li>
</ul>
```

**Output:**
```text
■ Item A
■ Item B
```

> [!TIP] The `type` attribute is deprecated in HTML5 — prefer CSS `list-style-type` for styling.

---

## Ordered List `<ol>`

**Purpose:** A numbered list where sequence matters.

```html
<ol>
  <li>Boil water</li>
  <li>Add pasta</li>
  <li>Cook 10 minutes</li>
</ol>
```

**Output:**
```text
1. Boil water
2. Add pasta
3. Cook 10 minutes
```

### `type` Attribute

| Value | Numbering |
|-------|-----------|
| `1` (default) | 1, 2, 3 … |
| `A` | A, B, C … |
| `a` | a, b, c … |
| `I` | I, II, III … |
| `i` | i, ii, iii … |

```html
<ol type="A">
  <li>First</li>
  <li>Second</li>
  <li>Third</li>
</ol>
```

**Output:**
```text
A. First
B. Second
C. Third
```

### `start` Attribute — Begin from a custom number

```html
<ol type="1" start="5">
  <li>Fifth item</li>
  <li>Sixth item</li>
</ol>
```

**Output:**
```text
5. Fifth item
6. Sixth item
```

---

## Nested Lists

**Purpose:** A list inside another list (mix and match `<ul>` / `<ol>`).

```html
<ol>
  <li>Frontend
    <ul>
      <li>HTML</li>
      <li>CSS</li>
      <li>JavaScript</li>
    </ul>
  </li>
  <li>Backend
    <ul>
      <li>Node.js</li>
      <li>Python</li>
    </ul>
  </li>
</ol>
```

**Output:**
```text
1. Frontend
   • HTML
   • CSS
   • JavaScript
2. Backend
   • Node.js
   • Python
```

---

## Definition List `<dl>`

**Purpose:** A glossary/dictionary-style list of terms and their descriptions.

| Tag | Role |
|-----|------|
| `<dl>` | The list container |
| `<dt>` | Definition Term (the word/key) |
| `<dd>` | Definition Description (the explanation) |

```html
<dl>
  <dt>HTML</dt>
  <dd>HyperText Markup Language — structures web content.</dd>

  <dt>CSS</dt>
  <dd>Cascading Style Sheets — styles web content.</dd>

  <dt>JavaScript</dt>
  <dd>Scripting language that makes pages interactive.</dd>
</dl>
```

**Output:**
```text
HTML
    HyperText Markup Language — structures web content.
CSS
    Cascading Style Sheets — styles web content.
JavaScript
    Scripting language that makes pages interactive.
```

---

## Quick Reference

| Tag | Purpose |
|-----|---------|
| `<ul>` | Unordered (bulleted) list |
| `<ol>` | Ordered (numbered) list |
| `<li>` | List item (used in `<ul>` and `<ol>`) |
| `<dl>` | Definition list container |
| `<dt>` | Definition term |
| `<dd>` | Definition description |
| `type` attr on `<ul>` | disc / circle / square |
| `type` attr on `<ol>` | 1 / A / a / I / i |
| `start` attr on `<ol>` | Start numbering from N |

---

**Navigation:** ← [Previous: 03 — Special Characters (HTML Entities)](03_special_chars.md) | [🏠 Master Index](../../README.md) | [Next: 05 — Links & Images](05_links_images.md) →
