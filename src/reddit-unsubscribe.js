// Reddit Mass Unsubscribe Script v2 — with rate-limit handling
// Usage: Navigate to https://www.reddit.com/subreddits/ while logged in,
//        then paste this entire script into the browser console (F12 → Console)

(async function unsubscribeAll() {
  const BASE_DELAY_MS = 3000; // 3 seconds between requests
  const MAX_RETRIES = 5;

  // Grab the modhash (CSRF token) Reddit needs for API calls
  const modhash = document.querySelector('input[name="uh"]')?.value
    || (typeof r !== 'undefined' && r.config?.modhash)
    || '';

  if (!modhash) {
    console.error('❌ Could not find Reddit modhash. Are you logged in?');
    return;
  }

  // Collect all subscribed subreddit names from the page
  const toggleButtons = document.querySelectorAll(
    '.fancy-toggle-button.subscribe-button.toggle'
  );

  const subreddits = [];
  toggleButtons.forEach((el) => {
    const activeLeave = el.querySelector('.option.active.remove');
    if (activeLeave) {
      subreddits.push(el.getAttribute('data-sr_name'));
    }
  });

  if (subreddits.length === 0) {
    console.log('✅ No subscribed subreddits found. You are all clear!');
    return;
  }

  console.log(`🔍 Found ${subreddits.length} subreddits to leave.`);
  console.log(`⏱️ Estimated time: ~${Math.ceil((subreddits.length * BASE_DELAY_MS) / 60000)} minutes`);
  console.log('---');

  let success = 0;
  let failed = 0;

  for (let i = 0; i < subreddits.length; i++) {
    const srName = subreddits[i];
    let retries = 0;
    let done = false;

    while (!done && retries <= MAX_RETRIES) {
      try {
        const res = await fetch('https://www.reddit.com/api/subscribe', {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: `action=unsub&sr_name=${encodeURIComponent(srName)}&uh=${encodeURIComponent(modhash)}`,
        });

        if (res.ok) {
          success++;
          console.log(`[${i + 1}/${subreddits.length}] ✅ Left r/${srName}`);
          done = true;
        } else if (res.status === 429) {
          retries++;
          const backoff = BASE_DELAY_MS * Math.pow(2, retries); // exponential backoff
          console.warn(
            `[${i + 1}/${subreddits.length}] ⏳ Rate-limited on r/${srName}. ` +
            `Waiting ${backoff / 1000}s (retry ${retries}/${MAX_RETRIES})...`
          );
          await new Promise((r) => setTimeout(r, backoff));
        } else {
          failed++;
          console.log(
            `[${i + 1}/${subreddits.length}] ❌ Failed r/${srName} — HTTP ${res.status}`
          );
          done = true;
        }
      } catch (err) {
        failed++;
        console.log(
          `[${i + 1}/${subreddits.length}] ❌ Error r/${srName}: ${err.message}`
        );
        done = true;
      }
    }

    if (!done) {
      failed++;
      console.log(
        `[${i + 1}/${subreddits.length}] ❌ Gave up on r/${srName} after ${MAX_RETRIES} retries`
      );
    }

    // Base delay between requests
    if (i < subreddits.length - 1) {
      await new Promise((r) => setTimeout(r, BASE_DELAY_MS));
    }
  }

  console.log('---');
  console.log(`🏁 Done! Left ${success}/${subreddits.length} subreddits. Failed: ${failed}.`);
  console.log('💡 Refresh the page and re-run if any remain.');
})();
