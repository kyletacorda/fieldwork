# Fieldwork · CELE review

## Run locally

Install Node.js 22.9 or later in the 22.x series. From the folder containing the PDFs run these PowerShell commands.

```powershell
cd fieldwork
npm.cmd run dev
```

Open http://127.0.0.1:8000. Use the exact host and port you used before so the browser can find its study record. Stop the server with Ctrl+C. If the old Python server is already on port 8000, stop it in its terminal before starting Node. The Node server serves both the learning site and the progress API. Without cloud settings the site still saves in this browser.

## How progress sync works

The site has one private study record. Open **Study desk → Progress sync** and enter the study code on each trusted device. The device remembers pairing in an HttpOnly cookie for 180 days. Share only the study code with the learner. Clearing cookies or rotating the study code requires pairing again. Anyone with that code can read and change the shared record.

The site saves study changes locally first, then syncs to Redis. **Saved to cloud** means the server acknowledged the current progress. If the connection drops, keep the local data and reopen the site when online. When switching devices, wait for **Saved to cloud** on the first one and open or return to the page on the second. Separate edits combine automatically. If devices edited the same record differently while offline, the desk lets you choose the device or cloud version for those overlapping changes.

Existing work from the same site address uploads on first connection. To carry existing localhost progress into production, use the same cloud settings in your local Node server, open the original browser at its original address, pair it and wait for **Saved to cloud**. Then open the Vercel address and pair it. Existing recovery files can still be opened from `index.html#transfer`.

## Daily review

For a daily study session, open **Review** from the main navigation. **Today** shows what is due, **Mistake notebook** lets you retry a problem or try a related one, and **Topic mastery** shows the evidence for each lesson. Marking a lesson reviewed schedules its first formula recall. The six-question daily challenge opens from the study desk and reveals solutions at the end. The date changes at midnight in Manila.

## Mock exams and study planning

Open **Exam room** to choose a subject or a mixed paper. The setup previews the available questions and time limit. During the paper you can move between questions, change answers and flag items. Solutions unlock on submission or expiry. **Results** compares previous scores and opens the original paper. **Study plan** sets your target date, available days, session length, weekly goal and priority subject. The desk shows the next planned activity.

## Final revision

Open **Review → Final revision** for two questions followed by two formula recalls. Each item shows why it was chosen. To prioritize a formula, open it in **Formulas** and toggle **Priority for final revision** before starting a session. The summary shows what to revisit and when. Resume an unfinished session at any time. A fresh one becomes available on the next Manila day after completion. The dashboard links directly to final revision, and the planner schedules it during the last week before your chosen target.

An unfinished revision session and its formula priorities sync with the rest of the study record.

## Automated checks

With Node 22 and npm installed, run `npm run build` from this directory. On Windows, `npm.cmd run build` also works. It runs the project asset/syntax lint and Node tests. The deployable output is already in dist. No TypeScript compiler or transpilation step is used.

For the full interaction checks, use Python 3 and a Chromium headless-shell executable:

```powershell
python tests/browser.py --browser "PATH-TO-CHROMIUM-HEADLESS-SHELL"
python tests/browser.py --browser "PATH-TO-CHROMIUM-HEADLESS-SHELL" --suite exam-journey
python tests/browser.py --browser "PATH-TO-CHROMIUM-HEADLESS-SHELL" --suite revision-journey
node tests/sync-browser.cjs "PATH-TO-CHROMIUM-HEADLESS-SHELL"
```

Each suite starts a temporary local server and browser profile, exercises the actual pages and discards its test data. Python's standard library is sufficient. The Windows test host used the cached Chromium headless shell in its normal multiprocess mode.

## Deploy on Vercel with Upstash Redis

1. Sign in to the Upstash console. Create a **Redis** database on the Free plan and choose an available region close to the learner. Open its **REST API** credentials and copy the HTTPS REST URL and the standard read/write token. Fieldwork creates its own Redis key on the first save. [Upstash getting started](https://upstash.com/docs/redis/overall/getstarted) · [REST credentials](https://upstash.com/docs/redis/features/restapi)
2. Choose a private, case-sensitive study code of six or more characters. Six letters are enough. Five incorrect attempts pause new device pairing for up to five minutes. To generate a longer code instead, use the optional command below. Keep all real credentials out of Git and the public `dist` directory.

   ```powershell
   node -e "console.log(require('node:crypto').randomBytes(32).toString('base64url'))"
   ```

3. Push the **contents of the fieldwork project** to your GitHub repository. Include `api`, `server`, `dist`, `tools`, `tests`, `package.json` and `vercel.json`. Keep the original private PDFs outside the repository. In Vercel select **Add New → Project** and import the repository. Choose **Other** as the framework. If `package.json` is at the repository root, leave Root Directory at its default. If it is at `fieldwork/package.json`, set Root Directory to `fieldwork`. The checked-in settings run `npm run build`, publish `dist`, and bundle the progress API. [Import a Git repository](https://vercel.com/docs/deployments/overview) · [Vercel Node.js Functions](https://vercel.com/docs/functions/runtimes/node-js)
4. Before deploying, enter these three **Production** environment variables. For an existing Vercel project use **Settings → Environment Variables**. Use separate credentials if you also enable cloud writes from a preview environment. [Vercel environment settings](https://vercel.com/docs/environment-variables/managing-environment-variables)

   | Name | Value |
   |---|---|
   | `UPSTASH_REDIS_REST_URL` | The database’s HTTPS REST URL |
   | `UPSTASH_REDIS_REST_TOKEN` | Its read/write REST token |
   | `FIELDWORK_STUDY_CODE` | The private code from step 2 |

5. Click **Deploy**. If you added or changed variables after a deployment, **Redeploy** for them to take effect. Open your stable production URL and pair the first device under **Progress sync**. Bookmark a lesson and wait for **Saved to cloud**. In another browser or on a phone, open the same URL, pair with the same code, and check the saved lessons. Pin a formula there and verify the change on the first device.
6. To use the same database from localhost, copy `fieldwork/.env.example` to `fieldwork/.env.local` and fill in the following values. Restart `npm.cmd run dev`. This file is ignored by Git and Vercel. If your local browser already has progress, do this before starting new work in production.

   ```dotenv
   UPSTASH_REDIS_REST_URL=https://YOUR-DATABASE.upstash.io
   UPSTASH_REDIS_REST_TOKEN=YOUR_READ_WRITE_TOKEN
   FIELDWORK_STUDY_CODE=YOUR_GENERATED_STUDY_CODE
   ```

**Troubleshooting.** “Saved on this device” on Vercel means the API is missing or its variables are incomplete. Check the project root, include the server files, use a study code of at least six characters and redeploy. “Awaiting cloud sync” can indicate a connection issue, an invalid database token or an unavailable database. Verify the token has write access. A single sync request supports up to 2 MiB. Keep the original device data until a second browser shows the expected progress.

**Costs and retention.** Personal use can cost $0/month within Vercel Hobby and Upstash Free limits. Fieldwork gives the study key no expiration. Upstash can archive a free database after at least 30 days of inactivity and provides a restore option in its console. [Upstash pricing](https://upstash.com/pricing/redis) · [Upstash inactivity and persistence FAQ](https://upstash.com/docs/redis/help/faq) · [Vercel Hobby](https://vercel.com/docs/plans/hobby)

## Add content

Start with an uncovered row in CONTENT_INVENTORY.md. Verify the actual page, create an original example and independently solve it. Add a stable lesson record and stable check IDs to the corresponding dist/*-lessons.js subject file. List prerequisites before dependent lessons. Include assumptions, units, worked steps, a pitfall, takeaway, page ranges and answer reasoning. Add arithmetic fixtures to the subject content tests, verify the source page limits in tests/learning.test.cjs, update the inventory and run both suites. Treat published question IDs and option order as persistent data. Introduce a new versioned ID or migration when changing their meaning.

## Handoff

PROJECT_SPEC.md contains the full product requirements. ROADMAP.md sets phase boundaries. ARCHITECTURE.md records the local storage design, account-free cloud sync and retention rules. CONTENT_INVENTORY.md maps the private corpus. PROGRESS.md is the checkpoint for the next session.

