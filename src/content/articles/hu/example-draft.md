---
title: Előbb a munkát mérje, aztán az eszközt
focus: [mérje, munkát]
note: Példacikk, amely az elrendezést mutatja be. Vázlat, soha nem jelenik meg.
description: Példacikk, amely megmutatja, hogyan készülnek és hogyan néznek ki a cikkek ezen az oldalon.
date: 2026-12-27
draft: true
---

Ez egy példa. A `draft: true` jelölés miatt csak helyi munka közben látszik, a közzétett oldalról kimarad.

## Hogyan készül egy cikk

Egy cikk egy Markdown-fájl az `src/content/articles/hu` mappában. Az angol változat ugyanazzal a fájlnévvel az `en` mappában van, így a két nyelv össze van kötve.

- `title`: legfeljebb 90 karakter, lehetőleg 40 alatt.
- `focus`: egy-három szó a címből, a legfontosabb elöl. Ezekből lesznek az épületek.
- `note`: egy legfeljebb 15 szavas mondat a LinkedIn-képhez.
- `description`: az összefoglaló, amely a cikklistában és a linkek előnézetében látszik.
- `date`: a megjelenés dátuma.

## Mi fér a szövegbe

A bekezdések kényelmes sorhosszúságúak. A szakkifejezéseket az első előfordulásukkor megmagyarázom.

> Az idézet így válik el a szövegtől.

A kód Geist Mono betűvel jelenik meg:

```rego
deny if agent.approver == null
```

1. A számozott lépések
2. így néznek ki.
