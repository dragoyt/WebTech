# 07 — CSS Typography

> **Level:** Basic · **Stage:** Stage 2 — Styling Foundations  
> **Overview:** Control text appearance with font properties, text formatting, line/character spacing, and Google Fonts.

### In This Note (Basic → Advanced)
1. Part 1: Font Properties (`font-family`, `font-size`, `font-weight`, `font-style`)
2. Part 2: Text Properties (`color`, `text-align`, `text-decoration`, `text-transform`)
3. Part 3: Spacing & Web Fonts (`line-height`, `letter-spacing` & `word-spacing`, Google Fonts)
4. Quick Reference

---

Typography controls how text looks — size, weight, style, alignment, and spacing.

---

## Part 1: Font Properties

### `font-family` — Typeface

Specify a **font stack**: preferred font first, fallback fonts after. Browser uses the first one it has installed.

```css
body {
  font-family: 'Roboto', Arial, Helvetica, sans-serif;
}

h1 {
  font-family: 'Georgia', 'Times New Roman', serif;
}

code {
  font-family: 'Courier New', Courier, monospace;
}
```

**Generic families** (always last in the stack): `serif`, `sans-serif`, `monospace`, `cursive`, `fantasy`.

---

### `font-size` — Text Size

```css
p        { font-size: 16px; }    /* absolute */
h1       { font-size: 2rem; }    /* relative to root (preferred) */
.caption { font-size: 0.85em; }  /* relative to parent font-size */
```

---

### `font-weight` — Thickness

Values: `100` (thin) → `900` (black). `normal` = `400`, `bold` = `700`.

```css
p           { font-weight: 400; }  /* normal */
strong      { font-weight: 700; }  /* bold */
.light-text { font-weight: 300; }  /* light */
h1          { font-weight: 900; }  /* extra-bold */
```

---

### `font-style` — Italics

```css
p      { font-style: normal; }   /* default */
em     { font-style: italic; }   /* italic */
.slant { font-style: oblique; }  /* similar to italic but synthesized */
```

---

## Part 2: Text Properties

### `color` — Text Color

```css
p     { color: #333333; }         /* dark gray — easier on eyes than pure black */
a     { color: dodgerblue; }
.muted { color: rgba(0,0,0,0.5); } /* semi-transparent */
```

---

### `text-align` — Horizontal Alignment

```css
.left    { text-align: left; }     /* default for LTR languages */
.center  { text-align: center; }
.right   { text-align: right; }
.justify { text-align: justify; }  /* stretches text to fill width (like newspaper) */
```

---

### `text-decoration` — Lines on Text

```css
a           { text-decoration: none; }          /* remove underline from links */
.underline  { text-decoration: underline; }
.strikeout  { text-decoration: line-through; }  /* deleted text */
.overline   { text-decoration: overline; }
```

---

### `text-transform` — Capitalization

```css
.upper  { text-transform: uppercase; }   /* ALL CAPS */
.lower  { text-transform: lowercase; }   /* all lower */
.cap    { text-transform: capitalize; }  /* First Letter Of Each Word */
.normal { text-transform: none; }        /* as written in HTML */
```

---

## Part 3: Spacing & Web Fonts

### `line-height` — Vertical Spacing Between Lines

Improves readability significantly. Unitless values are recommended (they multiply the current font-size).

```css
body {
  line-height: 1.6;   /* 1.6 × font-size — comfortable reading */
}

h1 {
  line-height: 1.2;   /* tighter for headings */
}
```

---

### `letter-spacing` and `word-spacing`

```css
h1 {
  letter-spacing: 0.05em;  /* space between individual characters */
}

.spaced {
  word-spacing: 8px;        /* space between words */
}

.tight {
  letter-spacing: -0.02em; /* negative = tighter */
}
```

---

### Google Fonts — `@import`

Import web fonts at the top of your CSS file (or use `<link>` in HTML `<head>`).

```css
/* At the very top of your CSS file */
@import url('https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&family=Playfair+Display&display=swap');

body {
  font-family: 'Roboto', sans-serif;
}

h1 {
  font-family: 'Playfair Display', serif;
}
```

**Alternative (HTML — preferred for performance):**

```html
<head>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap" rel="stylesheet">
</head>
```

> [!TIP]
> Use the HTML `<link>` method over `@import` in CSS — it loads fonts in parallel with other resources. `@import` blocks rendering until the import resolves.

---

## Quick Reference

| Property          | Common values                                 |
|-------------------|-----------------------------------------------|
| `font-family`     | `'Arial', sans-serif`                         |
| `font-size`       | `16px`, `1rem`, `1.2em`                       |
| `font-weight`     | `400` (normal), `700` (bold), `100`–`900`     |
| `font-style`      | `normal`, `italic`, `oblique`                 |
| `color`           | any CSS color value                           |
| `text-align`      | `left`, `center`, `right`, `justify`          |
| `text-decoration` | `none`, `underline`, `line-through`           |
| `text-transform`  | `uppercase`, `lowercase`, `capitalize`        |
| `line-height`     | `1.5`, `1.6` (unitless recommended)           |
| `letter-spacing`  | `0.05em`, `-0.02em`                           |
| `word-spacing`    | `4px`, `8px`                                  |

---

**Navigation:** ← [Previous: 06 — Colors & Units](06_colors_units.md) | [🏠 Master Index](../../README.md) | [Next: 08 — Box Model](08_box_model.md) →
