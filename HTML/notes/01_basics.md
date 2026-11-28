# 01 — HTML Basics

> **Level:** Basic · **Stage:** Stage 1 — Core Foundations  
> **Overview:** Understand what HTML is, the minimal document skeleton (`DOCTYPE`, `html`, `head`, `body`), metadata tags, and HTML comments.

### In This Note (Basic → Advanced)
1. What is HTML?
2. DOCTYPE Declaration
3. Basic Page Structure (`html` / `head` / `body`)
4. `<head>` Tags & `<title>`
5. Comments
6. Full Minimal HTML Boilerplate
7. Quick Reference

---

## What is HTML?

**HyperText Markup Language** — the standard language for structuring content on the web. Browsers read HTML tags and render them as visible pages. HTML is NOT a programming language; it's a *markup* language.

---

## DOCTYPE Declaration

**Purpose:** Tells the browser which version of HTML to use. Always the very first line.

```html
<!DOCTYPE html>
```

> [!TIP] Without `<!DOCTYPE html>`, browsers enter **quirks mode** — older, inconsistent rendering. Always include it.

---

## Basic Page Structure

```
html
 ├── head   (metadata — not visible)
 └── body   (content — visible)
```

```html
<html lang="en">
  <head> … </head>
  <body> … </body>
</html>
```

---

## `<head>` Tags & `<title>`

| Tag | Purpose |
|-----|---------|
| `<meta charset="UTF-8">` | Character encoding — supports all languages/symbols |
| `<meta name="viewport" content="width=device-width, initial-scale=1.0">` | Responsive scaling on mobile |
| `<title>` | Tab title shown in the browser |
| `<link>` | External CSS files |
| `<script>` | JS files |

### `<title>` Tag

```html
<title>My Page Title</title>
```

**Output:** Appears in the browser tab and in search engine results.

---

## Comments

```html
<!-- This is a comment — not rendered by the browser -->
```

Multi-line:
```html
<!--
  Author: Drago
  Date: 2026
-->
```

---

## Full Minimal HTML Boilerplate

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Page Title</title>
  </head>
  <body>

    <h1>Hello, World!</h1>
    <p>This is a paragraph.</p>

  </body>
</html>
```

**Output:**
```text
[Browser tab: "Page Title"]

Hello, World!
This is a paragraph.
```

---

## Quick Reference

| Element | Description |
|---------|-------------|
| `<!DOCTYPE html>` | HTML5 document type declaration |
| `<html>` | Root element of the page |
| `<head>` | Container for metadata |
| `<body>` | Container for all visible content |
| `<meta charset>` | Sets character encoding |
| `<meta viewport>` | Controls mobile layout scaling |
| `<title>` | Sets browser tab text |
| `<!-- -->` | Comment — ignored by browser |

---

**Navigation:** [🏠 Master Index](../../README.md) | [Next: 02 — Text Formatting](02_text_formatting.md) →
