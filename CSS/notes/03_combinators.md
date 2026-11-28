# 03 — CSS Combinators

> **Level:** Basic · **Stage:** Stage 1 — CSS Basics & Selectors  
> **Overview:** Target elements based on their parent-child or sibling relationships in the HTML tree.  
> **Practice File:** [`combinators.html`](../Basic%20Selectors/combinators.html)

### In This Note (Basic → Advanced)
1. What are Combinators?
2. Descendant Combinator — `A B` (space)
3. Child Combinator — `A > B`
4. Adjacent Sibling Combinator — `A + B`
5. General Sibling Combinator — `A ~ B`
6. Quick Reference

---

## What are Combinators?

Combinators describe the **relationship between selectors** — they let you target elements based on where they sit in the HTML tree.

---

## 1. Descendant Combinator — `A B` (space)

Selects **all `B` elements anywhere inside `A`** — not just direct children, any depth.

```html
<div>
  <p>Direct child — SELECTED</p>
  <section>
    <p>Nested deeper — ALSO SELECTED</p>
  </section>
</div>
<p>Outside div — not selected</p>
```

```css
div p {
  color: blue;
}
```

**Output:** Both `<p>` elements inside `<div>` turn blue. The outer `<p>` is unaffected.

---

## 2. Child Combinator — `A > B`

Selects **only direct children** of `A`. Grandchildren are not targeted.

```html
<div>
  <p>Direct child — SELECTED</p>
  <section>
    <p>Grandchild — NOT selected</p>
  </section>
</div>
```

```css
div > p {
  color: green;
}
```

**Output:** Only the first `<p>` (direct child of `div`) turns green.

---

## 3. Adjacent Sibling Combinator — `A + B`

Selects the **single element `B` that immediately follows `A`** (same parent, right next to it).

```html
<h1>Heading</h1>
<p>Right after h1 — SELECTED</p>
<p>Second paragraph — not selected</p>
<p>Third paragraph — not selected</p>
```

```css
h1 + p {
  font-size: 20px;
  color: purple;
}
```

**Output:** Only the first `<p>` immediately after `<h1>` is styled.

---

## 4. General Sibling Combinator — `A ~ B`

Selects **all `B` elements that follow `A`** at the same level (same parent).

```html
<h1>Heading</h1>
<p>Sibling 1 — SELECTED</p>
<p>Sibling 2 — SELECTED</p>
<p>Sibling 3 — SELECTED</p>
```

```css
h1 ~ p {
  color: darkorange;
}
```

**Output:** All `<p>` elements after `<h1>` (within the same parent) turn dark orange.

---

## Quick Reference

| Combinator        | Syntax    | Selects                                         |
|-------------------|-----------|-------------------------------------------------|
| Descendant        | `div p`   | All `p` inside `div` (any depth)                |
| Child             | `div > p` | Only direct `p` children of `div`               |
| Adjacent Sibling  | `h1 + p`  | The first `p` immediately after `h1`            |
| General Sibling   | `h1 ~ p`  | All `p` siblings after `h1` (same parent)       |

> [!TIP]
> `A + B` = **one** element right after. `A ~ B` = **all** elements after. This is the key difference.

---

**Navigation:** ← [Previous: 02 — Selectors](02_selectors.md) | [🏠 Master Index](../../README.md) | [Next: 04 — Pseudo-Classes](04_pseudo_classes.md) →
