# School platform pitch screens

Concept screens for pitching a school management platform to American International School, Ghana (AIS). They are designs, not a working product. The people and numbers in them are invented.

## What each folder is for

| Folder or file | What it holds |
|---|---|
| `docs/` | The plan: [screens.md](screens.md) says what each screen shows, [sample-data.md](sample-data.md) holds the people, dates and amounts |
| `src/` | The app, in React. `styles.css` and `app.css` hold the look, `tours.js` the "Show me around" stops |
| `public/photos/` | Photos from the school's website, made smaller |
| `scripts/data.py` | Turns the sample data into `src/data.json` |
| `screens/` | The first version in plain HTML, kept for reference |
| `taste/` | The first style reference. `src/styles.css` now decides the look |
| `CLAUDE.md` | Rules Claude Code follows in this project |
| `.claude/`, `skills-lock.json` | Installed Claude Code skills. Do not edit by hand |

## Opening the screens

You need Node.js. In the project folder, run:

```
npm install
npm run dev
```

Open the address it prints. `/screens` lists every screen.

To update the shared link, run `vercel deploy --prod`.

## Giving feedback

Work on your own branch, then open a pull request. Please do not push to `main`.

1. Get the latest version and start a branch:
   ```
   git switch main
   git pull
   git switch -c feedback/your-name-topic
   ```
2. Make your changes. If you only have comments, write them in `docs/feedback-your-name.md`, one heading per screen.
3. Commit and push only the files you changed:
   ```
   git add docs/feedback-your-name.md
   git commit -m "Feedback on the finance desk"
   git push -u origin feedback/your-name-topic
   ```
4. Open a pull request into `main` on GitHub. Name the screens it covers and add a screenshot if the look has changed.

Changing a name, date or amount? Change it in `sample-data.md` first, run `python -X utf8 scripts/data.py`, then check the screens that use it. Never add real student data, passwords or API keys.
