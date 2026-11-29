# Architecture

High-level map of the open-source bookshelf demo.

## Layers

```
App
├── BriefingBookshelf          React + canvas lifecycle
│   └── BriefingShelfEngine    Three.js scene graph + animation loop
│       ├── week-layout        ISO weeks → shelf rows
│       ├── book-motion        shelve / present / scroll lift
│       ├── book-open-motion   spread → expand phases + readerRect
│       └── brief-cover-*      Canvas2D textures for covers
└── BriefingOpenOverlay        DOM reader expanding from readerRect
    └── DemoBriefReader        BriefDocument → readable page
```

## Data flow

1. `MOCK_BRIEFS` (newest first) are mapped to `ShelfDemoBrief` in `App`.
2. `BriefingBookshelf` builds `ShelfBriefBook` records via cover signals + palettes.
3. `BriefingShelfEngine` owns meshes, lights, input, and the render loop.
4. On open, the engine emits `BookOpenTransition` (`expand`, `readerRect`, `viewport`).
5. `BriefingOpenOverlay` lerps a white panel from that rect to fullscreen and mounts the reader.

## Why not React Three Fiber?

The engine is a single imperative class (~2k LOC) tuned for shelf physics, scroll momentum, and open choreography. Keeping it as plain `three` makes the core easier to port into non-React hosts later.

## Cover pipeline

1. `extractBriefCoverSignals(doc, agents)` → tools, agents, tagline, motif
2. `paletteForBrief` / `motifForSeed` / `editionForSeed`
3. `createFrontCover` / `createSpineCover` / `createBackCover` → `CanvasTexture`
4. Agent marks via generative fluid orbs (`agent-visual-identity`)

## Extending

| Goal | Start here |
| --- | --- |
| Different content | `src/data/mock-briefs.ts`, `src/lib/brief.ts` |
| Different open UI | `src/reader/DemoBriefReader.tsx` |
| Motion timing | `src/shelf/book-motion.ts`, `book-open-motion.ts` |
| Cover look | `src/shelf/brief-cover-art.ts` |
| Camera / shelf spacing | constants at top of `BriefingShelfEngine.ts` |
