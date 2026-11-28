# 12 — Fetch API

> **Level:** Advanced · **Stage:** Stage 4 — Asynchronous JS & APIs  
> **Overview:** Making HTTP requests in JavaScript with `fetch()`, reading the `Response` object, using `async/await` with `res.ok` checks, sending `POST`/`PUT`/`DELETE` requests, and building query parameters for real APIs.  
> **Practice File:** [`weather.html`](../Weather/weather.html)

### In This Note (Basic → Advanced)
1. Part 1: Fetch Basics & HTTP Methods (`fetch()`, `GET`, HTTP Methods, Response Object)
2. Part 2: `async` / `await` with Fetch (Preferred + `res.ok` check)
3. Part 3: Sending & Modifying Data (`POST`, `PUT`, `DELETE`)
4. Part 4: Query Parameters & Real-World Weather API Example
5. Fetch Cheat Sheet & Summary Table

---

`fetch()` is a **built-in browser API** for making HTTP requests. It returns a Promise.

---

## Part 1: Fetch Basics & HTTP Methods

### Basic Syntax

```js
fetch(url)
  .then(response => response.json())  // parse response body as JSON
  .then(data => console.log(data))    // use the data
  .catch(error => console.error(error)); // handle errors
```

### GET Request (default)

```js
fetch("https://jsonplaceholder.typicode.com/users/1")
  .then(res => {
    console.log(res.status); // 200
    console.log(res.ok);     // true (status 200-299)
    return res.json();       // returns a promise
  })
  .then(user => {
    console.log(user.name);  // "Leanne Graham"
    console.log(user.email);
  })
  .catch(err => console.error("Fetch failed:", err));
```

### HTTP Methods

| Method | Purpose |
|---|---|
| `GET` | Read / retrieve data (default) |
| `POST` | Create new resource |
| `PUT` | Replace a resource |
| `PATCH` | Partial update |
| `DELETE` | Delete a resource |

### The Response Object

```js
fetch("https://jsonplaceholder.typicode.com/posts")
  .then(res => {
    console.log(res.status);      // 200
    console.log(res.ok);          // true
    console.log(res.statusText);  // "OK"
    console.log(res.url);         // the requested URL
    return res.json();            // .json() parses JSON (returns promise)
    // return res.text();         // .text() for plain text
  });
```

---

## Part 2: `async/await` with Fetch (preferred)

```js
async function getData() {
  try {
    const res = await fetch("https://api.example.com/data");

    if (!res.ok) {
      throw new Error(`HTTP error! Status: ${res.status}`);
    }

    const data = await res.json();
    console.log(data);
  } catch (err) {
    console.error("Error:", err.message);
  }
}

getData();
```

> [!TIP]
> `fetch()` only rejects on **network failure** (no internet, DNS error). A 404 or 500 is still a *resolved* promise — always check `res.ok` manually.

---

## Part 3: Sending & Modifying Data (`POST`, `PUT`, `DELETE`)

### POST Request — Sending Data

```js
async function createPost() {
  const newPost = {
    title: "My Post",
    body: "This is the content",
    userId: 1
  };

  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"  // tell server we're sending JSON
      },
      body: JSON.stringify(newPost)         // convert object to JSON string
    });

    const data = await res.json();
    console.log("Created:", data);
    // { id: 101, title: "My Post", body: "...", userId: 1 }
  } catch (err) {
    console.error("Failed:", err);
  }
}

createPost();
```

### PUT / DELETE Request

```js
// PUT — replace entire resource
async function updatePost(id, updatedData) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updatedData)
  });
  return res.json();
}

// DELETE
async function deletePost(id) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
    method: "DELETE"
  });
  console.log("Deleted, status:", res.status); // 200
}
```

---

## Part 4: Query Parameters & Real-World Weather API Example

### Fetch with Query Parameters

```js
// Build URL with URLSearchParams
const params = new URLSearchParams({
  q: "Bangalore",
  appid: "abc123",
  units: "metric"
});

const url = `https://api.openweathermap.org/data/2.5/weather?${params}`;
// https://api.openweathermap.org/data/2.5/weather?q=Bangalore&appid=abc123&units=metric

const res = await fetch(url);
```

### Real-World Example: Weather API

Pattern used in [`Weather/weather.html`](../Weather/weather.html) with OpenWeatherMap:

```js
const API_KEY = "your_api_key_here";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

async function getWeather(city) {
  const url = `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`;

  try {
    const res = await fetch(url);

    if (!res.ok) {
      if (res.status === 404) throw new Error("City not found");
      throw new Error(`Error: ${res.status}`);
    }

    const data = await res.json();

    console.log(`City: ${data.name}`);
    console.log(`Temp: ${data.main.temp}°C`);
    console.log(`Weather: ${data.weather[0].description}`);
    console.log(`Humidity: ${data.main.humidity}%`);
    console.log(`Wind: ${data.wind.speed} m/s`);

  } catch (err) {
    console.error("Weather fetch failed:", err.message);
  }
}

getWeather("Bangalore");
```

---

## Fetch Cheat Sheet

```js
// GET
const res = await fetch(url);
const data = await res.json();

// POST
const res = await fetch(url, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(payload)
});

// Always check res.ok for non-network errors
if (!res.ok) throw new Error(`HTTP ${res.status}`);
```

## Summary

| Feature | Notes |
|---|---|
| `fetch(url)` | Returns a Promise |
| `res.ok` | `true` for status 200–299 |
| `res.status` | HTTP status code (200, 404, 500…) |
| `res.json()` | Parse body as JSON (returns Promise) |
| `res.text()` | Parse body as plain text |
| `method: "POST"` | Set in options object |
| `headers` | Set `Content-Type` for JSON requests |
| `body: JSON.stringify(obj)` | Serialize object for POST/PUT |
| Network errors only | 404/500 do NOT reject the promise |
| Always use `try/catch` | With `async/await` for safe error handling |

---

**Navigation:** ← [Previous: 11 — Promises](11_promises.md) | [🏠 Master Index](../../README.md)
