\# Technical Replication and Architectural Specification for the mont-fort.com Digital Environment  
The digital property hosted at mont-fort.com represents an advanced integration of high-fidelity WebGL rendering, headless content management, and sophisticated motion design, originally architected by the Immersive Garden agency.1 This analysis details the technical requirements for constructing a sandboxed replica designed for technical testing and performance benchmarking.1 The reconstruction strategy prioritizes maintaining the structural and layering integrity of the original site while substituting brand-specific content with an alternative thematic framework, specifically "The Hadal Ridge," an abyssal underwater exploration motif.3

\#\# System Architecture and Network Topology  
Replicating the performance profile of mont-fort.com requires an infrastructure stack that mirrors its serverless edge delivery and modern JavaScript framework orchestration.4 The site utilizes a decoupled architecture where the presentation layer is abstracted from the content repository, ensuring that large binary assets for the 3D scene can be delivered with minimal latency.4

\#\#\# Edge Delivery and Protocol Specifications  
The primary production environment is deployed via Vercel, utilizing its serverless edge network for rapid global content distribution.4 A critical component of the site’s performance is its reliance on the HTTP/3 protocol.4 By leveraging the QUIC (Quick UDP Internet Connections) transport protocol, the system eliminates TCP head-of-line blocking, which is essential for the concurrent streaming of high-resolution textures and 3D geometries.4 The replica must be configured to support HTTP/3 to ensure that the initialization speed of the WebGL canvas remains consistent with the target site.4

| Infrastructure Layer | Technology Specification | Operational Role |  
| :--- | :--- | :--- |  
| Framework | Astro 5.5 | Static Site Generation (SSG) and Partial Hydration |  
| Meta-Framework | Nuxt.js / Vue.js | Presentation logic and state management |  
| Hosting | Vercel | Serverless edge deployment and CI/CD |  
| Traffic Protocol | HTTP/3 (QUIC) | Low-latency binary asset streaming |  
| Content Delivery | CDN | Global caching of 8k KTX2 textures |  
\#\#\# Frontend Hydration and Framework Selection  
The site utilizes Astro 5.5 for its core routing and DOM layout management, which facilitates the "Islands Architecture" required for high performance.1 While Astro handles the static shell, the interactive 3D components are managed through a Vue.js/Nuxt.js implementation that provides the reactive state management necessary for tracking scroll progress and camera vectors.4 For the replica, the Nuxt configuration must be established to execute either Universal (SSR) or Static (SSG) rendering targets to ensure the initial HTML payload is hydrated into a fully reactive Single Page Application (SPA).4

\#\# WebGL Rendering Pipeline and Scene Graph  
The central differentiator of the mont-fort.com experience is its continuous Three.js WebGL scene that persists across logical route transitions.4 This architecture treats the browser as a hybrid rendering environment, where a transparent semantic DOM layer is positioned absolutely over a fixed-position WebGL canvas.2

\#\#\# Context Initialization and Performance Heuristics  
The HTML \<canvas\> element must be injected at the root level and fixed to the viewport dimensions. To match the visual quality of the original, the WebGLRenderer must be configured with alpha: true to allow the achromatic base color (HEX \#f4f6f8) to provide the atmospheric background tint.2 Antialiasing parameters must be dynamically adjusted based on the client device’s pixel ratio (![][image1]) to balance graphical fidelity against GPU thermal limits.4

| Parameter | Value / Implementation | Source |  
| :--- | :--- | :--- |  
| Renderer | THREE.WebGLRenderer | |  
| Alpha | Enabled (True) | |  
| Antialiasing | MSAA (Hardware Accelerated) | |  
| Pixel Ratio | Dynamic | |  
| Z-Index | \-1 (Background Layer) | |  
\#\#\# Geometry Management and Draco Optimization  
The spatial environment of the original site is built around the mountain.glb and transition\_mesh.obj geometries.1 The mountain.glb file is a high-density mesh subjected to DRACO compression to maintain a file size below 15MB.2 This compression is critical for "instant readiness" in global markets with varying network speeds.5 The replica will utilize a corresponding hadal\_ridge.glb geometry, which must follow identical compression standards to ensure performance parity.5

The transition\_mesh.obj is a specialized geometry used by the GSAP engine to calculate fluid camera paths between UI states.1 In the hidden "Backstage Experience," this mesh becomes visible as a semi-transparent "ghost mesh" to demonstrate how camera interpolation is calculated.1 The replica's replacement asset, trench\_path.obj, will serve the same mathematical function, guiding the camera through the abyssal canyons.2

\#\# Texture Engineering and PBR Workflow  
To achieve a "premium" visual experience, the platform utilizes 8k high-resolution Physically Based Rendering (PBR) textures.1 These textures enable crisp detail even during the macro-zooming interactions used to explore the 3D environment.5

\#\#\# GPU-Accelerated Compression (KTX2)  
Loading raw 8k PNG or JPEG textures would consume excessive VRAM and cause significant initialization latency.2 A standard 8k RGBA texture requires approximately 268MB of raw memory:

![][image2]  
By utilizing KTX2 compression with the Basis Universal format, this memory footprint can be reduced by 80-90%.5 These textures remain compressed in GPU memory and are decoded on-the-fly, allowing for the concurrent loading of all required PBR maps.5

\#\#\# Mathematical Channel Packing  
The site reduces HTTP requests through mathematical channel packing, where multiple grayscale data maps are combined into a single RGB texture.4 The replica implementation must follow this industry-standard workflow:

* **Red (R) Channel**: Stores the Ambient Occlusion (AO) map.4  
* **Green (G) Channel**: Stores the Roughness map.4  
* **Blue (B) Channel**: Stores the Metallic map.4

Custom GLSL fragment shaders are then used to extract these specific float values from the sampled vec3 texel, executing three PBR parameter updates from a single texture lookup.4

| Texture Map | Target Resolution | Format / Compression | Role |  
| :--- | :--- | :--- | :--- |  
| Albedo | 8192 x 8192 | KTX2 / Basis Universal | Base color (HEX \#f4f6f8) |  
| Normal | 8192 x 8192 | KTX2 / Basis Universal | Surface perturbation vectors |  
| Packed Map | 8192 x 8192 | KTX2 / Basis Universal | AO (R), Roughness (G), Metallic (B) |  
\#\# Atmospheric Rendering and Volumetric Shaders  
The original visual design includes a "snow-fog" effect anchored to the base of the mountains.4 This is not a standard global fog implementation but a custom point-particle system engineered using THREE.Points and THREE.ShaderMaterial.2

\#\#\# Point-Particle Shader Logic  
The shader logic for this atmospheric layer must calculate distance attenuation for gl\_PointSize to ensure that particles scale correctly relative to their depth from the camera.4 The vertex shader receives the positional array of the point cloud and calculates the final position using the model-view and projection matrices.4

To prevent flickering artifacts (z-fighting) against the solid ridge geometry, the particle material must be defined with transparent: true and depthWrite: false.4 This allows the GPU to read the depth of the ridge behind the fog but prevents the fog particles from writing their own depth to the buffer, ensuring a soft, additive blend.2 For the "Hadal Ridge" theme, this system will be reimagined as "Marine Snow," simulating falling organic matter in the deep ocean.2

The volumetric density within the shader can be modeled as:

![][image3]  
where ![][image4] is the particle's distance from the camera, ![][image5] is the maximum visibility distance, and ![][image6] is a density coefficient.5

\#\# Thematic Replacement: The Hadal Ridge Concept  
To fulfill the requirement for a technical replica with different content, "The Hadal Ridge" theme replaces the original mountain motif while preserving all structural transitions and scaling.1 This theme focuses on the abyssal zone of the ocean, using deep blues and bioluminescent accents to mirror the original site's sophisticated aesthetic.3

\#\#\# 3D Asset Requirements for Mockup  
The replacement geometries must be authored to match the topological complexity and vertex density of the original files.1

1. **hadal\_ridge.glb**: This serves as the persistent interactive centerpiece. It must be a high-density topographic model of a tectonic ridge, including canyons and hydrothermal vent structures.3  
2. **trench\_path.obj**: This asset guides the GSAP camera spline. It should trace the interior path of the ridge to facilitate the illusion of "flying" through an underwater canyon.1  
3. **marine\_snow.png**: A low-resolution alpha-channel mask (WebP) depicting soft particulate diffusion to be used as the cloud\_sprite\_texture for the particle shader.2

\#\#\# Video Transition Conceptualization  
The original site uses HTML5 video elements acting as alpha-channel masks to bridge structural routing changes.2 These videos play sequentially when the user invokes the navigation menu, masking the DOM shifts and the compilation time of WebGL shaders.2

For the "Hadal Ridge" replica, these assets will be reimagined as "Abyssal Turbulence":

* **turbulence\_mask.webm**: A WebM video with an alpha channel simulating a surge of bubbles and organic particles that briefly fill the screen during route mutations.4  
* **pressure\_wave.mp4**: A high-bitrate MP4 version for legacy browser support.8 These transitions must be synchronized with the GSAP camera movements to maintain the continuous environmental illusion.1

\#\# Typographic Identity and Alternative Selection  
The original typographic system is built exclusively on Aeonik Pro, a neo-grotesque sans-serif defined by closed apertures and perpendicular stroke endings.1 To meet the requirement for a free, open-source alternative, Plus Jakarta Sans is selected as the primary typeface for the replica.9

\#\#\# Comparison and Substitution Logic  
Plus Jakarta Sans, designed by Gumpita Rahayu, mirrors the geometric construction and professional clarity of Aeonik Pro.9 It features a balanced x-height and clean terminals that ensure legibility across both large display headers and small UI components.4 The font is available under the SIL Open Font License, making it suitable for all testing and commercial scenarios.10

| Design Characteristic | Aeonik Pro (Original) | Plus Jakarta Sans (Replica) |  
| :--- | :--- | :--- |  
| Classification | Geometric Grotesque | Geometric Sans-Serif |  
| Terminals | Perpendicular | Clean / Sharp |  
| Apertures | Closed | Balanced / Open |  
| Performance | WOFF2 Binaries | WOFF2 Binaries |  
| Licensing | Commercial (Cotype) | Open Source (SIL OFL) |  
\#\#\# Binary Management and Implementation  
The replica requires WOFF2 binaries for three specific weights: Regular (400), Medium (500), and Bold (700).1 These can be obtained through the Fontsource package manager or directly from the Tokotype GitHub repository.12 To prevent Flash of Unstyled Text (FOUT), the font files must be preloaded via HTML \<link\> directives in the document \<head\>.4

```css
/* Implementation Example for Plus Jakarta Sans [13] */
@font-face {
  font-family: 'Plus Jakarta Sans';
  src: url('/fonts/plus-jakarta-sans-latin-400-normal.woff2') format('woff2');
  font-weight: 400;
  font-display: swap;
}
```

\#\# Motion Design and Kinetic Interpolation  
The site’s animation kinetics rely entirely on the GreenSock Animation Platform (GSAP), which manages both CSS property interpolation and Three.js camera translation.4 The 4.0-second camera transition between content sections is a hardcoded requirement for maintaining the original pacing.4

\#\#\# Scroll Hijacking with Lenis  
Native browser scrolling is suppressed and replaced with Lenis, a specialized library for managing virtual scroll physics.4 Lenis intercepts wheel and touch events, calculating a theoretical scroll position on the Y-axis.4 This value is continuously interpolated toward the target value using a linear interpolation (![][image7]) function hooked into the requestAnimationFrame loop 4:

![][image8]  
This virtual ![][image9] float is injected into the global application state, allowing the WebGL timeline to scrub synchronously with the DOM’s physical displacement.4

\#\#\# Camera Spline Paths  
Camera movement is governed by a CatmullRomCurve3 spline, which passes exactly through predefined control points in the 3D space.14 The GSAP ScrollTrigger maps the normalized scroll progress (0.0 to 1.0) to this parametric curve.2 A critical implementation detail is the onUpdate callback: during every frame of the 4-second transition, the callback must invoke camera.lookAt() to ensure the lens remains locked on the intended 3D focal point.4

| Animation Property | Specified Requirement | Tooling |  
| :--- | :--- | :--- |  
| Transition Duration | Exactly 4.0 Seconds | GSAP |  
| Easing Function | power2.inOut (Quadratic) | GSAP |  
| Scroll Physics | Virtual / Linear Interpolation | Lenis |  
| Path Interpolation | Catmull-Rom Spline | Three.js |  
| Orientation | Continuous lookAt Callback | GSAP onUpdate |  
\#\# Content Strategy and Headless CMS Schemas  
The informational layer of the site is managed via Storyblok, a headless CMS that delivers structured JSON payloads to the Astro build pipeline.2 To reconstruct the site functionality, the replica must define specific data schemas for business divisions, executive biographies, and operational nodes.4

\#\#\# Corporate Division Data Schema  
The replica will utilize the same four-division hierarchy but with content tailored to the "Hadal Ridge" exploration project.4 The API must return an array of objects representing these divisions to satisfy the frontend component requirements.4

| Division | Strategic Mockup Focus | Data Schema Nodes |  
| :--- | :--- | :--- |  
| Trench Operations | Deep-sea logistics | Resource storage, vessel tracking |  
| Abyssal Capital | Exploration investment | Risk management, market analysis |  
| Hadal Maritime | Submersible fleet | Fleet manifest (Vessel names) |  
| Deep Energy | Bioluminescent innovation | Sustainable thermal energy solutions |  
\#\#\# Operational Hubs and NGO Logos  
A critical discrepancy exists between the original documentation’s requirement for 15 nodes and the 12 active strings delivered by the production API.1 The replica must utilize the precise array of 12 geographical strings to maintain information fidelity.1

For philanthropic partnerships, the replica will include placeholder PNG files for the required NGO logos, such as Mercy Ships, The Doyenne Initiative, and Alsama.1 These placeholders will be used to test the state-driven CSR slider, which requires three strictly defined structural indices.4

| Hub Location | Mockup Role | Primary Infrastructure |  
| :--- | :--- | :--- |  
| Geneva | Hadal Headquarters | Centralized Governance |  
| Dubai | Regional Hub | Operational Support |  
| Singapore | Financial Node | Asset Investment |  
\#\# Digital Asset Extraction and Sandbox Forensics  
To facilitate testing with existing data, several extraction methods are available to capture live assets and scene configurations from the production site.15

\#\#\# Three.js Scene and Mesh Extraction  
The most effective method for extracting the mountain.glb or transition\_mesh.obj from the live site involves utilizing the GLTFExporter utility via the browser console.15 If the Scene variable is encapsulated within a private scope, developers can set a breakpoint in the browser's "Sources" tab where renderer.render(scene, camera) is called to capture the variable in the local scope.15

The following script can be executed in the console once the scene is identified:

```javascript
// Extraction Script for Three.js [15, 17]
let exporter = new THREE.GLTFExporter();
exporter.parse(scene, (gltf) => {
    const data = JSON.stringify(gltf);
    const blob = new Blob([data], { type: 'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'montfort_scene.gltf';
    link.click();
}, { binary: false });
```

\#\#\# Network Auditing and Binary Interception  
For high-resolution textures, the browser's Network tab can be used to filter for XHR/Fetch requests to the cdn.storyblok.com or Vercel edge domains.2 This method allows for the identification and download of the .ktx2 and .draco files directly.2 This forensic approach is essential for verifying the exact implementation methods of the original PBR materials and shader uniforms.2

\#\# GitHub Spec Kit Full Workflow Prompts  
The following comprehensive sequence of prompts facilitates the full workflow of the GitHub Spec Kit, following the Spec-Driven Development (SDD) methodology from constitution to post-implementation validation.19

\#\#\# Prompt 1: Establish Project Principles  
**Command**: /speckit.constitution **Argument**: "Hadal Ridge Technical Replica" **Prompt Content**: Create the core binding principles for the Hadal Ridge technical replica project. Principles must include: 1\. Structural Fidelity: Maintain 1:1 parity with the original mont-fort.com layering, using transparent DOM shells over a fixed WebGL context. 2\. Performance Heuristics: All 8k textures must utilize KTX2/Basis Universal compression to achieve a target WPO score of 8.00/10. 3\. Minimalist Design: Adhere strictly to the two-tone palette of \#29648e and \#f4f6f8. 4\. Open-Source Compliance: Replace Aeonik Pro with Plus Jakarta Sans binaries. 5\. Accessibility: Mirror all 3D navigational interactions in the DOM using .sr-only utilities for screen readers.2

\#\#\# Prompt 2: Create Feature Specification  
**Command**: /speckit.specify **Prompt Content**: Outline the requirements for the Hadal Ridge sandboxed mockup. The goal is to build a technical replica of mont-fort.com with replaced assets. Functional requirements include: 1\. A persistent Three.js scene utilizing hadal\_ridge.glb. 2\. A virtual scroll system using Lenis with GSAP ScrollTrigger. 3\. A hidden 'Backstage' mode activated by typing 'INSIDE' on the 3D canvas. 4\. A CSR slider component with placeholders for 7 NGO logos. 5\. Video-masked routing transitions simulating abyssal turbulence. Non-functional requirements include 60FPS animation performance and 4.0s quadratic camera easing.1

\#\#\# Prompt 3: Refine and De-risk Specification  
**Command**: /speckit.clarify **Prompt Content**: Identify ambiguous areas in the Hadal Ridge feature specification. Specifically, address the potential conflict between the Nuxt route lifecycle and the persistent Three.js context. Clarify the vertex attribute requirements for the trench\_path.obj morph targets to ensure smooth GSAP interpolation. Resolve the fallback asset logic for browsers that fail WebGL context creation, including the ingestion of 4k static AVIF visualizations.2

\#\#\# Prompt 4: Technical Implementation Planning  
**Command**: /speckit.plan **Prompt Content**: Detail the technical architecture for the Hadal Ridge replica. The plan must specify the use of Astro for the static shell and Nuxt for the interactive islands. Detail the GLSL shader logic for the 'Marine Snow' particle system, including the depth buffer soft-intersection calculation. Define the KTX2 build pipeline for processing 8k Albedo, Normal, and Packed PBR maps. Detail the Catmull-Rom spline mapping from scrollY to camera Cartesian coordinates.2

\#\#\# Prompt 5: Cross-Artifact Alignment  
**Command**: /speckit.analyze **Prompt Content**: Audit the Hadal Ridge implementation plan against the project constitution. Verify that the 8k texture resolution does not exceed the VRAM budget on target mobile hardware. Ensure that the 12 operational hub node strings match the API schema. Analyze the camera transition sequence to confirm that the onUpdate callback properly invokes camera.lookAt() during the 4-second traversal. Report any violations of the minimalist color palette constraints.1

\#\#\# Prompt 6: Task Decomposition  
**Command**: /speckit.tasks **Prompt Content**: Break the Hadal Ridge plan into actionable, independently testable units. mark dependencies, such as the requirement for the hadal\_ridge.glb mesh to exist before the GSAP spline path can be authored. Tasks should include: 1\. Initialize Astro project with Tailwind CSS. 2\. Configure Storyblok schema for Hadal business divisions. 3\. Author vertex and fragment shaders for the Marine Snow system. 4\. Set up Lenis virtual scroll listener with lerp interpolation. 5\. Implement the 'INSIDE' keyboard state machine. 6\. Generate placeholder PNG assets for Mercy Ships and Doyenne.1

\#\#\# Prompt 7: Create Quality Gate Checklist  
**Command**: /speckit.checklist **Prompt Content**: Generate a performance and accessibility checklist for the Hadal Ridge replica. Focus on: 1\. Does the WebGLRenderer use alpha: true and position: fixed? 2\. Is the WPO score 8.00/10? 3\. Do the Plus Jakarta Sans weights match the design hierarchy? 4\. Is the aria-hidden="true" attribute applied to the 3D canvas? 5\. Does the camera lens remain locked on the focal point during GSAP tweens?.2

\#\#\# Prompt 8: Execute Implementation  
**Command**: /speckit.implement **Prompt Content**: Start the iterative implementation of the Hadal Ridge tasks. Begin with the core WebGL context and the Astro island hydration logic. Follow the secure coding standards defined in the constitution. For each component, such as the Abyssal Turbulence video transition mask, ensure that the WebM alpha channel correctly blends with the \#f4f6f8 background. Commit each task with descriptive messages.20

\#\#\# Prompt 9: Final Architectural Verification  
**Command**: /speckit.verify **Prompt Content**: Conduct a final verification pass of the Hadal Ridge replica. Cross-reference the implementation against the original requirements in spec.md. Confirm that all tasks are marked as complete. Verify the 60FPS synchronization between the Lenis scroll and the Three.js render loop. Produce a final report indicating that the sandbox environment is validated and ready for technical testing.4

\#\# Hidden State Machines and the "Backstage Experience"  
A critical requirement for the technical replica is the implementation of the "Backstage Experience," a hidden mode that provides a technical documentary of the site’s construction.1 In the original environment, this mode is activated through a keyboard sequence: typing "INSIDE" while the 3D canvas is in focus.1

\#\#\# Activation Transformations  
Upon activation, the system must trigger a specific state change in the WebGL context:

1. **Geometry Visualization**: The hadal\_ridge.glb mesh must transition to a wireframe view, revealing vertex density and topological structure.1  
2. **Transition Interpolation**: The trench\_path.obj spline source becomes visible as a semi-transparent ghost mesh, demonstrating the GSAP camera path.1  
3. **Real-time Performance Overlay**: A high-z-index DOM overlay appears, displaying GPU memory usage, FPS, and the active Storyblok content blocks being rendered.1

This mode serves as the primary verification tool for testing the synchronization between the WebGL scene and the HTML DOM elements.1

\#\# Conclusions and Technical Roadmapping  
The successful reconstruction of the mont-fort.com digital ecosystem as a sandboxed technical replica hinges on the precise orchestration of high-performance libraries and optimized 3D assets.2 By transitioning to "The Hadal Ridge" theme, the replica maintains the original creative direction of Immersive Garden—emphasizing "Connectivity" and "Scale"—while providing a distinct environment for benchmarking.1

The implementation requires strict adherence to KTX2 texture compression and DRACO geometry optimization to mirror the target's 8.00/10 performance rating.4 Replacing Aeonik Pro with Plus Jakarta Sans provides a viable, open-source typographic path that preserves the site's geometric grotesque aesthetic.10 Through the systematic application of the GitHub Spec Kit workflow, from the initial constitution to final architectural verification, the development team can ensure that the sandboxed replica functions as a high-fidelity surrogate for the production environment.19

\#\#\#\# Works cited

1. Reconstructing Mont-Fort.com Website Assets  
2. Website Content Audit Instructions  
3. miscellanea ingv \- Archimer \- Ifremer, accessed May 4, 2026, [https://archimer.ifremer.fr/doc/00892/100405/110788.pdf](https://archimer.ifremer.fr/doc/00892/100405/110788.pdf)  
4. Website Technical Analysis Request  
5. Locating Montfort Website Assets  
6. Coding a cinematic camera path \- DEPT®, accessed May 4, 2026, [https://www.deptagency.com/en-nl/insight/coding-a-cinematic-camera-path/](https://www.deptagency.com/en-nl/insight/coding-a-cinematic-camera-path/)  
7. Ocean 8K PBR Texture \- Fab, accessed May 4, 2026, [https://www.fab.com/listings/2a6617bb-0432-45b1-b45a-307e3c398482](https://www.fab.com/listings/2a6617bb-0432-45b1-b45a-307e3c398482)  
8. Storyblok & Astro | Docs, accessed May 4, 2026, [https://docs.astro.build/en/guides/cms/storyblok/](https://docs.astro.build/en/guides/cms/storyblok/)  
9. 10 free Gothic and Grotesque fonts to use in your next project | by Toto Castiglione \- Medium, accessed May 4, 2026, [https://medium.com/@TotoCastiglione/5-free-gothic-and-grotesque-fonts-to-use-in-your-next-project-58b01efd9f96](https://medium.com/@TotoCastiglione/5-free-gothic-and-grotesque-fonts-to-use-in-your-next-project-58b01efd9f96)  
10. Plus Jakarta Sans \- Google Fonts, accessed May 4, 2026, [https://fonts.google.com/specimen/Plus+Jakarta+Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans)  
11. The Best Free Google Fonts for 2026 \- Rob Diaz \- Motion Designer, accessed May 4, 2026, [https://www.robdiaz.com/articles/best-free-google-fonts](https://www.robdiaz.com/articles/best-free-google-fonts)  
12. GitHub \- tokotype/PlusJakartaSans: \+Jakarta Sans is a open-source fonts. Designed for Jakarta "City of collaboration" program in 2020., accessed May 4, 2026, [https://github.com/tokotype/PlusJakartaSans](https://github.com/tokotype/PlusJakartaSans)  
13. Plus Jakarta Sans | Install | Fontsource, accessed May 4, 2026, [https://fontsource.org/fonts/plus-jakarta-sans/install](https://fontsource.org/fonts/plus-jakarta-sans/install)  
14. What Are Camera Spline Paths and How Do They Work in 3D Web Design, accessed May 4, 2026, [https://digitalstrategyforce.com/journal/what-are-camera-spline-paths-and-how-do-they-work-in-3d-web-design/](https://digitalstrategyforce.com/journal/what-are-camera-spline-paths-and-how-do-they-work-in-3d-web-design/)  
15. javascript \- Is it possible to export 3D objects from a Three.js Canvas ..., accessed May 4, 2026, [https://stackoverflow.com/questions/67110274/is-it-possible-to-export-3d-objects-from-a-three-js-canvas](https://stackoverflow.com/questions/67110274/is-it-possible-to-export-3d-objects-from-a-three-js-canvas)  
16. How do I export a Three.js scene into GLB format? \- Questions, accessed May 4, 2026, [https://discourse.threejs.org/t/how-do-i-export-a-three-js-scene-into-glb-format/26364](https://discourse.threejs.org/t/how-do-i-export-a-three-js-scene-into-glb-format/26364)  
17. Integrate Astro with Storyblok, accessed May 4, 2026, [https://www.storyblok.com/docs/guides/astro](https://www.storyblok.com/docs/guides/astro)  
18. dav1dc-github/spec-kit-demo: A Playground for Demoing how to conduct spec driven development, accessed May 4, 2026, [https://github.com/dav1dc-github/spec-kit-demo](https://github.com/dav1dc-github/spec-kit-demo)  
19. GitHub \- github/spec-kit: Toolkit to help you get started with Spec-Driven Development, accessed May 4, 2026, [https://github.com/github/spec-kit](https://github.com/github/spec-kit)  
20. Quick Start Guide | Spec Kit Documentation \- GitHub Pages, accessed May 4, 2026, [https://github.github.com/spec-kit/quickstart.html](https://github.github.com/spec-kit/quickstart.html)  
21. Spec-Driven Development (GitHub Spec-Kit) | by Madhuk Dilhan | Mar, 2026 | Medium, accessed May 4, 2026, [https://medium.com/@dilsh7/spec-driven-development-github-spec-kit-dd5227b7abe3](https://medium.com/@dilsh7/spec-driven-development-github-spec-kit-dd5227b7abe3)  
22. GitHub Spec-Kit: From Vibe Coding to Spec-Driven Development \- DEV Community, accessed May 4, 2026, [https://dev.to/petersaktor/github-spec-kit-from-vibe-coding-to-spec-driven-development-1pgd](https://dev.to/petersaktor/github-spec-kit-from-vibe-coding-to-spec-driven-development-1pgd)  
23. spec-kit/templates/commands/plan.md at main \- GitHub, accessed May 4, 2026, [https://github.com/github/spec-kit/blob/main/templates/commands/plan.md?plain=1](https://github.com/github/spec-kit/blob/main/templates/commands/plan.md?plain=1)  
24. \[Feature\]: Add /speckit.verify Command for Implementation Validation · Issue \#1745 \- GitHub, accessed May 4, 2026, [https://github.com/github/spec-kit/issues/1745](https://github.com/github/spec-kit/issues/1745)  
25. I forked GitHub's Spec Kit to make Spec-Driven Development less painful (and added a few quality-of-life commands) : r/GithubCopilot \- Reddit, accessed May 4, 2026, [https://www.reddit.com/r/GithubCopilot/comments/1qr1s8o/i\_forked\_githubs\_spec\_kit\_to\_make\_specdriven/](https://www.reddit.com/r/GithubCopilot/comments/1qr1s8o/i_forked_githubs_spec_kit_to_make_specdriven/)  
26. Task-Specific Instruction Templates (Using in Multi-Repository Project) (Claude) · github spec-kit · Discussion \#1123, accessed May 4, 2026, [https://github.com/github/spec-kit/discussions/1123](https://github.com/github/spec-kit/discussions/1123)  
27. spec-kit/templates/commands/checklist.md at main \- GitHub, accessed May 4, 2026, [https://github.com/github/spec-kit/blob/main/templates/commands/checklist.md](https://github.com/github/spec-kit/blob/main/templates/commands/checklist.md)  
28. Creating Infrastructure with GitHub Spec Kit (Gemini) | Mamezou Developer Portal, accessed May 4, 2026, [https://developer.mamezou-tech.com/en/blogs/2025/12/16/github-spec-kit-iac-entry/](https://developer.mamezou-tech.com/en/blogs/2025/12/16/github-spec-kit-iac-entry/)

[image1]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAN0AAAAYCAYAAAB+4fgdAAAJxElEQVR4Xu2aeext1xTHv2KImmcV0yNUlAShihh+ktbwRwX1B6FJhRJSY2OollyRpua5qWiLkkarxiCUhl8RY6MIIYakT5oKUhIJMcSwPm/db886+55z7323v9/7NXG+yco79+x99l7zWnv/njRhwoQJEyZMmDBhwv8VbhF0p6AbtgN7jBsH3Tnopu3AhB3BpN8VuHnQK4KOaAeuAx4f9I+g/wZdqtzj+oA7BH1fyddfgh7UH94xHB50yvzfnQYyXBb0b6Uc0D+Drpq/gxg/0h8U3CDoqXPieadxs6ALlTz9J+iY/vABv/idOr6hPyj5h+/vBR2v3UnSuy37QeGVSuFf2A5cR9xN6QhntAN7DBR+QdAPgm7bjO0UztWw0+0knqy0W6vfWwV9MejPQQ9pxkgyJBvGd7MKwRO2xweGgH7+FfTo8o5Ae4Ey+F6tzQKDruprQSe0Azp0sq8FMueWsiXYSaBQqt1T2oE9BoFGwH1Ymxl2Hdwz6FHavfXB65RBR/C1eI1y7L3Ne2y8pbT5bgGHxrHHnPuWQd8M+o2yBa24S9D+kbF1QJKjag4lu0Mh+54Dw18TdP92YI/x0KC/aucr+6GEHZtW7d7NGKDSDFXBQwH4ga+xvfEH/OKTQTdqxo4K+lvQz7RZcJCIxnSyo6As40iPVb9akWXJKs6291GWWP/2d1Sk2kMzzry6HlnnuKCHlXctWAOFMo/5KHVbeZlSwfr7lL11y/OmsqyC+efc+hxl0LFPC89r9x/iy3qiqhmMMWcZbwTMlnKf2/eHDoA10DP6uXszZtw16EoNn5dvHfRdZZfxyPKetaiKtJ8tzLflG/MNYxmPy6oNoPMZO87MlGOch1sg1xOUNqy6hT/aSuzw1aCvB90r6DZlzjLZwTKfXACD71ZG+DeC3lHGEI6+Hgcga5A9nAX83euVrVb9Dmd4m3K984LeEHR20DODvh30qaDDrp2dINh+FHSmsi/nGcW37Q0K+07QOUHPUO7zQ6XCNpVlGXBI2sjPBz1byfuftJhJ4QtH/bhSztOCLlbKCV/w8qr5HPPlM4IdH6e4IOi1yoB43nyewTqsgW7Q0XODLg96RDP+q6CXKvnAgY6dj1fg0JwZz2je4zychxjDce2cTw86P+isoB+rH+zo/jNKnrDXZUr7wMsl6tthHR7haZlt2KM9z7Eu+rpGuX51ep6RCd1jw3cqfeaXyiRJQL1LKQNyo9MPKuVB/mWyg2U+OYitoNOVBqdPxuhWNMLZuWyMq5XKQEl8R+RvB12kzBg42XuUwsAoh1pukwxaxv3K3tuAORRwqrq9T1RmrHqeIzNyU1UPyVQv+H6/NpdlDBgL5RPArAnuq+SBQPTaBM8f1ef/jsr2DT1YV5wFMTx6AejqI+qqOZkbp3AVmuW0A4AXEtfP1Rlzpi7j02ahA5x533wcnKy86GrhM9tXlDKarlA6HdnaslAFPqR0Nr5Db+YBGT6g7ByAW++ZusC2rtbhcdV5Dj1tKxMyCZxndIIs6KcNCNu67ukz+bb6XdRQhV0mO1jlk37Xw0nKKkMbQS9M5gFmrDouN0lfUjrui5TO1n5H1uDPB3Z8skfNOjh/PeRiCKrDVcqSbiAgWcvnOSub6/qqWL+HMN4msoyB73EarwPsVG5tcDqqYOUf2ciKZFz2G9MxIFu/T6kHugaSEePMq60d2ZYEVr89WrkHVZLAZnw2H0PnT1RWmjbj2rGp/I9R7mmqLZWBYz1fXduJveAXEGzY26AFoy1FLviiWqBrsA6Pm5zn0DEJj7XZo6ImAQP74INtFzV0nlsm+zo+2R6Nepip7zgWzs7ld29XP3pnWgwYMPS9Ga8KG1Ii//J7Wx3Tx2i4HXKruK1u7kybyVIxdtFAJcKIGBOQeGgRyZC/Vcr31vl4u/ZMi7oimCpfyI5hWcfVdYyXinPV/c0Kh7pI2W4NnUFcSUmKZOV1MZQ0WmCfK5V7tFiHR+zcVpsKn+fa6u3gYo+KoVaUZxJD7aJWVdgh2Q/GJxfgyKyOjzOwyVHz34ANn1V+e/GhMsr3rbBDjB+nxUOxnaJmIiofArbGYH32mc1/bypLC7L+fvWNgIy0SsjsCmnFw98yuNq2GXqm/u2sE8TJ5Z15uVSLlx7ADsMc5q6CeW4z/Sown1bOXUqLId0b6/KIAy9LLkNBBEiG+FENAPNT7QUI2NpFAaoxCbENIGNI9nV9chA2KuXVYMGqIJRIZahZ+knqstL91N+kbSPBTF2mpw1AUQ462hLDTBMsBCrtC4qqFQbgtFyccJ56wPzdprJwHt2nLsC8Ts2ctU3lmcP3ljKgkaMF/7vCN3derwYn+8NHdVCCzQ6xpWzP3A6d3027FrRoN1HytK3FzMr+8FGBbtB5zfSrAA84HXZFR1wWcN7BWS9U2tMJo8p4kvLGEFut4rFWG9rcN6sfLD4rtX4F4AuZ6t4Oupqs0DVJgXVup+xK7qH0YdpT+yFt90vmz2Oyr+uTg3DFcpRjyE+on3Fg4lT1KxoHaJyQfhYG3E9bOTXjWQEoHgWcrXS6ByoNZQegpUJJFuY0pUJ45taQQDcwJjwSnMamstDmYDRaO3g+LOjL6i4BIA7LNizJ4Ex1LXObIamqrOVe34HjZABfb1H/f3zgeJco9cYzDoHh4Ifgb8/Hhwd9WpmkqNxXq18hkAEeT2jeIVeb6VcBvf9dudfRQW9U6gS7oxP0d+L82QmIc9rH1OlgFY/WEbrEL85SPyHxjnNoW0l5xsY16Ow3dGHb6gL9eGVwkcDwP3yYQKLTso9gU/wT/sGY7Ov65CiYhCEuVv6tgij/lvIqFAa52fIZwyBQqFyfDXq5OieGWd5jCIOxWdCvlUbn7xl+T3bnKvY85d5PC/qpuutmHI15L1auCz+fU94qHqlFbCILjoJi6y3Ug4N+EvRRJc8vUzr/5UqZbRTmcY3PfqxNEFIFayto/n+vbj3roOIUpY5YvxqOioIMJDP2INgIQsvvIL5iPs55CT4eNx/H8dEFnQnOCfFMEmwr4RDYHxt9QRlI1h+OyHvWIUG9SZn0sCU2qoG9ikd0hL2Rn30ePn9Pktyvjm+Ic2Gt1A4mgo8APkcZ0PDtAoBOCfDTtbjHEUG/UOqU99jUGJP9YHxyFCiFbOOswKIYC7IjtmBue+PFXNovt1YVzG3bC8A7Sra/gReqVrsGWYlWbWiNik1kGYLXcdvpdfzbgE/4rzIMwfy331eM6ch7L/ue79bRzyYYswl7Vb22v1ss49EyDo2tAnYieR6r/t+BbZu65pCOkY95tZswxmQH6/rkhAkTJkyYMGHChAkTJkyYMGHChAkTJlyP8T/3E4vQUsmgggAAAABJRU5ErkJggg==>

[image2]: <data:image/png;base64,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>

[image3]: <data:image/png;base64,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>

[image4]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAYCAYAAADDLGwtAAAA5klEQVR4XmNgGNSAB4jF0AWRgSMQ/wTi/0C8B00OA8gA8RMgbkWXQAc2DBBT/dAl0EE5EL8FYk10CWaooC8QiwPxGiA+wADxEByAFFwA4nYgToOyfwHxJGRF8kB8C4grgZgRKpbAAPEx3H0sQLycAeI7RZggAxb3gRggAZB7QJpAAERjuA/kcJAV6TABIJAG4gcMaO6DKfREEgOF328gDgJiSyAuBAnqMECshjmanwESZV+B2BiIq4HYBSQB8mUOEF8E4rlAvBuIA4H4ChDvBOJeIGYFKYQBWCoBBToIgCRFkPgjEAAAHLgn/hbkvHMAAAAASUVORK5CYII=>

[image5]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABEAAAAXCAYAAADtNKTnAAAA+ElEQVR4Xu3SP0tCYRTH8SMUJCUugkFNDULgIpIuOgjO0bvo/ThKi1tDi2Dg0BD1GsJVRRAEdTJIKfs+99xreri3254/+MDl/u4fnvM8IvvEpYYx1ltmmPjXS3SQC174LXdYoWLun6ONOUqm20kKr3hDxnQuWfTQRdJ0m1xiigccmC5IS/QZ92xorkXXf2uLrbiPvOPKFkEaEj6PIMd4wgJF03k5wbNEz8PlDH3RXbzYrTR/mUcdX3jEkem8xC2lILq9TRyazkvc1p7iRXQeadNtkhf9i12K++ON6BzuJeIDVQzk55h/YoSh6HH/ED3qZST8d/b5X/kGTpo1fO7baeEAAAAASUVORK5CYII=>

[image6]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAYCAYAAADDLGwtAAAAyklEQVR4XmNgGAW0BPxA7AbEdkDMiiYHBiDBUiA+DMTRQDwJiHczQDTCASMQlwHxASQJSSB+CMQ5UD4YGAPxOyD2QBKDKVyIJMbQCsQPgFgaScwGiH8D8RyYAA8DxMo1QMwCEwSCdCD+D8QRMAFNIH4LxOUwASDgBOIdQHwKiIVhgn4MEJ3ICsOB+CUQmyGJgYPhGQPE6tVAvAWIjwOxFrIiZPeBwhFkjQCyAhjA5j6sAOS+nwyQoMALQCZdZEDyGS4AijpmdEHaAwAIfCCyuF6yGgAAAABJRU5ErkJggg==>

[image7]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACIAAAAYCAYAAACfpi8JAAACLklEQVR4Xu2VT4hOURjGHxmFkT8xZsQkFsSGMmOlWU3TWLCwUppJKcpSSUgpKZGUMkqy0TRNlIVmp5CNUtMs2FHSxEJSFmpmGjy/ec9tznf77tjdmpqnfn33nnPuPe953+f9rrSkRaI1ZrNZXp6oS3vNR/PXfDCbGqfr1QbzzgybZaW5WrXH/DBnyhN164SZMYfKE3Xrrhb2R7s5YnrMimx8izlsNipKuiutW5ut4Zo1nem+1fSZAyo1RuGPp6Yln1C8+K0ZMcfNZfPErDLbzCNz23wyQ+a6uWXemHVp3T1zyXw1NxT7UAF+Hyg7WJU/9pnv5qLmDdxmxhQZYn2/4rR0HOvIEEEV2e1VBF/s8VARHOo2P9OaOTXzB4ufm0mzI42xOac7r8jcFcXGnPab2ak43YDpSs+cNAfNUTOrbFPFfux7rhho5g+y8ctMmy+K8txU1DVv75WKDAHXVaJkn83WbIyMkslj3FT5g8j/mAvZWDPhE7JGVqqEOV+ocQ9+uadclK3BH7sV9UTU77eiA8parXm3EzBZy1NeFiWjdPmhKDcHuK8UHEabUtTrrKIzEI6nHKQ0FwHSQbQryv1RJfxBCa6me0p7zbw329PY3Edu3Lw0jxUBFNpvJhTtSpsR2B1FqhFZGTXP9H9/0B08z7teK8rSkS9COJ2A8j+qQmzGXNVXmS/2QkEw/0phZjqRTDJWu5r5o3Zx8tMKfwya9Y3T9emUwlsFRSMsafHoH3XqaPPXweGvAAAAAElFTkSuQmCC>

[image8]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAmwAAAAiCAYAAADiWIUQAAAFiUlEQVR4Xu3cW6htUxzH8b9QhFxzCcmlJES5S3nxQCKhEOVBOeE8uFNejgcPrg9OSS6JQi4PPCCl7FKIJ0JyySWRBymhKDG+xhztsf977b3mPutstu37qX97zrHWXGuOsXatX2PMuSIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSf9RO+eGNWT7UrvmxnVih9ywhmxbapvcKEmSpvup1J+xdb/oDyh1ZG6c4KRSD5Q6Oz+wQhfnhhH2LHViblwlhJT7o/aV0LJaXs8Ny9iSMVupw0s9VGrHru2JUhd0+5IkaYQzSv2eG2dwVKmPc+MEx5U6bdg+pNSZ3WNjHVHq1FKP5wcmIJC+NPxt3uy2V9P33fZXsXxf9ym1U26cgL5QDeNOTXNejB+zWXxa6tJh+91SG4ft7Uo9PWxLkqSR7ij1XW6cwS2xMEgshffdb9jepdRj3WMrwWuMCR/M+n2T2jgHAsRqI6Q1b8TyfaU/Y5aT6Qvn3zDuY2dJx47ZLH6JGsrxZKm5+Yf+DnK7d/uSJGkKwlr/xX96qc1Rl/DuK3VOqbtLvVDqqlKvDc/jsRejho9rSn0ytBNOOKY5vtStUZfHwPIrgWQu5gMb+32oyZgV4v1YxmT2iWXcZkz4uLzUF6V+i9qvhkBxQrc/q+dKfR21r4+UOisW920u7WdjAhvLjPSFIHRo1GPyaz5c6r2oY8ZnttIxG4vXYTbtiqj9pd/oAxvPYb/h/c/v9iVJ0hQENpYk8UGpt6Nec/Vs1GuNbot6gf7zpfaNGs72jjpDMhd1VodZKh5nOY/A0r6oDyx1XdQlsHaRP0GC530e4wIbge+SqOfVZsOemX94dPjIM1Lg2LZsNyv6ys0MnCd95VyPidrXaYFtt6jnQnHMYd3+pPDGbGHfF8abcW8YM86Bcec8+KzGjhmfZ3vvXPxf9Hht/hd+LXXK0HZ91FC9XGCjT/mzkCRJS8jXdTH79XPUGRlCQ8O1Yhu6fRDy2lLqXqU+jLq02Qe2pl+KZHZopTNsIBQ0D3bby4WPHtfpcb1ej2MJGFvLwaU2DduMBeOS+zaX9kEoZlwoZs2YtWz7zFxl9KPvSw5sIEC1GwsIeGPHjFmy9t65CJYZoa2FVLTzmhbY2kycJEmaon3xswyK/ksW7eJ3lhEJHz1mSL4ctjeV+nHY/jbql36vDyhtJoZrrgiC4LXbUiWzVFQ2N/wlIBCMmknhg0DQzwYRSAmh9Oeurp3Qmc8VB5W6cJnaY/6pC9CnFkJv7tp/6LYJtv2ybMbxk2bVeoRs+sI4EcboB+PeY0za69wT08dsS/H/0pbA22eLP2I+vOUbJJjx25pBWZKkdY3A9Gqpe4d9wstnpR4tdUPUQEB46WfIGmbXuPuPL/6LYj4gMTuUAwl3Y/K8p1I715VxfdlHMX/8tVHDVQ4tXCfFsl47VxAICAZtZvDoqMe9XOqm7nm8Nv3i+D4Mshya32cWhKe3ova1/503rte6Mmpfr47FS4u9MYHt9qh94S94vXwjw7GlXonFfeazbGP2ftQxmwWvzWvyP8NSbMM2ny8B987heQ13B+/f7UuSpCm4Bqn/bTC+WLlQvSEMTLqjr82gcHyPZbh3UhuvwWvmoEIbszP9+2FzLP5pC85x0pLcUjamfY7Nx6/Gz0vQl9wf0M/+ZoyljAlsyH1h3PPnxGeTn7caOF+u1cv4DLlhJNsU/8zduZIk/a9xZyIzSfyd5NxY+GOpK8GX/5gf3V0OF+5Pe3/CY79suR5wl+pad1ksvJ5OkiT9i27MDWsIy3Hr8S5FZkdPzo1rCDdisGwsSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSZIkSVpdfwFq/tj1zs9YSQAAAABJRU5ErkJggg==>

[image9]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAD8AAAAYCAYAAABN9iVRAAADPklEQVR4Xu2XWahNURjHP6HInClFhqQkUYYSkaIoD0Io8iJEeTCEPOgKL+SFzEmUSDyJiIdryJAXylB4USIkJRQy/H99++uss9vn3Hs9nbT/9evevdbaa61vWnsds1KlSjWQeoreol3S1l70E12Ttv9K08Vn8UdcEp2y9j3iV9a+SnQXF7PngP6d2fjQ0qwvuGPu1IbVMPFWbM21LxHfxISkrb94Jn6KKUl7iMzZLw6aO6zhNUP8yP6m2ieeiD659l3mUW3KtaP55sZ3zHc0qjCGyJMBoV7igTgvOiTtaJL4bt7PuBDOOyd6JG01RYoMEXPFVCv2VjpmnPkhhEip2WJQ9szfOWJA9pyKeceLBWKEVR9q1Di1ntY7Gik+mtd7Xhh3z6pTf6K4LQbHoHpiQwfEGfNNbRMXROdkDBu9K45lY0inU+aLHxHbxWvz9DwkNounYigvmxu5SLwU68VicSUbG46Oeif6qaj3WnWNmsxTn7UxGOfhsFZplvlJSNqQVjghrS8i9V5sMjcCgzCUMQvNIzLG/KQ+YT7PdfNosQne2SA+mEclxOH1yXx91NZ6D5GFX8UbccOq12hRRIm6WWn+KRidgfiuNpunVtQPGbFRTBarzQ2fZ5XoYCxpj1H8H5vbkT2Hop31UVvrPRR7/G2eXW3STKt8R+Ga6Jv1EQUmzadiXvWiQ19R2sbcGP8v9R4KB9Vav0UNN0/rx+YOoC4RG+OZA62Wuolb4rRVRxZFVIo2hkPJOE7sf613FA4qWr+mSF8OtufmV0cUXgxP4wRSkxTNq4v5YvWiwxjqv9mqr6ash6O5qbGPtN6nieXZuDSjtohRWXsqHESAitavKW5IL8wPqTjZx4qH5pmAMPqd+dUzhMHLxGHz99J6LxLZw02M9RCnO/WP8fE5wslEnnV3m2dDOI56H2i+z/x3m73Qnr/9tSheXGce6aPipLhv7vl0zBrz053+4+KmWGsVhzWJR1b73syGz5qPYR3WI6LplZPseSWuir1W+fytMHfKZXMnh3AMc36xyllF5tBGX6vFAcOFhF9TtRRjMDBfV/S15tcW8xP9ogsUYh7KIS5PId6rt7dSpUqVKlWqQH8Bu0q2qPBG2TcAAAAASUVORK5CYII=>