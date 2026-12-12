# Block YouTube Shorts (Chrome extension)

Hides YouTube Shorts on desktop Chrome and turns Shorts links into normal videos, so you can watch something without falling into the swipe feed.

<img width="1620" height="854" alt="image" src="https://github.com/user-attachments/assets/58fc85f5-033f-472d-b023-6500ef423c5e" />

## Features

- **Hides Shorts in feeds**: Shorts shelves and individual Shorts cards on Home, Subscriptions, Search and the "Up next" sidebar.
- **Hides Shorts buttons**: the Shorts entry in the sidebar and mini sidebar, and the Shorts tab on channel pages.
- **Redirects Shorts links**: clicking a Shorts link, opening a shared one, or opening one in a new tab plays it in the normal player (`/watch?v=…`). You can choose to go to the homepage instead, or allow Shorts.
- **Changes apply instantly**: toggling settings updates open YouTube tabs without reloading them.
- **No flash or lag**: hiding is done with CSS that loads with the page, not by scanning the page on every change.

## Install

1. Clone or download this repository.
2. Open `chrome://extensions` and turn on **Developer mode** (top right).
3. Click **Load unpacked** and select the `Projects` folder.
4. Open youtube.com. Click the extension icon to change settings.

Requires Chrome 105 or newer.

## How it works

| File | Role |
| --- | --- |
| `styles.css` | Hides Shorts elements. Rules apply only while `content.js` sets `data-ysb-feed` / `data-ysb-nav` on `<html>`. |
| `content.js` | Applies settings, catches clicks on Shorts links, and redirects in-app navigation to `/shorts/…`. |
| `rules/*.json` | `declarativeNetRequest` redirects for Shorts URLs loaded directly (shared links, bookmarks, new tabs). |
| `background.js` | Turns the right redirect ruleset on or off when settings change. |
| `popup.html` / `popup.js` | Settings UI. |
| `defaults.js` | Default settings, shared by all of the above. |

## Known limitations

- The sidebar entry and the channel tab are partly matched by their English label "Shorts". In other YouTube languages these two buttons may stay visible, though Shorts links still redirect.
- YouTube changes its page markup often. If Shorts reappear, the selectors in `styles.css` may need updating.
