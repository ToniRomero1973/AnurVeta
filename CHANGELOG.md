# Veta (nom provisional) · CHANGELOG del prototip

Versions 0.X.Y, com la resta de la família ANUR. Cada versió té la seva etiqueta a git (`v0.X.Y`).

## 0.1.0 · 11 de desembre de 2026
Primer prototip jugable.
- **Motor** (`engine.js`): biblioteca de 22 patrons en 4 nivells; generador procedural (camí estrella d'una vora a l'altra + camins que omplen la resta); solucionador que enumera les sèries vàlides i comprova per cobertura exacta que la solució és única; comptador d'esquers; sostre de reconeixement per als patrons difícils.
- **Regles:** mínim 3 números; les sèries són senceres (dues sèries no es poden fusionar); diagonals a partir del món 61, sense creuaments.
- **Joc:** arrossegar per marcar, respostes «sèrie», «continua», «esquer» i «no és sèrie»; modes Fàcil, Normal i Expert; pistes «Tipus» i «Inici» que resten estrelles; puntuació amb combo i multiplicador de mode.
- **Efectes estil Sigma:** il·luminació en cadena amb notes, partícules, número gegant, compte en directe, tremolor i vibració per a la sèrie estrella; sons sintetitzats.
- **Retenció:** tauler del dia igual per a tothom (llavor = data, mode Normal), ratxa, resultat per compartir amb emojis sense desvelar la solució; 1000 nivells en 100 móns (tots oberts al prototip); àlbum de patrons amb curiositats.
- **Idiomes:** català, castellà i anglès.
- **Proves:** `node test-engine.js` (classificador, cobertura, validesa, determinisme). Els 1000 nivells i 60 diaris es generen sense fallades.
- Publicat com a artifact privat: https://claude.ai/artifact/HBfE5PArin51sAKLds1xtt
