# Changelog

All notable changes to this project are documented in this file.

## [0.1.1.0] - 2026-07-12

### Added
- Immersive portfolio UI: hero-scoped ambient backdrop, cursor spotlight, scroll progress, and rotating headline words
- K monogram logo, project visuals, skills bento layout, and tilt cards on work items
- Mobile navigation menu with animated drawer and mailto contact fallback
- Smooth Lenis anchor scrolling with keyboard focus management on section jumps

### Changed
- Replaced Three.js hero with CSS ambient backdrop scoped to the hero section for reliable full-bleed coverage on large screens
- Skills section redesigned with marquee band and light editorial bento cards
- Navbar alignment, preloader progress animation, and ambient CSS layers (grain, section indexes)

### Fixed
- Preloader effect cleanup, scroll offset alignment, and duplicate logo accessible names
- Reduced-motion and coarse-pointer gates for WebGL, tilt, and rotating text
- ESLint issues for motion-preference detection in client components
