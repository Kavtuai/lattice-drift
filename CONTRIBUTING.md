# Contributing

Thanks for taking the time to improve Lattice Drift.

## Before opening a pull request

1. Create a focused branch from `main`.
2. Keep visual changes responsive and readable without WebGL.
3. Respect reduced-motion preferences.
4. Avoid adding a package when the same result can be reached with the current stack.
5. Run the full check:

```bash
npm ci
npm run check
npm run build
```

## Pull request notes

Include:

- what changed;
- why the change is useful;
- desktop and mobile screenshots for visual work;
- any effect on bundle size or animation cost;
- the browser and operating system used for testing.

## Code style

- Keep render-loop work allocation-free where practical.
- Dispose Three.js geometry, materials and renderers during cleanup.
- Prefer semantic HTML before adding interaction.
- Keep copy direct and specific.
- Do not hide TypeScript or build errors with broad ignores.

## Reporting a bug

A useful report includes the browser version, device type, steps to reproduce, expected result, actual result and a small recording when motion is involved.
