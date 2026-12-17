# Sanjeev Ai · Sanjeevan M

An interactive portfolio for Sanjeevan M’s work in full-stack development, AI, Python and data analytics. Explore six projects, ask the offline assistant how a system works, or try solving the same engineering problems in **Client Brief Sprint**.

[Quick start](#quick-start) · [Screenshots](#screenshots) · [Projects](#featured-projects) · [Offline assistant](#offline-assistant) · [Game](#client-brief-sprint) · [API](#optional-api) · [Deployment](#checks-and-deployment) · [Résumé](public/documents/Sanjeevan_Resume_ATS.pdf)

[![Sanjeev Ai home page with Sanjeevan M’s introduction and the interactive aqua and violet 3D core](docs/screenshots/home.png)](docs/screenshots/home.png)

## Quick start

The website, assistant and game run with the frontend alone. Use Node.js 22.12 or newer and npm. This project was tested with Node.js 24 and npm 11.

```bash
git clone https://github.com/sanjeevans408/portfolio_2.0.git sanjeevan-portfolio
cd sanjeevan-portfolio
npm ci
npm run dev
```

Open the address Vite prints, usually [http://localhost:5173](http://localhost:5173). If you already have the repository open, start with `npm ci` in the folder containing [package.json](package.json).

**Try this first.** Select **React.js** in the skills diagram, follow the **AssetFlow** link and expand **Explore case study**. Select **WebSocket** to see how the dashboard receives updates. The first game brief asks which parts of that system handle permissions and live alerts.

## Screenshots

Select an image to view the full-size capture. These screenshots come from the production build.

| Recruiter overview | Skills and related projects |
| :---: | :---: |
| [![Recruiter mode with education, technical skills and a résumé download](docs/screenshots/recruiter.png)](docs/screenshots/recruiter.png) | [![The six skill groups with React.js selected and two related projects](docs/screenshots/skills.png)](docs/screenshots/skills.png) |
| **Project carousel** | **Client Brief Sprint** |
| [![Nemo project card with a preview, technologies, demo and case study](docs/screenshots/projects.png)](docs/screenshots/projects.png) | [![Feedback explaining why role-based access and WebSockets fit an inventory brief](docs/screenshots/sprint.png)](docs/screenshots/sprint.png) |

### Mobile layout and offline chat

<p align="center">
  <a href="docs/screenshots/mobile.png"><img src="docs/screenshots/mobile.png" width="280" alt="Mobile introduction with the interactive core below the résumé and project buttons"></a>
  <a href="docs/screenshots/assistant.png"><img src="docs/screenshots/assistant.png" width="280" alt="Sanjeev Ai explaining Nemo’s architecture on a phone while offline"></a>
</p>

## Explore the portfolio

Use the mode selector in the header to switch views.

| Mode | What you can do |
| --- | --- |
| **Immersive** | Drag the 3D core, select a technology around it and browse project previews. Use **Pause motion** to stop the animations. |
| **Recruiter** | Scan education, skills and contact details, download the résumé and compare project cards in a grid. This view skips the 3D scene. |
| **AI Agent** | Open the chat from the mode selector, the floating orb or **Ask Sanjeev Ai**. Follow answer links to a specific project, a portfolio section or the résumé. |

**About** includes the career objective, education history, achievements and services. **Experience** groups work history, expandable responsibilities and certificate previews. **Contact** offers email, phone, a résumé download and a message form.

### Certificates

Under **Experience & credentials**, search by subject, issuer or year. Filter courses, internships, hackathons, workshops and events, then select a record to preview the original or [browse the Google Drive folder](https://drive.google.com/drive/folders/1tJ6D20O0xpP192kpPuv-VXke9oYWPlT1?usp=drive_link). The portfolio keeps the catalog available offline and loads each document from Drive only when opened. Earlier training entries without matching files appear separately.

[![Experience and certificates with a searchable list, category filter and Drive folder link](docs/screenshots/certificates.png)](docs/screenshots/certificates.png)

For keyboard navigation, press **Tab** to reach the controls, use **←** and **→** on the focused core or carousel, and press **Esc** to dismiss a dialog. On a touchscreen, swipe across the project cards. The site respects reduced-motion preferences and displays an SVG illustration when WebGL 2 is unavailable.

## Featured projects

Filter the carousel by category, select a preview to enlarge it, or expand **Explore case study** to read the problem, solution and features. Each architecture step explains what one part of the system does.

| Project | What the case study covers | Main technologies |
| --- | --- | --- |
| AssetFlow | Enforcing access permissions and sending live asset updates | React, FastAPI, SQLAlchemy, JWT, WebSockets |
| Nemo | Streaming a model response into a mobile chat interface | JavaScript, Flask, NVIDIA NIM, server-sent events |
| Pingback | Delivering group messages and saving conversation history | Flask-SocketIO, MongoDB Atlas, JavaScript |
| IPL Win Predictor | Exploring historical cricket data in an educational analytics dashboard | Python, Pandas, XGBoost, Random Forest |
| Web Scraper EXTRACT/01 | Extracting structured data and exporting it as CSV | JavaScript, ScraperAPI, HTML, CSS |
| Gym Management System | Managing memberships, payments and admin workflows | React, Node.js, MongoDB, Stripe |

AssetFlow and IPL use previews marked **UI concept**. The GitHub links for AssetFlow and Gym Management System point to alternate Express and Python builds respectively. The case studies describe the implementations listed above.

## Offline assistant

Sanjeev Ai answers from the records in [src/data](src/data). The browser runs [the matching logic](src/lib/knowledge.ts) locally. Chat works without a model download, API key or network request.

1. The assistant normalizes the question and checks project aliases, technology names and intent keywords. It tolerates common spelling errors.
2. It retrieves matching records and uses the previous project for follow-up questions. If a detail is missing, it can say so or offer a contact link.
3. It returns an answer with relevant actions. The browser keeps questions in `sessionStorage` for the current tab and rebuilds the conversation on reload. **Clear conversation** resets it. **Read answers aloud** uses browser speech synthesis where available.

| Ask | What to expect |
| --- | --- |
| “Which projects use React?” | Matching projects and links to their cards |
| “Explain Nemo’s architecture.” | The path from the browser through Flask and the model API to the streamed response |
| “What are its features?” | A follow-up about Nemo when asked after the previous question |
| “Where did he intern?” | Experience records |
| “Show his MongoDB certificates.” | Matching course titles, dates and links to the originals on Drive |
| “Open résumé” | A link to the bundled PDF |

### Test an offline reload

Run `npm run build` followed by `npm run preview`. Open the printed localhost address while online. The [production service worker](src/offline-worker.js) installs after the first load. Wait until it controls the page, then switch the browser’s network setting to **Offline** and reload the home page.

Try opening the résumé, asking about Nemo and playing a round. The build caches the app, local fonts, selected images and PDF. External demos, GitHub, Google Drive previews and API submissions need connectivity. The development server does not register this worker.

## Client Brief Sprint

Each of the six rounds presents a requirement from a featured project and three possible architectures. Pick one to see why it works or which requirement it misses. A correct choice earns one point. The results screen links back to each project for review. **Restart** resets the score and reshuffles the choices.

The [case study data](src/data/lab.ts) supplies both the architecture walkthroughs and the game briefs. The [game component](src/components/game/ClientChallenge.tsx) tracks choices, feedback and progress in memory.

## How the site is built

| Layer | Implementation |
| --- | --- |
| Interface | [React and TypeScript](src/App.tsx) compose eight sections. Tailwind CSS and the stylesheets in [src](src) handle layout, typography and responsive controls. |
| 3D and motion | [NeuralCore](src/components/hero/NeuralCore.tsx) uses Three.js, React Three Fiber, Drei and postprocessing. It loads on demand, lowers rendering quality when performance drops and stops continuous rendering when inactive. Framer Motion and GSAP ScrollTrigger handle transitions and scrolling. |
| Shared state | [Zustand](src/lib/nexus.ts) coordinates the active section, mode, motion settings, skill and project so a chat answer or game result can open the right card. |
| Data | [Local records](src/data) supply the initial catalog, skill links, case studies and answers. The optional [Express API](server/index.js) uses Mongoose to read projects and save contact messages in MongoDB. |
| Build | [Vite](vite.config.ts) bundles the app and generates a versioned cache list for the offline worker. The README screenshots stay in [docs/screenshots](docs/screenshots), outside the deployed app. |

## Optional API

Only run the server if you need database-backed projects, saved messages or the separate hosted chat endpoint. From the repository root, install the server packages and start the API in a second terminal.

```bash
npm ci --prefix server
npm run dev:server
```

Keep `npm run dev` running in the first terminal. Vite forwards `/api` requests to port 4000. On Windows, after installing both sets of dependencies, `npm run dev:full` starts both processes together. Check [the health endpoint](http://localhost:4000/api/health) to confirm that Express is responding. Check the server log separately for the MongoDB connection status.

### Configuration

Use [.env.example](.env.example) as a reference. Place the public frontend setting in a root `.env.local` file. Set private server values in the shell that starts the API or in the hosting provider’s environment settings. For local development, the server also reads `server/.env`.

| Variable | Where it belongs | Purpose |
| --- | --- | --- |
| `VITE_API_BASE_URL` | Frontend, at build time | Leave empty for the bundled production catalog. Use `/` for a same-origin API or set the API origin without the `/api` suffix. |
| `PORT` | Server | Defaults to `4000`. Adjust the Vite proxy if you change it locally. |
| `MONGODB_URI` | Server | Database connection string. The code falls back to `mongodb://127.0.0.1:27017/portfolio`. |
| `NVIDIA_API_KEY` | Server only | Enables the separate hosted chat endpoint. The portfolio chat uses local data. |
| `NVIDIA_BASE_URL`, `NVIDIA_MODEL` | Server only | Optional provider URL and model overrides for hosted chat. |

> **Keep credentials private.** Git ignores local environment files. Only commit placeholder values in `.env.example`. The browser can read every `VITE_` variable used in the build. Revoke and replace any credential that has appeared in Git history.

### Endpoints and fallbacks

| Endpoint | Behavior |
| --- | --- |
| `GET /api/health` | Returns a status and timestamp. |
| `GET /api/projects` | Returns database projects or the [sample catalog](server/sample-projects.js) if the database is empty or unavailable. The frontend merges valid rows by ID and keeps bundled case studies. |
| `POST /api/projects` | Creates a project in MongoDB. Restrict this write route before exposing the API publicly. |
| `POST /api/contact` | Stores a name, email and message. If storage fails, the website offers a prefilled email draft. The visitor sends it from their email app. |
| `POST /api/assistant/chat` | Sends supplied messages and server-side portfolio context to the configured NVIDIA service. The default chat interface does not call this endpoint. |

The [seed script](server/seed.js) **deletes all existing project records** before inserting sample data. A normal setup needs no seed step.

## Update the portfolio

| To change | Edit |
| --- | --- |
| Bio, roles, résumé path and social links | [profile.ts](src/data/profile.ts), [socials.ts](src/data/socials.ts) and [public/documents](public/documents) |
| Education, work, awards and services | [experience.ts](src/data/experience.ts), [work history](server/experience.json), [achievements.ts](src/data/achievements.ts) and [services.ts](src/data/services.ts) |
| Certificate catalog | [certificates.json](server/certificates.json) supplies both assistants and the website. Add the title, category, Drive file ID and available issuer or date, then rebuild. New files in Drive are not indexed automatically. [certificates.ts](src/data/certificates.ts) holds the folder link and other training. |
| Technologies and related work | [skills.ts](src/data/skills.ts) and the skill groups, descriptions and matching rules in [lab.ts](src/data/lab.ts) |
| Project cards, screenshots and links | [projects.ts](src/data/projects.ts) and [public/images/projects](public/images/projects) |
| Colors, typography and responsive layout | [index.css](src/index.css), [hero.css](src/hero.css) and [systems.css](src/systems.css) |

**Adding a project** requires a unique numeric ID and slug in `projects.ts`. Use the same slug in `studies` in `lab.ts` and `aliases` in `knowledge.ts`. Supply the problem, architecture steps and three choices with explanations. Put the correct choice first in the source data. The game shuffles the display order.

Add new offline images or changed PDF paths to the public file list in [vite.config.ts](vite.config.ts). If you also maintain the optional API, update its sample catalog and [hosted assistant context](server/portfolio-context.js). API-only records do not automatically become offline answers or game rounds.

## Checks and deployment

| Command | Purpose |
| --- | --- |
| `npm run lint` | Check source files with Oxlint. |
| `npm test` | Run the [portfolio tests](tests/portfolio.test.mjs) for assistant responses, spelling, follow-ups, navigation, skill links and complete project briefs. |
| `npm run build` | Type-check the project and generate the production site in `dist/`. |
| `npm run preview` | Serve the production build locally for browser and offline checks. |

**Static hosting.** Run `npm ci` and `npm run build`, then publish the contents of `dist/` at the root of an HTTPS site. The worker and public assets use root-relative paths. The static build can run independently of Express.

**Render.** The included [Blueprint](render.yaml) defines a static frontend and a Node service under `server/`. For a connected deployment, configure the server variables, set the frontend’s `VITE_API_BASE_URL` to the API origin and rebuild the frontend. Protect the server’s write and hosted chat endpoints before enabling public access.

After deployment, check the résumé link, open a case study, test the assistant and repeat the [offline reload check](#test-an-offline-reload). If a previous release still appears, close all tabs for the site and reopen it online so the updated worker can activate.
