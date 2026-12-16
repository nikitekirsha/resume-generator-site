<p align="center">
  <img src="public/icon.png" width="96" height="96" alt="Resume Generator icon">
</p>

<h1 align="center">Resume Generator site</h1>

<p align="center">
  The landing page of <a href="https://github.com/nikitekirsha/resume-generator">Resume Generator</a>,<br>
  a free desktop resume builder you can hand to your AI agent.
</p>

<p align="center">
  <a href="https://nikitekirsha.github.io/resume-generator-site/"><b>Open the site</b></a>
  &nbsp;&nbsp;
  <a href="https://github.com/nikitekirsha/resume-generator">The app</a>
  &nbsp;&nbsp;
  <a href="https://github.com/nikitekirsha/resume-generator/releases/latest">Download</a>
</p>

<br>

One static page that says what the app does, shows it at work and gives the download for your system. It is built with [Astro](https://astro.build) and published on GitHub Pages.

## Run it

You need Node.js 22.12 or later.

```bash
npm ci
npm run dev
```

The page opens at http://localhost:4321/resume-generator-site/. `npm run build` puts the finished site in `dist/`, and `npm run lint` checks the code style.

## How it stays current

The version, the download links and the file sizes are not typed by hand. Every build reads the latest release of the app from GitHub. The site is rebuilt on each push to `main` and once a day, so a new release of the app shows up on its own.

## License

[MIT](LICENSE).

The fonts keep their own license, the SIL Open Font License 1.1. They are Inter and Gelasio, and the license texts sit next to the font files in `src/assets/fonts/`.
