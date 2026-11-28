# 06 — Media Tags

> **Level:** Intermediate · **Stage:** Stage 2 — Content & Media  
> **Overview:** Embed native `<video>` and `<audio>` players with multiple `<source>` fallbacks, and integrate external content like YouTube and Google Maps via `<iframe>`.  
> **Practice File:** [`mediaTag.html`](../mediaTag.html)

### In This Note (Basic → Advanced)
1. `<video>` — Embedding Video
2. Multiple `<source>` — Fallback Formats
3. `<audio>` — Embedding Audio
4. `<iframe>` — Embedding External Content (YouTube & Maps)
5. Quick Reference

---

## `<video>` — Embedding Video

**Syntax:**
```html
<video src="video.mp4" controls width="640"></video>
```

### Key Attributes

| Attribute | Purpose |
|-----------|---------|
| `src` | Path to the video file |
| `controls` | Shows play/pause/volume controls |
| `autoplay` | Starts playing automatically on load |
| `muted` | Mutes audio (required for autoplay in most browsers) |
| `loop` | Replays video when it ends |
| `width` / `height` | Video dimensions in pixels |
| `poster` | Image shown before the video plays |

```html
<video src="intro.mp4" controls width="640" height="360" poster="thumbnail.jpg">
  Your browser does not support the video tag.
</video>
```

**Output:**
```text
┌──────────────────────────────────────────┐
│          [thumbnail.jpg shown]           │
│                                          │
│  ▶  ━━━━━━━━━━━━━━━━━━  0:00  🔊  ⛶  │
└──────────────────────────────────────────┘
```

> [!TIP] For autoplay to work in modern browsers, the video must also be `muted`. Unmuted autoplay is blocked to prevent annoying user experiences.

---

## Multiple `<source>` — Fallback Formats

Different browsers support different formats. Provide multiple sources; the browser picks the first one it can play.

```html
<video controls width="640">
  <source src="video.webm" type="video/webm">
  <source src="video.mp4"  type="video/mp4">
  <source src="video.ogg"  type="video/ogg">
  <p>Your browser does not support HTML5 video.</p>
</video>
```

| Format | Best For |
|--------|----------|
| `.mp4` (H.264) | Widest support — works in all major browsers |
| `.webm` | Open format, good compression |
| `.ogg` | Older Firefox fallback |

---

## `<audio>` — Embedding Audio

**Syntax:**
```html
<audio src="audio.mp3" controls></audio>
```

### Key Attributes

| Attribute | Purpose |
|-----------|---------|
| `src` | Path to the audio file |
| `controls` | Shows play/pause/volume/progress bar |
| `autoplay` | Starts playing on load |
| `loop` | Replays when finished |
| `muted` | Starts muted |

```html
<audio controls loop>
  <source src="music.mp3" type="audio/mpeg">
  <source src="music.ogg" type="audio/ogg">
  Your browser does not support the audio tag.
</audio>
```

**Output:**
```text
▶  ━━━━━━━━━━━━━━━━━━  0:00 / 3:45  🔊
```

---

## `<iframe>` — Embedding External Content

**Purpose:** Embeds another webpage (YouTube, Google Maps, etc.) inside your page.

**Syntax:**
```html
<iframe src="URL" width="560" height="315" frameborder="0"></iframe>
```

### Key Attributes

| Attribute | Purpose |
|-----------|---------|
| `src` | URL of the page/content to embed |
| `width` / `height` | Dimensions in pixels |
| `frameborder` | `0` = no border, `1` = border (deprecated; use CSS) |
| `allowfullscreen` | Enables fullscreen for video |
| `title` | Accessibility label (describe what is embedded) |

### Embedding a YouTube Video

```html
<iframe
  width="560"
  height="315"
  src="https://www.youtube.com/embed/VIDEO_ID"
  title="YouTube video player"
  frameborder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope"
  allowfullscreen>
</iframe>
```

**Output:**
```text
┌──────────────────────────────────────────┐
│                                          │
│           YouTube Video Player           │
│                                          │
│  ▶  ━━━━━━━━━━━━━━━━━━  0:00  🔊  ⛶  │
└──────────────────────────────────────────┘
```

### Embedding Google Maps

```html
<iframe
  src="https://www.google.com/maps/embed?pb=!1m18..."
  width="600"
  height="450"
  style="border:0;"
  allowfullscreen
  loading="lazy"
  title="Google Maps — Bangalore">
</iframe>
```

**Output:**
```text
┌──────────────────────────────────────────┐
│          [Interactive Map]               │
│   📍 Bangalore                           │
│   [zoom controls] [map tiles]            │
└──────────────────────────────────────────┘
```

---

## Quick Reference

| Tag / Attribute | Purpose |
|----------------|---------|
| `<video controls>` | Embed video with player UI |
| `<audio controls>` | Embed audio with player UI |
| `<source src type>` | Provide multiple format fallbacks |
| `autoplay` | Auto-start (requires `muted` for video) |
| `muted` | Silences media on load |
| `loop` | Repeats when finished |
| `poster` | Thumbnail image before video plays |
| `<iframe src>` | Embed external page or service |
| `allowfullscreen` | Enables fullscreen mode in iframe |
| `title` | Accessibility label for iframe/video |
| `loading="lazy"` | Defer iframe load until visible |

---

**Navigation:** ← [Previous: 05 — Links & Images](05_links_images.md) | [🏠 Master Index](../../README.md) | [Next: 07 — Tables](07_tables.md) →
