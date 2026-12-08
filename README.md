# Personal Portfolio - Juan José Rivero

Welcome to my personal portfolio repository! This is the second version of my portfolio: a full redesign that showcases my work as a full stack developer, my projects, my skills and my path into cybersecurity.

**Link:** https://juanjo-r-1.github.io/

> Looking for the first version? It lives in the `1st_version` branch.

## Project Structure

```
JuanJo-R-1.github.io/
├── src/
│   ├── components/      # Reusable pieces: J menu, top bar, cards, terminal
│   │   └── views/       # Content of each page (shared by Spanish and English)
│   ├── content/         # Projects, log entries and chapters (Markdown, es/ and en/)
│   ├── data/            # Stack, skills, goals and general settings
│   ├── i18n/            # Interface texts in Spanish and English
│   ├── layouts/         # Base layout of every page
│   ├── pages/           # One file per page; pages/en/ is the English version
│   ├── scripts/         # Client-side logic (constellation, puzzle)
│   └── styles/          # Design tokens and global styles
├── public/              # Static files: images, favicon and other resources
├── tools/               # Translation checker
├── .github/workflows/   # Automatic deploy to GitHub Pages
└── README.md
```

## Features

* **Bilingual:** every page in Spanish and English, with a translation check before each build
* **"J" menu:** a side tab that opens the page tabs (tap to open on mobile)
* **Interactive hero:** a constellation that reacts to the cursor
* **Project previews:** open any project inside the page, in desktop, tablet and mobile sizes, with what I did and how I used AI
* **Terminal:** a working terminal with color-coded messages (success, warning, denied, error)
* **Puzzle:** a CTF-style challenge hidden in the site, with a Hall of fame
* **Dark and light themes**
* **Responsive design** for phones, tablets and desktops
* **Link previews** when the site is shared on social media

## Technologies Used

* Astro
* Vue (for the terminal)
* TypeScript
* HTML5 and CSS3 (Grid, Flexbox, CSS Variables, animations)
* Web Crypto API
* GitHub Actions and GitHub Pages
* Figma (design)


## 📱 Pages

**Home**
* Hero with the interactive constellation
* Grouped tech stack
* Featured projects and latest log entries

**Projects**
* Filter by technology
* In-page preview of each project
* My part in the project and how I used AI

**About me**
* My story in chapters
* Skill tree

**Log**
* Short posts about what I'm learning and building

**Goals**
* Short, medium and long-term goals with their status
* Contact form

**Puzzle**
* A terminal and a challenge for the curious. Good luck.

## Customization

Colors live in `src/styles/tokens.css` as CSS variables, so changing one value updates the whole site:

```
:root {
    --bg-base: #161616;
    --accent-red: #ff3b3b;
}
```

## Contact

* GitHub: [@JuanJo-R-1](https://github.com/JuanJo-R-1)
* Email: through the contact form on the website

Made by Juan José Rivero