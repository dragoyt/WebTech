# 04 — CSS Pseudo-Classes

> **Level:** Intermediate · **Stage:** Stage 1 — CSS Basics & Selectors  
> **Overview:** Style elements based on interaction, form state, structural position, or negation using single-colon `:` pseudo-classes.  
> **Practice File:** [`psuedo-element.html`](../Basic%20Selectors/psuedo-element.html)

### In This Note (Basic → Advanced)
1. Syntax (`:` Single Colon)
2. Part 1: Interactive & Form States (`:hover`, `:focus`, `:active`, `:checked`)
3. Part 2: Structural & Negation (`:first-child`, `:last-child`, `:nth-child(n)`, `:not()`)
4. Quick Reference

---

## Syntax

A pseudo-class targets an element in a **specific state**. Syntax uses a **single colon** `:`.

```
selector:pseudo-class { property: value; }
```

---

## Part 1: Interactive & Form States

### `:hover` — Mouse Over

Applies styles when the user hovers the cursor over the element.

```css
button:hover {
  background-color: dodgerblue;
  color: white;
}
```

**Output:** Button changes color when hovered.

---

### `:focus` — Input Focused

Applies when an element (usually an input) receives keyboard or click focus.

```css
input:focus {
  outline: 2px solid dodgerblue;
  background-color: #f0f8ff;
}
```

**Output:** Input gets a blue outline when clicked into.

---

### `:active` — Being Clicked

Applies during the moment the element is pressed/clicked (mousedown → mouseup).

```css
button:active {
  transform: scale(0.97);
  background-color: darkblue;
}
```

**Output:** Button slightly shrinks while being clicked, giving a "press" feel.

---

### `:checked` — Checkbox / Radio Checked

Targets `<input type="checkbox">` or `<input type="radio">` when checked.

```css
input[type="checkbox"]:checked + label {
  color: green;
  font-weight: bold;
}
```

```html
<input type="checkbox" id="agree">
<label for="agree">I agree</label>
```

**Output:** Label text turns green and bold when checkbox is ticked.

---

## Part 2: Structural & Negation

### `:first-child` — First Child Element

Targets an element only if it is the **first child** of its parent.

```css
li:first-child {
  font-weight: bold;
  color: crimson;
}
```

```html
<ul>
  <li>First — SELECTED</li>
  <li>Second</li>
  <li>Third</li>
</ul>
```

**Output:** Only the first list item is bold and crimson.

---

### `:last-child` — Last Child Element

Targets an element only if it is the **last child** of its parent.

```css
li:last-child {
  border-bottom: none;
}
```

**Output:** Removes border from the last list item (useful to avoid a double border at the bottom).

---

### `:nth-child(n)` — Nth Child

Targets the element that is the nth child of its parent. Accepts numbers, `even`, `odd`, or formulas like `2n+1`.

```css
/* Every even row */
tr:nth-child(even) {
  background-color: #f2f2f2;
}

/* Every odd item */
li:nth-child(odd) {
  color: steelblue;
}

/* Exactly the 3rd item */
li:nth-child(3) {
  font-size: 20px;
}
```

**Output:** Alternating row stripes in a table; 3rd list item enlarged.

---

### `:not(selector)` — Negation

Selects all elements that **do NOT match** the given selector.

```css
p:not(.special) {
  color: gray;
}
```

```html
<p>Gray text</p>
<p class="special">Not gray — excluded from rule</p>
<p>Gray text</p>
```

**Output:** All `<p>` elements without the `.special` class become gray.

---

## Quick Reference

| Pseudo-class       | Triggers when…                            |
|--------------------|-------------------------------------------|
| `:hover`           | Cursor is over the element                |
| `:focus`           | Element has keyboard/click focus          |
| `:active`          | Element is being clicked                  |
| `:checked`         | Checkbox or radio is selected             |
| `:first-child`     | Element is the first child of its parent  |
| `:last-child`      | Element is the last child of its parent   |
| `:nth-child(n)`    | Element is the nth child (even/odd/number)|
| `:not(selector)`   | Element does NOT match the selector       |

> [!TIP]
> `:nth-child(2n)` = even, `:nth-child(2n+1)` = odd. Use these for zebra-stripe tables.

---

**Navigation:** ← [Previous: 03 — Combinators](03_combinators.md) | [🏠 Master Index](../../README.md) | [Next: 05 — Pseudo-Elements](05_pseudo_elements.md) →
