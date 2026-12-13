# Aureole Folio ✺

A browser SDK for responsive illuminated text. Compose a painted opening word, an illustrated section, a patterned frame and a marginal note from JSON or JavaScript. Built on [Pretext](https://github.com/chenglou/pretext) for responsive title measurement and inspired by [UI SDK](https://ui-sdk.dev/)'s composable, agent-oriented approach.

[Live specimens](https://bowtiedswan.github.io/aureole-folio/) · [Field manual and reference cabinet](https://bowtiedswan.github.io/aureole-folio/docs.html) · [Agent skill](skills/illuminate-folio/SKILL.md) · [JSON Schema](packages/folio/schema.json)

## Install

```sh
npm install https://github.com/BowTiedSwan/aureole-folio/releases/download/v0.1.0/aureole-folio-0.1.0.tgz
```

In a browser entry point with a CSS-aware bundler:

```js
import { mountFolio } from 'aureole-folio'
import { plates } from 'aureole-folio/plates'
import 'aureole-folio/style.css'

const dispose = mountFolio(document.querySelector('main'), {
  title: 'Observations in the garden', lang: 'en', theme: 'herbal',
  sections: [{ text: 'One stem bears a crown of small flowers.', initial: true,
    figure: plates.herbal, placement: 'start', margin: 'Drawn at first light.' }]
})
// Call dispose() when leaving this view.
```

Use `he` or `ar` for right-to-left text and whole-word illumination. `appendSection` returns a new folio. `svgAsset` wraps procedural SVG as an image. `generateAsset` accepts an async provider returning a URL; bring your own image service. [The manual](apps/site/docs.html) includes a complete provider example and style overrides.

## Agents

```sh
npx skills add BowTiedSwan/aureole-folio --skill illuminate-folio
```

Alternatively copy the [skill folder](skills/illuminate-folio) into the agent's project skills directory. Use the schema for structured output and `validateFolio` at the application boundary.

## Run the monorepo

Node 22.12+ and npm:

```sh
git clone https://github.com/BowTiedSwan/aureole-folio.git
cd aureole-folio
npm ci
npm run dev
```

`packages/folio` is the renderer, schema, illustration adapters, and built-in plates. `apps/site` is the live workshop and documentation. Run `npm test` for the SDK contracts and `npm run build` for the static site in `apps/site/dist`.

The three study images in `apps/site/public/studies` are public-domain reproductions from The Metropolitan Museum of Art: [57.51.23](https://www.metmuseum.org/art/collection/search/451402), [55.121.10.4](https://www.metmuseum.org/art/collection/search/451287), and [62.152.8](https://www.metmuseum.org/art/collection/search/451683). The SDK border and vector plates are original to this project.
