# 08 — DOM (Document Object Model)

> **Level:** Intermediate · **Stage:** Stage 3 — Browser DOM & Events  
> **Overview:** Navigating the browser DOM tree and using JavaScript to select elements, read/update content, modify styles & attributes, create/remove elements, and traverse nodes.  
> **Practice File:** [`getElementById.html`](../DOM/getElementById.html) · [`getElementByClass.html`](../DOM/getElementByClass.html) · [`innerHTML.html`](../DOM/innerHTML.html) · [`createEle.html`](../DOM/createEle.html) · [`fetchValues.html`](../DOM/fetchValues.html)

### In This Note (Basic → Advanced)
1. Visual DOM Tree
2. Part 1: Selecting Elements (`getElementById`, `getElementsByClassName`, `querySelector`, `querySelectorAll`)
3. Part 2: Reading & Changing Content (`.textContent`, `.innerText`, `.innerHTML`, `.value`)
4. Part 3: Styling & Attributes (`.style`, `.classList`, `getAttribute` / `setAttribute` / `removeAttribute` / `hasAttribute`)
5. Part 4: Creating, Adding & Removing Elements (`createElement`, `appendChild`, `append`, `prepend`, `insertAdjacentHTML`, `removeChild`, `remove`)
6. Part 5: DOM Tree Navigation (`parentElement`, `children`, `firstElementChild`, `lastElementChild`, `nextElementSibling`, `previousElementSibling`)
7. Quick Reference Table

---

The DOM is a **tree representation** of the HTML page. JavaScript uses the DOM API to read and manipulate the page dynamically.

```
Document
 └── <html>
      ├── <head>
      │    └── <title>Page Title</title>
      └── <body>
           ├── <h1 id="main-title">Heading</h1>
           └── <div class="container">
                └── <p>Paragraph</p>
```

---

## Part 1: Selecting Elements

### `getElementById("id")` → single element

```js
const title = document.getElementById("main-title");
console.log(title); // <h1 id="main-title">...</h1>
```

### `getElementsByClassName("class")` → HTMLCollection (live)

```js
const items = document.getElementsByClassName("list-item");
console.log(items);       // HTMLCollection
console.log(items[0]);    // first element with that class
console.log(items.length);
```

### `querySelector("selector")` → first matching element

Accepts any CSS selector: `.class`, `#id`, `tag`, `tag.class`, etc.

```js
const btn = document.querySelector("#submit-btn");
const first = document.querySelector(".card");
const h1 = document.querySelector("h1");
```

### `querySelectorAll("selector")` → NodeList (static)

```js
const allCards = document.querySelectorAll(".card");
allCards.forEach(card => console.log(card));

const inputs = document.querySelectorAll("input[type='text']");
```

> [!TIP]
> Prefer `querySelector` / `querySelectorAll` — they accept full CSS selectors and are more flexible.

**`HTMLCollection` vs `NodeList`:**
- `HTMLCollection` (from `getElementsByClassName`): **live** (auto-updates when the DOM changes); access by index (`items[0]`) or convert with `Array.from()` to use `.forEach()`.
- `NodeList` (from `querySelectorAll`): **static** snapshot at query time; directly supports `.forEach()`.

---

## Part 2: Reading & Changing Content

### `.textContent` — Get/set plain text (ignores tags)

```js
const p = document.querySelector("p");
console.log(p.textContent);       // "Hello World" (no tags)
p.textContent = "New text";       // sets plain text (safe, no HTML injection)
```

### `.innerText` — Visible text only

Similar to `textContent` but respects CSS — hidden elements are excluded.

```js
const el = document.querySelector("div");
console.log(el.innerText);    // only what's visible on screen
```

### `.innerHTML` — Get/set HTML content (renders tags)

```js
const box = document.querySelector(".box");
console.log(box.innerHTML);         // "<strong>Hello</strong>"
box.innerHTML = "<em>Updated!</em>"; // renders italic text
```

### `.value` — Get/set value from input fields

```js
const input = document.querySelector("#username");
console.log(input.value);         // current typed value
input.value = "drago";            // set input value programmatically
```

**Comparison Note:**
- Use `.textContent` when you want fast, safe plain text (even inside hidden elements).
- Use `.innerText` when you only want text as rendered/visible on screen.
- Use `.innerHTML` when you intentionally need to parse HTML tags (avoid with untrusted user input).
- Use `.value` for form controls (`<input>`, `<textarea>`, `<select>`).

---

## Part 3: Styling & Attributes

### Inline style

```js
const box = document.querySelector(".box");
box.style.color = "red";
box.style.backgroundColor = "yellow"; // camelCase for CSS hyphenated properties
box.style.fontSize = "24px";
box.style.display = "none";           // hide element
```

### `classList` methods

```js
const el = document.querySelector(".card");

el.classList.add("active");        // adds class
el.classList.remove("active");     // removes class
el.classList.toggle("dark-mode");  // adds if absent, removes if present
el.classList.contains("active");   // returns true/false
el.classList.replace("old", "new"); // replace one class with another
```

### Changing Attributes

```js
const img = document.querySelector("img");

// Get attribute
console.log(img.getAttribute("src"));  // "photo.jpg"
console.log(img.getAttribute("alt"));

// Set attribute
img.setAttribute("src", "new-photo.jpg");
img.setAttribute("alt", "New description");

// Remove attribute
img.removeAttribute("alt");

// Check existence
img.hasAttribute("src"); // true
```

---

## Part 4: Creating, Adding & Removing Elements

```js
// 1. Create element
const newDiv = document.createElement("div");
newDiv.textContent = "I am new!";
newDiv.classList.add("card");

// 2. Append to parent
const container = document.querySelector(".container");
container.appendChild(newDiv); // adds at end

// append() — accepts strings and nodes (more flexible)
container.append("Some text", newDiv);

// prepend() — adds at beginning
container.prepend(newDiv);

// 3. Insert adjacent
container.insertAdjacentHTML("beforeend", "<p>Added with HTML</p>");

// 4. Remove a child
const toRemove = document.querySelector(".old-item");
container.removeChild(toRemove);

// Or simply:
toRemove.remove(); // removes element from DOM directly
```

---

## Part 5: DOM Tree Navigation

Navigate the DOM tree from any element.

```js
const list = document.querySelector("ul");

console.log(list.parentElement);         // parent node
console.log(list.children);             // HTMLCollection of direct children
console.log(list.firstElementChild);     // first child element
console.log(list.lastElementChild);      // last child element
console.log(list.nextElementSibling);    // next sibling element
console.log(list.previousElementSibling); // previous sibling element
console.log(list.children.length);      // count of children

// Iterate children
Array.from(list.children).forEach(child => {
  console.log(child.textContent);
});
```

---

## Quick Reference

| Task | Method / Property |
|---|---|
| Select by ID | `document.getElementById("id")` |
| Select first match | `document.querySelector(".selector")` |
| Select all matches | `document.querySelectorAll(".selector")` |
| Get/set HTML | `.innerHTML` |
| Get/set text | `.textContent` |
| Get input value | `.value` |
| Add CSS class | `.classList.add("class")` |
| Toggle class | `.classList.toggle("class")` |
| Inline style | `.style.propertyName` |
| Get attribute | `.getAttribute("name")` |
| Set attribute | `.setAttribute("name","value")` |
| Create element | `document.createElement("tag")` |
| Add to end | `.appendChild(el)` or `.append(el)` |
| Remove element | `el.remove()` |
| Parent | `.parentElement` |
| Children | `.children` |
| Next sibling | `.nextElementSibling` |

---

**Navigation:** ← [Previous: 07 — Objects](07_objects.md) | [🏠 Master Index](../../README.md) | [Next: 09 — Events](09_events.md) →
