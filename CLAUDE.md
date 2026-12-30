# School platform: pitch screens

This project holds concept screens for pitching a school management platform to American International School, Ghana (AIS).

## Before UI work
- Read `docs/screens.md`, `docs/sample-data.md` and the canvas in `taste/` (its `:root` values, header rules and pieces).
- `src/styles.css` decides colours, type, spacing and base components. `src/app.css` adds the React app's own pieces. Where `taste/` disagrees (it is dark), follow these.
- Reuse the existing components. Add one only when nothing fits, and build it from the existing tokens.

## Building
- It is a React app (Vite, React Router, lucide-react icons) in `src/`. No backend. `screens/` holds the first HTML version, kept for reference only.
- Check with `npm run build`, then look at the page at 1440, 834 and 390 px wide.
- New feature worth finding? Add a stop to `src/tours.js` and a `data-tour` name on the element.
- Follow `docs/screens.md` for what each screen shows.
- Label every screen with its user role, its name and "Concept design".

## Data
- Use the same people, balances and dates on every screen. Take them from `docs/sample-data.md`, then run `python -X utf8 scripts/data.py` to refresh `src/data.json`.
- Use Ghanaian names, GH₵ amounts and AIS's real structure: classes from Pre-K2 to 12th Grade in Pre-school, Elementary, Middle School and High School; two semesters of two quarters; letter grades from its handbook. Not GES grades, JHS or terms.
- If a screen needs a value that is missing, add it to `docs/sample-data.md` first and keep the totals adding up.
- Never add real student data, passwords or API keys.

## Design
- Show, don't tell: prefer pictures, icons and things to tap over sentences. The live school building on the Admin dashboard sets the tone.
- No glows, generic gradients or templated card grids. It should look made by a designer.
- Never use the style reference's (graphicalui.com) name, logo, text or images.
- Use photos from the school's website (in `public/photos/`). Avoid ones where a child is easy to recognise, and never put a real child's photo beside an invented name. Don't use the logo on its own until the school agrees.
