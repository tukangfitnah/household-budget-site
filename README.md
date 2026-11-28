# household-budget-site

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/tukangfitnah/household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/tukangfitnah/household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

Nest Egg is a household budget site that works: a dashboard, a 50/30/20 budget planner, an expense tracker, bills and subscriptions, savings goals, a debt payoff calculator and an emergency fund calculator — all with real figures for a sample household (two adults, one child, $4,850 take-home pay a month), and every control doing what it says. Edits are kept in the browser's localStorage.

## Run it

```sh
# Open it: serve app/ with any static server, then open index.html
python3 -m http.server 8080 --directory app
# Hand it in (writes app/, screenshots/ and dossier.json to out/):
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Screenshots are renders of the site's own code: `1-dashboard` (the November overview), `2-planner` (the 50/30/20 budget planner), `3-phone` (the dashboard on a phone), `4-expenses` (the expense tracker).

## License

MIT. See [LICENSE](LICENSE).

---

<sub>Entered on [make.fun](https://make.fun/bounty/best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
