# Graph Report - .  (2026-05-13)

## Corpus Check
- Large corpus: 51 files · ~1,137,393 words. Semantic extraction will be expensive (many Claude tokens). Consider running on a subfolder, or use --no-semantic to run AST-only.

## Summary
- 80 nodes · 93 edges · 15 communities (10 shown, 5 thin omitted)
- Extraction: 74% EXTRACTED · 20% INFERRED · 5% AMBIGUOUS · INFERRED: 19 edges (avg confidence: 0.69)
- Token cost: 661,898 input · 19,472 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Homepage Assets & Links|Homepage Assets & Links]]
- [[_COMMUNITY_Game Pages & Cross-Platform Nav|Game Pages & Cross-Platform Nav]]
- [[_COMMUNITY_Maintenance Page Sections|Maintenance Page Sections]]
- [[_COMMUNITY_PlayStation Game Catalog|PlayStation Game Catalog]]
- [[_COMMUNITY_Game Covers & UI Elements|Game Covers & UI Elements]]
- [[_COMMUNITY_Characters & Niche Games|Characters & Niche Games]]
- [[_COMMUNITY_Cross-Page Navigation|Cross-Page Navigation]]
- [[_COMMUNITY_Homepage Backgrounds|Homepage Backgrounds]]
- [[_COMMUNITY_Platform Backgrounds|Platform Backgrounds]]
- [[_COMMUNITY_Graphify Agent Config|Graphify Agent Config]]
- [[_COMMUNITY_Brand Assets|Brand Assets]]
- [[_COMMUNITY_Elden Ring|Elden Ring]]
- [[_COMMUNITY_Nintendo Page|Nintendo Page]]
- [[_COMMUNITY_PlayStation Page|PlayStation Page]]
- [[_COMMUNITY_Xbox Page|Xbox Page]]

## God Nodes (most connected - your core abstractions)
1. `Elder Black` - 24 edges
2. `Mantenimiento` - 16 edges
3. `PlayStation` - 13 edges
4. `Nintendo` - 11 edges
5. `Xbox` - 11 edges
6. `Googlebot` - 5 edges
7. `Volver Flecha Image` - 5 edges
8. `Index` - 4 edges
9. `Login` - 4 edges
10. `Hellblade 2` - 4 edges

## Surprising Connections (you probably didn't know these)
- `Elder Black` --conceptually_related_to--> `Kratos`  [INFERRED]
  index.html → Imagenes/kratos.png
- `Elder Black` --conceptually_related_to--> `Wukong`  [INFERRED]
  index.html → Imagenes/wukong.jpg
- `Hellblade 2` --conceptually_related_to--> `Kratos`  [INFERRED]
  Xbox/Xbox.html → Imagenes/kratos.png
- `Marvel's Spider-Man 2` --conceptually_related_to--> `Hellblade 2`  [INFERRED]
  Imagenes/marvel-s-spider-man-2.jpg → Xbox/Xbox.html
- `Logo__Empresa.png` --conceptually_related_to--> `Navidad`  [INFERRED]
  Login/Login.html → Imagenes/navidad.gif

## Communities (15 total, 5 thin omitted)

### Community 0 - "Homepage Assets & Links"
Cohesion: 0.11
Nodes (18): acceso.png, App Store, caballero.gif, carrito_png.png, Discord, dragon.png, Elder Black, Facebook (+10 more)

### Community 1 - "Game Pages & Cross-Platform Nav"
Cohesion: 0.19
Nodes (13): Index, Login, Disney Illusion Island, Doom, Nintendo, Pokémon Violet, TLoZ: Breath of the Wild, Call of Duty: Black Ops 6 (+5 more)

### Community 2 - "Maintenance Page Sections"
Cohesion: 0.2
Nodes (10): Contacto, Estamos en mantenimiento, Mantenimiento, Política de privacidad, Programa de afiliación, Próximas salidas, Reservas, Soporte 24/7 (+2 more)

### Community 3 - "PlayStation Game Catalog"
Cohesion: 0.25
Nodes (9): Cyberpunk 2077, EA Sports FC 25, Final Fantasy XVI, God of War Ragnarok, PlayStation, Red Dead Redemption 2, Spider-Man 2, Skyrim (+1 more)

### Community 4 - "Game Covers & UI Elements"
Cohesion: 0.53
Nodes (6): S.T.A.L.K.E.R. Image, Starfield Game HD Image, Super Mario Bros. Wonder Image, The Legend of Zelda: Breath of the Wild Image, Volver Flecha Image, Warhammer 40,000 Space Marine 2 Image

### Community 5 - "Characters & Niche Games"
Cohesion: 0.4
Nodes (5): Kratos, Marvel's Spider-Man 2, Little Nightmares I/II, Pokemon Violet, Hellblade 2

### Community 6 - "Cross-Page Navigation"
Cohesion: 0.5
Nodes (4): Login.html, Nintendo.html, Xbox.html, Googlebot

### Community 7 - "Homepage Backgrounds"
Cohesion: 0.67
Nodes (3): Fondo Login, Fondo Pagina, Fondo Parallax

### Community 8 - "Platform Backgrounds"
Cohesion: 0.67
Nodes (3): Fondo Nintendo, Fondo Play, Fondo Xbox

### Community 9 - "Graphify Agent Config"
Cohesion: 0.67
Nodes (3): GRAPH_REPORT.md, graphify, wiki/index.md

## Ambiguous Edges - Review These
- `S.T.A.L.K.E.R. Image` → `Volver Flecha Image`  [AMBIGUOUS]
  Imagenes · relation: conceptually_related_to
- `Starfield Game HD Image` → `Volver Flecha Image`  [AMBIGUOUS]
  Imagenes · relation: conceptually_related_to
- `Super Mario Bros. Wonder Image` → `Volver Flecha Image`  [AMBIGUOUS]
  Imagenes · relation: conceptually_related_to
- `The Legend of Zelda: Breath of the Wild Image` → `Volver Flecha Image`  [AMBIGUOUS]
  Imagenes · relation: conceptually_related_to
- `Volver Flecha Image` → `Warhammer 40,000 Space Marine 2 Image`  [AMBIGUOUS]
  Imagenes · relation: conceptually_related_to

## Knowledge Gaps
- **49 isolated node(s):** `Navidad`, `Pokemon Violet`, `Rainbow Six Siege`, `Elden Ring`, `Fondo Login` (+44 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `S.T.A.L.K.E.R. Image` and `Volver Flecha Image`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `Starfield Game HD Image` and `Volver Flecha Image`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `Super Mario Bros. Wonder Image` and `Volver Flecha Image`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `The Legend of Zelda: Breath of the Wild Image` and `Volver Flecha Image`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `Volver Flecha Image` and `Warhammer 40,000 Space Marine 2 Image`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `Elder Black` connect `Homepage Assets & Links` to `Maintenance Page Sections`, `PlayStation Game Catalog`, `Characters & Niche Games`, `Cross-Page Navigation`, `Brand Assets`?**
  _High betweenness centrality (0.377) - this node is a cross-community bridge._
- **Why does `Mantenimiento` connect `Maintenance Page Sections` to `Homepage Assets & Links`, `Game Pages & Cross-Platform Nav`, `PlayStation Game Catalog`, `Cross-Page Navigation`?**
  _High betweenness centrality (0.258) - this node is a cross-community bridge._