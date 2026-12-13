---
name: illuminate-folio
description: Compose responsive illustrated Aureole Folio interfaces, from illuminated Hebrew or Arabic manuscripts to annotated notebooks. Use for agent-authored folio JSON, custom marginalia, SVG ornaments or generated illustration placement.
---

Install the SDK in a CSS-aware browser app:

```sh
npm install https://github.com/BowTiedSwan/aureole-folio/releases/download/v0.1.0/aureole-folio-0.1.0.tgz
```

1. Choose the reading language and composition independently. A Hebrew notebook and an Arabic celestial folio both work. Set `lang`, choose `theme` (`celestial`, `herbal`, `notebook`), and write a title. Set `dir` if the intended reading direction differs from the language default.
2. Read `aureole-folio/schema.json` from the installed package for the accepted fields. Emit ordered sections. Keep actual words in `text`; a generated plate should not contain the interface text. Add `initial: true` for a painted opening, `margin` for commentary, and `marginArt` for a small accompanying image.
3. Use a known asset URL, an original drawing through `svgAsset(svg, alt)`, or an approved server-side provider through `await generateAsset({prompt,alt}, provider)`. The provider returns a stored image URL. A missing provider is not a reason to invent a URL: use the built-in `plates` from `aureole-folio/plates` or leave the figure out.
4. Call `validateFolio` before mounting. Import `aureole-folio/style.css` and call `mountFolio(host, folio)` in the browser. Keep its disposer for remounts. Use `appendSection` for programmatic additions.
5. Check the narrowest intended container and a wide one. Verify the opening word stays connected, the reading-start illustration changes sides in RTL, the margin follows the correct paragraph, and meaningful figures have alt text.

Example model output:

```json
{"lang":"ar","theme":"notebook","title":"دفتر الحديقة","sections":[{"text":"تفتح الأوراق أبوابها للضوء.","initial":true,"margin":"ملاحظة عند الفجر"}]}
```
