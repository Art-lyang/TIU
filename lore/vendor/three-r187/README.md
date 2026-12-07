# Three.js r187

`three.mjs` is an ES module compiled from the official MIT-licensed
[three 0.187.0 npm package](https://www.npmjs.com/package/three/v/0.187.0).
It bundles the Three.js exports imported by `lore/js/world-globe.mjs`.

To update it, create an ES module that re-exports those imports from the
package's `build/three.module.js` and run `esbuild` with `--bundle --minify
--format=esm --target=es2020 --legal-comments=inline`. Include the upstream
license. The website runs directly from static files.
