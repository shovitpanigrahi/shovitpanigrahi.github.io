# Shovit Panigrahi | Cybersecurity portfolio

React 19, Vite, TypeScript and Tailwind CSS utilities. GSAP ScrollTrigger runs section entrances. Motion handles interactive controls and transitions. Lenis uses the GSAP ticker on supported desktops. Lucide supplies icons. Three.js, React Three Fiber and Drei load separately for the interactive globe.

## Run locally

On this Windows workspace, double-click **Preview Portfolio.cmd** one level above this directory for the last production build. Keep the terminal open. The launcher uses the portable Node.js installation inside Local Only. The original site is preserved in Local Only/portfolio-checkpoint-20261213.

For development on this computer, open PowerShell in shovit-portfolio and run these first two lines to use the portable Node installation. Skip them on machines with Node.js 24 and npm already on PATH.

```powershell
$nodeHome = (Resolve-Path '..\Local Only\node-v24.24.0-win-x64').Path
$env:Path = "$nodeHome;$env:Path"
```

Run `npm.cmd ci` on a new checkout. The current workspace already has dependencies. On macOS or Linux use npm instead of npm.cmd.

- `npm.cmd run dev` starts the local development server.
- `npm.cmd run build` checks TypeScript and writes the static production site to dist.
- `npm.cmd run preview` serves dist over HTTP. Opening index.html via file URLs will not load the ES modules.
- `npm.cmd test` checks the built site with installed Google Chrome via Playwright Core. It starts its own local server at a repository subpath. Screenshots are written to results. Review accessibility failures and timings in the output.
- `npm.cmd audit` checks dependency advisories.

## Editing

- src/content.ts holds section labels, transcript, roles, expertise, credentials and frameworks. Maintain the corresponding no-JavaScript snapshot in index.html when changing content. That file also holds social metadata, JSON-LD and the production CSP.
- src/main.tsx assembles the page and manages the theme, About Me and footer. src/Hero.tsx holds the hero copy, local command terminal, motion controls and SVG fallback. src/Globe.tsx is the lazy WebGL scene. src/constellations.ts controls the separated, pointer-responsive particles.
- src/Collections.tsx groups the certificate gallery and knowledge explorer. src/ui.tsx contains the shared section and button components. src/animations.ts coordinates animation cleanup, scroll triggers and desktop smoothing.
- src/style.css contains the original theme tokens, typography, navigation and fallback styles. src/design.css adds the React layout, Tailwind utilities and interaction styles.
- Add genuine scans in public/assets/certificates using the exact credential id and .png. ISO entries also use a matching .pdf. Edit short, title, category, summary and note in src/content.ts. Update the no-script gallery in index.html too. Rebuild after changes. Optional fields include issuer, issued, expires and verify. Supply only genuine HTTPS verification URLs. Check every image and original document before publishing.
- public/assets is served as-is. Replace public/assets/resume/Shovit-Panigrahi.pdf for the download. Keep the local font licenses for Space Grotesk (headings), Inter (body) and JetBrains Mono (technical labels). Review every public file, résumé and scan for personal information before release.

## Deployment

1. Use the contents of shovit-portfolio as the repository root, including .github, package.json and package-lock.json. Keep the sibling backup and portable runtime outside Git. Exclude node_modules, results and dist.
2. In GitHub Settings → Pages select GitHub Actions. Push to main or manually run Deploy portfolio. The workflow builds with Node 24 and publishes only dist. If deploying manually, upload the contents of dist to a static host.
3. Vite uses a relative base for repository subpaths and custom domains. Configure a verified custom domain and HTTPS in Pages when ready. Set canonical and og:url metadata only when the final URL is known.
4. Verify assets and links on the public site. Run Lighthouse and a keyboard and screen reader review on the deployed version.

## Privacy and accessibility

Web3Forms routes messages to the inbox linked to the form access key. Send a test from the published site to verify delivery.

The production meta CSP restricts scripts to same origin and permits inline styles for animation. The local Vite development server omits this meta tag for React Refresh. GitHub Pages cannot set arbitrary HTTP headers through this project. Header-only policies such as frame-ancestors require a suitable host or proxy.

Reduced motion, small screens and unavailable WebGL use a static diagram. The globe pauses offscreen. Automated accessibility checks cover a subset of WCAG and cannot certify conformance.

