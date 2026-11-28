# 12 — CSS Transitions, Transforms & Animations

> **Level:** Advanced · **Stage:** Stage 4 — Modern Layouts & Motion  
> **Overview:** Create smooth state transitions, 2D visual transforms (`translate`, `rotate`, `scale`, `skew`), and `@keyframes` animations.  
> **Practice Files:** [`trabsition_properties.html`](../Basic%20Selectors/trabsition_properties.html) · [`rotate-trasition.html`](../Basic%20Selectors/rotate-trasition.html)

### In This Note (Basic → Advanced)
1. Part 1: Transitions (Syntax, Timing Functions, Button Hover Example)
2. Part 2: Transforms (`translate`, `rotate`, `scale`, `skew`, Combining)
3. Part 3: Keyframe Animations (`@keyframes`, `animation` Shorthand & Properties, Examples)
4. Quick Reference

---

## Part 1: Transitions

Transitions smoothly animate a CSS property **from one value to another** when the value changes (e.g., on `:hover`).

### Syntax

```css
transition: property duration timing-function delay;
```

| Part               | Meaning                                        | Example          |
|--------------------|------------------------------------------------|------------------|
| `property`         | Which CSS property to animate (`all` = any)    | `background-color` |
| `duration`         | How long the transition takes                  | `0.3s`           |
| `timing-function`  | Speed curve                                    | `ease`           |
| `delay`            | Wait before starting                           | `0s`             |

### Timing Functions

| Value        | Behavior                                     |
|--------------|----------------------------------------------|
| `ease`       | Slow start, fast middle, slow end (default)  |
| `linear`     | Constant speed throughout                    |
| `ease-in`    | Slow start, fast end                         |
| `ease-out`   | Fast start, slow end                         |
| `ease-in-out`| Slow start and slow end                      |

### Example: Button Hover Transition

```html
<button class="btn">Hover me</button>
```

```css
.btn {
  background-color: dodgerblue;
  color: white;
  padding: 10px 24px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.3s ease, transform 0.2s ease;
}

.btn:hover {
  background-color: darkblue;
  transform: scale(1.05);
}
```

**Output:** Button smoothly changes color and gently grows on hover.

> [!TIP]
> Transition `transform` and `opacity` for best performance — the browser can GPU-accelerate these without triggering layout reflow.

---

## Part 2: Transforms

Transforms **visually move, resize, or distort** an element without affecting layout. They don't take up new space.

### `translate(x, y)` — Move

```css
.item:hover {
  transform: translate(10px, 5px);   /* move 10px right, 5px down */
  transform: translateX(50px);       /* only horizontal */
  transform: translateY(-20px);      /* only vertical (up) */
}
```

---

### `rotate(deg)` — Spin

```css
.icon:hover {
  transform: rotate(45deg);    /* clockwise */
  transform: rotate(-90deg);   /* counter-clockwise */
}
```

---

### `scale(x)` — Resize

```css
.card:hover {
  transform: scale(1.1);         /* 10% larger */
  transform: scale(0.9);         /* 10% smaller */
  transform: scale(1.1, 0.9);    /* scaleX, scaleY separately */
}
```

---

### `skew(deg)` — Slant

```css
.banner {
  transform: skew(10deg);           /* skew along X axis */
  transform: skew(10deg, 5deg);     /* skew X and Y */
}
```

---

### Combining Transforms

Apply multiple transforms in one declaration, space-separated:

```css
.element:hover {
  transform: rotate(45deg) scale(1.2);
  transform: translate(20px, 0) rotate(15deg) scale(1.1);
}
```

> [!TIP]
> Order matters! `rotate(45deg) translate(50px, 0)` moves along the rotated axis — different result than `translate(50px, 0) rotate(45deg)`.

---

## Part 3: Keyframe Animations

Animations let elements change styles **automatically over time** using `@keyframes`.

### `@keyframes` Rule

Defines the animation's stages.

```css
/* Using from/to (0% and 100%) */
@keyframes fadeIn {
  from { opacity: 0; }
  to   { opacity: 1; }
}

/* Using percentages for multiple steps */
@keyframes pulse {
  0%   { transform: scale(1); }
  50%  { transform: scale(1.1); }
  100% { transform: scale(1); }
}
```

---

### `animation` Shorthand

```css
animation: name duration timing-function delay iteration-count direction;
```

```css
.element {
  animation: fadeIn 0.5s ease 0s 1 normal;
  /*          name  dur  timing delay count direction */
}
```

### Common Animation Properties

```css
.element {
  animation-name: pulse;
  animation-duration: 1.5s;
  animation-timing-function: ease-in-out;
  animation-delay: 0.2s;
  animation-iteration-count: infinite;    /* or a number: 3 */
  animation-direction: alternate;         /* reverses on every other iteration */
  animation-fill-mode: forwards;          /* keeps end state after animation ends */
}
```

---

### Example 1: Pulsing Element

```html
<div class="pulse-dot"></div>
```

```css
.pulse-dot {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background-color: crimson;
  animation: pulse 1.2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { transform: scale(1); opacity: 1; }
  50%       { transform: scale(1.3); opacity: 0.7; }
}
```

**Output:** A red circle that continuously beats/pulses.

---

### Example 2: Spinning Loader

```html
<div class="spinner"></div>
```

```css
.spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #ddd;
  border-top-color: dodgerblue;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
}
```

**Output:** A circle with a blue arc that spins continuously — classic loading indicator.

---

## Quick Reference

### Transitions

```css
transition: all 0.3s ease;
transition: background-color 0.3s ease, transform 0.2s ease-out;
```

### Transforms

```css
transform: rotate(45deg);
transform: scale(1.2);
transform: translate(50px, 20px);
transform: skew(10deg);
transform: rotate(45deg) scale(1.2);   /* combined */
```

### Animations

```css
@keyframes name {
  from { /* start styles */ }
  to   { /* end styles */   }
}

element {
  animation: name 1s ease-in-out 0s infinite alternate forwards;
}
```

| `animation-direction`   | Behavior                                    |
|-------------------------|---------------------------------------------|
| `normal`                | Plays forward each iteration (default)      |
| `reverse`               | Plays backward each iteration               |
| `alternate`             | Forward then backward, alternating          |
| `alternate-reverse`     | Backward then forward, alternating          |

| `animation-fill-mode`   | After animation ends…                        |
|-------------------------|----------------------------------------------|
| `none`                  | Returns to original styles (default)         |
| `forwards`              | Keeps the final keyframe's styles            |
| `backwards`             | Applies first keyframe during delay          |
| `both`                  | Combines `forwards` and `backwards`          |

---

**Navigation:** ← [Previous: 11 — CSS Grid](11_grid.md) | [🏠 Master Index](../../README.md) | **Next Module:** [JS 01 — Variables & Data Types](../../JavaScripts/notes/01_variables_datatypes.md) →
