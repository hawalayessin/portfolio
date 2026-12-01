# Yassine Ben Hawala — Portfolio

Computer Engineering graduate, Business Intelligence specialization.
Software and analytics projects using React, FastAPI, PostgreSQL, SQL and Power BI.

**Live website:** https://portfoliohawala.vercel.app/

The React application lives in [`Portfolio/`](Portfolio/). Use Node.js 22+:

```sh
cd Portfolio
npm ci
npm start
```

Production compilation: `npm run build`. Run the recruiter-path tests with
`npm test -- --watchAll=false --runInBand`. GitHub Actions runs both checks.
They do not replace manual browser and PDF checks.

The homepage opens with a technology matrix: pick a technology and see the
internships and projects where it was used. Content lives in
`src/profile.js`, `src/translations.js` and `src/components/Projects/projectData.js`.
Resumes (French and English) are in `public/cv/`; `public/cvhawala.pdf` keeps the
older link working. Screenshots are served as WebP in two widths.

## Selected work

- [LouzirModeIntime](https://github.com/hawalayessin/LouzirModeIntime):
  customization of a Bagisto (Laravel, Vue.js) e-commerce store in French, English
  and Arabic, with demonstration data. The public demo is currently offline.

- [DigMaco Analytics](https://github.com/hawalayessin/user-behavior-analytics):
  final-year project, with API, analytical warehouse, dashboards and an ETL component.
- [Stadium Reservation](https://github.com/hawalayessin/reservation-stade-module-mern-2026):
  academic MERN application.
- [AmanaFarm](https://github.com/hawalayessin/AmanaFarm): agricultural marketplace.
- [BI project documentation](bi-projects/README.md): FIFA World Cup and Car Sales.

Internship work may be described without publishing employer-owned source code.
The ETL component belongs to DigMaco and is not counted as a separate gallery project.

## Attribution

The application uses React, React Router, the Archivo typeface and the other libraries listed in its
package manifest. The first version started from Soumyajit Behera's portfolio template
([soumyajit4419](https://github.com/soumyajit4419)). Preserve the original template and dependency attribution when
redistributing it. Project screenshots and claims should reflect work the author
can explain in an interview.
