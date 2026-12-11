# MOVE-hub website

Astro + Tailwind CSS (v4). Source on GitHub; GitHub Actions builds the site and pushes `dist/` to the TransIP AutoGit repository, which publishes it.

```
laptop → GitHub (main) → GitHub Actions (npm run build) → TransIP AutoGit (www/) → live site
```

## Local use

Needs Node.js 24 (LTS). Astro 7 requires 22.23.4 or higher, and the GitHub workflow uses 24 so it matches local builds.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

## Where things live

| What | Where |
| --- | --- |
| Page | `src/pages/index.astro` |
| Sections | `src/components/` (Header, Hero, Journey, Explorer, Footer) |
| Network explorer content (themes, domains, institutions, partners) | `src/data/network.ts` |
| Animated scenes next to the journey stops | `src/data/scenes.ts` |
| Scroll-driven journey path | `src/scripts/journey.ts` |
| Brand colours and fonts | `src/styles/global.css` (`@theme`) |
| Deploy workflow | `.github/workflows/deploy.yml` |

## Still to replace (placeholders from the design)

- `public/logo.svg`: stand-in for the MOVE logo. Replace it with the real logo (keep the file name, or update the `<img>` tags in `Header`, `Footer` and `Journey`).
- `public/map.svg`: schematic stand-in for the map of the Netherlands in the hero. Replace it with the real map image (any format; update `src` in `Hero.astro`).
- News items, symposium and photo in "Nieuws & agenda" (`Journey.astro`).
- Contact address: `info@move-hub.nl` (`Journey.astro`), already filled in.
- Partner logos in the footer (`Footer.astro`).
- Partners and projects per card in the network explorer (`src/data/network.ts`, the `ph` list).

## Deploy (GitHub Secrets)

In the GitHub repo under Settings → Secrets and variables → Actions, add:

- `TRANSIP_SSH_KEY`: full contents of the private deploy key
- `TRANSIP_REPO`: AutoGit clone URL, e.g. `account@host.ssh.transip.me:auto.git`
- `TRANSIP_BRANCH`: production branch name (e.g. `master`)

Never commit the private key (`transip_deploy` is in `.gitignore`).
