# 07 — Tables

> **Level:** Intermediate · **Stage:** Stage 3 — Structured Data & Input  
> **Overview:** Present structured tabular data using `<table>`, semantic row groups (`<thead>`, `<tbody>`, `<tfoot>`), `colspan`/`rowspan`, and a complete marks table example.

### In This Note (Basic → Advanced)
1. Basic Table Structure (`table`, `tr`, `th`, `td`)
2. Semantic Sections (`<thead>`, `<tbody>`, `<tfoot>`)
3. `colspan` & `rowspan` — Merging Cells
4. Deprecated Attributes (`border`, `cellpadding`, `cellspacing`)
5. Complete Example — Student Marks Table
6. Quick Reference

---

## Basic Table Structure

| Tag | Role |
|-----|------|
| `<table>` | The table container |
| `<tr>` | Table Row |
| `<th>` | Table Header cell (bold + centered by default) |
| `<td>` | Table Data cell |

```html
<table border="1">
  <tr>
    <th>Name</th>
    <th>Age</th>
  </tr>
  <tr>
    <td>Alice</td>
    <td>21</td>
  </tr>
  <tr>
    <td>Bob</td>
    <td>23</td>
  </tr>
</table>
```

**Output:**
```text
┌────────┬─────┐
│ Name   │ Age │
├────────┼─────┤
│ Alice  │ 21  │
│ Bob    │ 23  │
└────────┴─────┘
```

---

## Semantic Sections — `<thead>`, `<tbody>`, `<tfoot>`

**Purpose:** Structurally separates header, body, and footer rows — helps browsers, screen readers, and CSS target sections.

```html
<table border="1">
  <thead>
    <tr><th>Subject</th><th>Marks</th></tr>
  </thead>
  <tbody>
    <tr><td>HTML</td><td>95</td></tr>
    <tr><td>CSS</td><td>88</td></tr>
  </tbody>
  <tfoot>
    <tr><td>Total</td><td>183</td></tr>
  </tfoot>
</table>
```

**Output:**
```text
┌─────────┬───────┐
│ Subject │ Marks │   ← thead
├─────────┼───────┤
│ HTML    │ 95    │   ← tbody
│ CSS     │ 88    │
├─────────┼───────┤
│ Total   │ 183   │   ← tfoot
└─────────┴───────┘
```

---

## `colspan` & `rowspan` — Merging Cells

### `colspan` — Span Across Columns

```html
<table border="1">
  <tr>
    <td colspan="2">Merged across 2 columns</td>
  </tr>
  <tr>
    <td>Cell 1</td>
    <td>Cell 2</td>
  </tr>
</table>
```

**Output:**
```text
┌───────────────────────────┐
│ Merged across 2 columns   │
├──────────────┬────────────┤
│ Cell 1       │ Cell 2     │
└──────────────┴────────────┘
```

### `rowspan` — Span Across Rows

```html
<table border="1">
  <tr>
    <td rowspan="2">Merged across 2 rows</td>
    <td>Row 1, Col 2</td>
  </tr>
  <tr>
    <td>Row 2, Col 2</td>
  </tr>
</table>
```

**Output:**
```text
┌───────────────────────┬──────────────┐
│                       │ Row 1, Col 2 │
│ Merged across 2 rows  ├──────────────┤
│                       │ Row 2, Col 2 │
└───────────────────────┴──────────────┘
```

---

## Old Styling Attributes

| Attribute | Effect |
|-----------|--------|
| `border="1"` | Shows border lines (old way) |
| `cellpadding="10"` | Space inside each cell |
| `cellspacing="5"` | Space between cells |

```html
<table border="1" cellpadding="8" cellspacing="4">
  ...
</table>
```

> [!TIP] These attributes are deprecated in HTML5. Use CSS (`border-collapse`, `padding`, `border`) instead for styling tables.

---

## Complete Example — Student Marks Table

```html
<table border="1" cellpadding="8">
  <thead>
    <tr>
      <th>Student</th>
      <th>HTML</th>
      <th>CSS</th>
      <th>JS</th>
      <th>Total</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Riya</td>
      <td>92</td>
      <td>88</td>
      <td>85</td>
      <td>265</td>
    </tr>
    <tr>
      <td>Arjun</td>
      <td>78</td>
      <td>91</td>
      <td>80</td>
      <td>249</td>
    </tr>
    <tr>
      <td>Sneha</td>
      <td>95</td>
      <td>90</td>
      <td>93</td>
      <td>278</td>
    </tr>
  </tbody>
  <tfoot>
    <tr>
      <td colspan="4">Class Average</td>
      <td>264</td>
    </tr>
  </tfoot>
</table>
```

**Output:**
```text
┌─────────┬──────┬─────┬─────┬───────┐
│ Student │ HTML │ CSS │ JS  │ Total │
├─────────┼──────┼─────┼─────┼───────┤
│ Riya    │ 92   │ 88  │ 85  │ 265   │
│ Arjun   │ 78   │ 91  │ 80  │ 249   │
│ Sneha   │ 95   │ 90  │ 93  │ 278   │
├─────────┴──────┴─────┴─────┼───────┤
│ Class Average               │ 264   │
└─────────────────────────────┴───────┘
```

---

## Quick Reference

| Tag | Purpose |
|-----|---------|
| `<table>` | Table container |
| `<tr>` | Table row |
| `<th>` | Header cell (bold + centered) |
| `<td>` | Data cell |
| `<thead>` | Header section |
| `<tbody>` | Body section |
| `<tfoot>` | Footer section |
| `colspan="N"` | Merge N columns |
| `rowspan="N"` | Merge N rows |
| `border`, `cellpadding`, `cellspacing` | Old HTML attrs (use CSS instead) |

---

**Navigation:** ← [Previous: 06 — Media Tags](06_media.md) | [🏠 Master Index](../../README.md) | [Next: 08 — Forms](08_forms.md) →
