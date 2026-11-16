# Konjugator3000

A Progressive Web App to practise Spanish and Italian verb conjugation. Works offline once loaded, and can be installed from the browser's address bar.

## Use

```bash
npm install
npm run dev        # http://localhost:5173
```

## Update the verb data

The verb data is edited directly in `src/lib/data/`: one file per language (`es.json`, `it.json`) plus `languages.json`, which lists the languages shown in the app.

Each verb looks like this:

```json
{ "inf": "abrir", "en": "to open", "group": "regular", "model": "vivir", "pp": true,
  "forms": { "ind-presente": [["abro"], ["abres"], ["abre"], ["abrimos"], ["abrís"], ["abren"]], … } }
```

- `forms[tense][person]` lists every accepted answer, the reference form first; `null` means the form doesn't exist and is never asked. Variants are written out in full: Italian compound tenses with *essere* need both genders (*sono andato*, *sono andata*), and the Spanish *subjuntivo imperfecto* and *pluscuamperfecto* need both the *-ra* and *-se* forms.
- `group` is the id of one of the file's `groups`.
- `model` (optional) is the verb it's conjugated like. It's shown in the verb list, which can be sorted and searched by it. The column only appears for a language whose verbs have models.
- `pp: true` (optional) marks an irregular past participle. It shows as a "pp" tag in the verb list.
- Negative imperative forms are stored without the "no" (the tense's `answerPrefix`), and Italian congiuntivo forms without the "che" (`promptPrefix`).
- The infinitive is the key for saved progress, so renaming a verb resets its progress.

The **Endings** page (regular endings on model verbs, with short notes) is written by hand in `src/lib/endings.ts`. `npm test` checks every form it shows against the verb data, so a new tense needs an entry there, and a shape in `src/lib/tenseStyle.ts`.

## Typing accents

No accent keys? In a quiz field, press **↑** after a letter to cycle through its accented forms (*e → è → é* in Italian, *u → ú → ü* in Spanish) and **↓** to go back. The forms per language are in `src/lib/accents.ts`.

## Telling tenses apart

Quiz cards, the tense picker and the Endings page show each tense's mood as a color and its time as a shape:

- **Color = mood**: Indicativo blue, Subjuntivo / Congiuntivo violet, Condizionale teal, Imperativo coral, non-personal forms grey.
- **Shape = time**: ● presente, ■ imperfecto, ▲ pretérito / passato remoto, ◆ futuro, ⬟ condicional, – gerundio and participio.
- **Hollow shape = compound tense**: it takes the shape of the auxiliary's tense (*he hablado* ○, *había hablado* □, *avrò amato* ◇).

The mapping is in `src/lib/tenseStyle.ts` (a new tense needs a shape there; `npm test` checks this) and the colors are the `--mood-*` tokens in `src/app.css`.

## Grading and weights

- **Correct**: matches an accepted answer (case and extra spaces are ignored).
- **Passable**: matches once accents are ignored (*salio* for *salió*, *ano* for *año*).
- **Wrong**: anything else.

Every verb + tense + person has a weight (start 1, never-seen 1.5). After a quiz: wrong ×2, passable ×1.3, correct ×0.7, kept between 0.25 and 16. Questions are drawn by weighted random sampling without repeats. Progress is stored in the browser (IndexedDB); the Progress page exports and imports a JSON backup.

## Scripts

| Command | |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build in `dist/` |
| `npm run preview` | Serve the production build |
| `npm test` | Unit tests (grading, weights, endings and tense styles against the data) |
| `npm run check` | Type-check |
| `npm run icons` | Regenerate the app icons from `public/favicon.svg` |

## Deploy to GitHub Pages

Push to a GitHub repository, then in **Settings → Pages** choose **GitHub Actions** as the source. `.github/workflows/deploy.yml` tests, builds and publishes on every push to `main`.
