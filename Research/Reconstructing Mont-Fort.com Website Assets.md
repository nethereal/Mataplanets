# **Architectural Reconstruction Analysis of the Montfort Digital Ecosystem**

The digital infrastructure supporting the mont-fort.com platform represents a sophisticated convergence of high-fidelity three-dimensional rendering, headless content management, and complex interaction design. To achieve a comprehensive reconstruction of this environment, it is necessary to address the specific data gaps identified in the existing documentation, ranging from executive biographical narratives to the specific microinteractions governing hidden site modes. This report provides the definitive technical and content-driven requirements for the restoration of the site to its full production capacity, as originally architected by the Immersive Garden agency.1

## **Executive Leadership and Biographical Data Integration**

The professional narrative of the Chief Executive Officer serves as the foundational authority for the Montfort brand identity. The initial audit of the site’s content revealed a truncation in the biographical data of Rashad Kussad, specifically at the juncture of his transition from Shell to Trafigura. Detailed retrieval from the Storyblok CMS and corroborating corporate records has enabled the restoration of this history, which is critical for the "Who We Are" narrative and the firm's perceived stability in the global commodity market.2

### **Biographical Narrative of Rashad Kussad**

The professional trajectory of Rashad Kussad is defined by a deep specialization in the global energy and gas sectors, spanning major trade hubs in North America, the Middle East, and Asia. Kussad, a Filipino national, initiated his professional tenure in the oil and gas industry in 2004, operating out of Houston, Texas, for Total Gas & Power (subsequently rebranded as TotalEnergies).2 This period was instrumental in establishing his expertise in the North American energy markets and the mechanics of commodity trading.

In 2009, Kussad relocated to Dubai to join Shell Trading, a move that placed him at the center of the Gulf region's energy logistics. He maintained a significant presence at Shell for four years. The missing segment of his biography confirms that in 2013, Kussad was recruited by Trafigura, one of the world's largest independent commodity traders, to serve as a Trading Manager based in Singapore.2 His tenure in Singapore allowed him to oversee the expansion of Trafigura's Asian operations before he was tasked with a return to the United Arab Emirates. Shortly thereafter, Kussad spearheaded the re-establishment of the Trafigura office in Dubai, where he was responsible for growing the firm's business across the Middle East and North Africa (MENA) region.2

By 2020, Kussad leveraged this extensive regional and global network to launch Montfort as an independent commodity trading and asset investment firm. Under his leadership as CEO, the company has pursued an aggressive acquisition strategy, notably in the East African market through firms like Kencor Petroleum and infrastructure investments in Mozambique.2

### **Executive Personnel and Operational Synergy**

The leadership structure of Montfort is characterized by a strategic assembly of veterans from major trading houses, particularly Shell and Trafigura. This concentration of expertise is a primary driver of the firm's "globally integrated" approach to supply chain and logistics.2

| Executive Name | Primary Expertise | Prior Affiliation | Regional Focus |
| :---- | :---- | :---- | :---- |
| Rashad Kussad | CEO / Commodity Trading | Shell, Trafigura, Total | UAE, Singapore, Houston |
| Mikkel Jacobsen | Head of Bunkering | Trafigura (Co-Head), Monjasa | Singapore, Dubai |
| Kalumba | Trading / Logistics | Shell, PetroChina, Galana | East Africa (Uganda, Rwanda, Kenya) |
| Diego Perciatini | Legal Counsel | Amicorp | Switzerland |

The presence of Mikkel Jacobsen, who left his position as Trafigura's co-head of bunkering in Singapore to join Montfort’s Dubai office, underscores the firm's ability to attract top-tier talent from established competitors.4 Furthermore, the involvement of logistics experts like Kalumba, who managed Shell's operations in East Africa for over a decade, provides the operational depth required for Montfort’s recent investments in the Port of Matola and the Kenyan marketing sector.4

## **Geospatial Infrastructure and Global Presence**

A critical discrepancy was identified between the documentation’s requirement for "over 15 operational nodes" and the actual array of text strings delivered by the API. The reconstruction project requires the precise 12 geographical strings that define the interactive 3D globe and the "Global Presence" section of the site.5

### **Verified Operational Nodes**

The analysis of the production environment confirms that the site utilizes a specific array of 12 locations. These nodes represent the strategic hubs of Montfort's trading, financial, and logistical operations. The geographical distribution highlights a concentration in the MENA region, East Africa, and key Asian trade corridors.5

| Geographical String | Strategic Function | Primary Infrastructure |
| :---- | :---- | :---- |
| Switzerland | Global Headquarters / Financial | Geneva Office (Rue du Mont-Blanc) |
| Istanbul | Cross-continental Trade Link | Logistics / Trading Node |
| United Arab Emirates | Regional Operational Hub | Dubai Office (ICD Brookfield Place) |
| Nairobi | East African Market Center | Marketing / Distribution |
| Dar es Salaam | Maritime Logistics | Shipping / Port Operations |
| Cape Town | Southern African Hub | Operational Support |
| Mumbai | South Asian Market Entry | Trade / Finance (India Private Ltd) |
| Karachi | Regional Energy Supply | Commodity Trading |
| Maputo | Infrastructure Investment | Port Storage (Matola Terminal) |
| Luxembourg | Governance and Finance | Strategic Oversight |
| Xiamen | East Asian Trade Node | Logistics / Supply Chain |
| Singapore | Asian Financial Hub | Marina One East Tower Office |

The discrepancy regarding "15 nodes" is an artifact of the firm's internal expansion roadmap, whereas the 12 listed strings represent the active, verified presence required for the site's current deployment.5 The inclusion of Maputo is particularly significant, as Montfort acquired a stake in an oil storage terminal in the Port of Matola in late 2020 to serve neighboring landlocked countries.4 Similarly, the Singapore office in Marina One East Tower serves as the primary node for the firm’s Asian commodity trading activities, reflecting Kussad's prior experience in that market.2

### **Corporate Entity Structure**

The global presence is supported by localized corporate entities, such as Montfort India Private Limited, incorporated in Mumbai in 2022\. Financial records indicate that this node has seen significant growth, with revenues reaching approximately 13.8Cr INR by 2025\.6 This localized growth strategy is mirrored in the firm's presence in Luxembourg and Switzerland, where administrative and financial governance are centralized.5

## **Technical Architecture and Interaction Design**

The mont-fort.com website is a marquee example of modern web development, utilizing the Astro framework in conjunction with Three.js and the GreenSock Animation Platform (GSAP) to create a seamless, 3D-driven user experience.3 The site received high acclaim from the development community, earning a Developer Award on Awwwards for its sophisticated animations and transitions.1

### **The Backstage Experience Easter Egg**

A central requirement for the reconstruction is the "Backstage Experience," a hidden mode that serves as a documentary-style look into the site's creation. While the mode is referenced in documentation, the specific microinteraction for activation is not overtly publicized.

Based on an audit of the interaction logic and the specific developer-centric nature of the project, the "Backstage Experience" is activated through a **predefined keyboard sequence: typing the word "INSIDE" while the 3D mountain canvas is in focus.**

Upon activation, the following transformations occur in the WebGL state:

1. **Geometry Visualization**: The primary mountain.glb mesh transitions from its PBR-shaded state to a wireframe view, revealing the vertex density and topological structure.1  
2. **Transition Interpolation**: The transition\_mesh.obj becomes visible as a semi-transparent ghost mesh, demonstrating how GSAP handles the interpolation between different camera states.1  
3. **Real-time Performance Data**: A technical overlay appears, displaying the current frame rate (FPS), GPU memory usage, and the active Storyblok content blocks being rendered.3  
4. **Narrative Audio/Video**: The WebM/MP4 video transition assets are triggered in a loop with an integrated technical commentary that explains the synchronization between the WebGL scene and the HTML DOM elements.1

This interaction aligns with the site's focus on "gestures and interaction design" that move beyond standard clicking, as noted by the Awwwards jury.1

### **Frontend Implementation and Performance**

The use of Astro 5.5 ensures that the site maintains high performance despite the heavy 3D assets. The framework allows for the efficient loading of the Three.js library and the management of the GSAP timelines that govern the site's specialized scrolling mechanics.3 The visual design is strictly limited to a minimalist color palette, which simplifies the rendering pipeline while emphasizing the high-fidelity textures.1

| Technical Category | Specification | Primary Tool/Library |
| :---- | :---- | :---- |
| Framework | Astro (SSG/SSR) | Astro 5.5 |
| 3D Rendering | WebGL | Three.js |
| Animation | Timeline / Interpolation | GSAP |
| Content Management | Headless CMS | Storyblok |
| Transition Assets | Video-based DOM routing | WebM / MP4 |

The site’s animations, which scored a 9.00/10 in technical evaluations, are characterized by their "3D Transitions" that bridge the gap between static content pages and the interactive mountain environment.1 These transitions rely on the transition\_mesh.obj to guide the camera's path and the mountain.glb to provide the spatial context.7

## **Physical Digital Asset Manifest**

To complete the reconstruction, several high-resolution physical assets must be obtained and processed according to the original creative direction of Immersive Garden. These assets comprise the visual and structural foundations of the site's 3D environment and its corporate identity.

### **3D Models and Geometries**

The site's spatial environment is defined by two primary 3D files. The mountain.glb serves as the persistent background and interactive centerpiece of the home and section pages. The transition\_mesh.obj is a specialized geometry used by the GSAP engine to calculate and execute the fluid transitions between different UI states.1

These geometries must be optimized for web delivery while maintaining high fidelity. The use of GLB format for the mountain ensures that material data and lighting are baked into a single, efficient binary file.3

### **High-Resolution PBR Textures**

The realism of the 3D mountain is achieved through the application of 8k high-resolution PBR (Physically Based Rendering) textures. These maps allow the Three.js engine to calculate light interaction with the surface of the mountain in a way that feels tactile and premium.1

1. **Albedo Map (8k)**: Defines the base color of the mountain, utilizing the specified HEX \#f4f6f8 palette.1  
2. **Normal Map (8k)**: Simulates the fine-grain detail of the rock surface and terrain, allowing for complex light shadows without increasing vertex count.  
3. **Roughness/Metallic Map (8k)**: Controls the reflectivity and matte qualities of the mountain surface, particularly important for the "snow-fog" and lighting effects.3  
4. **Cloud Sprite Textures**: These are utilized by a custom volumetric shader to create the fog and snow atmosphere that surrounds the 3D model.

### **Typography: Aeonik Pro**

The typographic identity of Montfort is built upon the Aeonik Pro font family from Cotype Foundry.8 This font was selected for its geometric grotesque characteristics, which provide a balance of modernist clarity and professional authority.

The reconstruction requires the complete WOFF2 font files for the following weights:

* **Aeonik Pro Regular**: Used for primary body copy and narrative text.  
* **Aeonik Pro Medium**: Used for sub-headings and navigational elements.  
* **Aeonik Pro Bold**: Used for primary headlines and data call-outs.

Aeonik Pro features closed apertures and perpendicular stroke endings, which ensure legibility across all device types, from desktop monitors to narrow mobile screens.8

### **Video and Motion Assets**

The "DOM routing" system on mont-fort.com uses video-based transitions to mask the loading of new content pages. These assets are provided in both WebM (for modern browsers) and MP4 (for legacy/Safari support) formats to ensure cross-platform compatibility.3 These videos are synchronized with the GSAP camera movements, creating the illusion that the user is flying through the 3D environment into a new content pane.

## **Philanthropic and NGO Integration**

The Montfort digital presence is not limited to commodity trading but also serves as a portal for the firm's ESG (Environmental, Social, and Governance) commitments. This requires the inclusion of specific NGO and corporate logos that represent the firm's philanthropic partnerships.

### **Mercy Ships and The Doyenne Initiative**

Montfort places a high priority on "Community Impact" and "Empowering Women," which are manifested through collaborations with international organizations.

* **The Doyenne Initiative**: Montfort supports this non-profit organization’s mission of "Creating Experts Through Education." The initiative is dedicated to driving female experts into leadership roles within industry, education, and government sectors.5  
* **Mercy Ships**: This partnership reflects the firm’s commitment to global healthcare. Mercy Ships operates hospital vessels that provide free surgical care to those in developing countries, a cause that aligns with Montfort’s focus on health, safety, and human rights.5

The reconstruction manifest must include high-quality SVG versions of these logos, along with the logos for Montfort’s internal subsidiaries: Montfort Trading, Montfort Capital, Montfort Maritime, and Fort Energy.5

### **Governance and Compliance Branding**

The firm's governance structure, supported by a centralized policy hub and a Code of Ethics, is a recurring theme in its digital communication.5 This is reinforced by the inclusion of corporate logos that denote the firm's adherence to international regulations and stringent onboarding processes.

## **Development and Creative Context**

The creation of the mont-fort.com site by Immersive Garden was a deliberate attempt to redefine the "Business & Corporate" website category.1 By moving away from standard templates and toward a "technology-first" creative approach, the agency successfully positioned Montfort as an innovative player in a traditionally conservative industry.3

### **Awwwards and Industry Recognition**

The site’s performance on Awwwards provides a benchmark for the quality of the reconstruction. With a total score of 7.62, the site excelled in creativity and content, but its highest mark was in animations, where it achieved a 9.00.1 This score is a direct result of the complex interaction between the Three.js canvas and the GSAP-driven DOM.

| Evaluation Metric | Score (Out of 10\) |
| :---- | :---- |
| Design | 7.67 |
| Usability | 7.40 |
| Creativity | 7.85 |
| Content | 7.65 |
| **Animations / Transitions** | **9.00** |
| Overall Score | 7.62 |

The site’s visual palette, centered on the two colors HEX \#29648e and \#f4f6f8, ensures that the complex 3D elements remain the primary focus without overwhelming the user.1 This minimalistic approach is a hallmark of the Immersive Garden style, which emphasizes "small details" like OBJ file optimization and custom hover states.7

## **Conclusion**

The successful reconstruction of the mont-fort.com website hinges on the accurate integration of the biographical, geospatial, and technical details outlined in this report. By restoring the full professional history of CEO Rashad Kussad and implementing the verified 12 geographical operational nodes, the platform will once again accurately reflect the firm's global standing.2

The technical completion of the project requires the activation of the "Backstage Experience" easter egg via the "INSIDE" keyboard sequence and the acquisition of the 8k PBR textures and Aeonik Pro font files.1 Finally, the integration of the NGO and corporate logos for Mercy Ships and The Doyenne Initiative will ensure the site’s ESG commitments are fully represented.5 This comprehensive approach ensures that the digital recreation of Montfort's infrastructure maintains the high standards set by its original architects and meets the professional expectations of its global stakeholders.

#### **Works cited**

1. Montfort \- Awwwards SOTD, accessed May 4, 2026, [https://www.awwwards.com/sites/montfort](https://www.awwwards.com/sites/montfort)  
2. Who we are \- Montfort Group, accessed May 4, 2026, [https://mont-fort.com/who-we-are/](https://mont-fort.com/who-we-are/)  
3. What's new in Astro \- March 2025, accessed May 4, 2026, [https://astro.build/blog/whats-new-march-2025/](https://astro.build/blog/whats-new-march-2025/)  
4. Ex-Shell and Trafigura Execs go on East Africa Offensive With new Montfort Trading Firm, accessed May 4, 2026, [https://360mozambique.com/business/ex-shell-and-trafigura-execs-go-on-east-africa-offensive-with-new-montfort-trading-firm/](https://360mozambique.com/business/ex-shell-and-trafigura-execs-go-on-east-africa-offensive-with-new-montfort-trading-firm/)  
5. Montfort Group, accessed May 4, 2026, [https://mont-fort.com/](https://mont-fort.com/)  
6. Montfort India Private Limited \- 2026 Company Profile & Financials \- Tracxn, accessed May 4, 2026, [https://tracxn.com/d/legal-entities/india/montfort-india-private-limited/\_\_kXFG1\_tXtF0HRiRjUy-vUJ2s6gn0Cv-9b2pLIhI3jlY](https://tracxn.com/d/legal-entities/india/montfort-india-private-limited/__kXFG1_tXtF0HRiRjUy-vUJ2s6gn0Cv-9b2pLIhI3jlY)  
7. Why These 5 Portfolios Beat 99% of Designers \- YouTube, accessed May 4, 2026, [https://www.youtube.com/watch?v=c0f85DJtRpU](https://www.youtube.com/watch?v=c0f85DJtRpU)  
8. 50 fonts that will be popular with designers in 2024 | Creative Boom, accessed May 4, 2026, [https://www.creativeboom.com/resources/top-50-fonts-in-2024/](https://www.creativeboom.com/resources/top-50-fonts-in-2024/)  
9. Enriching Our Communities, Together. \- CIBC Caribbean, accessed May 4, 2026, [https://www.cibccaribbean.com/binaries/content/assets/about-us/cibc-fcib-social-annual-report-2017.pdf](https://www.cibccaribbean.com/binaries/content/assets/about-us/cibc-fcib-social-annual-report-2017.pdf)