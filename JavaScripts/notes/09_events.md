# 09 — Events

> **Level:** Intermediate · **Stage:** Stage 3 — Browser DOM & Events  
> **Overview:** Attaching and removing event listeners, handling mouse/keyboard/form/window events, using the `event` object, bubbling vs capturing, `stopPropagation()`, and event delegation.  
> **Practice File:** [`eventListener.html`](../DOM/eventListeners/eventListener.html) · [`onChange.html`](../DOM/onChange.html) · [`onSubmit.html`](../DOM/onSubmit.html)

### In This Note (Basic → Advanced)
1. Part 1: Event Listener Basics (`addEventListener`, `removeEventListener`)
2. Part 2: Common Event Types (Mouse, Keyboard, Form, Window)
3. Part 3: The `event` Object (`type`, `target`, `preventDefault()`)
4. Part 4: Event Propagation & Patterns (Bubbling vs Capturing, `stopPropagation()`, Event Delegation)
5. Quick Reference Table

---

Events are actions that happen in the browser — clicks, key presses, form submissions. JavaScript responds using **event listeners**.

---

## Part 1: Event Listener Basics

### `addEventListener`

**Syntax:**
```js
element.addEventListener("eventType", callbackFunction)
```

```js
const btn = document.querySelector("#myBtn");

btn.addEventListener("click", function(event) {
  console.log("Button clicked!");
});

// Arrow function version
btn.addEventListener("click", (e) => {
  console.log("Clicked with arrow function");
});
```

### `removeEventListener`

Removes a previously attached listener. The **exact same function reference** must be used.

```js
function handleClick() {
  console.log("Clicked!");
}

btn.addEventListener("click", handleClick);

// Later...
btn.removeEventListener("click", handleClick);
// ⚠️ Anonymous functions CANNOT be removed — always name them if you need to remove
```

---

## Part 2: Common Event Types

### Mouse Events

```js
const box = document.querySelector(".box");

box.addEventListener("click", () => console.log("Clicked"));
box.addEventListener("dblclick", () => console.log("Double clicked"));
box.addEventListener("mouseover", () => console.log("Mouse entered"));
box.addEventListener("mouseout", () => console.log("Mouse left"));
box.addEventListener("mousemove", (e) => {
  console.log(`Mouse at X:${e.clientX} Y:${e.clientY}`);
});
```

### Keyboard Events

```js
document.addEventListener("keydown", (e) => {
  console.log(`Key pressed: ${e.key}`);    // "Enter", "a", "Shift"
  console.log(`Key code: ${e.keyCode}`);   // 13 for Enter
});

document.addEventListener("keyup", (e) => {
  console.log(`Key released: ${e.key}`);
});

// keypress is deprecated — prefer keydown
```

### Form Events

```js
const form = document.querySelector("form");
const input = document.querySelector("input");

form.addEventListener("submit", (e) => {
  e.preventDefault();  // stop form from reloading page
  console.log("Form submitted");
});

input.addEventListener("change", (e) => {
  console.log(`Value changed to: ${e.target.value}`);  // fires on blur after change
});

input.addEventListener("input", (e) => {
  console.log(`Live value: ${e.target.value}`);  // fires on every keystroke
});

input.addEventListener("focus", () => console.log("Input focused"));
input.addEventListener("blur", () => console.log("Input lost focus"));
```

### Window Events

```js
window.addEventListener("load", () => {
  console.log("Page fully loaded (images, scripts, etc.)");
});

window.addEventListener("resize", () => {
  console.log(`Window size: ${window.innerWidth} x ${window.innerHeight}`);
});

window.addEventListener("scroll", () => {
  console.log(`Scrolled to Y: ${window.scrollY}`);
});
```

---

## Part 3: The `event` Object

Every event handler receives an `event` object with useful information.

```js
document.querySelector("a").addEventListener("click", (event) => {
  console.log(event.type);           // "click"
  console.log(event.target);         // the element that was clicked
  console.log(event.target.id);      // id of clicked element
  console.log(event.target.classList); // classes of clicked element
  console.log(event.clientX, event.clientY); // mouse position

  event.preventDefault();  // prevent default browser action (e.g. link navigation)
});
```

---

## Part 4: Event Propagation & Patterns

### Event Bubbling vs Capturing

When an event fires on an element, it **bubbles up** through ancestors (default). Capturing goes **down** from document to target first.

```html
<!-- HTML -->
<div id="outer">
  <button id="inner">Click me</button>
</div>
```

```js
// Bubbling (default) — inner fires first, then outer
document.querySelector("#outer").addEventListener("click", () => {
  console.log("Outer div clicked");
});

document.querySelector("#inner").addEventListener("click", () => {
  console.log("Button clicked");
});

// Clicking the button logs:
// "Button clicked"   ← inner first (target)
// "Outer div clicked" ← then bubbles up

// Capturing — outer fires first (pass true as 3rd arg)
document.querySelector("#outer").addEventListener("click", () => {
  console.log("Outer (capture)");
}, true);
```

### `event.stopPropagation()`

Stops the event from bubbling up (or capturing down) to parent elements.

```js
document.querySelector("#inner").addEventListener("click", (e) => {
  console.log("Button clicked");
  e.stopPropagation();  // outer's listener will NOT fire
});

document.querySelector("#outer").addEventListener("click", () => {
  console.log("This will NOT run if inner called stopPropagation");
});
```

### Event Delegation

Instead of attaching listeners to each child, attach **one listener to the parent** and use `event.target` to identify which child was clicked.

```js
// Without delegation — adds listener to each button (inefficient)
document.querySelectorAll(".item").forEach(item => {
  item.addEventListener("click", handleClick);
});

// With delegation — ONE listener on parent (efficient)
const list = document.querySelector("#item-list");

list.addEventListener("click", (e) => {
  if (e.target.classList.contains("item")) {
    console.log(`Clicked: ${e.target.textContent}`);
  }
});

// Works even for items added DYNAMICALLY after the listener is set!
const newItem = document.createElement("li");
newItem.classList.add("item");
newItem.textContent = "New Item";
list.appendChild(newItem); // ← this item is automatically handled!
```

> [!TIP]
> Event delegation is the preferred pattern for lists and dynamically generated elements. It's more performant and handles future elements automatically.

---

## Quick Reference

| Event | Fires when |
|---|---|
| `click` | Mouse click |
| `dblclick` | Double click |
| `mouseover` | Mouse enters element |
| `mouseout` | Mouse leaves element |
| `mousemove` | Mouse moves over element |
| `keydown` | Key pressed down |
| `keyup` | Key released |
| `submit` | Form submitted |
| `input` | Input value changes (live) |
| `change` | Input loses focus after change |
| `focus` | Element gains focus |
| `blur` | Element loses focus |
| `load` | Page/image fully loaded |
| `resize` | Window resized |
| `scroll` | Page scrolled |

---

**Navigation:** ← [Previous: 08 — DOM (Document Object Model)](08_dom.md) | [🏠 Master Index](../../README.md) | [Next: 10 — Synchronous vs Asynchronous JS](10_sync_async.md) →
