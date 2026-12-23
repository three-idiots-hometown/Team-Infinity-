# Team Infinity — Daily Match Update Runbook

Site: https://three-idiots-hometown.github.io/Team-Infinity-/
Repo: three-idiots-hometown/Team-Infinity- (main)
Local: ~/workspace/team-infinity-site/

## Daily check (every day, Asia/Dhaka)
Check ALL sources below for Team Infinity / INF. Add every match —
official AND unofficial community tournaments. Never guess a score,
time, group or stream link; leave the field empty ("Stream TBA" /
"Result Pending" shows automatically).

## Sources to follow
1. Team Infinity Official Facebook — facebook.com/infinityespbd
2. Team Infinity Instagram — @infinity.ff.official
3. Free Fire Esports Bangladesh (YouTube @ffesportsbdofficial)
4. Esports INFO BD — esports.info.bd
5. EsportsVerse tournament pages
6. Bangladesh E-Sports Center (BDESC) Facebook
7. Booyah Esports Update Facebook
8. Fluxion Force E-Sports Organisation (YouTube/Facebook)
9. DG Esports Organization (YouTube)
10. Cybertron Esports Organisation (YouTube)
11. Apex Esports Organisation (YouTube)
12. Eternal Esports / ETR (YouTube)
13. BEOC — Bangladesh Esports Organisers Council (schedule partner)
14. Search: "TEAM INFINITY" Free Fire live tournament Bangladesh

## How to update
1. Edit `matches-data.js` only. Add the new match at the TOP of `matches[]`.
2. Fields: id, date (YYYY-MM-DD), when, type (upcoming|live|result),
   category (official|unofficial), org, tag, title, score, body,
   stream (Watch Stream URL), result (Result URL), src, srcName.
3. On match day set type:"live" when the stream actually starts;
   after the match set type:"result" with verified points/placement.
4. Update the `updated` date. Bump cache version (?v=) in all HTML.
5. Push changed files to main, verify live page shows the new card,
   Watch Stream and Result buttons open the right links.
6. Roster changes: only from the official page — rumours stay in
   Roster Watch, clearly marked unconfirmed.
