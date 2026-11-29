# Liezel's Portfolio

## Live Website

**[https://liezelcardente.vercel.app](https://liezelcardente.vercel.app)**

## Short Description

A personal portfolio website built to introduce me, show the technologies I work with, and present my projects. It is a single-page React app with a minimalist, responsive design, a dark and light theme that remembers your choice, and smooth animations that respect reduced-motion settings.

**Highlights**

- Intro screen with my photo, school, short bio, and links to GitHub, my resume, and email
- Interactive tech stack: icons drift around, bounce off each other, and show a short description on hover or tap
- Projects slider with autoplay, numbered tabs, keyboard arrows, and swipe support, plus a detail page for each project
- Contact section with a form that shows a confirmation on submit, plus a copy-email button
- Dark and light mode, saved in the browser
- Loading screen and scroll animations
- Responsive layout for phones, tablets, and desktops

## Technologies Used

| Area | Tools |
| --- | --- |
| Framework | [React](https://react.dev/) |
| Build tool | [Vite](https://vite.dev/) |
| Routing | [React Router](https://reactrouter.com/) |
| Animation | CSS animations and transitions, [Framer Motion](https://www.framer.com/motion/) (theme toggle) |
| Styling | Plain CSS (Flexbox, Grid, CSS variables) |
| Icons | [Devicon](https://devicon.dev/) (tech stack) and inline SVG |
| Fonts | Inter and Abril Fatface (Google Fonts) |
| Deployment | Vercel |

## Setup Instructions

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer
- npm (comes with Node.js)

### Run it locally

1. **Clone the repository**

   ```bash
   git clone https://github.com/Liezel-bot/liezel-portfolio.git
   cd liezel-portfolio
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

   Then open the local address shown in the terminal (usually `http://localhost:5173`).

### Build for production

```bash
npm run build     # creates the optimized build in /dist
npm run preview   # previews the production build locally
```

### Deploy

The site is deployed on Vercel. Importing the repository on [vercel.com](https://vercel.com/) works with the default Vite settings (build command `npm run build`, output directory `dist`). Because the site uses client-side routing, make sure direct links to project pages (such as `/projects/some-project`) fall back to `index.html`.

## Project Structure

```text
src/
├── components/
│   ├── styles/      # CSS for each section
│   ├── ui/          # Loader, FadeIn, ThemeToggleButton, ScrollToHash
│   ├── Navbar.jsx
│   ├── Home.jsx
│   ├── Projects.jsx
│   ├── ProjectDetails.jsx
│   ├── Contact.jsx
│   └── Footer.jsx
├── hooks/           # useBreakpoint, useFadeIn, projectsData
├── App.jsx
└── main.jsx
```

## Screenshots

| Home (dark) | Home (light) |
| --- | --- |
| ![Home page in dark mode](docs/screenshots/dark-mode-home.jpg) | ![Home page in light mode](docs/screenshots/light-mode-home.jpg) |

| Projects | Contact |
| --- | --- |
| ![Projects section](docs/screenshots/projects-screen.jpg) | ![Contact section](docs/screenshots/contact-screen.jpg) |

## Author

**Liezel Ann B. Cardente**, BSIT student at Cebu Technological University, Ginatilan Extension Campus.

- GitHub: [@Liezel-bot](https://github.com/Liezel-bot)