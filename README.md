# Personal Portfolio

My personal portfolio website, built for the IT 110 (Web Systems and Technologies) final project.

**Live site:** https://levi-cal.vercel.app

## Sections

- **Home**: intro and my photo
- **About (Skills)**: background and a "skills in practice" list
- **Projects**: selected projects with category filters and links
- **Certificates**: my Sololearn HTML, CSS, and JavaScript course certificates, each linking to the full PDF
- **Contact**: email link, copy-email button, and a validated contact form

The layout started from a Figma AI design (desktop and mobile frames). The colors are Forest Green with Amber as the accent.

## Built with

- HTML5 (semantic elements)
- CSS3 (custom properties, Flexbox, Grid, media queries); no CSS framework
- Vanilla JavaScript: active-section highlighting in the nav, project filtering, scroll-reveal animations, a copy-to-clipboard button, and contact form validation

## Folder structure

```
portfolio/
├── index.html        # page markup
├── css/style.css     # all styles
├── js/main.js        # all interactivity
├── assets/           # favicon, photo, and certificates
├── README.md
└── .gitignore
```

## Run locally

No build step is needed. Open `index.html` in a browser, or use the VS Code **Live Server** extension.

## Deployment

Deployed on [Vercel](https://vercel.com) from this GitHub repository. Every push to `main` triggers a new deployment.
