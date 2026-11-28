# 08 — Forms

> **Level:** Advanced · **Stage:** Stage 3 — Structured Data & Input  
> **Overview:** Collect and submit user input with `<form>` (`action`, `GET`/`POST`), accessible `<label>` pairs, `<input>` types & attributes, `<button>`, `<select>`, and `<textarea>`.

### In This Note (Basic → Advanced)
1. `<form>` (`action`, `method` GET vs POST)
2. `<label>` — Accessibility
3. `<input>` Types & Common Attributes
4. `<button>`, `<select>`, and `<textarea>`
5. Complete Login Form Example
6. Quick Reference

---

## `<form>` Tag

**Purpose:** Container for all form controls. Defines where and how data is sent.

```html
<form action="/submit" method="POST">
  <!-- form controls go here -->
</form>
```

| Attribute | Values | Purpose |
|-----------|--------|---------|
| `action` | URL | Where to send data |
| `method` | `GET` / `POST` | How to send data |

| Method | Behaviour |
|--------|-----------|
| `GET` | Data appended to URL (`?name=value`) — visible, bookmarkable, for searches |
| `POST` | Data in request body — hidden, secure, for login/registration |

---

## `<label>` — Accessibility

**Purpose:** Associates text with an input. Clicking the label focuses the input.

```html
<!-- Method 1: for + id linking -->
<label for="email">Email:</label>
<input type="email" id="email" name="email">

<!-- Method 2: wrapping -->
<label>
  Username: <input type="text" name="username">
</label>
```

> [!TIP] Always pair `<label for="X">` with `<input id="X">`. This is critical for accessibility — screen readers read the label aloud when the input is focused.

---

## `<input>` Types & Common Attributes

### `<input>` Types

**Syntax:**
```html
<input type="TYPE" name="fieldname" id="fieldId" placeholder="hint">
```

| `type` | Renders As |
|--------|-----------|
| `text` | Single-line text box |
| `password` | Text box with hidden characters |
| `email` | Text box + email format validation |
| `number` | Numeric spinner |
| `checkbox` | Tick box (multi-select) |
| `radio` | Round button (single-select per group) |
| `file` | File upload picker |
| `submit` | Submit button |
| `reset` | Clears all form fields |
| `button` | Generic clickable button |
| `date` | Calendar date picker |
| `range` | Slider control |
| `color` | Colour picker |

```html
<input type="text"     name="username"  placeholder="Enter name">
<input type="password" name="pass"      placeholder="Password">
<input type="email"    name="email"     placeholder="you@email.com">
<input type="number"   name="age"       min="1" max="120">
<input type="checkbox" name="agree"     value="yes"> I agree
<input type="radio"    name="gender"    value="male">   Male
<input type="radio"    name="gender"    value="female"> Female
<input type="file"     name="photo">
<input type="date"     name="dob">
<input type="range"    name="volume"    min="0" max="100">
<input type="color"    name="favcolor">
<input type="submit"   value="Submit">
<input type="reset"    value="Clear">
```

### Common Input Attributes

| Attribute | Purpose |
|-----------|---------|
| `name` | Key sent with form data |
| `id` | Unique identifier (linked to `<label for>`) |
| `value` | Default/pre-filled value |
| `placeholder` | Grey hint text inside the field |
| `required` | Field must be filled before submit |
| `disabled` | Field is greyed out, not interactive |
| `readonly` | Visible but not editable |
| `maxlength="N"` | Max number of characters allowed |

---

## `<button>`, `<select>`, and `<textarea>`

### `<button>` Tag

```html
<button type="submit">Submit Form</button>
<button type="button" onclick="alert('Hi!')">Click Me</button>
<button type="reset">Reset</button>
```

| `type` | Behaviour |
|--------|-----------|
| `submit` (default) | Submits the form |
| `button` | Does nothing without JS |
| `reset` | Clears all fields |

### `<select>` — Dropdown

```html
<label for="city">City:</label>
<select id="city" name="city">
  <option value="">-- Select --</option>
  <option value="blr">Bangalore</option>
  <option value="mum">Mumbai</option>
  <option value="del" selected>Delhi</option>
</select>
```

**Output:**
```text
City: [Delhi ▾]   ← "Delhi" pre-selected; clicking shows all options
```

### `<textarea>` — Multi-line Text

```html
<label for="msg">Message:</label>
<textarea id="msg" name="message" rows="4" cols="40" placeholder="Type here..."></textarea>
```

**Output:**
```text
Message:
┌──────────────────────────────────────┐
│ Type here...                         │
│                                      │
│                                      │
│                                      │
└──────────────────────────────────────┘
```

---

## Complete Login Form Example

```html
<form action="/login" method="POST">

  <label for="username">Username:</label><br>
  <input type="text" id="username" name="username"
         placeholder="Enter username" required maxlength="30"><br><br>

  <label for="password">Password:</label><br>
  <input type="password" id="password" name="password"
         placeholder="Enter password" required><br><br>

  <input type="checkbox" id="remember" name="remember" value="yes">
  <label for="remember">Remember me</label><br><br>

  <button type="submit">Login</button>
  <button type="reset">Clear</button>

</form>
```

**Output:**
```text
Username:
[ Enter username         ]

Password:
[ ••••••••               ]

☐ Remember me

[  Login  ]  [  Clear  ]
```

---

## Quick Reference

| Tag / Attr | Purpose |
|-----------|---------|
| `<form action method>` | Form container |
| `<input type="text">` | Text field |
| `<input type="password">` | Hidden text field |
| `<input type="email">` | Email field (validates format) |
| `<input type="checkbox">` | Multi-select tick box |
| `<input type="radio">` | Single-select per group |
| `<input type="submit">` | Submit button |
| `<input type="file">` | File upload |
| `<input type="date">` | Date picker |
| `<input type="range">` | Slider |
| `<input type="color">` | Colour picker |
| `<label for="id">` | Accessible field label |
| `<select>` + `<option>` | Dropdown list |
| `<textarea>` | Multi-line text input |
| `<button type="submit">` | Form submit button |
| `required` | Prevents submit if empty |
| `placeholder` | Hint text |
| `disabled` | Non-interactive field |
| `readonly` | Visible, not editable |

---

**Navigation:** ← [Previous: 07 — Tables](07_tables.md) | [🏠 Master Index](../../README.md) | [Next: 09 — Semantic HTML](09_semantic_html.md) →
