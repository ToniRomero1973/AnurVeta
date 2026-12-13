# Anur Veta · prototip web

Joc de números de la família ANUR. El tauler està dividit en sèries amagades (de 7 en 7, quadrats, primers, Fibonacci…) i les trobes arrossegant el dit per caselles veïnes, també en diagonal. Cada tauler té una sola solució.

**Juga:** https://toniromero1973.github.io/AnurVeta/

- `index.html`: el prototip sencer (català, castellà i anglès), amb el motor a dins.
- `icona/` i `manifest.webmanifest`: la icona del joc (pestanya i pantalla d'inici del mòbil).
- `engine.js`: el motor (generador de taulers i solucionador). Després de canviar-lo: `node build.js`.
- `test-engine.js`, `verify-unique.js`: proves (`node test-engine.js`).
- `CHANGELOG.md`: versions.

© Zeltira. Tots els drets reservats.
