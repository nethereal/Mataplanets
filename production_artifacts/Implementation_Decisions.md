# Implementation Decisions: Hadal Ridge Technical Replica

This document tracks the technical and design decisions made during the autonomous implementation phase of the Hadal Ridge project.

## 1. Project Initialization & Scaffolding
- **Decision**: Use **Tailwind 4.0** with `@import "tailwindcss"` syntax.
- **Reasoning**: It provides a cleaner, CSS-first theme configuration which aligns with the minimalist and high-performance requirements of the project.
- **Decision**: Multi-stage **Docker** build.
- **Reasoning**: Ensures the development environment is identical to the final build environment, critical for complex WebGL and GSAP interactions that rely on precise browser timing.

## 2. 3D Scene Architecture
- **Decision**: Implement a `SceneManager` class as a singleton or root-level orchestrator.
- **Reasoning**: A central manager is necessary to handle the lifecycle of the WebGL context across Astro route transitions and to coordinate between GSAP and the Three.js render loop.
- **Decision**: Fixed Viewport Canvas.
- **Reasoning**: Mimicking the original `mont-fort.com` requires the 3D scene to be a background layer while the DOM handles semantics and accessibility.

## 3. Motion Design
- **Decision**: **Lenis** for virtual scroll.
- **Reasoning**: Lenis is the industry standard for high-end "boutique" sites, providing the smooth, momentum-based scrolling required for 3D camera paths.
- **Decision**: GSAP `ScrollTrigger` for timeline scrubbing.
- **Reasoning**: Allows for precise mapping of the Y-scroll position to the Three.js camera spline progress.

## 4. Progress Update (2026-05-06)
- **Implemented**: `SceneManager` foundation with placeholder ridge and marine snow particles.
- **Implemented**: 12 Global Corporate Nodes and 4 Business Divisions data schemas.
- **Implemented**: "INSIDE" keyboard easter egg with wireframe toggle functionality.
- **Implemented**: Full UI suite: Navigation, Fullscreen Menu, NodeSlider, and NGOSlider.
- **Implemented**: "Abyssal Turbulence" transition system triggered by navigation events.
- **Implemented**: Multi-stage Docker orchestration for local development and build validation.

## 5. Verification & Validation
- **Decision**: Implement **Vitest** for unit testing.
- **Reasoning**: To adhere to best-practice software development and ensure data integrity across the 12 corporate nodes and business divisions.
- **Decision**: Use **Tailwind 4.0** with `@tailwindcss/vite`.
- **Reasoning**: Pivoted from a PostCSS-based integration to the native Vite plugin provided by Tailwind 4. This ensures tighter integration with the Astro build pipeline and resolves module resolution issues encountered in containerized environments.

## 6. Final Polishing (2026-05-06)
- **Implemented**: Cursor Parallax & Enhanced Camera Splines.
- **Implemented**: Debian Docker base & Vite Polling.
- **Implemented**: Google Fonts & Asset 404 Resolution.

---
*Status: Finalized / Project Delivered*

---
*Last Updated: 2026-05-06*
