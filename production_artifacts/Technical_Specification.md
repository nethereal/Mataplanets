# Technical Specification: Hadal Ridge Technical Replica

## 1. Project Overview
The **Hadal Ridge Technical Replica** is a high-fidelity reconstruction of the digital environment originally found at `mont-fort.com`. This project serves as a sandboxed testing environment, replacing the original mountain theme with **"The Hadal Ridge"**—an abyssal underwater exploration motif.

The implementation prioritizes 1:1 structural parity with the original site's layering (Transparent DOM over a fixed WebGL context), while utilizing modern, open-source alternatives for typography and high-performance assets.

---

## 2. Infrastructure & Stack
- **Framework**: Astro 5.5 (Islands Architecture, SSG/SSR)
- **3D Engine**: Three.js (WebGL 2.0)
- **Motion Design**: GSAP 3.x (Timeline management, ScrollTrigger)
- **Virtual Scroll**: Lenis (Smooth scroll interpolation)
- **CMS**: Storyblok (Headless content delivery)
- **Hosting**: Vercel (Edge delivery, HTTP/3 support)
- **Containerization**: Docker (Local development and consistent build environment)

---

## 3. Directory Structure
The project follows a modular structure designed for high-performance 3D asset management and partial hydration.

```text
/
├── public/
│   ├── fonts/              # Plus Jakarta Sans WOFF2 (Regular, Medium, Bold)
│   ├── models/             # Draco-compressed GLB/OBJ (hadal_ridge.glb, trench_path.obj)
│   ├── textures/           # 8k KTX2/Basis Universal textures
│   ├── video/              # Abyssal Turbulence masks (WebM/MP4)
│   └── icons/              # NGO and corporate logos (SVG/PNG)
├── src/
│   ├── components/         # Astro components
│   │   ├── core/           # MainCanvas.astro, SiteLayout.astro, Navigation.astro
│   │   ├── islands/        # Reactive components (CSR Slider, Backstage Overlay)
│   │   └── ui/             # Typography components, SectionHeaders
│   ├── glsl/               # Custom Shaders (.vert, .frag)
│   │   ├── marine-snow/    # Volumetric particle system
│   │   └── pbr/            # Custom PBR fragment shader for packed textures
│   ├── scripts/            # Core logic orchestration
│   │   ├── three/          # Scene, Renderer, Camera, Lighting
│   │   ├── motion/         # GSAP Timelines, Camera Spline Paths
│   │   └── scroll/         # Lenis and ScrollTrigger initialization
│   ├── pages/              # Astro Routes
│   ├── store/              # Global state (Nanostores) for "Inside" mode
│   ├── types/              # TypeScript interfaces for Storyblok data
│   └── styles/             # Global CSS and Design Tokens
├── astro.config.mjs
├── package.json
├── Dockerfile              # Container definition for Astro
├── docker-compose.yml       # Local development services
└── .dockerignore           # Build exclusion rules
```

---

## 4. Data Schema: 12 Global Corporate Nodes
The following schema defines the 12 active operational nodes identified in the project audit.

### 4.1. Node Interface
```typescript
interface CorporateNode {
  id: string;
  location: string;
  country: string;
  role: string;
  infrastructure: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}
```

### 4.2. Global Node Map
| ID | Location | Country | Role | Infrastructure |
| :--- | :--- | :--- | :--- | :--- |
| N01 | Geneva | Switzerland | Global Headquarters | Centralized Governance |
| N02 | Istanbul | Turkey | Cross-continental Link | Logistics / Trading Node |
| N03 | Dubai | UAE | Regional Operational Hub | ICD Brookfield Place |
| N04 | Nairobi | Kenya | East African Center | Marketing / Distribution |
| N05 | Dar es Salaam | Tanzania | Maritime Logistics | Shipping / Port Operations |
| N06 | Cape Town | South Africa | Southern African Hub | Operational Support |
| N07 | Mumbai | India | South Asian Market Entry | Trade / Finance Hub |
| N08 | Karachi | Pakistan | Regional Energy Supply | Commodity Trading |
| N09 | Maputo | Mozambique | Infrastructure Investment | Matola Terminal Storage |
| N10 | Luxembourg | Luxembourg | Governance and Finance | Strategic Oversight |
| N11 | Xiamen | China | East Asian Trade Node | Logistics / Supply Chain |
| N12 | Singapore | Singapore | Asian Financial Hub | Marina One East Tower |

---

## 5. Content Data Schema: The Hadal Ridge
The project utilizes a four-division hierarchy for corporate storytelling.

### 5.1. Corporate Divisions
| Division | Strategic Focus | Primary Schema Nodes |
| :--- | :--- | :--- |
| **Trench Operations** | Deep-sea logistics | Resource storage, Vessel tracking |
| **Abyssal Capital** | Exploration investment | Risk management, Market analysis |
| **Hadal Maritime** | Submersible fleet | Fleet manifest, Vessel specs |
| **Deep Energy** | Bioluminescent innovation | Thermal energy solutions |

### 5.2. Executive Biography (CEO: Rashad Kussad)
- **Role**: CEO / Founder
- **Nationality**: Filipino
- **Narrative Segments**:
    1. **Houston (2004)**: Total Energies (North American markets).
    2. **Dubai (2009)**: Shell Trading (Gulf logistics).
    3. **Singapore (2013)**: Trafigura (Trading Manager, Asian expansion).
    4. **Dubai (2017)**: Trafigura (MENA business growth).
    5. **Montfort (2020)**: Launch of independent firm.

---

## 6. Technical Requirements & Quality Gates
### 6.1. WebGL Pipeline
- **Renderer**: `THREE.WebGLRenderer` with `alpha: true`, `antialias: true`.
- **Optimization**: Draco compression for all `.glb` assets; KTX2/Basis for 8k textures.
- **PBR Channel Packing**:
    - **Red**: Ambient Occlusion
    - **Green**: Roughness
    - **Blue**: Metallic

### 6.2. Motion & Interaction
- **Transition Duration**: Exactly 4.0 seconds (GSAP).
- **Easing**: `power2.inOut` (Quadratic).
- **Camera Spline**: `CatmullRomCurve3` mapped to scroll progress (0.0 - 1.0).
- **Hidden Mode**: "Backstage Experience" activated by keyboard sequence `INSIDE`.

### 6.3. Performance Targets
- **WPO Score**: 8.00 / 10.00.
- **Frame Rate**: Consistent 60 FPS on desktop/mobile.
- **Initial Payload**: < 15MB (Draco compressed mesh).

---

## 7. Visual Identity
- **Typography**: Plus Jakarta Sans (Regular 400, Medium 500, Bold 700).
- **Color Palette**:
    - Primary Deep: `#29648e`
    - Background Tint: `#f4f6f8`
- **Accessibility**: ARIA labels for all 3D interactions; `.sr-only` mirror of the 3D scene content.

---

## 8. Containerization Strategy
To ensure parity between development and production, the project utilizes a multi-stage Docker build.

### 8.1. Development Service
- **Base Image**: `node:20-alpine`
- **Exposed Ports**: `4321` (Astro dev server)
- **Volumes**: Bind-mount `./src` and `./public` for Hot Module Replacement (HMR).
- **Environment**: `NODE_ENV=development`

### 8.2. Build & Preview
- **Target**: Production-ready static assets.
- **Preview Server**: Serves the `./dist` folder to validate SSG behavior inside the container.
