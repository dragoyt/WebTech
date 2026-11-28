# 05 — Links & Images

> **Level:** Intermediate · **Stage:** Stage 2 — Content & Media  
> **Overview:** Create hyperlinks and same-page jumps with `<a>`, distinguish relative vs. absolute paths, and embed accessible, lazy-loaded images with `<img>`.  
> **Practice File:** [`imgTag.html`](../imgTag.html)

### In This Note (Basic → Advanced)
1. Anchor Tag `<a>` & `target`
2. Internal Links (`#id`)
3. Absolute vs Relative Paths
4. Image Tag `<img>`
5. Image as a Link
6. `loading="lazy"` — Lazy Loading
7. Quick Reference

---

## Anchor Tag `<a>` — Hyperlinks

**Syntax:**
```html
<a href="URL" target="_blank" title="tooltip text">Link Text</a>
```

### Key Attributes

| Attribute | Purpose |
|-----------|---------|
| `href` | The URL to navigate to |
| `target` | Where to open the link |
| `title` | Tooltip shown on hover |

### `target` Values

| Value | Behaviour |
|-------|-----------|
| `_self` (default) | Opens in the **same** tab |
| `_blank` | Opens in a **new** tab |

```html
<a href="https://www.google.com" target="_blank" title="Go to Google">Visit Google</a>
<a href="about.html" target="_self">About Page</a>
```

**Output:**
```text
Visit Google   ← opens Google in a new tab (tooltip: "Go to Google")
About Page     ← opens about.html in the same tab
```

> [!TIP] When using `target="_blank"`, add `rel="noopener noreferrer"` to prevent security vulnerabilities (tab-napping).

---

## Internal Links (Same-Page Navigation)

Link to any element on the same page using its `id`.

```html
<!-- Jump link at the top -->
<a href="#contact">Go to Contact Section</a>

<!-- Target section further down the page -->
<h2 id="contact">Contact Us</h2>
<p>Email: hello@example.com</p>
```

**Output:**
```text
[Go to Contact Section]  ← clicking scrolls page down to the Contact Us heading
```

---

## Absolute vs Relative Paths

| Type | Description | Example |
|------|-------------|---------|
| **Absolute** | Full URL including protocol | `https://example.com/image.jpg` |
| **Relative** | Path relative to current file | `images/photo.jpg` or `../assets/logo.png` |

```html
<!-- Absolute -->
<a href="https://example.com/page.html">External Page</a>

<!-- Relative (same folder) -->
<a href="contact.html">Contact</a>

<!-- Relative (parent folder) -->
<a href="../index.html">Home</a>
```

---

## Image Tag `<img>`

**Self-closing** — no closing tag needed.

**Syntax:**
```html
<img src="path/to/image.jpg" alt="description" width="300" height="200">
```

### Key Attributes

| Attribute | Purpose |
|-----------|---------|
| `src` | Path to the image (local or URL) |
| `alt` | Alt text — shown if image fails; used by screen readers |
| `width` | Width in pixels (or %) |
| `height` | Height in pixels (or %) |

```html
<!-- Local image -->
<img src="images/cat.jpg" alt="A fluffy cat" width="200" height="150">

<!-- Remote image (URL) -->
<img src="https://placekitten.com/200/150" alt="Kitten placeholder">
```

**Output:**
```text
[cat image displayed, 200×150px]
[kitten image loaded from URL]
```

---

## Image as a Link

Wrap `<img>` inside `<a>` to make a clickable image.

```html
<a href="https://www.google.com" target="_blank">
  <img src="images/google-logo.png" alt="Go to Google" width="120">
</a>
```

**Output:**
```text
[Google logo image] ← clicking it opens Google in a new tab
```

---

## `loading="lazy"` — Lazy Loading

Defers loading images until they scroll into view — improves page speed.

```html
<img src="images/large-photo.jpg" alt="Landscape" loading="lazy">
```

> [!TIP] Use `loading="lazy"` on all below-the-fold images. Use `loading="eager"` (default) for the main hero image so it loads immediately.

---

## Quick Reference

| Tag / Attribute | Purpose |
|----------------|---------|
| `<a href="">` | Hyperlink |
| `target="_blank"` | Open in new tab |
| `target="_self"` | Open in same tab (default) |
| `href="#id"` | Jump to element with that id |
| `<img src="" alt="">` | Display an image |
| `alt` | Fallback text + accessibility |
| `width` / `height` | Image dimensions |
| `loading="lazy"` | Lazy-load image on scroll |
| Relative path | `images/photo.jpg` |
| Absolute path | `https://example.com/photo.jpg` |

---

**Navigation:** ← [Previous: 04 — Lists](04_lists.md) | [🏠 Master Index](../../README.md) | [Next: 06 — Media Tags](06_media.md) →
