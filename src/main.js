
import * as THREE from 'three';
import gsap from 'gsap';
import Lenis from 'lenis';
import './style.css';
import { projects } from './project.js';

// ========================================
// DEEPALI SINGH — CREATIVE PORTFOLIO
// 01. Cinematic 3D Hero
// ========================================

document.querySelector('#app').innerHTML = `
  <main class="portfolio">

    <nav class="navbar">
      <a href="#" class="brand">DS<span>.</span></a>

      <div class="nav-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#work">Work</a>
        <a href="#expertise">Expertise</a>
        <a href="#digital">Digital</a>
        <a href="#contact">Contact</a>
      </div>

      <a href="mailto:sr5862715@gmail.com" class="nav-contact">
        LET'S TALK <span>↗</span>
      </a>
    </nav>

    <section class="hero" id="home">

      <div class="hero-grid"></div>
      <div class="hero-glow"></div>

      <div class="hero-top">
        <span>INDEPENDENT CREATIVE DESIGNER</span>
        <span>PORTFOLIO © 2026</span>
      </div>

      <div id="webgl-container"></div>





      <div class="hero-content">
        <div class="eyebrow">
          <span class="eyebrow-line"></span>
          WELCOME TO MY CREATIVE WORLD
        </div>

        <h1 class="hero-title">
          <span>Deepali</span>
          <span class="surname">Singh</span>
        </h1>

        <p class="hero-description">
          I create distinctive brand identities, expressive campaign visuals and
          refined digital experiences that give every idea a memorable presence.
        </p>

        <div class="hero-actions">
          <a href="#work" class="gold-button">
            EXPLORE MY WORK <span>↗</span>
          </a>

          <span class="hero-role">BRAND IDENTITY · CAMPAIGNS · DIGITAL DESIGN</span>
        </div>
      </div>

      <div class="hero-bottom">
        <div class="scroll-indicator">
          <span class="scroll-line"></span>
          SCROLL TO EXPLORE
        </div>

        <div class="hero-coordinate">23°01' N — 72°34' E</div>

        <div class="interaction-hint">
          MOVE YOUR CURSOR TO EXPLORE
        </div>
      </div>

    </section>

   
<section class="about-section" id="about" data-theme="teal">

  <div class="about-layout">

    <!-- LEFT: INTERACTIVE PORTRAIT -->

    <div class="about-visual" id="about-visual">

      <div class="about-orbit orbit-one"></div>
      <div class="about-orbit orbit-two"></div>
      <div class="about-orbit orbit-three"></div>

      <div class="about-image-frame">
        <img
          src="/images/deepali.png"
          alt="Deepali Singh"
          class="about-portrait"
        />

        <div class="portrait-caption">
          <span>THE CREATIVE MIND</span>
          <span>DS. / 2026</span>
        </div>
      </div>

      <div class="about-floating-label label-one">
        <span>✳</span> CREATIVITY
      </div>

      <div class="about-floating-label label-two">
        VISUAL STORYTELLING <span>↗</span>
      </div>

      <div class="about-number">01</div>

    </div>

    <!-- RIGHT: ABOUT CONTENT -->

    <div class="about-copy">

      <span class="section-label">
        01 / GET TO KNOW ME
      </span>

      <h2>
        Hello, I'm
        <span>Deepali Singh.</span>
      </h2>

      <div class="about-divider"></div>

      <h3>
        A creative mind with a passion
        for meaningful visual experiences.
      </h3>

      <p>
        I am a creative designer who enjoys transforming
        ideas into thoughtful and visually engaging designs.
        My approach combines creativity, aesthetics,
        typography and attention to detail.
      </p>

      <p>
        From building distinctive brand identities to
        designing digital experiences and packaging,
        I believe every visual should communicate
        something meaningful.
      </p>

      <div class="about-values">

        <div class="about-value">
          <span>01</span>
          <strong>Creative Thinking</strong>
        </div>

        <div class="about-value">
          <span>02</span>
          <strong>Visual Storytelling</strong>
        </div>

        <div class="about-value">
          <span>03</span>
          <strong>Attention to Detail</strong>
        </div>

      </div>

      <a href="#expertise" class="about-button">
        EXPLORE MY EXPERTISE <span>↗</span>
      </a>

    </div>

  </div>

</section>

    

<section class="work-section visual-showcase" id="work" data-theme="plum">
  <div class="visual-archive-backdrop" aria-hidden="true">
    <span>VISUAL ARCHIVE</span>
    <i class="visual-orbit visual-orbit-one"></i><i class="visual-orbit visual-orbit-two"></i><i class="visual-orbit visual-orbit-three"></i>
  </div>
  <div class="work-heading visual-showcase-heading">
    <div>
      <span class="section-label">02 / THE COMPLETE VISUAL ARCHIVE</span>
      <h2>Every idea has<br><span>a visual story.</span></h2>
      <p>A curated selection of visual campaigns, brand communication and creative experiments.</p>
    </div>
    <div class="work-count"><strong>10</strong><i>/ ${projects.filter(project => project.img).length}</i><span>SELECTED VISUAL STORIES</span></div>
  </div>
  <div class="work-grid visual-project-grid" id="featured-projects">
    ${projects.filter(project => project.img).slice(0, 10).map(project => `
      <article class="work-card visual-project-card" data-project-reveal>
        <a class="work-image-link" href="${project.img}" target="_blank" rel="noopener" aria-label="Open ${project.title}">
          <img src="${project.img}" alt="${project.title}" loading="lazy">
          <span class="work-open">VIEW PROJECT ↗</span>
          <span class="visual-project-index">${project.n} / 57</span>
        </a>
        <div class="work-card-meta"><span>VISUAL DESIGN</span><span>2026</span></div>
        <h3>${project.title}</h3><p>${project.desc}</p>
      </article>
    `).join('')}
  </div>
  <div class="work-view-more">
    <div>
      <span class="section-label">THE COMPLETE COLLECTION · ${projects.filter(project => project.img).length} VISUAL PROJECTS</span>
      <h3>There is more to explore.</h3>
      <p>Explore all 57 poster campaigns, brand stories and visual experiments.</p>
    </div>
    <a class="archive-button" href="/archive.html">VIEW ALL PROJECTS <span>↗</span></a>
  </div>
</section>

<section class="expertise-section" id="expertise" data-theme="blue">

  <div class="expertise-header">
    <span class="section-label">03 / CREATIVE EXPERTISE</span>

    <h2>
      Creativity meets
      <span>purpose & precision.</span>
    </h2>

    <p>
      Exploring ideas and transforming them into
      meaningful visual experiences.
    </p>
  </div>

  <div class="expertise-grid">

    <article class="expertise-card">
      <span class="card-number">01</span>
      <div class="card-icon icon-brand" aria-hidden="true"><span>✳</span></div>
      <h3>Brand Identity</h3>
      <p>Logo Design · Branding · Guidelines · Stationery</p>
      <span class="card-arrow">↗</span>
    </article>

    <article class="expertise-card">
      <span class="card-number">02</span>
      <div class="card-icon icon-print" aria-hidden="true"><span>▤</span></div>
      <h3>Print Design</h3>
      <p>Brochures · Posters · Flyers · Editorials</p>
      <span class="card-arrow">↗</span>
    </article>

    <article class="expertise-card">
      <span class="card-number">03</span>
      <div class="card-icon icon-marketing" aria-hidden="true"><span>◈</span></div>
      <h3>Marketing Design</h3>
      <p>Advertising · Campaigns · Banners · Promotions</p>
      <span class="card-arrow">↗</span>
    </article>

    <article class="expertise-card">
      <span class="card-number">04</span>
      <div class="card-icon icon-social" aria-hidden="true"><span>◎</span></div>
      <h3>Social Media</h3>
      <p>Instagram · Carousels · Thumbnails · Digital Ads</p>
      <span class="card-arrow">↗</span>
    </article>

    <article class="expertise-card">
      <span class="card-number">05</span>
      <div class="card-icon icon-package" aria-hidden="true"><span>◇</span></div>
      <h3>Packaging Design</h3>
      <p>Packaging · Labels · Product Mockups</p>
      <span class="card-arrow">↗</span>
    </article>

    <article class="expertise-card">
      <span class="card-number">06</span>
      <div class="card-icon icon-visual" aria-hidden="true"><span>✧</span></div>
      <h3>Visual Design</h3>
      <p>Typography · Color Theory · Photo Editing · Composition</p>
      <span class="card-arrow">↗</span>
    </article>

  </div>

  <div class="software-section">
    <div class="software-heading" data-reveal>
      <span class="section-label">04 / TOOLS & TECHNOLOGY</span>
      <h2>Creative tools.<br><span>Endless possibilities.</span></h2>
      <p>A toolkit for turning ideas into polished visual identities, campaigns and digital experiences.</p>
    </div>
    <div class="software-grid">
      <div class="software-card" data-reveal><span class="software-logo logo-ps" aria-label="Adobe Photoshop logo">Ps</span><h3>Photoshop</h3><span>ADOBE</span></div>
      <div class="software-card" data-reveal><span class="software-logo logo-ai" aria-label="Adobe Illustrator logo">Ai</span><h3>Illustrator</h3><span>ADOBE</span></div>
      <div class="software-card" data-reveal><span class="software-logo logo-figma" aria-label="Figma logo"><i></i><i></i><i></i><i></i><i></i></span><h3>Figma</h3><span>DESIGN TOOL</span></div>
      <div class="software-card" data-reveal><span class="software-logo logo-canva" aria-label="Canva logo">C</span><h3>Canva</h3><span>DESIGN TOOL</span></div>
      <div class="software-card" data-reveal><span class="software-logo logo-corel" aria-label="CorelDRAW logo">Cr</span><h3>CorelDRAW</h3><span>COREL</span></div>
    </div>
  </div>

</section>

<section class="digital-section" id="digital" data-theme="mint">
  <div class="digital-backdrop" aria-hidden="true"><span>DIGITAL / CREATIVE</span><i></i><b></b><em></em></div>
  <div class="digital-heading" data-reveal>
    <span class="section-label">05 / DIGITAL & APPLICATION PROJECTS</span>
    <h2>Beyond the canvas.<br><em>Into interaction.</em></h2>
    <p>Selected work created across CorelDRAW, Figma and Adobe Illustrator.</p>
  </div>
  <div class="digital-project-grid">
    <a class="digital-project-card flowset-card" href="/projects/flowset-brochure.pdf" target="_blank" rel="noopener" data-reveal>
      <span class="digital-project-number">01 / CORELDRAW · BROCHURE</span>
      <div class="digital-project-art"><span class="digital-art-orbit"></span><strong>FLOWSET</strong><small>PRODUCT BROCHURE · COREL DRAW</small><i>↗</i></div>
      <div class="digital-project-info"><h3>CorelDRAW — Flowset Brochure</h3><p>Product brochure layout and visual presentation.</p><span>VIEW PDF ↗</span></div>
    </a>
    <a class="digital-project-card corel-banner-card" href="/projects/bhagvat-hardware-banner.pdf" target="_blank" rel="noopener" data-reveal aria-label="Open Bhagvat Hardware and Electronics banner PDF">
      <span class="digital-project-number">02 / CORELDRAW · CLIENT BANNER</span>
      <div class="digital-project-image corel-banner-preview"><img src="/projects/bhagvat-hardware-banner-preview.jpg" alt="Bhagvat Hardware and Electronics promotional banner featuring PVC, UPVC and SWR pipe fittings" loading="lazy"><span class="banner-preview-tag">PDF · PRINT BANNER</span></div>
      <div class="digital-project-info"><h3>CorelDRAW — Bhagvat Hardware</h3><p>Promotional banner design for Bhagvat hardware and electronics, showcasing PVC, UPVC and SWR pipe fittings.</p><span>VIEW FULL BANNER PDF ↗</span></div>
    </a>
    <a class="digital-project-card figma-card" href="https://www.figma.com/proto/st4rlsD1KWEDKsS7jyagZZ/Untitled?node-id=0-1&t=EUnpEzV0u51WsYix-1" target="_blank" rel="noopener" data-reveal>
      <span class="digital-project-number">03 / FIGMA · INTERACTIVE PROTOTYPE</span>
      <div class="digital-project-art"><span class="figma-mark"><i></i><i></i><i></i><i></i><i></i></span><strong>FIGMA</strong><small>DIGITAL EXPERIENCE</small><i>↗</i></div>
      <div class="digital-project-info"><h3>Figma — Digital Project</h3><p>Explore the interactive prototype and interface concept.</p><span>VIEW PROTOTYPE ↗</span></div>
    </a>
    <a class="digital-project-card illustrator-project-card" href="/projects/illustrator-uprise.webp" target="_blank" rel="noopener" data-reveal>
      <span class="digital-project-number">04 / ADOBE ILLUSTRATOR · LOGOTYPE</span>
      <div class="digital-project-image"><img src="/projects/illustrator-uprise.webp" alt="Uprise logotype project" loading="lazy"></div>
      <div class="digital-project-info"><h3>Illustrator — Uprise</h3><p>Expressive logotype and lettering exploration.</p><span>VIEW ARTWORK ↗</span></div>
    </a>
    <a class="digital-project-card illustrator-project-card" href="/projects/illustrator-kaige.webp" target="_blank" rel="noopener" data-reveal>
      <span class="digital-project-number">05 / ADOBE ILLUSTRATOR · TYPE DESIGN</span>
      <div class="digital-project-image"><img src="/projects/illustrator-kaige.webp" alt="Kaige display typeface project" loading="lazy"></div>
      <div class="digital-project-info"><h3>Illustrator — Kaige</h3><p>Display typography and visual identity exploration.</p><span>VIEW ARTWORK ↗</span></div>
    </a>
    <a class="digital-project-card illustrator-project-card" href="/projects/illustrator-tusky-tooth.webp" target="_blank" rel="noopener" data-reveal>
      <span class="digital-project-number">06 / ADOBE ILLUSTRATOR · SYMBOL</span>
      <div class="digital-project-image"><img src="/projects/illustrator-tusky-tooth.webp" alt="Tusky Tooth symbol project" loading="lazy"></div>
      <div class="digital-project-info"><h3>Illustrator — Tusky Tooth</h3><p>Bold, minimal character and symbol design.</p><span>VIEW ARTWORK ↗</span></div>
    </a>
    <a class="digital-project-card illustrator-project-card" href="/projects/illustrator-shalu-monogram.webp" target="_blank" rel="noopener" data-reveal>
      <span class="digital-project-number">07 / ADOBE ILLUSTRATOR · MONOGRAM</span>
      <div class="digital-project-image"><img src="/projects/illustrator-shalu-monogram.webp" alt="SG Shalu monogram design" loading="lazy"></div>
      <div class="digital-project-info"><h3>Illustrator — SG Shalu</h3><p>Monogram and designer identity concept.</p><span>VIEW ARTWORK ↗</span></div>
    </a>
    <a class="digital-project-card illustrator-project-card" href="/projects/illustrator-seahorse.webp" target="_blank" rel="noopener" data-reveal>
      <span class="digital-project-number">08 / ADOBE ILLUSTRATOR · BRAND SYMBOL</span>
      <div class="digital-project-image"><img src="/projects/illustrator-seahorse.webp" alt="Seahorse brand symbol project" loading="lazy"></div>
      <div class="digital-project-info"><h3>Illustrator — Seahorse</h3><p>Elegant animal-inspired brand mark and symbol.</p><span>VIEW ARTWORK ↗</span></div>
    </a>
  </div>
  <div class="digital-footnote"><span>CORELDRAW · FIGMA · ADOBE ILLUSTRATOR</span><span>MORE DIGITAL WORK IN PROGRESS ↗</span></div>
</section>

<section class="contact-section" id="contact" data-theme="amber">
  <div class="contact-atmosphere" aria-hidden="true"></div>
  <div class="contact-art" aria-hidden="true">
    <div class="contact-art-grid"></div>
    <div class="contact-sculpture">
      <div class="sculpture-halo"></div>
      <div class="sculpture-ring ring-a"></div>
      <div class="sculpture-ring ring-b"></div>
      <div class="sculpture-ring ring-c"></div>
      <div class="sculpture-core"></div>
      <div class="sculpture-shard shard-a"></div>
      <div class="sculpture-shard shard-b"></div>
      <div class="sculpture-shard shard-c"></div>
      <span class="sculpture-orbit-dot dot-a"></span>
      <span class="sculpture-orbit-dot dot-b"></span>
    </div>
    <span class="contact-art-caption">IDEAS INTO FORM <i>✳</i> 2026</span>
  </div>
  <div class="contact-copy" data-reveal>
    <span class="section-label">06 / START A CONVERSATION</span>
    <h2>Have an idea<br><em>worth making?</em></h2>
    <p>From the first spark to the final detail, let's create visuals that make your next idea impossible to overlook.</p>
    <a class="contact-cta" href="mailto:sr5862715@gmail.com?subject=Project%20Enquiry%20for%20Deepali%20Singh">LET'S CREATE TOGETHER <span>↗</span></a>
    <span class="contact-response-note">FOR BRANDING · CAMPAIGNS · DIGITAL DESIGN</span>

    <div class="contact-details" data-reveal>
      <a class="contact-detail contact-email" href="mailto:sr5862715@gmail.com">
        <span class="contact-detail-label">EMAIL</span>
        <span class="contact-detail-value">sr5862715@gmail.com <b>↗</b></span>
      </a>
      <a class="contact-detail contact-linkedin" href="https://www.linkedin.com/in/deepali-sarvendra-singh-286015403?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer">
        <span class="contact-detail-label">LINKEDIN</span>
        <span class="contact-detail-value">Connect with Deepali <b>↗</b></span>
      </a>
      <div class="contact-detail">
        <span class="contact-detail-label">BASED IN</span>
        <span class="contact-detail-value">Surat, Gujarat, India</span>
      </div>
      <div class="contact-detail">
        <span class="contact-detail-label">AVAILABILITY</span>
        <span class="contact-detail-value"><i class="availability-dot"></i> Freelance &amp; Full-time</span>
      </div>
    </div>
  </div>
  <div class="contact-bottom"><span>AVAILABLE FOR FREELANCE &amp; FULL-TIME OPPORTUNITIES</span><span>DS. / 2026</span></div>
</section>
    <footer>
      <span>DEEPALI SINGH © 2026</span>
      <a href="mailto:sr5862715@gmail.com">SR5862715@GMAIL.COM ↗</a>
    </footer>

  </main>
`;

// ========================================
// STABLE PAGE ENTRY — prevent browser scroll restoration
// ========================================

if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
if (!window.location.hash) window.scrollTo(0, 0);

// ========================================
// LENIS — SMOOTH SCROLL
// ========================================

const lenis = new Lenis({
  duration: 1.2,
  smoothWheel: true
});

function smoothScroll(time) {
  lenis.raf(time);
  requestAnimationFrame(smoothScroll);
}

requestAnimationFrame(smoothScroll);

// ========================================
// THREE.JS — 3D WORLD
// ========================================

const container = document.querySelector('#webgl-container');

const scene = new THREE.Scene();
scene.background = null;
scene.fog = new THREE.FogExp2('#080806', 0.045);

const camera = new THREE.PerspectiveCamera(
  38,
  window.innerWidth / window.innerHeight,
  0.1,
  100
);

camera.position.set(0, 0, 10.6);

const renderer = new THREE.WebGLRenderer({
  antialias: true,
  alpha: true,
  powerPreference: 'high-performance'
});

const heroBounds = container.getBoundingClientRect();
renderer.setSize(heroBounds.width || window.innerWidth, heroBounds.height || window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.3;

container.appendChild(renderer.domElement);

// ========================================
// LIGHTING
// ========================================

scene.add(new THREE.AmbientLight(0xffffff, 0.65));

const goldLight = new THREE.PointLight(0xd9a441, 85, 30);
goldLight.position.set(3, 3, 5);
scene.add(goldLight);

const warmLight = new THREE.PointLight(0xffd78a, 55, 25);
warmLight.position.set(-4, -2, 3);
scene.add(warmLight);

const backLight = new THREE.PointLight(0x8c5b19, 75, 25);
backLight.position.set(0, 3, -5);
scene.add(backLight);

// ========================================
// KINETIC CRYSTAL SCULPTURE — glass prism + flowing metallic fins (no orbit rings)
const sculptureGroup = new THREE.Group();
scene.add(sculptureGroup);
sculptureGroup.position.set(2.05, -0.02, 0);
sculptureGroup.scale.setScalar(1.02);

const crystalMaterial = new THREE.MeshPhysicalMaterial({
  color: 0xb9d9d7,
  metalness: 0.28,
  roughness: 0.12,
  transmission: 0.42,
  thickness: 1.8,
  clearcoat: 1,
  clearcoatRoughness: 0.08,
  ior: 1.38,
  transparent: true,
  opacity: 0.92,
  emissive: 0x123c3b,
  emissiveIntensity: 0.34
});
const goldMaterial = new THREE.MeshStandardMaterial({
  color: 0xd9b36d, metalness: 0.94, roughness: 0.19,
  emissive: 0x4e2e0d, emissiveIntensity: 0.28
});
const paleGoldMaterial = new THREE.MeshStandardMaterial({
  color: 0xf2d59a, metalness: 0.91, roughness: 0.16
});
const darkMetalMaterial = new THREE.MeshStandardMaterial({
  color: 0x345b5b, metalness: 0.88, roughness: 0.22
});

// Central cut-glass crystal
const crystal = new THREE.Mesh(new THREE.IcosahedronGeometry(1.12, 1), crystalMaterial);
crystal.rotation.set(0.22, 0.3, 0.12);
sculptureGroup.add(crystal);
const crystalEdges = new THREE.LineSegments(
  new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.12, 1)),
  new THREE.LineBasicMaterial({ color: 0xe8d2a1, transparent: true, opacity: 0.55 })
);
crystalEdges.rotation.copy(crystal.rotation);
sculptureGroup.add(crystalEdges);

// Three sweeping, open-ended metal ribbons — sculptural, not circular rings
function addRibbon(points, radius, material, segments = 110) {
  const curve = new THREE.CatmullRomCurve3(points.map(([x, y, z]) => new THREE.Vector3(x, y, z)));
  const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, segments, radius, 12, false), material);
  sculptureGroup.add(mesh);
  return mesh;
}
const ribbonA = addRibbon([
  [-1.55,-0.95,0.35],[-1.2,-0.2,0.72],[-0.45,0.85,0.52],[0.45,1.35,0.05],[1.18,0.8,-0.38],[1.55,-0.25,-0.62],[1.18,-1.05,-0.32]
], 0.075, goldMaterial);
const ribbonB = addRibbon([
  [-1.25,1.05,-0.48],[-0.65,0.48,-0.78],[0.1,-0.12,-0.95],[0.95,-0.72,-0.55],[1.48,-0.55,0.22],[0.95,0.28,0.78],[0.18,0.92,0.82]
], 0.052, paleGoldMaterial);
const ribbonC = addRibbon([
  [-0.95,-1.25,-0.25],[-0.22,-0.95,0.65],[0.55,-0.35,1.02],[1.12,0.45,0.55],[0.7,1.12,-0.22],[-0.18,1.18,-0.72]
], 0.038, darkMetalMaterial);

// Floating faceted accents
const shardGroup = new THREE.Group();
sculptureGroup.add(shardGroup);
const shardSpecs = [
  { p: [-1.72,0.72,0.18], s: [0.25,0.58,0.22], r: [0.2,0.4,-0.45], m: paleGoldMaterial },
  { p: [1.72,0.85,-0.25], s: [0.2,0.48,0.18], r: [-0.5,0.2,0.55], m: goldMaterial },
  { p: [1.35,-1.25,0.38], s: [0.18,0.38,0.2], r: [0.6,-0.3,0.8], m: darkMetalMaterial }
];
const shards = shardSpecs.map((spec) => {
  const mesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.55, 0), spec.m);
  mesh.position.set(...spec.p);
  mesh.scale.set(...spec.s);
  mesh.rotation.set(...spec.r);
  shardGroup.add(mesh);
  return mesh;
});

const crystalCore = new THREE.Mesh(
  new THREE.SphereGeometry(0.13, 32, 32),
  new THREE.MeshStandardMaterial({ color: 0xffe4ad, metalness: 0.72, roughness: 0.12, emissive: 0xd18b2c, emissiveIntensity: 1.4 })
);
sculptureGroup.add(crystalCore);

// FLOATING PARTICLES
// ========================================

const particleCount = 1400;
const particlePositions = new Float32Array(particleCount * 3);

for (let i = 0; i < particleCount; i++) {
  particlePositions[i * 3] = (Math.random() - 0.5) * 22;
  particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 16;
  particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 12;
}

const particleGeometry = new THREE.BufferGeometry();

particleGeometry.setAttribute(
  'position',
  new THREE.BufferAttribute(particlePositions, 3)
);

const particleMaterial = new THREE.PointsMaterial({
  color: 0xd5aa5c,
  size: 0.022,
  transparent: true,
  opacity: 0.72,
  sizeAttenuation: true
});

const particles = new THREE.Points(
  particleGeometry,
  particleMaterial
);

scene.add(particles);

// ========================================
// MOUSE INTERACTION
// ========================================

let mouseX = 0;
let mouseY = 0;
let targetX = 0;
let targetY = 0;

window.addEventListener('pointermove', (event) => {
  mouseX = (event.clientX / window.innerWidth - 0.5) * 2;
  mouseY = (event.clientY / window.innerHeight - 0.5) * 2;
});

// ========================================
// CINEMATIC INTRO — opacity/clip reveals only; preserve the CSS layout
gsap.set('.hero-content', { opacity: 0 });
gsap.set('.navbar, .hero-top, .hero-bottom', { opacity: 0 });

gsap.timeline({ delay: 0.18 })
  .to('.hero-content', {
    opacity: 1,
    duration: 1.05,
    ease: 'power2.out'
  })
  .to('.navbar, .hero-top, .hero-bottom', {
    opacity: 1,
    duration: 0.85,
    stagger: 0.12,
    ease: 'power2.out'
  }, '-=0.45');

gsap.fromTo('.hero-title span',
  { y: 34, opacity: 0, clipPath: 'inset(0 0 35% 0)' },
  {
    y: 0,
    opacity: 1,
    clipPath: 'inset(0 0 0% 0)',
    duration: 1.15,
    stagger: 0.16,
    ease: 'power3.out',
    delay: 0.24,
    clearProps: 'clipPath,transform'
  }
);

// ========================================
// ANIMATION LOOP
// ========================================

const clock = new THREE.Clock();

function animate() {
  const elapsed = clock.getElapsedTime();

  targetX += (mouseX - targetX) * 0.035;
  targetY += (mouseY - targetY) * 0.035;

  sculptureGroup.rotation.y = elapsed * 0.095 + targetX * 0.10;
  sculptureGroup.rotation.x = Math.sin(elapsed * 0.28) * 0.075 + targetY * 0.055;
  sculptureGroup.rotation.z = Math.sin(elapsed * 0.21) * 0.055;
  crystal.rotation.y = elapsed * 0.16;
  crystal.rotation.x = 0.22 + Math.sin(elapsed * 0.24) * 0.08;
  crystalEdges.rotation.copy(crystal.rotation);
  ribbonA.rotation.y = Math.sin(elapsed * 0.24) * 0.12;
  ribbonB.rotation.x = Math.cos(elapsed * 0.2) * 0.1;
  ribbonC.rotation.z = Math.sin(elapsed * 0.18) * 0.08;
  shards.forEach((shard, index) => {
    shard.rotation.x += 0.0018 * (index + 1);
    shard.rotation.y += 0.0022 * (index + 1);
  });
  crystalCore.scale.setScalar(1 + Math.sin(elapsed * 2.1) * 0.13);

  sculptureGroup.position.y = (window.innerWidth < 600 ? 0.05 : -0.02)
    + Math.sin(elapsed * 0.42) * 0.075;
  sculptureGroup.position.x = (window.innerWidth < 600 ? 0.82 : window.innerWidth < 900 ? 1.75 : 2.05)
    + targetX * 0.035;

  camera.position.x += (targetX * 0.10 - camera.position.x) * 0.018;
  camera.position.y += (-targetY * 0.10 - camera.position.y) * 0.018;

  camera.lookAt(0, 0, 0);

  particles.rotation.y = elapsed * 0.012;
  particles.rotation.x = Math.sin(elapsed * 0.1) * 0.04;


  renderer.render(scene, camera);

  requestAnimationFrame(animate);
}

animate();

// ========================================
// RESPONSIVE RESIZE
// ========================================

function resizeHeroRenderer() {
  const bounds = container.getBoundingClientRect();
  const width = Math.max(1, bounds.width || window.innerWidth);
  const height = Math.max(1, bounds.height || window.innerHeight);

  camera.aspect = width / height;
  camera.position.z = width < 600 ? 11.8 : width < 900 ? 11.2 : 10.6;
  sculptureGroup.position.x = width < 600 ? 0.82 : width < 900 ? 1.75 : 2.05;
  sculptureGroup.position.y = width < 600 ? 0.05 : -0.02;
  sculptureGroup.scale.setScalar(width < 600 ? 0.50 : width < 900 ? 0.88 : 1.02);
  camera.updateProjectionMatrix();

  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.65));
}

window.addEventListener('resize', resizeHeroRenderer);
if ('ResizeObserver' in window) {
  const heroResizeObserver = new ResizeObserver(resizeHeroRenderer);
  heroResizeObserver.observe(container);
}
resizeHeroRenderer();


/* ======================================
   ABOUT — INTERACTIVE 3D TILT
====================================== */

const aboutVisual = document.querySelector('#about-visual');

if (aboutVisual) {

  aboutVisual.addEventListener('pointermove', (event) => {

    const rect = aboutVisual.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * 12;
    const rotateX = (0.5 - y) * 10;

    aboutVisual.style.setProperty('--about-x', `${rotateY}deg`);
    aboutVisual.style.setProperty('--about-y', `${rotateX}deg`);

  });

  aboutVisual.addEventListener('pointerleave', () => {
    aboutVisual.style.setProperty('--about-x', '0deg');
    aboutVisual.style.setProperty('--about-y', '0deg');
  });

}

/* ABOUT SCROLL REVEAL */

const aboutObserver = new IntersectionObserver((entries) => {

  entries.forEach((entry) => {

    if (entry.isIntersecting) {

      gsap.fromTo(
        '.about-copy',
        {
          opacity: 0,
          y: 45
        },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: 'power3.out'
        }
      );

      gsap.fromTo(
        '.about-visual',
        {
          opacity: 0,
          x: -45
        },
        {
          opacity: 1,
          x: 0,
          duration: 1.3,
          ease: 'power3.out'
        }
      );

      aboutObserver.disconnect();

    }

  });

}, { threshold: 0.2 });

if (aboutVisual) {
  aboutObserver.observe(aboutVisual);
}



// ========================================
// SCROLL REVEALS — CINEMATIC ENTRANCES
// ========================================
const revealItems = document.querySelectorAll('[data-reveal], .about-copy, .about-visual, .expertise-card');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -35px 0px' });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}


// VISUAL ARCHIVE — STAGGERED BOTTOM-TO-TOP REVEAL
const featuredProjectCards = document.querySelectorAll('[data-project-reveal]');
if ('IntersectionObserver' in window && featuredProjectCards.length) {
  const projectRevealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const card = entry.target;
      const index = Number(card.dataset.projectIndex || 0);
      gsap.to(card, { opacity: 1, y: 0, rotateX: 0, scale: 1, duration: 1.05,
        delay: index * 0.075, ease: 'power3.out', overwrite: true });
      observer.unobserve(card);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -45px 0px' });
  featuredProjectCards.forEach((card, index) => {
    card.dataset.projectIndex = String(index % 5);
    projectRevealObserver.observe(card);
  });
} else {
  featuredProjectCards.forEach(card => { card.style.opacity = '1'; card.style.transform = 'none'; });
}

// Cleanup smooth scrolling is handled by Lenis.
