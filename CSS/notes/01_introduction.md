# 01 — CSS Introduction

> **Level:** Basic · **Stage:** Stage 1 — CSS Basics & Selectors  
> **Overview:** Learn what CSS is, how CSS syntax and comments work, the 3 ways to apply CSS, and how specificity decides which rule wins.

### In This Note (Basic → Advanced)
1. What is CSS?
2. CSS Syntax
3. Comments
4. 3 Ways to Apply CSS (Inline → Internal → External)
5. Specificity & Priority Rules
6. Quick Reference

---

## 1. What is CSS?

**CSS (Cascading Style Sheets)** controls the visual presentation of HTML elements — colors, fonts, layout, spacing, and more. It separates content (HTML) from design (CSS).

---

## 2. CSS Syntax

```
selector {
  property: value;
  property: value;
}
```

| Part       | Example        | Meaning                        |
|------------|----------------|--------------------------------|
| Selector   | `p`            | Which element(s) to style      |
| Property   | `color`        | What aspect to change          |
| Value      | `red`          | What to change it to           |

```css
h1 {
  color: navy;
  font-size: 32px;
}
```

---

## 3. Comments

```css
/* This is a single-line comment */

/*
  This is a
  multi-line comment
*/

p {
  color: red; /* inline comment next to a rule */
}
```

Comments are ignored by the browser and are for developer notes only.

---

## 4. 3 Ways to Apply CSS

### 1. Inline CSS
Directly on the element via the `style` attribute. Highest specificity, hardest to maintain.

```html
<p style="color: red; font-size: 18px;">Hello</p>
```

### 2. Internal CSS
Inside a `<style>` tag in the `<head>`. Scoped to one HTML file.

```html
<head>
  <style>
    p {
      color: red;
      font-size: 18px;
    }
  </style>
</head>
```

### 3. External CSS
A separate `.css` file linked with `<link>`. Best practice — reusable across pages.

```html
<head>
  <link rel="stylesheet" href="styles.css">
</head>
```

```css
/* styles.css */
p {
  color: red;
  font-size: 18px;
}
```

---

## 5. Specificity & Priority Rules

When multiple rules target the same element, the one with **higher specificity** wins.

```
Inline > ID > Class/Attribute/Pseudo-class > Tag/Element
```

| Type             | Example             | Specificity Score |
|------------------|---------------------|-------------------|
| Inline style     | `style="color:red"` | 1000              |
| ID selector      | `#header`           | 100               |
| Class selector   | `.btn`              | 10                |
| Tag selector     | `p`                 | 1                 |

```css
p           { color: black; }   /* specificity: 1   — loses */
.text       { color: blue;  }   /* specificity: 10  */
#main       { color: green; }   /* specificity: 100 — wins */
```

> [!TIP]
> Use `!important` only as a last resort — it overrides all specificity and makes debugging painful.

---

## Quick Reference

| Topic            | Syntax / Order                                        | Key Takeaway                                  |
|------------------|-------------------------------------------------------|-----------------------------------------------|
| CSS Rule         | `selector { property: value; }`                       | Property-value pairs inside `{ }`             |
| CSS Comment      | `/* comment */`                                       | Ignored by browser; works single/multi-line   |
| Inline CSS       | `<p style="color: red;">`                             | Score `1000`; hardest to maintain             |
| Internal CSS     | `<style> ... </style>` inside `<head>`                | Scoped to one HTML page                       |
| External CSS     | `<link rel="stylesheet" href="styles.css">`           | Best practice; reusable across pages          |
| Specificity      | `Inline (1000) > ID (100) > Class (10) > Tag (1)`     | Higher score wins; avoid `!important`         |

---

**Navigation:** ← [Previous Module: HTML 09 — Semantic HTML](../../HTML/notes/09_semantic_html.md) | [🏠 Master Index](../../README.md) | [Next: 02 — Selectors](02_selectors.md) →
