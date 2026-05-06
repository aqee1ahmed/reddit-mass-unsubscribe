# 🚪 Reddit Mass Unsubscribe

A simple browser console script to **leave all your subscribed subreddits at once**. Perfect for a fresh start or cleaning up hundreds of subscriptions you no longer need.

## ⚡ Quick Start

1. Go to **[reddit.com/subreddits](https://www.reddit.com/subreddits/)** (make sure you're logged in)
2. Open your browser's Developer Console:
   - **Mac**: `Cmd + Option + J`
   - **Windows/Linux**: `F12` → Console tab
3. Copy & paste the entire contents of [`reddit-unsubscribe.js`](./src/reddit-unsubscribe.js) into the console
4. Press **Enter** and watch it go ✅

## 📸 Demo

```
🔍 Found 422 subreddits to leave.
⏱️ Estimated time: ~22 minutes
---
[1/422] ✅ Left r/AskAcademia
[2/422] ✅ Left r/AskEngineers
[3/422] ✅ Left r/dataisbeautiful
...
[5/422] ⏳ Rate-limited on r/Daytrading. Waiting 6s (retry 1/5)...
[5/422] ✅ Left r/Daytrading
...
---
🏁 Done! Left 422/422 subreddits. Failed: 0.
💡 Refresh the page and re-run if any remain.
```

## 🛡️ Features

- **Direct API calls** — Uses Reddit's `/api/subscribe` endpoint via `fetch()` for reliable unsubscription
- **Rate-limit handling** — Automatically detects HTTP 429 responses and backs off exponentially (3s → 6s → 12s → 24s → ...)
- **Retry logic** — Up to 5 retries per subreddit before giving up
- **CSRF protection** — Automatically extracts Reddit's `modhash` token from the page
- **Progress logging** — Real-time console output showing which subreddit is being processed
- **Idempotent** — Safe to re-run; only targets subreddits you're still subscribed to

## ⚙️ Configuration

You can tweak these constants at the top of the script:

| Variable | Default | Description |
|----------|---------|-------------|
| `BASE_DELAY_MS` | `3000` | Milliseconds to wait between each unsubscribe request |
| `MAX_RETRIES` | `5` | Maximum retry attempts when rate-limited (429) |

> **Tip:** If you're still hitting rate limits, increase `BASE_DELAY_MS` to `5000` (5 seconds).

## ❓ FAQ

**Q: Does this work on New Reddit (redesign)?**
A: No. This script is designed for **Old Reddit** (`old.reddit.com/subreddits/`). The subreddits page uses the old design even on `www.reddit.com/subreddits/`.

**Q: Will this affect my account in any way?**
A: It only unsubscribes you from subreddits — the same action as manually clicking "leave" on each one. No posts, comments, or account settings are touched.

**Q: Some subreddits weren't removed. What do I do?**
A: Simply refresh the page and run the script again. It only processes subreddits still showing a "leave" button.

**Q: Is this against Reddit's Terms of Service?**
A: This script uses Reddit's own public API endpoint (`/api/subscribe`) with proper authentication. It performs the same action as clicking "leave" manually, just automated.

## 📋 Requirements

- A modern browser (Chrome, Firefox, Edge, Safari)
- Must be **logged in** to Reddit
- Must be on the **[subreddits page](https://www.reddit.com/subreddits/)**

## 📄 License

MIT — do whatever you want with it.
