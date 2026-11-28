# 09 — Semantic HTML

> **Level:** Advanced · **Stage:** Stage 4 — Modern HTML5 Layout  
> **Overview:** Contrast non-semantic `<div>`/`<span>` wrappers with HTML5 semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`) and interactive `<figure>`/`<details>` elements.

### In This Note (Basic → Advanced)
1. What is Semantic HTML? & Why It Matters
2. `<div>` vs `<span>` — Non-Semantic Containers
3. Semantic Layout Tags — At a Glance
4. `<figure>` / `<figcaption>` & `<details>` / `<summary>`
5. Complete Semantic Page Layout Skeleton
6. Quick Reference

---

## What is Semantic HTML?

**Semantic HTML** means using tags that describe the *meaning* of the content, not just its appearance.

| Non-semantic | Semantic |
|-------------|----------|
| `<div id="header">` | `<header>` |
| `<div id="nav">` | `<nav>` |
| `<div class="article">` | `<article>` |

### Why it matters

| Benefit | Explanation |
|---------|-------------|
| **Accessibility** | Screen readers announce the role of each section to visually impaired users |
| **SEO** | Search engines understand page structure better, boosting rankings |
| **Readability** | Code is self-documenting and easier to maintain |
| **Browser defaults** | Some tags come with built-in styles/behaviour |

---

## `<div>` vs `<span>` — Non-Semantic Containers

| Tag | Type | Use when… |
|-----|------|-----------|
| `<div>` | Block-level | No semantic tag fits; groups block elements for CSS/JS |
| `<span>` | Inline | Targets a word or phrase inside a line for styling/JS |

```html
<!-- div: groups a block -->
<div class="card">
  <h2>Title</h2>
  <p>Description</p>
</div>

<!-- span: targets inline text -->
<p>Price: <span class="highlight">₹999</span></p>
```

> [!TIP] Always prefer a semantic tag over `<div>`. Only fall back to `<div>` / `<span>` when no semantic tag fits the content's meaning.

---

## Semantic Tags — At a Glance

| Tag | One-line Purpose |
|-----|-----------------|
| `<header>` | Introductory content — logo, site title, top navigation |
| `<nav>` | A set of navigation links |
| `<main>` | The primary, unique content of the page (only **one** per page) |
| `<section>` | A thematic grouping of related content (usually with a heading) |
| `<article>` | Self-contained content that makes sense on its own (blog post, news item) |
| `<aside>` | Secondary content related to, but separate from, the main content (sidebar, ad) |
| `<footer>` | Closing content — copyright, links, contact info |
| `<figure>` | Self-contained media — image, diagram, code block |
| `<figcaption>` | Caption describing a `<figure>` |
| `<details>` | A collapsible disclosure widget (accordion) |
| `<summary>` | The visible heading/toggle for a `<details>` element |

---

## `<figure>` / `<figcaption>` & `<details>` / `<summary>`

### `<figure>` and `<figcaption>`

```html
<figure>
  <img src="chart.png" alt="Sales chart for Q1 2026">
  <figcaption>Fig 1 — Q1 2026 Sales Overview</figcaption>
</figure>
```

**Output:**
```text
[chart image]
Fig 1 — Q1 2026 Sales Overview
```

### `<details>` and `<summary>` — Accordion

```html
<details>
  <summary>What is HTML?</summary>
  <p>HTML stands for HyperText Markup Language. It structures web content.</p>
</details>
```

**Output (collapsed):**
```text
▶ What is HTML?
```

**Output (expanded):**
```text
▼ What is HTML?
  HTML stands for HyperText Markup Language. It structures web content.
```

---

## Complete Semantic Page Layout Skeleton

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Semantic Layout</title>
</head>
<body>

  <header>
    <h1>MySite</h1>
    <nav>
      <a href="/">Home</a>
      <a href="/about">About</a>
      <a href="/contact">Contact</a>
    </nav>
  </header>

  <main>

    <section id="intro">
      <h2>Welcome</h2>
      <p>This is the introduction section.</p>
    </section>

    <section id="blog">
      <h2>Latest Posts</h2>

      <article>
        <h3>Post One</h3>
        <p>Published: 2026-11-01</p>
        <p>Content of the first blog post...</p>
      </article>

      <article>
        <h3>Post Two</h3>
        <p>Published: 2026-11-15</p>
        <p>Content of the second blog post...</p>
      </article>
    </section>

    <aside>
      <h3>Related Links</h3>
      <ul>
        <li><a href="#">Resource 1</a></li>
        <li><a href="#">Resource 2</a></li>
      </ul>
    </aside>

    <figure>
      <img src="banner.jpg" alt="Site banner">
      <figcaption>Our team at the 2026 conference.</figcaption>
    </figure>

    <details>
      <summary>FAQ — Click to expand</summary>
      <p>This is the answer to the frequently asked question.</p>
    </details>

  </main>

  <footer>
    <p>&copy; 2026 MySite. All rights reserved.</p>
  </footer>

</body>
</html>
```

**Visual structure:**
```text
┌─────────────────────────────────────┐
│ <header>  Logo + <nav> links        │
├─────────────────────────────────────┤
│ <main>                              │
│  ┌──────────────────┐ ┌──────────┐  │
│  │ <section> intro  │ │ <aside>  │  │
│  ├──────────────────┤ │ sidebar  │  │
│  │ <section> blog   │ └──────────┘  │
│  │  <article> 1     │               │
│  │  <article> 2     │               │
│  ├──────────────────┤               │
│  │ <figure> + cap   │               │
│  ├──────────────────┤               │
│  │ <details> FAQ    │               │
│  └──────────────────┘               │
├─────────────────────────────────────┤
│ <footer>  Copyright                 │
└─────────────────────────────────────┘
```

---

## Quick Reference

| Tag | Type | Purpose |
|-----|------|---------|
| `<header>` | Semantic block | Site/section header |
| `<nav>` | Semantic block | Navigation links |
| `<main>` | Semantic block | Primary page content (once only) |
| `<section>` | Semantic block | Thematic content group |
| `<article>` | Semantic block | Standalone self-contained content |
| `<aside>` | Semantic block | Supplementary sidebar content |
| `<footer>` | Semantic block | Closing/meta content |
| `<figure>` | Semantic block | Media with optional caption |
| `<figcaption>` | Semantic inline | Caption for `<figure>` |
| `<details>` | Semantic block | Collapsible content block |
| `<summary>` | Semantic block | Toggle label for `<details>` |
| `<div>` | Non-semantic block | Generic block container |
| `<span>` | Non-semantic inline | Generic inline wrapper |

---

**Navigation:** ← [Previous: 08 — Forms](08_forms.md) | [🏠 Master Index](../../README.md) | **Next Module:** [CSS 01 — Introduction](../../CSS/notes/01_introduction.md) →
