# Resume Generator site

The one-page landing of the desktop app [Resume Generator](https://github.com/nikitekirsha/resume-generator). Stack: Astro (static build), SCSS in component styles, TypeScript, [Nemesia](https://nikitekirsha.github.io/nemesia/guide/) (a component runtime over ready HTML), [Motion](https://motion.dev) for `scroll()` only. Published on GitHub Pages.

Before changing anything, read this file to the end and look at how the code next to your change is written. New code must look like its neighbours.

## Commands

```bash
npm run dev      # dev server
npm run build    # type check and build into dist/
npm run preview  # the built dist/
npm run lint     # eslint + stylelint + prettier --check
npm run format   # prettier, then the linters' own fixes
```

`lint` and `build` must pass after every task.

## Structure

```
src/
  layouts/Layout.astro   — the document: head, fonts, styles, scripts
  pages/                 — pages and service files (robots, sitemap)
  components/
    sections/            — the page's sections, which put everything else together
    widgets/             — parts that stand on their own: header, footer, panels inside sections
    ui/                  — neutral building blocks that know nothing about the content
  data/                  — texts and build data (release, agent setups, SEO)
  styles/
    main.scss            — the entry: reset, fonts, base. nothing else
    fonts.scss           — the fonts
    base.scss            — tokens on :root and styles of tags
    config.scss          — the breakpoints
    mixins/              — media, hover
    functions/           — what css cannot say shortly: a ratio of lengths, an eased share, a see-through colour
  scripts/
    main.ts              — creates the app and registers the components, nothing else
    components/<name>/   — the component's index.ts + lib/ with its own helpers, if it has any
    shared/lib/          — independent utilities
  assets/                — fonts with their licenses, screenshots
  config.ts              — addresses and shared constants
public/                  — favicon, og.png, sprite.svg
```

- Dependencies go one way: `sections` → `widgets` → `ui`.
- **Code lives with its owner.** `ui`, `styles/` and `shared/` hold only what everything needs and what knows about no particular section.
- Imports between folders use the `@/` alias, imports inside `scripts/` are relative.

## Components

- **A component is its markup and its own styles in `<style lang="scss">`.** There are no shared stylesheets for components.
- **A component takes data and `class`, and passes the rest of its attributes to its root.** That is how a parent's styles and nemesia's `data-*` attributes reach it.
- **The parent sets the place and the outer margins.** `ui` components have no outer geometry.
- **A parent does not reach into a nested component with selectors.** To affect it, the parent sets a CSS variable that the nested component reads with a default.
- **What repeats is drawn by a loop over data from `data/`**, what is single is written in the markup.
- **Class names are short and say the role** inside the component: styles are scoped, so prefixes are not needed.
- **Icons are in `public/sprite.svg`.** `Icon` takes only a name, the place that uses it sets the size and the colour.
- **`loading="lazy"`** on every image except the first screen's.

## Styles

- **Everything is in `rem`** (the base is 16px). Pixels are only for lines thinner than 4px.
- **Tokens** are CSS variables on `:root` in `base.scss`: colours, text sizes, distances, radii, shadows. They are not hardcoded. Every distance comes from the scale 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128.
- **There are two breakpoints** in `config.scss`: `md` = 48rem, `lg` = 64rem. Media queries on them are written only with the mixins `media-up`, `media-down` and `media-between` from `mixins/media`.
- **The order in a style block:** the base, then media blocks from wide to narrow.
- **Media queries split styles only where the layout changes.** A small tweak is a base value and one override.
- **Hover** is written only with the `hover` mixin from `mixins/hover`.
- **A style block says what it uses:** every mixin and function comes through its own `@use ... as`, nothing is injected globally.
- **Rules of one element are nested** under it: its states, pseudo-elements and what is inside it. What only this place needs stays a rule, what repeats across components becomes a mixin or a function.
- **The CSS reset removes the styles of nearly every tag**, so everything a tag needs is set explicitly.
- **States are classes** that a script toggles. Animations are CSS transitions between them.
- **CSS before JS.** JS is only for what CSS cannot do at all.

## Scroll motion

- **One component, `scene`, does all the motion.** It gives a block the class `live` and the variable `--p` (scroll progress from 0 to 1), and the whole choreography is written in the block's CSS as a function of `--p`.
- **Without `live` a block stands in its plain, final layout.** That is the page without JS, with reduced motion and on a screen that does not fit, and that layout must be complete.
- **A pinned scene is a `PinnedScene`.** While a scene is pinned, something in it always moves: there must be no stretch where the page scrolls and nothing on the screen changes.
- **A scene does not change the distances to its neighbours.** It gives back the free room around its pinned content itself.
- **A scene's variables are described by a short legend** in a comment above the rule, one line per variable.
- Every change to the motion is checked on a desktop, a tablet, a phone and with reduced motion.

## Scripts (nemesia)

nemesia is the author's own library, and its API cannot be guessed from React or Vue. **Before writing a component, read the documentation in `node_modules/nemesia/docs/`** and use what the library already does instead of your own code on top of it.

- **One component is one behaviour**, on one root element. Everything it expects from the markup is described by its refs and options.
- **Components are independent** and know nothing about each other's markup.
- **The public API** is small. Everything else is `private`.
- **What a component created itself and the library does not clean up** (timers, observers, animations) is released in `onDestroy`.
- **Helpers without state** are independent functions. Shared ones are in `shared/lib`, a component's own are in its `lib/`. A separate file is made when the logic is worth it, not for every trifle.
- **Code style:** tabs, no semicolons, single quotes, interfaces and types with the `I` prefix, constants in `UPPER_CASE` at the top of the file.
- **Comments** are in English, start with a lowercase letter, take 1–2 lines and only explain decisions that are not obvious. Do not retell the code.

## Data and texts

- **The version, the download links and the file sizes are never typed by hand.** `data/release.ts` reads them from the app's latest release at build time. A local build falls back to `release-fallback.json` when the API is out of reach, and on the build server a failed request stops the build.
- **The page's texts are in `data/content.ts`**, in English. Short plain sentences, only facts about the app, no sales talk.
- **Everything the page says about the app is checked against the app**: names of its controls, the commands that connect an agent, system requirements.

## Checks

- `lint` and `build` pass.
- No sideways scroll on a phone, a tablet and a desktop.
- What is interactive has been tried by hand: tabs, copying, FAQ, keyboard.
- For pinned scenes the start, the end and the handover to the next section have been checked.
- The report says what was done, what was checked and how, and what was left unchecked.
