# 03 — Special Characters (HTML Entities)

> **Level:** Basic · **Stage:** Stage 1 — Core Foundations  
> **Overview:** Display reserved HTML characters, non-breaking spaces, currency/math symbols, and literal HTML tags safely using named and numeric entities.  
> **Practice File:** [`specialChar.html`](../specialChar.html)

### In This Note (Basic → Advanced)
1. What are HTML Entities? & Format
2. Common Entities Reference Table
3. `&nbsp;` — Non-Breaking Space
4. Displaying HTML Tags as Code on a Webpage
5. Usage Examples
6. More Useful Entities
7. Quick Reference

---

## What are HTML Entities?

Some characters have special meaning in HTML (like `<` and `>`). To *display* them literally on a webpage without the browser treating them as code, use **HTML entities**.

**Format:**
```text
&name;    ← named entity
&#number; ← numeric entity (decimal)
```

---

## Common Entities Reference Table

| Character | Description | Entity Name | Entity Number |
|-----------|-------------|-------------|---------------|
| (space) | Non-breaking space | `&nbsp;` | `&#160;` |
| `<` | Less than | `&lt;` | `&#60;` |
| `>` | Greater than | `&gt;` | `&#62;` |
| `&` | Ampersand | `&amp;` | `&#38;` |
| `"` | Double quote | `&quot;` | `&#34;` |
| `©` | Copyright | `&copy;` | `&#169;` |
| `®` | Registered trademark | `&reg;` | `&#174;` |
| `™` | Trademark | `&trade;` | `&#8482;` |
| `♥` | Heart | `&hearts;` | `&#9829;` |
| `→` | Right arrow | `&rarr;` | `&#8594;` |

---

## `&nbsp;` — Non-Breaking Space

Prevents a line break between two words, and adds extra spacing visually.

```html
<p>10&nbsp;km</p>
<p>Mr.&nbsp;Smith</p>
```

**Output:**
```text
10 km      ← "10" and "km" will never wrap to separate lines
Mr. Smith  ← title and name stay together
```

---

## Displaying HTML Tags as Code on a Webpage

To show HTML tags literally (not have the browser render them), replace `<` with `&lt;` and `>` with `&gt;`.

```html
<p>The paragraph tag is written as: &lt;p&gt;&lt;/p&gt;</p>
<p>To make text bold, use &lt;strong&gt;text&lt;/strong&gt;</p>
```

**Output:**
```text
The paragraph tag is written as: <p></p>
To make text bold, use <strong>text</strong>
```

Using `<code>` + entities together (best practice for inline code display):

```html
<p>Use <code>&lt;img src="" alt=""&gt;</code> to embed images.</p>
```

**Output:**
```text
Use <img src="" alt=""> to embed images.
     (displayed in monospace, as code)
```

> [!TIP] Inside `<pre><code>` blocks, always escape `<` as `&lt;` and `>` as `&gt;` so code examples render correctly without being parsed as HTML.

---

## Usage Examples

```html
<p>Price: &pound;10 &amp; &euro;12</p>
<p>Copyright &copy; 2026 MySite&trade;</p>
<p>I &hearts; HTML &rarr; it&apos;s awesome!</p>
<p>Non&nbsp;Breaking&nbsp;Space keeps words together.</p>
```

**Output:**
```text
Price: £10 & €12
Copyright © 2026 MySite™
I ♥ HTML → it's awesome!
Non Breaking Space keeps words together.
```

---

## More Useful Entities

| Character | Entity | Use Case |
|-----------|--------|----------|
| `'` | `&apos;` | Apostrophe (in XML/XHTML) |
| `£` | `&pound;` | British pound |
| `€` | `&euro;` | Euro |
| `¥` | `&yen;` | Japanese yen |
| `°` | `&deg;` | Degree symbol (25°C) |
| `½` | `&frac12;` | One-half fraction |
| `×` | `&times;` | Multiplication sign |
| `÷` | `&divide;` | Division sign |
| `–` | `&ndash;` | En dash |
| `—` | `&mdash;` | Em dash |
| `…` | `&hellip;` | Ellipsis (…) |

---

## Quick Reference

| Entity | Character | Situation |
|--------|-----------|-----------|
| `&lt;` | `<` | Displaying tags literally |
| `&gt;` | `>` | Displaying tags literally |
| `&amp;` | `&` | Literal ampersand in text |
| `&quot;` | `"` | Inside HTML attribute values |
| `&nbsp;` | (space) | Non-breaking / extra spacing |
| `&copy;` | `©` | Copyright notices |
| `&trade;` | `™` | Trademark symbol |
| `&reg;` | `®` | Registered trademark |
| `&hearts;` | `♥` | Decorative heart |
| `&rarr;` | `→` | Directional arrows |

---

**Navigation:** ← [Previous: 02 — Text Formatting](02_text_formatting.md) | [🏠 Master Index](../../README.md) | [Next: 04 — Lists](04_lists.md) →
