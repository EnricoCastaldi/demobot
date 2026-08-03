# KlientPilot AI website

Frontend-only marketing website for a scalable AI lead-qualification product. Built with React, Vite and Tailwind CSS.

## Included

- Modern responsive SaaS landing page
- Simplified top navigation: Home, How it works and Contact
- Fixed scrollable right-side section navigator with active-section tracking
- Polish and English language switcher
- Polish language selected automatically for Polish browsers
- Manrope and Sora typography
- Animated global background and cursor glow
- Scroll-reveal animations, floating interface cards and image motion
- Stock-photo hero composition and visual business-story section
- Dynamic frontend statistics for:
  - active conversations
  - completed customer profiles
  - qualified opportunities
  - profile completion success
- Clear scalability section showing that the engine can support any industry
- Three interactive browser-only bot examples:
  - Luxury real estate buyer qualification
  - Diet and menu planning from historical materials, dishes, diets, parameters, menus and meals
  - Catering data analysis using materials, dishes, diets, menus, meals, IN/OUT documents and fed counts
- Dietary demo outputs include new menus, new dishes, parameter validation and cost optimisation
- Catering demo outputs include historical occurrence checks, fed-count forecasts, period comparisons and document-movement anomaly reports
- Configurable readiness and priority scoring from 0 to 100
- Per-demo relevance, specificity and priority dimensions
- Recommendation, report and generated-output engine
- How-it-works and algorithm sections
- Frontend-only contact form using `mailto:`
- Local JSON demo data
- No backend, database or external AI API required

## Start locally

```bash
npm install
npm run dev
```

Open the address shown by Vite, normally:

```text
http://localhost:5173
```

## Production build

```bash
npm run build
npm run preview
```

The static production files are generated in `dist/`.

## Main files to edit

### Brand and email

```text
src/config/site.js
```

### Website translations and side-navigation labels

```text
src/data/translations.js
```

### Stock image URLs

```text
src/data/visuals.js
```

Replace the remote image URLs with your own licensed local files before final deployment when a fully self-contained build is required.

### Page section order

```text
src/App.jsx
src/components/SectionNavigator.jsx
```

### Demo questions, scores and recommendations

```text
src/data/demos.json
```

### Dynamic counter values

```text
src/components/LiveMetrics.jsx
```

The counters are a transparent browser-only simulation. A production version should receive real values from the bot backend, analytics service or CRM.

### Scoring logic

```text
src/utils/profileEngine.js
```

Default final-score weights:

- Customer fit: 35%
- Purchase intent: 30%
- Urgency: 25%
- Profile completeness: 10%

## Important

This version is a sales demonstration. All answers exist only in React state and disappear when the page is refreshed. The form does not submit data to a server; it opens the visitor's email application.
