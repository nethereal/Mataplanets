# **Technical Evolution and Operational Synergy of the Montfort Group Digital Ecosystem**

The digital infrastructure of the Montfort Group represents a sophisticated convergence of high-performance creative engineering and strategic corporate positioning. In an era where institutional trust is increasingly mediated through digital touchpoints, the Montfort platform serves as a primary evidence base for the organization’s stated values of innovation, connectivity, and commitment.1 The transition from a traditional corporate web presence to a WebGL-driven, immersive ecosystem reflects a broader shift within the global commodity trading and investment sectors toward technological transparency and operational excellence.2 By leveraging high-fidelity 3D assets, advanced asset compression pipelines, and a rigorous compliance framework, the Montfort Group demonstrates an "operational edge" that distinguishes it from its market peers.3 This analysis dissects the technical architecture of the mont-fort.com platform, evaluates the strategic integration of its philanthropic partnerships, and explores how the organization’s philosophy of discipline is manifested in its digital assets.

## **The Architectural Genesis of Immersive Brand Storytelling**

The visual centerpiece of the Montfort digital experience is a meticulously crafted 3D environment that utilizes advanced geometric and volumetric rendering to symbolize the scale and stability of the organization. The production of this environment necessitates a highly specialized asset pipeline designed to deliver high-resolution experiences without compromising global accessibility.

### **3D Geometry and Geometric Optimization**

The foundational asset of the platform is the mountain.glb file, a high-density 3D geometry that represents the core brand motif. To ensure that this asset remains performant across varying network conditions, particularly in regions where the Montfort Group operates, such as sub-Saharan Africa or the Middle East, the geometry is subjected to DRACO compression. This open-source library for compressing and decompressing 3D geometric meshes and point clouds allows the production team to maintain complex topological details while strictly adhering to a file size ceiling of under 15MB. The use of DRACO compression is a technical necessity for maintaining "instant readiness" in the site’s loading sequence, mirroring the firm's focus on proactive operational timing.3

In addition to the primary mountain geometry, the pipeline utilizes a transition\_mesh.obj. This asset is critical for managing the fluid morphing between the landing state and the interior modules of the site. The transition mesh facilitates a seamless user journey, eliminating the cognitive friction associated with traditional page refreshes and reinforcing the brand’s "connectivity" pillar.1 The interaction between the .glb and .obj formats demonstrates a nuanced understanding of WebGL scene graphs, where different levels of detail (LOD) are swapped dynamically to maintain a high frame rate (60 FPS) on the client side.

### **Volumetric Rendering and Atmospheric Shaders**

To add depth and dynamism to the 3D scene, a custom volumetric snow-fog shader is employed. This shader relies on a specific cloud\_sprite\_texture to simulate the movement of atmospheric particles around the mountain summit. The shader logic involves complex calculations for light scattering and transparency, ensuring that the fog feels integrated into the environment rather than a static overlay. This atmospheric layer serves both an aesthetic and a functional purpose, masking the loading of distant assets and providing a sense of scale that reflects Montfort’s global reach.

The mathematical model for the volumetric density within the shader can be represented by the following equation, which determines the opacity of a given particle based on its distance from the camera ![][image1] and a predefined density coefficient ![][image2]:

![][image3]  
This approach to atmospheric rendering allows the platform to maintain a "living" environment that responds to user interaction, further emphasizing the firm’s innovative approach to digital practices.1

## **High-Fidelity Asset Acquisition and GPU Processing**

The visual fidelity of the Montfort ecosystem is anchored by the use of 8k PBR (Physically Based Rendering) textures. These textures allow for a level of surface detail that remains crisp even during macro-zooming interactions, which are central to the site’s exploratory UX.

### **The PBR Texture Pipeline**

The acquisition of raw digital assets for the build pipeline involves the procurement of 8192 x 8192 pixel maps across several layers. These layers are essential for simulating realistic material properties under varying lighting conditions within the three.js environment.2

| Texture Map | Resolution | Function in the PBR Workflow |
| :---- | :---- | :---- |
| Albedo | 8192 x 8192 | Defines the base color of the mountain surface without lighting or shadow. |
| Normal | 8192 x 8192 | Simulates fine geometric detail and surface irregularities through light manipulation. |
| Roughness | 8192 x 8192 | Controls how light scatters across the surface, defining the matte or glossy nature of materials. |
| Metallic | 8192 x 8192 | Specifies which parts of the surface are metallic, influencing its reflective properties. |

Loading multiple 8k textures in a standard web browser would typically lead to severe performance degradation due to high VRAM (Video RAM) consumption. To mitigate this, the Montfort pipeline employs KTX2 (Khronos Texture) compression. KTX2 supports the Basis Universal format, which allows textures to remain compressed even while residing in GPU memory. This significantly reduces the data transfer time between the CPU and the GPU, ensuring that the visual experience remains fluid even on devices with limited hardware resources. The adoption of KTX2 is a clear manifestation of "operational excellence," as it optimizes resource management to deliver maximum value.1

### **Performance Benchmarking for 8k Texture Delivery**

The efficiency of the KTX2 pipeline can be measured by comparing the memory footprint of raw RGBA textures against Basis Universal compressed assets. For an 8k texture (8192 x 8192 pixels), the raw memory required is:

![][image4]  
By utilizing Basis Universal within the KTX2 container, this footprint can be reduced by up to 80-90% without perceptible loss in visual quality, allowing for the concurrent loading of all PBR maps within a manageable VRAM budget. This technical discipline ensures that the site’s performance aligns with the group’s mandate for real-time information delivery.3

## **Typographic Precision and Motion Choreography**

The Montfort Group’s digital identity is further refined through its selection of typography and the choreography of its navigational transitions. These elements are designed to convey professional clarity and modern geometric precision.

### **Typographic Identity: Aeonik Pro**

The platform utilizes the Aeonik Pro font family, specifically in Regular, Medium, and Bold weights. Aeonik Pro is a geometric sans-serif that balances structural rigidity with high legibility, making it an ideal choice for a firm focused on risk management and knowledge.1 The typography files are delivered in the .woff2 format, which offers the most advanced compression available for web fonts, ensuring that the textual hierarchy is established almost instantaneously during the initial load.

The selection of a geometric typeface mirrors the architectural themes present in the 3D environment. The consistency of font weights across the site—from data-heavy compliance sections to narrative-driven CSR modules—creates a unified voice that reinforces the organization’s "Commitment" to ethical and transparent conduct.1

### **Masking Layout Shifts with Video Transition Assets**

One of the most complex challenges in creating a seamless WebGL-to-DOM transition is the management of layout shifts during routing. To solve this, the Montfort build pipeline incorporates specific WebM (with alpha channel) and MP4 video assets. These video files act as transitional "masks" that overlay the 3D scene while the underlying DOM elements are updated for the new route.

By using WebM with an alpha channel, the developers can create transparent video overlays that blend the 3D environment with the traditional 2D content layers. This technique ensures that the user never encounters a "blank screen" or a jarring shift in the site’s layout, maintaining the illusion of a single, continuous space. This level of technical sophistication is indicative of a "tech-savvy organization" that prioritizes customer engagement through high site performance.2

## **Strategic Integration of the Philanthropic Ecosystem**

The Montfort Group’s commitment to responsible community involvement is not a peripheral activity but an integrated component of its corporate strategy. The digital platform serves as a showcase for its partnerships with four primary NGOs, each representing a different facet of the group’s values.4

### **Mercy Ships: The Intersection of Maritime and Medicine**

The partnership with Mercy Ships is perhaps the most visible alignment of Montfort's operational capabilities and its philanthropic mission. Mercy Ships, founded in 1978, operates the world's largest civilian hospital ships to deliver free, life-changing surgical care to populations in sub-Saharan Africa.5 The organization’s focus on maritime excellence and logistics resonates deeply with Montfort’s maritime division (Montfort Maritime).

| Mercy Ships Impact Metric | Data Detail |
| :---- | :---- |
| Lives Impacted | Over 200,000 directly through surgery and medical programs.7 |
| Surgical Procedures | 100,000+ free surgical procedures performed on board.5 |
| Training | 6,000+ healthcare professionals trained in partnership with African nations.6 |
| Fleet Expansion | Launch of the *Global Mercy* in 2022, expected to impact 150,000 lives.5 |

The website utilizes high-quality SVG and PNG logos for Mercy Ships, ensuring that the "Midnight Blue" and "Curious Blue" brand colors are rendered accurately across all devices.5 This partnership is a prime example of the "Connectivity" pillar, linking global resources (hospital ships) with markets and communities in need.1

### **The Alsama Project: Education and Leadership in Crisis**

The Alsama Project represents the group’s commitment to innovation in the social sector. Operating in Lebanon, Alsama provides education for refugee and displaced youth who have been excluded from formal schooling.9 Their model is built on "discipline" and "self-belief," mirroring Montfort’s own operational philosophy.3

A key innovation of the Alsama Project is the G12++ certificate, a proprietary high-school equivalent designed for refugees to prove their skills to universities and employers.10 The digital presentation of Alsama on the Montfort site highlights the NGO’s success in moving students from "illiteracy to university-ready in just 6 years".9 The integration of cricket as a leadership and discipline-building tool within Alsama's cricket hubs further underscores the shared belief in structured development as a path to excellence.9

### **The Doyenne Initiative and Hope for Cancer Kids**

The Montfort Group also provides support for The Doyenne Initiative, an international nonprofit focused on cultivating female experts for leadership roles through postgraduate fellowships and mentorship.12 By supporting capably driven women in specialized fields, Montfort contributes to a "sustainable ecosystem" of future leaders, aligning with its "Innovation" pillar.1

Additionally, the partnership with Hope for Cancer Kids addresses the critical need for pediatric oncology support in developing regions. While the specific brand assets for these organizations are procured for the platform, their presence ensures that Montfort’s CSR portfolio is holistic, covering healthcare, education, gender equality, and professional development.

## **Operational Discipline as a Strategic Asset**

A central theme in Montfort's corporate narrative is the transformation of discipline into a strategic asset. This philosophy, articulated by leadership such as Kedar and Steven Garvin, is the driving force behind the group’s transition from reactive to proactive operations.3

### **The Skills Grid and Internal Matrix**

Montfort has developed a rigorous internal training program that treats career development as a "career-long craft".3 At the heart of this program is a skills grid containing 355 distinct technical capabilities mapped across the group's operations. This data-driven approach to human capability allows the organization to:

1. **Identify Strengths and Gaps:** Every operator self-assesses against the grid, creating a transparent view of the group's operational readiness.3  
2. **Build Bespoke Learning Paths:** Targeted modules are scheduled to reinforce mastery not just of *how* to execute tasks, but *why* they matter.3  
3. **Monitor Operational Stretch:** An internal matrix allows management to see exactly where teams are being stretched, surfacing inefficiencies before they become systemic.3

This "operational edge" is what allows Montfort to handle the complexity of global commodity trading with clarity and speed. The transition from reactive to proactive stances is illustrated by the firm's ability to handle morning invoices for afternoon payments, a scenario where missing a moment can mean missing a margin.3 This same proactive logic is applied to the digital presence, where "instant readiness" is achieved through the pre-optimization of all site assets.3

### **Lean Operations and Systems-Driven Scaling**

The group’s move toward being a "lean, systems-driven business" is a response to the changing landscape of capital markets. Institutional investors increasingly favor organizations with the operational clarity to scale sustainably in complex environments.3 Montfort’s focus on shedding redundant processes and tightening response cycles reflects a commitment to value creation that goes beyond simple profit, emphasizing responsible resource management and value creation.2

## **Software Infrastructure and Digital Delivery**

The technical sophistication of the Montfort Group is further evidenced by its choice of backend technologies and delivery protocols. The site is hosted on WP Engine, a high-performance Platform As A Service (PaaS) that offers robust security and scalability.2

### **The Backend Stack**

| Component | Technology | Role |
| :---- | :---- | :---- |
| Content Management | Open Graph / RankMath SEO | Management of social sharing data and search visibility.2 |
| Database | MySQL | Structured storage for company data and content modules.2 |
| Frontend Logic | jQuery / three.js | Handling interactions, animations, and 3D rendering.2 |
| Traffic Protocol | HTTP/3 | The latest web protocol for reduced latency and faster asset streaming.2 |
| Analytics | Google Tag Manager | Centralized management of tracking and site performance data.2 |

The use of HTTP/3 is a particularly forward-looking choice. By utilizing the QUIC transport protocol, HTTP/3 reduces the overhead of establishing connections, which is critical for delivering the large 3D and video assets required by the site.2 This technological sophistication indicates an organization that is "tech-savvy" and open to solutions that improve data management and customer engagement.2

### **Compliance and Security Architecture**

Operating across multiple global hubs, including Geneva, Dubai, and Singapore, Montfort must navigate a complex regulatory environment.1 The digital platform is designed to be compliant with international data protection laws, including:

* **GDPR:** The General Data Protection Regulation of the EU.4  
* **UAE Federal Decree-Law No. 45:** The data protection law of the United Arab Emirates.4  
* **Regional Regulations:** Standards in India, Turkey, and the DIFC (Dubai International Financial Centre).4

Montfort uses an internally developed, digitized platform to onboard counterparties, ensuring that all business partners meet its ethical and compliance standards.4 This digitized framework is supported by global compliance platforms that analyze corporate structures and Ultimate Beneficial Owners (UBOs), reflecting a deep-seated commitment to transparency and ethical conduct.4

## **Evaluation of Creative and Technical Excellence**

The quality of the mont-fort.com website has been recognized by the global creative community, specifically through its performance on the Awwwards platform.13 As a "Site of the Day" (SOTD), the platform was evaluated by a jury of international design and development experts.

### **Jury Metrics and Peer Feedback**

The evaluation system for Awwwards focuses on four key areas: Design, Usability, Creativity, and Content. The Montfort site achieved an overall score of 7.62, with particularly strong performance in Creativity (7.85) and Design (7.67).13

| Evaluator | Role | Design | Usability | Creativity | Content | Total |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| Lukas Rudrof | Webdesigner | 10 | 9 | 9 | 9 | 9.40 |
| Guillermo Vazquez | Senior Front-End Dev | 9 | 9 | 9 | 9 | 9.00 |
| Florent BOLO | CEO/Creative Dev | 8 | 10 | 7 | 8 | 8.55 |
| Victor Work | Creative Dev/Designer | 7 | 10 | 7 | 9 | 7.65 |

The high "Usability" scores from senior developers like Florent BOLO and Victor Work (both 10/10) suggest that the technical optimizations—such as DRACO compression and KTX2 texturing—were highly effective in making a complex 3D environment accessible and intuitive.13 The feedback from the jury underscores the site's success in blending high-end design with functional precision, a reflection of the Yann Montfort Agency's mission to "relate the authenticity of the ancient place to the modernity of our century".14

## **Strategic Brand Positioning and Digital Real Estate**

The Montfort brand is not only a digital entity but is deeply rooted in physical locations and high-end real estate ventures. The firm’s presence in Hudson Square, Manhattan, where a 149-unit residential development is planned via Global Holdings and MAG Partners, highlights its connection to high-value capital projects.15

### **The Yann Montfort Agency Influence**

While the website mont-fort.com represents the global trading group, the name "Montfort" is also associated with top-tier interior and retail design through the Yann Montfort Agency.14 The agency's work for brands like Hugo & Victor and the "L'Esprit de Taillevent" concept in Tokyo emphasizes a commitment to "unseen designs, beautifully crafted".14 This shared brand ethos of luxury, precision, and authenticity likely influences the digital aesthetic of the Montfort Group, where "every detail" is emphasized with "elegance and precision".14

The challenge of "rethinking and harmonizing" decoration to make spaces welcoming is mirrored in the digital realm by the use of "video transition assets" to mask DOM shifts, ensuring the "decoration" of the digital space remains seamless and welcoming to institutional visitors.14

## **Global Connectivity and Maritime Logistics**

Montfort’s maritime division, Montfort Maritime, is a critical component of its "Connectivity" pillar. This division’s operational excellence is mirrored in its support for Mercy Ships. The synergy between a global energy trader and a floating hospital ship is found in their shared reliance on maritime technology and global supply chain management.1

### **The "Global Mercy" and Future Capacity**

The introduction of the *Global Mercy* in 2022 represents a significant leap in surgical capacity. This purpose-built hospital ship is designed to provide safe and clean healthcare services to various African nations, with an estimated 150,000 lives to be changed over its 50-year lifespan.5 Montfort's involvement with such a long-term, high-impact project demonstrates a commitment to "sustainable growth" that mirrors its business strategy.1

The logistical discipline required to operate these vessels is immense, involving a dedicated crew of skilled surgeons and volunteers who perform complex procedures like maxillofacial surgery and orthopedic corrections.5 This level of operational rigor is what Montfort aims to reflect in its own "internal matrix" of technical capabilities.3

## **Conclusion: The Synthesis of Tech and Discipline**

The Montfort Group’s digital ecosystem is a high-performance manifestation of its core corporate philosophy. By meticulously procuring and optimizing raw digital assets—from DRACO-compressed geometries to 8k GPU-compressed textures—the organization has created a platform that is as operationally disciplined as it is visually inspiring.3

The integration of advanced web protocols like HTTP/3 and the strategic use of video transitions to mask layout shifts demonstrate a sophisticated understanding of modern user experience requirements.2 Furthermore, the prominent display of its philanthropic partnerships with Mercy Ships, Alsama, The Doyenne Initiative, and Hope for Cancer Kids ensures that the group’s "Commitment" to social impact is woven into the very fabric of its digital identity.1

As Montfort continues to evolve its "proactive operations" and expand its "skills grid," its digital presence will likely remain a critical tool for communicating clarity, efficiency, and innovation to a global audience.3 The synthesis of high-end creative engineering and rigorous operational standards positions the Montfort Group as a leader in the digital transformation of the commodity trading sector, proving that "discipline isn't something you drum in; it's the natural outcome of solid training, good systems, and sound logic".3

#### **Works cited**

1. Who we are \- Montfort Group, accessed May 4, 2026, [https://mont-fort.com/who-we-are/](https://mont-fort.com/who-we-are/)  
2. MONTFORT Company Overview, Contact Details & Competitors \- LeadIQ, accessed May 4, 2026, [https://leadiq.com/c/montfort/60ed9c2cb27cefd863a02709](https://leadiq.com/c/montfort/60ed9c2cb27cefd863a02709)  
3. How Montfort Turns Discipline into a Strategic Asset, accessed May 4, 2026, [https://mont-fort.com/news/how-montfort-turns-discipline-into-a-strategic-asset/](https://mont-fort.com/news/how-montfort-turns-discipline-into-a-strategic-asset/)  
4. Montfort Group, accessed May 4, 2026, [https://mont-fort.com](https://mont-fort.com)  
5. Mercy Ships Switzerland Logo & Brand Assets (SVG, PNG and vector) \- Brandfetch, accessed May 4, 2026, [https://brandfetch.com/mercyships.ch](https://brandfetch.com/mercyships.ch)  
6. Mercy Ships, accessed May 4, 2026, [https://www.mercyships.org.uk/](https://www.mercyships.org.uk/)  
7. Mercy Ships: Home, accessed May 4, 2026, [https://www.mercyships.org/](https://www.mercyships.org/)  
8. MERCY SHIPS NZ Logo & Brand Assets (SVG, PNG and vector) \- Brandfetch, accessed May 4, 2026, [https://brandfetch.com/mercyships.org.nz](https://brandfetch.com/mercyships.org.nz)  
9. Alsama Project \- A world-class education for refugee… | Alsama Project, accessed May 4, 2026, [https://alsamaproject.com/](https://alsamaproject.com/)  
10. Who we are | Alsama Project, accessed May 4, 2026, [https://alsamaproject.com/who-we-are](https://alsamaproject.com/who-we-are)  
11. Cambridge collaborates to support refugee education, accessed May 4, 2026, [https://www.cambridge.org/news-and-insights/world-refugee-day-2024](https://www.cambridge.org/news-and-insights/world-refugee-day-2024)  
12. NGO | Doyenne Initiative | Postgraduate Fellowships for Women, accessed May 4, 2026, [https://www.doyenneinitiative.org/](https://www.doyenneinitiative.org/)  
13. Montfort \- Awwwards SOTD, accessed May 4, 2026, [https://www.awwwards.com/sites/montfort](https://www.awwwards.com/sites/montfort)  
14. English \- Agence Yann Montfort, accessed May 4, 2026, [https://yannmontfort.paris/en/author/yannmontfort/](https://yannmontfort.paris/en/author/yannmontfort/)  
15. 149-Unit Residential Development Planned For 122 Varick Street \- New York YIMBY, accessed May 4, 2026, [https://newyorkyimby.com/2026/05/149-unit-residential-development-planned-for-122-varick-street-in-hudson-square-manhattan.html](https://newyorkyimby.com/2026/05/149-unit-residential-development-planned-for-122-varick-street-in-hudson-square-manhattan.html)

[image1]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAYCAYAAADDLGwtAAAA5klEQVR4XmNgGNSAB4jF0AWRgSMQ/wTi/0C8B00OA8gA8RMgbkWXQAc2DBBT/dAl0EE5EL8FYk10CWaooC8QiwPxGiA+wADxEByAFFwA4nYgToOyfwHxJGRF8kB8C4grgZgRKpbAAPEx3H0sQLycAeI7RZggAxb3gRggAZB7QJpAAERjuA/kcJAV6TABIJAG4gcMaO6DKfREEgOF328gDgJiSyAuBAnqMECshjmanwESZV+B2BiIq4HYBSQB8mUOEF8E4rlAvBuIA4H4ChDvBOJeIGYFKYQBWCoBBToIgCRFkPgjEAAAHLgn/hbkvHMAAAAASUVORK5CYII=>

[image2]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAYCAYAAADOMhxqAAAAtklEQVR4XmNgGAWDFbACsTgQS6JhAWRFIMANxBOA+C8Q/8eC90DVgAE/VOA8ENsCsTwQLwXit0BsyQCxgQemmJEBYvIVIBaDCQKBMRB/AmJPJDEw0GSAmJSDJm4DxL+B2BdNHCzwDYhN0cTTGSAGgQxEASANDxkg7oQBTiDeAcRzgJgFSRwMdID4BpQGAZCfyoD4IgPE8xgApCALiM8A8SwgPgDEM4FYCEkNVsDBAHEWiB4FFAEA0dMdWUBW2+0AAAAASUVORK5CYII=>

[image3]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAmwAAAAiCAYAAADiWIUQAAABxUlEQVR4Xu3cT6uMUQDH8SMspEgUSroslJ3ybyMrylJW/pT3QElh5wUQ2bCyoVjJC8DOlnegbGysrPE7PXNzOpop9z6N6c7nU9/mmXOeplmezplnSgEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg/3iX9vSDAADMx+n0KD1NZ7u5A+lZutmNAwAspZV+YA42pTfpcnqVdjRzp9KHdDidacYBAJbO0XQxfe0n5uBOc1132aptaV/6nE6mS2nL6k0AAItuJZ1IW7vxMXzpB9ZpbxmOOGd91yPpWnrcT8T9dC+9SDfKsBsHALDQ6uKm/p6r7kR9mozVnaixjLlg+5heprvpdTfX21WmL8a2T16nzQMALIz3ZVgErXqezpdxjwpnLdj2T2l3+Xsx9TYdmlw/SbeaOQCADetnOte8v50eNu9b/aKqbXNzX2/Wgu1f1O8KALB0vqcLk+ur6Vs6Xv4cGY6hLtj63bK1aHcC60MD9WgUAGDDu16GpzjrUeiVdLAMfya7s71pjerOXf3sX+lHGZ7OXI9jZfjdWv1ftQdl3EUlAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACyR35VyLmEM528fAAAAAElFTkSuQmCC>

[image4]: <data:image/png;base64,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>