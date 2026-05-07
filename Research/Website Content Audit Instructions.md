# **Comprehensive Source Content Audit and Reconstruction Manifest for mont-fort.com**

## **1\. Architectural Blueprint and Technical Infrastructure**

The digital property hosted at mont-fort.com represents a complex, real-time 3D web application utilizing a decoupled headless architecture.1 Reconstructing this property requires precise orchestration of static site generation, client-side WebGL rendering, and dynamic headless content ingestion. The application deviates from traditional flat Document Object Model (DOM) structures by treating the browser as a hybrid rendering environment, layering a static semantic shell over a dynamic 3D graphical processing unit (GPU) context.3

### **1.1. Core Technology Stack Parameters**

To achieve a 1:1 functional reconstruction, the development environment must be initialized with the following framework constraints and library dependencies. This metadata is critical for establishing the build pipeline prior to data ingestion.

| Technology Parameter | Specification | Functional Role | Source Justification |
| :---- | :---- | :---- | :---- |
| **Primary Framework** | Astro | Static Site Generation (SSG), routing, and DOM layout management. Facilitates partial hydration of interactive components. | 2 |
| **Alternate / Forked Framework** | Next.js 14 (App Router) | Used as a baseline for parallel structural projects (e.g., KiliQuest360) deriving from the Mont-Fort codebase. Configured for static export (output: 'export'). | 4 |
| **3D Rendering Engine** | Three.js (Version r155) | Low-level WebGL API abstraction. Handles matrix mathematics, scene graphs, geometries, materials, and lighting calculations. | 1 |
| **WebGL Framework Abstraction** | React Three Fiber (R3F) | React-based reconciler for Three.js. Manages the 3D scene graph declaratively within the component lifecycle. | 1 |
| **3D Helper Library** | Drei | Provides pre-configured, optimized components for R3F, including camera controls (OrbitControls), environment maps, and loading managers. | 4 |
| **Animation Engine** | GreenSock Animation Platform (GSAP) | Handles high-performance DOM property manipulation and interpolation. Specifically relies on the ScrollTrigger plugin for "scrollytelling". | 1 |
| **Content Management** | Storyblok CMS | Headless data repository. Delivers structured JSON payloads containing textual nodes, metadata, and asset URIs to the Astro build pipeline. | 2 |
| **CSS Preprocessor / Framework** | Tailwind CSS 3.4 | Utility-first styling framework. Configured with a specific minimalist color palette and dark-mode defaults. | 4 |

### **1.2. DOM and WebGL Synchronization Mechanisms**

The defining architectural feature of the property is the synchronization between standard HTML/CSS DOM scrolling and WebGL camera matrices.1 Ingestion of this architecture requires separating the visual layer into two distinct rendering contexts:

1. **The HTML DOM Layer:** This layer contains all textual nodes, navigation interfaces, logos, and static imagery. It is positioned absolutely over the WebGL context with a higher z-index. Backgrounds of standard block-level elements must be set to transparent or utilize RGBA values with low alpha channels to permit the 3D scene to remain visible underneath the text.3  
2. **The WebGL Canvas Layer:** The \<canvas\> element injected by React Three Fiber must be positioned using fixed CSS positioning (top: 0, left: 0, width: 100vw, height: 100vh). This ensures the 3D scene remains locked in the viewport while the invisible or semi-transparent DOM layers scroll over it.1

The integration logic relies on GSAP's ScrollTrigger. The scroll event listener captures the window.scrollY float value, normalizes it, and maps it to a mathematical spline curve representing the predefined camera path through the 3D scene. This requires careful mathematical mapping, as the browser's 2D pixel-based scroll coordinates must be translated into the 3D Cartesian coordinates ![][image1] of the Three.js camera object.1

## **2\. 3D Geometries, Materials, and WebGL Scene Manifest**

The central visual asset of the platform is a high-fidelity topographical model of a mountain, complete with atmospheric volumetric rendering.1 Complete reconstruction mandates the procurement, processing, and programmatic instantiation of the following specific graphical assets.

### **2.1. Structural Geometries**

The primary 3D mesh represents a mountainous terrain with glaciers and a snow cap.4 To optimize ingestion and rendering speed across diverse network conditions, the mesh geometry utilizes algorithmic compression.

| Asset Identifier | Asset Type | Ingestion Metadata and Specifications | Reconstruction Instructions |
| :---- | :---- | :---- | :---- |
| mountain.glb | 3D Mesh / BufferGeometry | Format: GLB (GL Transmission Format Binary). Compression: DRACO-compressed. Payload Size Target: ![][image2] MB.4 | Must be parsed using GLTFLoader combined with DRACOLoader. The bundler must be configured to serve the Draco WebAssembly (WASM) decoding libraries from a static /public/draco/ directory to facilitate client-side decompression prior to GPU upload.4 |
| transition\_mesh.obj | 3D Mesh / BufferGeometry | Format: OBJ or native Three.js BufferGeometry generation. Associated with specific DOM transitions.7 | Utilized to bridge structural routing changes. May require vertex morph target arrays to execute geometric transitions driven by GSAP interpolation scripts.7 |

### **2.2. Texture Maps and Physically Based Rendering (PBR)**

The realism of the primary mountain.glb geometry is achieved through strict adherence to PBR material workflows. The source specifies extreme resolution requirements for the primary texture assets.4

**High-Resolution Albedo and Surface Maps:**

* **Resolution Specification:** 8k (8192 x 8192 pixels).4  
* **Texture Types Required:** To achieve the required physical realism, the material requires an Albedo map (base color), a Normal map (surface perturbation vectors), and a Roughness/Metallic map (light scattering parameters).  
* **Ingestion Protocol:** Loading raw 8k PNG or JPEG files directly into the WebGL texture memory (gl.texImage2D) will trigger fatal Out-Of-Memory (OOM) errors on mobile devices and standard integrated GPUs. The ingestion pipeline must pre-process these textures into GPU-compressed formats (e.g., KTX2 with Basis Universal compression). This allows the texture data to remain compressed in VRAM, bypassing the CPU decoding overhead entirely. The Three.js KTX2Loader must be initialized alongside a worker pool for this operation.

### **2.3. Volumetric Shaders and Atmospheric Systems**

A critical, highly specific visual requirement identified in the technical audit is the presence of a "snow-fog" system anchored to the base of the mountain geometry.5

The audit explicitly confirms that this visual element cannot be achieved using the standard global THREE.Fog or THREE.FogExp2 implementations, as these apply uniformly across the scene depth.5 Instead, reconstruction requires the authoring of custom GLSL (OpenGL Shading Language) shaders to generate a volumetric point-particle system.5

**Particle System Metadata:**

* **Asset:** cloud\_sprite\_texture.5 A low-resolution, alpha-channel mask (e.g., PNG or optimized WebP) depicting soft cloud or smoke diffusion.  
* **Geometry:** A THREE.BufferGeometry must be instantiated, populating thousands of vertices. The Cartesian mapping of these vertices must be constrained to the lower bounding box coordinates (minimum Y-axis values) of the mountain.glb mesh to ensure the fog remains "stuck in bottom of the mountains".5

**Custom Shader Implementation (THREE.ShaderMaterial):**

To accurately recreate the specific volumetric depth, the custom shaders must calculate soft intersections. Hard clipping of the 2D particle sprites against the 3D mountain mesh destroys the volumetric illusion.

* **Vertex Shader (vertex.glsl):** Must calculate standard projection matrices but also implement distance attenuation for gl\_PointSize, ensuring particles scale correctly as the camera orbits. Furthermore, a low-frequency time uniform (uTime) should be applied to the vertex positions using sine functions to simulate gentle atmospheric drift.  
* **Fragment Shader (fragment.glsl):** Must sample the cloud\_sprite\_texture. To achieve the required soft-particle depth blending, the shader must be supplied with a uniform containing the scene's primary depth texture (uDepthTexture). The fragment alpha is dynamically adjusted based on the proximity of the particle's depth to the solid geometry's depth behind it, preventing harsh rendering artifacts.5

The depth calculation requires evaluating the hardware depth buffer:

![][image3]  
![][image4]

### **2.4. Scene Configuration, Cameras, and Lighting**

The parameters dictating how the user views and interacts with the 3D assets are precisely defined.

**Camera Matrix Controls:** The core camera is a PerspectiveCamera. When the GSAP scroll-trigger mechanism is suspended or when the user engages in free exploration, specific mathematical boundaries must be enforced via the OrbitControls module 4:

* autoRotate: true (enables continuous background rotation when idle).  
* enableDamping: true (applies physics-based inertia to user drag events).  
* minDistance: ![][image5] km (prevents the camera near-clipping plane from intersecting the high-resolution mountain geometry).  
* maxDistance: ![][image6] km (prevents the camera from panning outside the optimal atmospheric rendering zone).

**Lighting Rig:**

The application relies on calculated shadows to render the topography of the mountain mesh. A DirectionalLight must be configured with a tightly calibrated orthographic shadow camera frustum. The resolution of the shadowMap should be set to at least ![][image7] to prevent jagged shadow artifacts across the large-scale 8k terrain. Furthermore, an Environment Map (HDRI) is required to calculate the ambient light scattering and reflections for the PBR materials.

## **3\. Two-Dimensional Media Assets, CSS Metadata, and DOM Routing**

While the WebGL canvas operates continuously in the background, the application requires precise 2D asset ingestion to construct the interface, mask transitions, and ensure accessibility.

### **3.1. Cascading Style Sheets (CSS) and Color Palette Definitions**

The user interface eschews complex gradients in favor of a strict, minimalist, two-tone aesthetic. This design decision specifically allows the complex 3D rendering to remain the focal point without causing visual fatigue.3 The CSS definitions (likely managed via Tailwind utility classes) must strictly adhere to the following hexadecimal values:

* **Primary Structural Color (Dark):** HEX \#29648e.3 This muted, deep blue is utilized for primary backgrounds, heavy structural elements, and primary typographic contrast when overlaying light areas.  
* **Primary Accent Color (Light):** HEX \#f4f6f8.3 This off-white, light greyish tone provides the primary readable text color in dark mode elements and acts as the contrasting structural background.

Metadata Note: While secondary palettes relating to specific portfolio iterations (e.g., \#000000, \#c2c2c2, \#10b981) appear in broader architectural testing logs, the core Montfort financial storytelling palette is strictly isolated to \#29648e and \#f4f6f8.3

### **3.2. Static Image Fallbacks and Accessibility Assets**

Operating a high-end WebGL site requires robust degradation strategies. For clients failing WebGL context creation or for user agents broadcasting a prefers-reduced-motion media query, the application entirely bypasses the Three.js initialization sequence.4

**Fallback Asset Ingestion:** The application requires pre-rendered, static visualizations of the 3D scene to serve as standard hero images.4

* **Resolution Parameter:** 4k (3840 x 2160 pixels).4  
* **Primary Format:** AVIF (for maximum compression ratio with modern browser support).4  
* **Secondary Format:** WebP.4  
* **Tertiary Format:** JPEG (Legacy fallback).4  
* **Implementation:** These assets must be loaded using the \<picture\> element with appropriate \<source\> type declarations to allow the browser to negotiate the optimal format.

### **3.3. Video Transition Assets**

The architecture heavily utilizes pre-rendered video files to facilitate smooth DOM routing transitions and to mask the computationally expensive compilation time of the WebGL shaders upon initial load.3

| Asset Identifier | Format / Codec | DOM Implementation Strategy | Contextual Trigger |
| :---- | :---- | :---- | :---- |
| video\_transition\_1 | WebM (Alpha) / MP4 | \<video playsinline muted autoplay\> | Attached to the primary navigation interface. Termed a dynamic "Menu Transition", this video plays sequentially when the user invokes the global routing menu, masking the DOM layout shifts.3 |
| video\_transition\_2 | WebM (Alpha) / MP4 | \<video playsinline muted autoplay\> | Integrated into the core route changing logic. This asset acts as a visual bridge during asynchronous fetching of new Astro pages or Storyblok JSON payloads.9 |
| video\_transition\_3 | WebM (Alpha) / MP4 | \<video playsinline muted autoplay\> | Associated with specific component reveals or secondary routing layers.9 |

### **3.4. Corporate Logos and Affiliated Entity Iconography**

The application displays a specific matrix of organizational logos, primarily clustered within the Corporate Social Responsibility (CSR) and operational partner sections. These graphical assets must be sourced (preferably as scalable vector graphics, SVG, or high-resolution PNGs with transparent backgrounds) and ingested into the project's static /public directory.

**Required Logo Assets:**

1. Mercy Ships Logo 10  
2. Mercy Corps Logo 10  
3. Kenya Red Cross Logo 10  
4. Emirates Red Crescent Logo 10  
5. The Doyenne Initiative Logo 10  
6. Alsama Logo 10  
7. Hope for Cancer Kids Logo 10  
8. Corporate Master Brand Logo: Montfort (Derived from structural requirements) 12

## **4\. Textual Nodes and Headless CMS Data Schemas**

The narrative and informational content of the application is wholly decoupled from the codebase, residing in a headless repository managed by Storyblok.2 To recreate the page from scratch, a developer must rebuild the JSON data schemas and populate them with the exact text strings identified in the source audit.

### **4.1. Global Identity and Core Value Schemas**

The root routing path (/ and /who-we-are) pulls high-level corporate definition nodes.11 The following exact text strings must be ingested into the CMS for mapping to the frontend Astro components.

**Identity Definition Node:** "Montfort is a global commodity trading and asset investment company. We trade, refine, store, and transport energy and commodities. We also invest in related assets and provide innovative services with integrity".11

**Core Values and Operational Methodology Node:** "We are driven by the core values of innovation, connectivity, and commitment. Our innovative approach keeps us at the forefront of industry advancements, tapping into global and emerging markets to deliver greater value while prioritizing sustainable practices. Connectivity enables us to seamlessly link resources and markets worldwide, allowing us to foster strong relationships. Our interlinked business divisions enhance this connectivity, offering complementary services that create a cohesive and efficient operation. Our commitment to ethical conduct and compliance with laws and regulations, as well as our commitment to continuous improvement and responsible growth, underpins everything we do, driving us to make strategic investments that bring significant value to our partners and to the communities in which we operate. Through these principles, we are driven to power a brighter future".13

**Personnel and Team Descriptor Node:** "Managed and operated by a diverse team of highly skilled experts with decades of experience, our people come from 38 countries across six continents. We bring an agile and innovative approach to energy and commodity trading, supply chain, logistics, and services. With a globally integrated team across several geographies, we deliver energy to people around the world. We take pride in our diverse mix of products, assets, and services across the Midstream and Downstream sectors. We are focused on the expectations and needs of the communities in which we operate and strive to ensure that those communities benefit from our involvement".13

### **4.2. Executive Personnel Biographies**

The CMS schema contains arrays for leadership profiles. The primary required entry is for the Chief Executive Officer.13

| JSON Key | Target String / Value Data | Source |
| :---- | :---- | :---- |
| personnel\_name | Rashad Kussad | 13 |
| personnel\_title | Chief Executive Officer, Board of Directors Chair | 13 |
| personnel\_bio\_segment\_1 | Rashad started his commodity trading career in the oil and gas industry in Houston, Texas, at Total Gas & Power (now Total Energies) in 2004\. | 13 |
| personnel\_bio\_segment\_2 | In 2009, Rashad joined Shell Trading in Dubai. | 13 |
| personnel\_bio\_segment\_3 | He remained in Shell until 2013, when he was recruited by... *(The audit log truncates here; full textual retrieval requires accessing the live CMS endpoint)* | 13 |

### **4.3. Corporate Social Responsibility (CSR) Data Matrices**

A prominent front-end component is a data-driven slider detailing specific CSR pillars.10 Reconstructing this requires linking specific text nodes to specific image and logo identifiers in the CMS payload.

**Schema Object 1: Empowering Women**

* **Header Node:** "Empowering Women".11  
* **Body Node:** "We are 'Creating Experts Through Education' in collaboration with The Doyenne Initiative, a non-profit organization that drives female experts to take on industry, education, and government leadership roles.".11  
* **Image Identifier Mapping:** image\_url16.10  
* **Logo Array Mapping:** The Doyenne Initiative Logo.11

**Schema Object 2: Supporting Education**

* **Header Node:** "Supporting Education".11  
* **Body Node:** "We aim to help children secure a future for themselves through the support of education. We provide opportunities for success by building schools, funding scholarship programs and renewable energy projects, and supplying drinking water for schools.".11  
* **Image Identifier Mapping:** image\_url18.10  
* **Logo Array Mapping:** Alsama Logo, Hope for Cancer Kids Logo.11

**Schema Object 3: Alleviating Poverty**

* **Header Node:** "Alleviating Poverty".11  
* **Body Node:** "With the help of local NGOs, we support the communities where we invest. Montfort has successfully financed clean water projects, initiatives for orphaned children, earthquake relief, food distribution, and medical support for those in need.".11  
* **Image Identifier Mapping:** image\_url11.10  
* **Logo Array Mapping:** Mercy Ships Logo, Mercy Corps Logo, Kenya Red Cross Logo, Emirates Red Crescent Logo.11

### **4.4. ESG and Compliance Framework Text Nodes**

The application outlines strict Environmental, Social, and Governance compliance structures.12 The CMS schema for the /esg route must include fields for the following required textual domains:

* Clean energy initiatives.12  
* Climate change protocols.12  
* Carbon emissions tracking data.12  
* Human rights frameworks.12  
* Labor practice standards.12  
* Health and safety protocols.12

Furthermore, two specific operational compliance platforms must be detailed in the text nodes:

1. **Digitized Onboarding Platform:** The text must state the utilization of an "internally developed, digitized platform" combined with a "stringent and digitized onboarding process" supported by global compliance platforms to analyze corporate structures and Ultimate Beneficial Owners (UBO) prior to onboarding trade counterparties and vessels.10  
2. **Centralized Policy Hub:** A node must describe the existence of a hub designed to support the overarching Corporate Governance Framework.10

### **4.5. DOM Routing Path Manifest**

To assemble the Astro page structure effectively, the router must be configured with specific static paths to map the CMS data payloads correctly. The required page hierarchy is as follows:

* **Primary Navigation Routes:**  
  * / (Home) 11  
  * /who-we-are 11  
  * /what-we-do 11  
  * /global-connectivity 10  
  * /sustainability 11  
  * /contact 11  
* **Division Specific Routes:**  
  * /montfort-group 11  
  * /montfort-trading 11  
  * /montfort-capital 11  
  * /montfort-maritime 11  
  * /fort-energy 11  
* **Governance and Legal Routes:**  
  * /esg 11  
  * /privacy-policy 11  
  * /terms-of-use 11

## **5\. Operational Business Data and Physical Asset Manifest**

The digital platform dynamically lists real-world physical and geographic assets. This data must be structured logically for database insertion or markdown generation.

### **5.1. Business Division Definitions**

The structural hierarchy relies on classifying operations into four interlinked divisions.10 These form the core categories for operations logic:

1. **Montfort Trading:** The text schema specifies the focus is "operating efficiently and leading with innovation".10  
2. **Montfort Capital:** The text schema specifies the focus is "identifying and seizing opportunities to maximize value".10  
3. **Montfort Maritime:** The text schema specifies the focus is "powering progress and delivering energy through maritime logistics".10  
4. **Fort Energy:** The text schema specifies the focus is "advancing innovation in energy investments and sustainable energy solutions".10

### **5.2. Maritime Fleet Asset List**

The /montfort-maritime route dynamically renders data regarding active physical shipping assets.14 A complete reconstruction requires importing the specific fleet manifest into the database.

| Asset Designation (Vessel Name) | Asset Class and Specifications | Acquisition Data / Origin | Source |
| :---- | :---- | :---- | :---- |
| **Maersk Maru** | Medium Range (MR) product tanker. Japanese-built. | Acquired from Maersk. Recently completed extensive drydocking and special survey work. | 14 |
| **Maersk Mississippi** | Medium Range (MR) product tanker. Japanese-built. | Acquired from Maersk. Positioned in a commercially attractive age segment. | 14 |
| **Tweed** | HMD MR class tanker. Build Year: 2019\. | Acquired via structured deal with Union Maritime. | 14 |
| **Witham** | HMD MR class tanker. Build Year: 2020\. | Acquired via structured deal with Union Maritime. | 14 |

**Accompanying Strategic Text Node for Maritime Assets:** "Montfort prides itself in disciplined, cycle aware ownership, and these Japanese MRs present an opportunity where near-term earnings potential and long-term asset value are well-aligned. Both vessels recently completed extensive drydocking and special survey work and are currently positioned in a commercially attractive age segment. Earlier this year, Montfort structured a deal with Union Maritime for two modern HMD MRs... reflecting a consistent approach to securing high-quality assets from selective sellers. With offices across Europe, Africa, and Asia, Montfort's shipping and trading activities continue to grow in scale, sophistication, and geographic reach.".14

### **5.3. Geographic Hubs and Office Infrastructure Mapping**

The "Global connectivity" module requires the rendering of over 15 operational nodes across emerging and mature markets.10 The rendering logic requires iterating over a list of strings, while the primary hubs require detailed contact object ingestion.

**Global Presence Array List:** The required array of strings for global points includes: \`\`.10

**Primary Hub Contact Data Objects:** These objects must be mapped into the footer or a dedicated contact section component.11

* **Geneva Hub (Headquarters):**  
  * Address Line 1: 3rd & 4th floor Rue du Mont-Blanc 14 11  
  * Address Line 2: 1201 Geneva, Switzerland 11  
  * Telephone Matrix: \+41 227415900 11  
  * Routing Email: gva.reception@mont-fort.com 11  
* **Dubai Hub:**  
  * Address Line 1: 1104 ICD Brookfield Place 11  
  * Address Line 2: Dubai International Financial Centre 11  
  * Address Line 3: Dubai, United Arab Emirates 11  
  * Telephone Matrix: \+971 45914032 11  
  * Routing Email: uae.reception@mont-fort.com 11  
* **Singapore Hub:**  
  * Address Line 1: 0804 Marina One East Tower 11  
  * Address Line 2: 7 Straits View 11  
  * Address Line 3: 018936, Singapore 11  
  * Telephone Matrix: \+65 3105 1583 11  
  * Routing Email: sing.reception@mont-fort.com 11

**Subsidiary Legal Entities:**

Data ingestion must also account for specific subsidiary registration objects utilized in specific geographical compliance zones, such as the Indian market.

* Entity Name: MONTFORT INDIA PRIVATE LIMITED 15  
* Corporate Nature: Subsidiary of Foreign Company 15  
* Paid up Capital: ₹ 1.0 L 15  
* Registration Email: registration@mont-fort.com 15

(Note for disambiguation: Operational data indicates Montfort Group trades physical commodities, downstream oil, and asset investments.5 Secondary corporate structures bearing the name 'Montfort', such as 'Montfort Communications'—a PR firm acquiring Blackstock Consulting—represent separate legal entities and do not share this specific digital property's asset pool.16)

## **6\. Execution Protocols for 1:1 Page Reconstruction**

The final phase of the source content audit entails compiling the explicit sequence of operations required to utilize the aforementioned assets, schemas, and metadata to generate an exact copy of the digital property from scratch.

### **6.1. Headless Data Hydration and Component Mapping**

The reconstruction must commence with the data layer. Storyblok CMS must be provisioned with content types matching the structures outlined in Sections 4 and 5 of this manifest.

1. **Astro Configuration:** The astro.config.mjs file must be initialized with the @storyblok/astro integration. The API token must be securely referenced via environment variables (.env).  
2. **Dynamic Routing:** The Astro framework must generate pages dynamically by querying the Storyblok links API endpoint. The \[slug\].astro file must utilize the getStaticPaths() function to iterate over the /who-we-are, /contact, and /montfort-maritime routes identified in the text schema 11, pre-compiling them into static HTML at build time for optimal performance.  
3. **Component Payload:** As the JSON payload is fetched, the properties must be mapped to distinct Astro components (e.g., \<HeroSlider /\>, \<CSRCard /\>, \<FleetList /\>). The storyblokEditable attribute must be appended to the root elements to maintain live-editing functionality within the CMS.

### **6.2. WebGL Canvas Orchestration and Asset Preloading**

To prevent page layout shifts and ensure continuous interactivity, the 3D assets must be ingested via a rigid pipeline.4

1. **Canvas Isolation:** The \<Canvas\> element provided by React Three Fiber must be mounted independently of the scrolling DOM container. It requires a CSS definition of position: fixed and a negative z-index to act as the global background.  
2. **Asset Loading Manager:** A THREE.DefaultLoadingManager instance must track the ingestion of the mountain.glb file and the 8k texture matrices. The application must render the video\_transition\_1 WebM asset 3 or a standard DOM loader until the manager signals onLoad completion.  
3. **Draco Decoding:** The React implementation must invoke useGLTF('/models/mountain.glb'). To resolve the DRACO compression 4, the hook must configure the Draco decoder path pointing to the WebAssembly binaries hosted statically on the exact same origin domain to prevent Cross-Origin Resource Sharing (CORS) exceptions.  
4. **Shader Compilation:** The custom volumetric snow-fog shaders 5 must be compiled synchronously upon the loading of the cloud\_sprite\_texture. The \<points\> geometry must be instantiated within the \<Canvas\> hierarchy, positioning its minimum bounds relative to the loaded mountain mesh coordinates.

### **6.3. GSAP Scrollytelling Synchronization**

The crucial mechanism that binds the scrolling DOM layout (Section 4 text) to the WebGL rendering (Section 2 meshes) requires precision scripting.1

1. **Timeline Generation:** A global gsap.timeline() must be initialized, hooked to the primary window ScrollTrigger.1 The parameter scrub: true (or a defined numerical value for smoothing) must be passed to link the timeline progression mathematically to the user's scroll speed.  
2. **Matrix Mathematics:** Instead of directly animating the camera.position.z value, the developer must define an array of THREE.Vector3 points creating a path around the mountain geometry. A THREE.CatmullRomCurve3 function generates a smooth spline through these points.  
3. **Render Loop Hook:** Within the R3F useFrame hook, the exact scroll progress float (![][image8] to ![][image9]) must be retrieved. The camera's position is then calculated dynamically by calling curve.getPointAt(scrollProgress) and applying the resulting vector to the camera object before each GPU draw call.  
4. **Target Vectoring:** Concurrently, a secondary spline or a fixed THREE.Vector3 target on the mountain mesh must be established. The camera.lookAt() function must constantly orient the lens toward this target during the useFrame execution, ensuring the massive 8k textures and volumetric shaders remain centered regardless of the scroll-induced camera translation.

By rigidly adhering to these technical metadata classifications, structural schemas, and asset inventories extracted from the source material, a development team possesses the comprehensive factual roadmap required to ingest the data and construct a 1:1 functional replica of the mont-fort.com property.

#### **Works cited**

1. Frontend animations : r/webdev \- Reddit, accessed May 3, 2026, [https://www.reddit.com/r/webdev/comments/1rp81e3/frontend\_animations/](https://www.reddit.com/r/webdev/comments/1rp81e3/frontend_animations/)  
2. What's new in Astro \- March 2025, accessed May 3, 2026, [https://astro.build/blog/whats-new-march-2025/](https://astro.build/blog/whats-new-march-2025/)  
3. Top 25 Best-Website Designs of 2025: Digital Masterpieces \- Houseink Studio, accessed May 3, 2026, [https://houseinkstudio.com/top-25-website-designs-of-2025/](https://houseinkstudio.com/top-25-website-designs-of-2025/)  
4. KiliQuest360: 3D Mount Kilimanjaro Adventure Booking Hub | Built ..., accessed May 3, 2026, [https://blink.new/p/kiliquest360-adventure-booking-hub-l88hpq4s](https://blink.new/p/kiliquest360-adventure-booking-hub-l88hpq4s)  
5. How to recreate realistic snow-fog from example? \- Questions \- three.js forum, accessed May 3, 2026, [https://discourse.threejs.org/t/how-to-recreate-realistic-snow-fog-from-example/85951](https://discourse.threejs.org/t/how-to-recreate-realistic-snow-fog-from-example/85951)  
6. EXHIBITIONS \- Storyblok, accessed May 3, 2026, [https://a.storyblok.com/f/219744/x/6197cc198d/exhibitions-programme-aug-2013-jul-2014.pdf](https://a.storyblok.com/f/219744/x/6197cc198d/exhibitions-programme-aug-2013-jul-2014.pdf)  
7. Why These 5 Portfolios Beat 99% of Designers \- YouTube, accessed May 3, 2026, [https://www.youtube.com/watch?v=c0f85DJtRpU](https://www.youtube.com/watch?v=c0f85DJtRpU)  
8. 3D transition \- Awwwards, accessed May 3, 2026, [https://www.awwwards.com/inspiration/3d-transition-montfort](https://www.awwwards.com/inspiration/3d-transition-montfort)  
9. Montfort \- Awwwards SOTD, accessed May 3, 2026, [https://www.awwwards.com/sites/montfort](https://www.awwwards.com/sites/montfort)  
10. Montfort Group, accessed May 3, 2026, [https://mont-fort.com](https://mont-fort.com)  
11. Montfort Group, accessed May 3, 2026, [https://mont-fort.com/](https://mont-fort.com/)  
12. Montfort \- CSS Design Awards, accessed May 3, 2026, [https://www.cssdesignawards.com/sites/montfort/47521/](https://www.cssdesignawards.com/sites/montfort/47521/)  
13. Who we are \- Montfort Group, accessed May 3, 2026, [https://mont-fort.com/who-we-are/](https://mont-fort.com/who-we-are/)  
14. Montfort Maritime expands fleet with two Japanese-built tankers from Maersk, accessed May 3, 2026, [https://mont-fort.com/news/montfort-maritime-expands-fleet-with-two-japanese-built-tankers-from-maersk/](https://mont-fort.com/news/montfort-maritime-expands-fleet-with-two-japanese-built-tankers-from-maersk/)  
15. Montfort India Financials | Company Details \- Tofler, accessed May 3, 2026, [https://www.tofler.in/montfort-india-private-limited/company/U51909MH2022FTC384044](https://www.tofler.in/montfort-india-private-limited/company/U51909MH2022FTC384044)  
16. Montfort Communications Acquires Blackstock Consulting \- Acuity Law, accessed May 3, 2026, [https://acuitylaw.com/montfort-communications-acquires-blackstock-consulting/](https://acuitylaw.com/montfort-communications-acquires-blackstock-consulting/)

[image1]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAD8AAAAYCAYAAABN9iVRAAADgklEQVR4Xu2YW6hNWxjHvxPKrVwjoROJhJDIPYUil5NrSjyQvCC5RhQPHsi9RCcSkgc8yUlS9oOc0zmlPLh0pA6JPKkTinL5//rm3GvMscdc1rZf7G3/6t/aa4w5xxzfN77xn2Nts1ZaCekstY8bmyHtpC5xYzVGSWetkTf9oBD8UWlh3JGin3RbGhZ3NGN6SH9I4+KOkF/Ms7Qnam8JzJJumm/nJMOlx9lnS4MtfFdaFnfkbJeuW8swuhT7pCtS27iDgAl8Z9wR0F+am30Ce2m21Kf+itrAhKZKY6Q2QTvbrlvUVgudpOlWmQfjY9pxkMz1mbmvFeBGOubFHeaT2iidlFZKD6UD0nlpm/REGlJ/dXUov4vSFvNxVgd906Q30oSg7VuMkJ5LX8zvZXFWSBvCizJI9gtpbKrjtTQ57hAzpV3mSYBz5oMMNa+Wd+b318JaabnUV/rPiuZKWTJug5UpgZU9YR4wizfD3NR+N1/9mNIFZvJkMBUEWRyc/U2J3bLK3pkk/Wa1lSrX7zafBMbz3iqrnG+7pnjOROmY+RxT5MGT/ALVgg8ZKL0yN8fvhSRckv6yykEqH7ea51SDVWcrdog7AvLgN8UdtQY/X/pg6e1RK3nJU+Y5mNEn8yAaA1txsbTX0qUeUlr2ZP6l+SRCGHyVdMr8gHDcfOIEAL2kI1LH7Dt0zVQGCcYnwkmQCFaeeeTwPN4oudfE0L5E2mzFbbfGfCvGlMVoPaUH5oYU0lt6Kt03d/R7Up35xHj4VivuIa7BODGuAUF7yEjpf6sE/6v0rxX3O0HzTKqszP0XSR+lf8xXngpgcdhOLEoMLk8sGHUBAuHHDDeHUEq4+zXphrTe/GEY3lVpR3ZNDk7NpD9borwyuJ7X5iPpjPmpkldV6CMkl/M445DgmEHSBam7eTCMxRh8Nggug0Wqs5IjLg78t/lBI4SSIpP5qsTfU1B6DcorAzcmAWwNxllgRecPwQPWxY3mzw6fz3hUb9lbJzfZPVF7PZTaHfMfAU2BBx20dNmPNj+MnM6+swq8m6mslFNziEolpbFQKWwHPkvBzS9beiK1QvL2W9qoqIa30hzzZxw2r7bUwQZvIElNmQswDzyBRKbmVE9uYqjqhSWw6kut/B8hlPwh6U/zlcBDyoLDM1JJaSxTzD2qbE4F2D+cvcfHHc0QXsm8RmsKvJWfha9HcJEccmCoZAAAAABJRU5ErkJggg==>

[image2]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAUCAYAAAD/Rn+7AAAAsklEQVR4XmNgGAWjYBRQDfABcQ0QHwJiZTS5AQXCQNwNxIeB2AmImVGlBw4oAvFcBkiImQMxI6r0wAF1IF4NxVoMg8RhIEeAQmk7AyTUQKE3qIA/EH8C4iCGQRJi2MCgzQzoAFacnGCAhOygdSg3EOcD8TkgjgNiTlTpwQNYgTiCAeJQkINBDh+UABTVoCjfAcQqaHKjYNADUDoTB2JJIrAYwwDkbAMgnkUk7mWAOJQuAACV2BlzgJrhlwAAAABJRU5ErkJggg==>

[image3]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAmwAAAAiCAYAAADiWIUQAAADGklEQVR4Xu3cT6hmYxwH8N+EIhrD1GChkbJQRBlN/sxGGCIplITNZDCy0gwzoplsWMxilIVZ+LtQmgVphoaYUhYS0shqysKKsrPF7+c5Z+65z8y9ZuY17l18PvXtnvd5zns65119e845NwIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFgqV2UOZ9b0EwAALA8fZf7MfN1PAACw9FZkHs58kvmrmwMAYIlVWds1bJ+XOZR58OjsnD8yRzLrM/d0c6dqY7SCWMfd3s0ttaujndvdmUe6OQCA/9WLmScmn8+Pdmv0eB7I7OgHZ1SFsY57Vj/xH7tkkdQ5LGRP5tx+8CQ91w+kdzLX9YMAAMezP4590aBWlmq1bapKzTOZM7rxWT0a7bin295Fsmqy39StmXP6wRP01GT73cn2qH5fhQ0A+FeXZi7qB2PuebaxrFRJq1WwUsWtLxq1AnVX5v4FcuXcrvNUURtXt+q27L2ZlzOvRjvmlswHmdszF2feyryU2RSt6O0cvlPG+VlXw8q46jeW08cyWzNPZ17L3BTtt3k+8+awz2WZ9zJvZNZlfot2njX++rDPymgrax/G/MK2M9o11zUAAMzzU7TVtIVSb45uiHZb8JZh7LN/vjm7Om6Vnio2ddwqK19lvot2m7KK5M1H9474JVr5e2X4/Ozw91C0/cb5t4fxWdSK2IXRfp9KFc5pwdo3/K1CV+V2HK9yOeq3r8n8OBkbj3d5tGupHJjMAwCcsFqxGp8vWx2LP+91MsaVsLOjHbfU3ypA30f7v3DXD+Pl58l2mRa2O+PY+VnUOZW67nGVbVrYqhSuzXwZrdgtVNiuyJw5bNc+P0zmx+NVketXLAEAlq2DmSczu6MVmo8zL0S73XpDZnO0W6ePZ77JPBTt7dV6Bm2crwJ0OtT5vB/tjdG6FVq3Pb/NbMt8Ee1t0l+j3QItn0d727Y+/x6tBFYBrXOsVcJ6eaOu99rMp8Pn2+qLAACcmgsyN/aDAAAsH3dk7ov2fB0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAMvI3d/tvW6me4a8AAAAASUVORK5CYII=>

[image4]: <data:image/png;base64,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>

[image5]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAAXCAYAAADpwXTaAAABHElEQVR4Xu3TvytFYRzH8Y9cG92NFGU1KFKKWRaLkhgsssh6B92/4tZlVDJI4W/AZjPIaiArk8Hix/vxPQ/f58m9xyCW+6lX3Z7z7XPuPed+pU5+IyNYyQ+LLGEGvehCP1Yx7odGsYlTvGDfXyxSwRHeMseourmPsgXZXe/1fVnILq5xhxPMozuZcBnErVqXbWMyP2yVPy3bQQOXssdxgYlkwqWsbA91fT2n8CYfMfU54VJW1qf0gQ/JvuGh7G0nKSvLE+dvMJBda1u2hldsuLM4H4TPSdqVbcn+pL4s/sxz2VYkiWUHsnXxmZa9zR53toxnLLozzcruEFYprskTrjBWzITyGs6wjiYeZGuY3/jHGZat3pyynezkn/MOl2s91Kqdyr0AAAAASUVORK5CYII=>

[image6]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAAXCAYAAADpwXTaAAABPElEQVR4Xu3TvyvEcRzH8bdBnajrUiZKUjcp8usfkFHKXYl/wGBhICYlA2UxMsjgTzAxXCkDu8WgpJTBhE08333u+/X+vL+fRd1guFc96u71ve/7+3kfJ9JOq1LGKUb8BVLFAY6xhK74cpwObOED4+7aAu4xih7s4lLCw5OZxpsUhw3gAcumq+AOq6bLo084kbCCH6ZDfKdbnKMh4aTRhXUJq2xK8cajRKc5wwuGbDmFQ3RKepje5Ltkr+vpaoPN936YrtBwXZZomK63hrr5gB/WjSvXZYmGjcnveln8ME1hnVS/gifnHd94xTX6sGdvMtFhz+h3fZ7UyebwhRnTlXDRpK+T2cYnJk3Xi1vsmG5YwqkWTZdHn6qr6YpKT3IjYU3NBB6xgZqE//59ib/vP0X/srOYl/ATa+e/5AcV/UwXG6zfLwAAAABJRU5ErkJggg==>

[image7]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGUAAAAXCAYAAAASloEFAAAFOklEQVR4Xu2YeainUxjHv0LZt8HY51qyZc0WISSRaDJE+ONGliTbZC17k+z7EjIZTRop/pmJiBuyZ0sUyYyUIpRQyPJ8PO8zv/Oe95zfvXfmXn/o/da33/ue855znv2c85N69OjRo0ePqcfmxquNDxuvN+7Q7l6OnYy3yL871bhmu7uD9Y3zjbtn7asYDzDeY3zAeJxx9dYX/w1WNR4rlwGeqLJO6xkvlOuNnbDXMKDfRcZz8w5159q63e3Y3/iC8RDjnsbFxr+Nc+WTB+YYPzHuZVzHeKN8HIYvgbFXGn8x7pO1X2q83zir4a3GJarPNR0gCO41Xmvc3niWXNaP5TIFeP6w6V/DeIzxM7ndaiDgmOvyrJ25njceLXfsYfK5T0i++TcqnjWeIY8aMMP4ttrGxJufG09r3sGGxneM5ydtKRDsB3WdspvxGeO6SRty4JRTkrbpBoZ50bhl0na6PCAfNa7WkOenm+fAPONzKmcVgfWSfJ7UKQTjfcocIJfjFSUBibeWGX+SZ0ngKvmklzTvOCM3LossNI7JMycFCzwiT9F8HKXqPbnzUzyuwXo1rG2cmTcmQKYtNAiwYcBg4YDAVsavjV/I19nO+I26EY9hc70A66MDmZ9nCjYaM44mbYA53lWiFyl8tzyl0joZAsek1P6SEBgSoRE+EIJR7hifjzvY+Ic8G3ds2kaMbxn3bt5r2MT4lHHfvEO+7qi8JE1kf2KOD4xnJ20RpJDnI41/qesUAgv7pJUDUB1uMx6orlPINDLud3n5RsYo8Q82/VXE4D/lNQ9g/Ny4tXZq7e3yRUtOoZ0MQikEvMP4qrppXQPRTOlIa/pkHVJDBAzllf0jjF9zStpOdUCvEbm+uVMAMv8oH0tQ3ilfa9y9FG8zIQugYKRdblyQOyUVDJScAtYyLpILBz817tH6YjhSx0yVQxg7X260cHheMQK5U5DhYuNJzXvNKeBw428a6H6NynvTcmBUNr8n5PUb8EtbybipU3LBQMkpKE+Ks8ZBxvflwvEdkTpRhGPYPFfWIWCOvBRTsgKU4Yk4Ja0OoOYUTq7sp7PlZYtqxDwLVHEMEz4kLyf5B3lGlNrZD1LBQMkpnN1f1uBwwFpXyAWsnWhKIAgw2ndy564MMCrG2i9rz41fakcP7DaS9Jecsql8jbRM7yoPSvYtTmEthEPwXpxcdjEe1TzPU9e4AKdwWiFqMfZXGX+WC/+tfN8YkWfdOeqCo/UyjX8xAziE78mQbeR1edi9YRgY95oGF2b2VI7GG2iwx9ScgoG5GH+ktt7oSz/68072cb/hDrSx2pgpL9+tNVBwrrz08BzAcOHV4+WRnKY2G+HihjyXkGdK7E/5qQUQpW+oK3SO1CGRlZtpxRwzS36o4TfA+uyL3KO4wyyVnz5TYJvv5YFbQilTcCT3Ou53KdBnoZJApWHU+Ks84lNvc/GLGj9Dflq4rnkHRBZjhl34uO8wd1oWCIAxtU8cZOdNas9fAvKeZ7xL3T1kso7hey5t6JlHOcduMob1+OfiTQ3kZV36n2y+KQF90Rv9A1QTbu8nJ21gZ3kwbhsNcS6Pk0DK/P7Buf5L42Xy/4jw+s3qGgeQUZHCkCx7XV5X2TMolUuNFxjPlJe0xzQ4XNRADb5B5TXBRvL/5vgdD0RxrnOQch3AGUvkp0VKEHJS7jByDvRDz9jAIXaICsP9BbsukAcz9qN0HdH0rxAwGvsMp4fiH2mTAOOZZyrmmm6QyZQkgpHfifxjUAMBdah8Ln5rAdajR48ePXr0+L/hH9QsRKnHbqkPAAAAAElFTkSuQmCC>

[image8]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABkAAAAXCAYAAAD+4+QTAAABfklEQVR4Xu2UPyhHURTHj1CUSAb5U2IgmxKlZLL8BhImrDIqi1ImWYwWJSmTyErKwGBQJgPKJIvJxoDC9/vOPa/77q/762VSfp/69N4777xz3u/9zr0iZf4ytXAGbsMN2JO9XZJ6uCj67Cpsyd5WGuAZXIN1sA/ewSk/KUIHvIHzsAYW4AMc9JPIMryGjV5sFt7DZi8WUgV34JE7N9bhqejXSWBhNtizgGMAvsLxIO7TBZ9FX9JnEr7Bfgv0whcpbsIEJvKtYozCLyluMga/Rb9GghWLNQnjPlYs1iSNWyAslqcJi+Rqwmn4bZMlydkkViwW9ykqFovbhITFrMlKEPcZhp8Sb8IpS+Diu4DHoovJ4OR8uKPBRdsKK9x1G3yEm5bgWBCdWE5uyhx8gp3umkW4+q9EC5Mm0ZX9DodK5FXDQ7gv2QWa3NiC53BC9MFb0e3F4C8+Ed0yuJUYLM74gegQ7cJL2O7lpPCtuuE0HBFtnJdK0f+Qz/LI6zL/nR/WhVWYWmTGewAAAABJRU5ErkJggg==>

[image9]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABkAAAAXCAYAAAD+4+QTAAABPUlEQVR4Xu2UvUvDUBRHr6hQoejgpBUsbg5OgqA4ujgIIg4FZxFcBBcnJ/EfcBQRHEQUZ3Fy6uBax04WCk5uOoj4ce770OSlaRvIIvbAocnN5f4ayH0iPf4CZayExQ4M4w4e4z6OxR9bpnEb7/ADz+KP2zKJNdzEAi5jHeeiTYqGrOICNqX7kAE8wWt37TnEWxyK1H7Q12xI9yFT+IR7QX0NX3E2qBuyhizhpyRDVvALN4K6IWuIH5YWEtYNWUN0SKthuYbsSuthuYakDUurG7KGLOK7JIf5EP3KEnQKGcFx7HP3JXzEI9/g2MJnsfuXwIecy+8gz6jYzX7DeVfTngO8F/sHlEG8wguJL6j53nXT9UjR11Rf8AFnXE8Rb8QeGXqUeHS41i/FHimnWMWJSE8u9Ivd7nX3q/c9/jvf0rBG4yraNTcAAAAASUVORK5CYII=>