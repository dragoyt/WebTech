# 10 — Synchronous vs Asynchronous JS

> **Level:** Advanced · **Stage:** Stage 4 — Asynchronous JS & APIs  
> **Overview:** Blocking vs non-blocking execution, why async JavaScript exists, single-threaded execution with the Event Loop, timer functions, and callback hell.  
> **Practice File:** [`timeFunction.js`](../SyncAsync/timeFunction.js) · [`example.html`](../SyncAsync/example.html)

### In This Note (Basic → Advanced)
1. Part 1: Synchronous vs Asynchronous JS & Why Async JS Exists
2. Part 2: Under the Hood — Single Thread & Event Loop
3. Part 3: Timer Functions (`setTimeout`, `setInterval`, `clearTimeout`, `clearInterval`)
4. Part 4: The Callback Problem — Callback Hell
5. Summary Table

---

## Part 1: Synchronous vs Asynchronous JS & Why Async JS Exists

### Synchronous — Step by step, blocking

Code runs **one line at a time**, in order. Each line must finish before the next starts.

```js
console.log("Step 1");
console.log("Step 2");
console.log("Step 3");
// Step 1
// Step 2
// Step 3
```

If a task takes a long time (e.g. reading a huge file), **everything else waits** — the browser freezes.

### Asynchronous — Non-blocking

Async operations are **handed off** and continue in the background. The rest of the code keeps running. When the async task finishes, its callback is queued and runs.

```js
console.log("Start");

setTimeout(() => {
  console.log("Async task done");
}, 2000);

console.log("End");
// Start
// End
// (2 seconds later...)
// Async task done
```

### Why Async JS Exists

The browser has one thread. If JS **blocked** while waiting for a network request (which can take seconds), the page would freeze — no scrolling, no clicks, nothing.

Async JS lets the browser:
- Start a network request
- Continue rendering and responding to user input
- Process the response **when it arrives**

```js
// Synchronous (bad for IO) — freezes UI
const data = fetchDataSynchronously(); // imagine this takes 3 seconds
console.log(data); // nothing works for 3 seconds

// Asynchronous (correct) — UI stays responsive
fetch("https://api.example.com/data")
  .then(res => res.json())
  .then(data => console.log(data));
// rest of code runs immediately
```

---

## Part 2: Under the Hood — Single Thread & Event Loop

### JavaScript is Single-Threaded

JS has **one call stack** — it can only do one thing at a time.

Async tasks (timers, fetch, events) are managed by the browser's **Web APIs**, which run outside the JS thread. When done, their callbacks are placed in the **callback queue** and the **event loop** pushes them onto the call stack when it's empty.

```
Call Stack          Web APIs           Callback Queue
   |                   |                     |
   | setTimeout(fn,2s) → timer starts        |
   | (empty)           | 2s later → fn  → → →|
   | (picks up fn) ←←←←←←←←←←←←←←←←←←←←←←|
```

---

## Part 3: Timer Functions

### `setTimeout(callback, delay)`

Runs the callback **once** after `delay` milliseconds.

```js
setTimeout(() => {
  console.log("Runs after 1 second");
}, 1000);

// delay 0 still runs AFTER current synchronous code
setTimeout(() => console.log("Runs after sync code"), 0);
console.log("Runs first");
// Runs first
// Runs after sync code
```

### `setInterval(callback, interval)`

Runs the callback **repeatedly** every `interval` milliseconds.

```js
let count = 0;
const intervalId = setInterval(() => {
  count++;
  console.log(`Tick: ${count}`);
  if (count === 3) clearInterval(intervalId); // stop after 3 ticks
}, 1000);
// Tick: 1
// Tick: 2
// Tick: 3
```

### `clearTimeout()` and `clearInterval()`

Cancel a pending timer or interval.

```js
// clearTimeout
const timeoutId = setTimeout(() => {
  console.log("This will never run");
}, 5000);
clearTimeout(timeoutId); // cancelled before 5s

// clearInterval
const id = setInterval(() => console.log("tick"), 500);
setTimeout(() => clearInterval(id), 2000); // stop after ~2s (4 ticks)
```

---

## Part 4: The Callback Problem — Callback Hell

Using callbacks for sequential async tasks leads to deeply nested, unreadable code.

```js
// Callback hell — pyramid of doom
getUser(userId, function(user) {
  getOrders(user.id, function(orders) {
    getOrderDetails(orders[0].id, function(details) {
      processPayment(details.total, function(result) {
        console.log("Done:", result);
        // → keep nesting deeper...
      });
    });
  });
});
```

Problems:
- Hard to read and maintain
- Error handling at every level
- Difficult to debug

**Solution:** Promises and `async/await` (see [11 — Promises](11_promises.md) & [12 — Fetch API](12_fetch_api.md)).

---

## Summary

| Feature | Description |
|---|---|
| `setTimeout(fn, ms)` | Run `fn` once after `ms` milliseconds |
| `setInterval(fn, ms)` | Run `fn` every `ms` milliseconds |
| `clearTimeout(id)` | Cancel a pending `setTimeout` |
| `clearInterval(id)` | Cancel a running `setInterval` |
| Event Loop | Picks callbacks from queue when call stack is empty |
| Callback Hell | Nested callbacks → use Promises or async/await instead |

---

**Navigation:** ← [Previous: 09 — Events](09_events.md) | [🏠 Master Index](../../README.md) | [Next: 11 — Promises](11_promises.md) →
