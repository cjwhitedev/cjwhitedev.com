# cjwhitedev.com

My portfolio site, and EngineDS, the design system behind it. Built with Next.js,
React and TypeScript, and documented in [Storybook](https://storybook.cjwhitedev.com).

- `app`: the site. Shared copy and links are in `content.tsx`.
- `EngineDS`: components, styles and design tokens.
- `stories`: Storybook docs and tests.

## Commands

| Command             | What it does                                    |
| ------------------- | ----------------------------------------------- |
| `npm run dev`       | Runs the site at http://localhost:3000          |
| `npm run storybook` | Runs Storybook at http://localhost:6006         |
| `npm test`          | Runs the story and accessibility tests          |
| `npm run lint`      | Lints TypeScript. Use `lint:css` for the styles |
| `npm run typecheck` | Checks types                                    |
| `npm run build`     | Builds the static site into `out`               |

Pull requests run lint, types and tests. Pushing to `main` runs them again, then deploys the site and Storybook if they pass.

## TODO

- [ ] form controls: input, textarea, checkbox, radio, select
- [ ] add error color when forms need it
- [ ] disclosure: accordion, tabs
- [ ] overlays: dialog, tooltip
- [ ] navigation: breadcrumbs, pagination
- [ ] content: table
