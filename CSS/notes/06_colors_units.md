# 06 — CSS Colors & Units

> **Level:** Basic · **Stage:** Stage 2 — Styling Foundations  
> **Overview:** Define CSS colors using named, hex, RGB, RGBA, and HSL formats, and size elements with absolute (`px`) and relative (`%`, `em`, `rem`, `vw`/`vh`) units.

### In This Note (Basic → Advanced)
1. Part 1: Colors (Named → Hex → RGB → RGBA → HSL)
2. Part 2: Units (Absolute `px` → Relative `%`, `em`, `rem`, `vw`/`vh` → `em` vs `rem` → When to Use Which)
3. Quick Reference

---

## Part 1: Colors

### Named Colors

Plain English color names. Easy to read, limited palette (~140 colors).

```css
color: red;
color: blue;
color: burlywood;
color: tomato;
color: steelblue;
```

---

### Hex Colors — `#RRGGBB`

6-digit hexadecimal. Each pair is Red, Green, Blue (00–FF).

```css
color: #ff0000;    /* red */
color: #00ff00;    /* green */
color: #0000ff;    /* blue */
color: #000000;    /* black */
color: #ffffff;    /* white */
```

**Shorthand (3-digit):** when each pair is the same digit, collapse to 1.

```css
color: #f00;   /* same as #ff0000 */
color: #fff;   /* same as #ffffff */
color: #333;   /* same as #333333 */
```

---

### RGB — `rgb(r, g, b)`

Values from **0–255** for each channel.

```css
color: rgb(255, 0, 0);       /* red */
color: rgb(0, 128, 255);     /* blue */
color: rgb(100, 100, 100);   /* dark gray */
```

---

### RGBA — `rgba(r, g, b, alpha)`

Same as RGB plus an **alpha (opacity)** channel from `0` (fully transparent) to `1` (fully opaque).

```css
background-color: rgba(255, 0, 0, 0.5);   /* 50% transparent red */
background-color: rgba(0, 0, 0, 0.3);     /* 30% black overlay */
background-color: rgba(255, 255, 255, 0); /* fully transparent */
```

**Output:** Useful for overlays, glass effects, and shadows.

---

### HSL — `hsl(hue, saturation, lightness)`

- **Hue**: 0–360 (the color wheel; 0=red, 120=green, 240=blue)
- **Saturation**: 0%–100% (gray → vivid)
- **Lightness**: 0%–100% (black → white)

```css
color: hsl(0, 100%, 50%);     /* red */
color: hsl(120, 100%, 50%);   /* green */
color: hsl(240, 100%, 50%);   /* blue */
color: hsl(0, 0%, 50%);       /* medium gray */
```

> [!TIP]
> HSL is intuitive for creating color variations — keep the same hue, adjust lightness to create shades.

---

## Part 2: Units

### Absolute Units

Fixed size — does not scale with screen or parent.

| Unit | Meaning          | Example      |
|------|------------------|--------------|
| `px` | Pixels           | `border: 2px solid` |

```css
border: 2px solid black;    /* always 2px */
box-shadow: 0 4px 8px rgba(0,0,0,0.2);
```

---

### Relative Units

Scale relative to something else.

| Unit  | Relative to…                      | Example                      |
|-------|-----------------------------------|------------------------------|
| `%`   | Parent element's value             | `width: 50%`                 |
| `em`  | Current element's `font-size`      | `padding: 1.5em`             |
| `rem` | Root (`html`) element's font-size  | `font-size: 1.25rem`         |
| `vw`  | 1% of viewport width               | `width: 100vw`               |
| `vh`  | 1% of viewport height              | `height: 100vh`              |

```css
html { font-size: 16px; }

h1   { font-size: 2rem; }    /* 2 × 16 = 32px */
p    { font-size: 1rem; }    /* 1 × 16 = 16px */

.card { width: 50%; }         /* half of parent width */

.hero { height: 100vh; }      /* full viewport height */
```

---

### `em` vs `rem` — Key Difference

```css
/* em compounds with nesting */
html { font-size: 16px; }
div  { font-size: 1.5em; }   /* 1.5 × 16 = 24px */
p    { font-size: 1.5em; }   /* 1.5 × 24 = 36px ← compounds! */

/* rem is always relative to html root */
html { font-size: 16px; }
div  { font-size: 1.5rem; }  /* 1.5 × 16 = 24px */
p    { font-size: 1.5rem; }  /* 1.5 × 16 = 24px ← consistent */
```

---

### When to Use Which

| Use case                   | Recommended unit  |
|----------------------------|-------------------|
| Borders, shadows           | `px`              |
| Font sizes                 | `rem`             |
| Component padding/margin   | `em` or `rem`     |
| Full-width/height layouts  | `%` or `vw`/`vh`  |
| Full-page sections         | `vh`              |
| Responsive widths          | `%` or `vw`       |

---

## Quick Reference

| Category | Format / Unit | Syntax / Example               | Key Detail                                |
|----------|---------------|--------------------------------|-------------------------------------------|
| Color    | Named         | `red`, `steelblue`             | ~140 built-in English names               |
| Color    | Hex           | `#ff0000` / `#f00`             | 6-digit (or 3-digit shorthand) RGB in hex |
| Color    | RGB           | `rgb(255, 0, 0)`               | Each channel 0–255                        |
| Color    | RGBA          | `rgba(0, 0, 0, 0.3)`           | Adds alpha opacity `0`–`1`                |
| Color    | HSL           | `hsl(0, 100%, 50%)`            | Hue (0–360), Saturation %, Lightness %    |
| Unit     | `px`          | `border: 2px solid`            | Absolute fixed pixel size                 |
| Unit     | `%`           | `width: 50%`                   | Relative to parent                        |
| Unit     | `em`          | `padding: 1.5em`               | Relative to current font-size (compounds) |
| Unit     | `rem`         | `font-size: 1.25rem`           | Relative to root `html` font-size         |
| Unit     | `vw` / `vh`   | `100vw`, `100vh`               | 1% of viewport width / height             |

---

**Navigation:** ← [Previous: 05 — Pseudo-Elements](05_pseudo_elements.md) | [🏠 Master Index](../../README.md) | [Next: 07 — Typography](07_typography.md) →
