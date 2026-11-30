# Mashreq investing prototype

A clickable concept of investing guidance inside the Mashreq app, built by Doshi for discussion with the Mashreq team.

> **For demo purposes only.** All customers, figures, returns, products and copy are illustrative. They are not real data, financial advice or Mashreq product terms.

## Open it

- **Online:** the GitHub Pages link shared with you.
- **On your own machine:** download this repo (Code → Download ZIP), unzip it, and open `index.html` in Chrome, Edge or Safari.

Sign in with the **ID and password shared with your team**. One login works for everyone, and several people can use it at the same time.

## What to try

The left panel lists the customer moments. Pick one, then tap through the phone as the customer would.

| Moment | Customer | What happens |
|---|---|---|
| 1. Discover | Omar, 28, has AED 50,000 and asks where to put it | Answers why he's investing, when he'll need the money, how much, and how much risk he can take. Sees the routes that fit (keep it safe, steady growth, long-term growth), then gets short lessons for his route, a scenario on his own amount, and a hand-off to Mashreq's risk profile |
| 2. During setup | Sara, 36, dropped off during setup | Tells us what stopped her, answers the same questions, gets a route and lessons that deal with her worry, then a reason to finish setup |
| 3. Investing | Rania, 41, invests regularly | An extra moment for later: sees what to look out for in her portfolio and explores ideas |

- **Autoplay demo:** turn on the switch at the top left to watch a finger tap through the questions and lessons. Tap anything to take over.
- **Lesson language:** switch the first lesson to Arabic, right to left.
- **Reset prototype:** start everything again.

## Leaving comments

Use **Leave a comment** at the bottom right, on any screen. Enter your name once; each comment is saved with the moment and screen you were on.

Comments are kept on your device and sent to the Doshi team. If you're offline, they're sent when you're back online. **Copy all** copies your comments if you'd rather send them another way.

## For the Doshi team: collecting comments in a Google Sheet

1. Create a Google Sheet, for example "Mashreq prototype comments".
2. In the sheet, open **Extensions → Apps Script**. Replace the code with `apps-script/Code.gs` from this repo, then save.
3. Click **Deploy → New deployment**, choose **Web app**, set **Execute as: Me** and **Who has access: Anyone**, then click **Deploy** and approve the permissions.
4. Copy the **Web app URL**.
5. In `index.html`, find `const COMMENTS_URL=''` and paste the URL between the quotes. Commit and push.

New comments then appear as rows: received time, name, moment, screen, comment.

## Notes

- The ID and password only gate the page in the browser. They keep casual visitors out but are not real security, so share nothing confidential here.
- The page is a single self-contained `index.html`. It loads Google Fonts and nothing else.
