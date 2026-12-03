import Image from "next/image";
import { HomepageProof } from "./homepage-proof";
import QuoteConfirmation from "./quote-confirmation";
import "./homepage.css";

const appUrl = "https://app.cinci360.com";
const imagePath = "/images/building-intelligence";

const layers = [
  {
    name: "Object Intelligence",
    promise: "Know what’s inside.",
    image: "hp-floral",
    visual: "objects",
    description: "Identify, locate and organize products, assets and equipment. Review scan detections and counts against site records.",
    uses: ["Locate products or equipment", "Review captured object counts", "Create a searchable asset record"],
  },
  {
    name: "Engineering Intelligence",
    promise: "Know what fits.",
    image: "service-bay",
    visual: "geometry",
    description: "Use measured geometry to evaluate clearances, layouts and potential changes.",
    uses: ["Test layout and storage scenarios", "Review dimensions and clearances", "Support scan-to-BIM and planning"],
  },
  {
    name: "Knowledge Intelligence",
    promise: "Know what to do next.",
    image: "aurora",
    visual: "insights",
    description: "Give teams and compatible AI agents spatial evidence they can use to answer practical questions.",
    uses: ["Guide visitors and staff with connected assistants", "Review evidence for operational improvements", "Analyze visitor activity where tracking is enabled"],
  },
] as const;

const deliverables = [
  ["Recurring AI findings", "Orchid displays drew interest. Review whether the pricing signs were easy to find."],
  ["Spatial analytics", "See where visitors went, paused and interacted when the experience collects those events."],
  ["Recommendations", "Use the findings to prioritize changes to layout, merchandising or staffing."],
] as const;

const demos = [
  {
    title: "Ecommerce", site: "Hyde Park Floral", image: "hp-floral",
    description: "Walk the flower shop in 3D and explore its interactive storefront.",
    href: "https://posycutflowers.com/", action: "Visit the 3D shop",
  },
  {
    title: "Geospatial Services / Field Survey", site: "Service Bay", image: "service-bay",
    description: "Explore a captured vehicle service bay and its measured layout. Confirm critical dimensions in the field.",
    href: `${appUrl}/walk/?b=kia-service-bay&w=walk-f1-v2`, action: "Open field survey",
  },
  {
    title: "Insurance Documentation / Reports", site: "Cincinnati Junior Rowing Club", image: "cjrc",
    description: "Review the boathouse’s building report and geometry for insurance discussions. Site verification and appraisal are separate steps.",
    href: `${appUrl}/buildings/cjrc2026/walk-f1-v4/building_report`, action: "Read building report",
  },
  {
    title: "Robotics Training", site: "Aurora Rec Center", image: "aurora",
    description: "Explore a real layout that could inform robot navigation and simulation. Training assets and physics require validation.",
    href: `${appUrl}/walk/?b=aurora-rec-center&w=walk-f1-v5`, action: "Open 3D preview",
    status: "Training demo unavailable",
  },
];

const bridge = [
  ["Real-world capture", "Photography and LiDAR"],
  ["Digital twin", "Geometry, objects and visual evidence"],
  ["Agent Bridge", "Read-only access through MCP"],
  ["Compatible AI agents", "Search and interpret the evidence"],
  ["Business decisions", "Review options and plan next steps"],
] as const;

const economics = [
  ["Build retail faster", "Start with a capture of your store and its fixtures, then add a catalog and shopping features."],
  ["Reduce development costs", "Reuse imagery and geometry across projects. Retain building evidence for replacement-cost estimates by qualified professionals."],
  ["Simulate the real world", "Use captured layouts as a starting point for robotics, navigation or operations training. Physics and simulation readiness require validation."],
  ["Bring spaces to life", "Develop interactive sales guides, historical characters, trainers or brand ambassadors. Celebrity likenesses require licensing and separate development."],
  ["Preserve what exists", "Record physical assets and existing conditions before loss, renovation or replacement."],
  ["Capture once. Reuse it.", "Carry the same digital environment into new applications as business needs evolve."],
] as const;

const homeSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://cinci360.com/#website",
  url: "https://cinci360.com/",
  name: "Cinci360",
  publisher: { "@id": "https://cinci360.com/#organization" },
  inLanguage: "en-US",
};

export default function Home() {
  return (
    <main className="bi-home" id="main-content" tabIndex={-1}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema).replace(/</g, "\\u003c") }} />
      <section id="top" className="bi-hero bi-dark" aria-labelledby="bi-title">
        <div className="bi-wrap bi-hero-layout">
          <div className="bi-hero-copy">
            <p className="bi-kicker">Cinci360 platform</p>
            <h1 id="bi-title">Building<br className="bi-desktop-break" /> Intelligence</h1>
            <p className="bi-tagline">Capture reality. Unlock intelligence. Build beyond it.</p>
            <p>Immersive 3D environments and spatial tools help you understand, operate and improve real places. Powered by Cinci360’s reality capture, LiDAR surveying and scan-to-engineering services.</p>
            <div className="bi-actions">
              <span className="bi-button bi-unavailable"><span aria-hidden="true">◷</span> Mount Adams tour pending</span>
              <a className="bi-button bi-outline" href="#platform">Explore the platform <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <figure className="bi-hero-placeholder">
            <div className="bi-map" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /></div>
            <figcaption>
              <span>Mount Adams · Cincinnati, Ohio</span>
              <strong>Aerial image placeholder</strong>
              <small>Planned guided experience with Nicholas Longworth</small>
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="platform" className="bi-band bi-dark bi-platform" aria-labelledby="bi-platform-title">
        <div className="bi-wrap">
          <div className="bi-heading bi-centered">
            <p className="bi-kicker">The Cinci360 platform</p>
            <h2 id="bi-platform-title">One capture. A living digital environment.</h2>
            <p>A navigable, photorealistic view of a real place, with measured geometry and object data where available.</p>
          </div>
          <div className="bi-layer-grid">
            {layers.map((layer) => (
              <article className="bi-layer" key={layer.name}>
                <div className={`bi-layer-image bi-layer-${layer.visual}`}>
                  <Image src={`${imagePath}/${layer.image}.webp`} alt="" fill sizes="(max-width: 720px) 36vw, 170px" />
                  <span aria-hidden="true" />
                </div>
                <div className="bi-layer-copy">
                  <h3>{layer.name}</h3>
                  <p><strong>{layer.promise}</strong></p>
                  <p>{layer.description}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="bi-platform-link"><a href={`${appUrl}/`}>Open Building Intelligence <span aria-hidden="true">↗</span></a></p>
        </div>
      </section>

      <section id="services" className="bi-band bi-light bi-value" aria-labelledby="bi-value-title">
        <div className="bi-wrap">
          <h2 className="bi-rule-heading" id="bi-value-title">How Building Intelligence creates value</h2>
          <div className="bi-three">
            {layers.map((layer) => (
              <article className="bi-paper-card" key={layer.name}>
                <h3>{layer.name}</h3>
                <ul className="bi-checklist">
                  {layer.uses.map((use) => <li key={use}>{use}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <h2 className="bi-rule-heading bi-owner-title" id="bi-owners">What owners get</h2>
          <p className="bi-context">Illustrative deliverables. Findings, reporting cadence and analytics depend on the project scope, available evidence and validated tracking.</p>
          <div className="bi-three">
            {deliverables.map(([title, example]) => (
              <article className="bi-paper-card" key={title}><h3>{title}</h3><p>{example}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section id="demos" className="bi-band bi-light bi-demos" aria-labelledby="bi-demos-title">
        <div className="bi-wrap">
          <div className="bi-heading bi-split-heading">
            <div><p className="bi-kicker">Experience Building Intelligence</p><h2 id="bi-demos-title">Interactive demonstrations</h2></div>
            <p>Explore four real captures and see how the same spatial foundation supports different kinds of work.</p>
          </div>
          <div className="bi-demo-grid">
            {demos.map((demo) => (
              <article className="bi-demo" key={demo.title}>
                <Image src={`${imagePath}/${demo.image}.webp`} alt="" width={720} height={440} sizes="(max-width: 540px) 96vw, (max-width: 1000px) 46vw, 24vw" />
                <div className="bi-demo-copy">
                  <p className="bi-kicker">{demo.site}</p>
                  <h3>{demo.title}</h3>
                  <p>{demo.description}</p>
                  {demo.status && <p className="bi-demo-status">{demo.status}</p>}
                  <a className="bi-button bi-ink-button" href={demo.href} aria-label={`${demo.action} — ${demo.site}`}>{demo.action} <span aria-hidden="true">↗</span></a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="spatial-data" className="bi-band bi-dark bi-data" aria-labelledby="bi-data-title">
        <div className="bi-wrap bi-data-layout">
          <div className="bi-orb" aria-hidden="true"><i /><i /><i /><i /><i /></div>
          <div className="bi-heading">
            <p className="bi-kicker">The richness of spatial data</p>
            <h2 id="bi-data-title">A whole world beneath the surface.</h2>
            <p>Like a galaxy inside a marble, a digital twin gives you a single view into layers of imagery, geometry, depth, objects and spatial relationships.</p>
            <p className="bi-data-amount"><strong>100M×</strong><span>illustrative data volume</span></p>
            <p>Compare a <b>1 TB spatial dataset</b> with a <b>10 KB email</b> in decimal units. The ratio compares file sizes only. The usable knowledge depends on how the capture is processed and validated.</p>
          </div>
        </div>
      </section>

      <section id="agent-bridge" className="bi-band bi-light bi-bridge" aria-labelledby="bi-bridge-title">
        <div className="bi-wrap">
          <div className="bi-heading">
            <p className="bi-kicker">Cinci360 Agent Bridge · Powered by MCP</p>
            <h2 id="bi-bridge-title">Turn spatial knowledge into actionable business decisions.</h2>
            <p>The Model Context Protocol (MCP) gives compatible AI agents a standard way to ask questions about approved captures and retrieve the spatial evidence behind their answers.</p>
          </div>
          <ol className="bi-bridge-flow" aria-label="From real-world capture to business decisions">
            {bridge.map(([title, detail]) => (
              <li key={title}><strong>{title}</strong><span>{detail}</span></li>
            ))}
          </ol>
          <div className="bi-three bi-bridge-tools">
            <article className="bi-paper-card"><h3>Find evidence</h3><p>Search rooms or photographed objects and retrieve supporting photos and locations where available.</p></article>
            <article className="bi-paper-card"><h3>Check geometry</h3><p>Query floor areas, openings or distances where source data permits. Review the capture’s accuracy status and validate critical measurements on site.</p></article>
            <article className="bi-paper-card"><h3>Review options</h3><p>For example, compare equipment layouts using available geometry. The project team validates assumptions, clearances and decisions.</p></article>
          </div>
          <p className="bi-context bi-bridge-link"><a href={`${appUrl}/connector/`}>See how to connect an AI agent <span aria-hidden="true">↗</span></a></p>
        </div>
      </section>

      <section id="economics" className="bi-band bi-dark bi-economics" aria-labelledby="bi-economics-title">
        <div className="bi-wrap">
          <div className="bi-heading">
            <p className="bi-kicker">The economics of Building Intelligence</p>
            <h2 id="bi-economics-title">Why rebuild a world that already exists?</h2>
            <p>One real-world capture can support a storefront, engineering work, insurance documentation, simulation and AI-enabled experiences. The time and cost savings depend on what your project can reuse.</p>
          </div>
          <div className="bi-three bi-economics-grid">
            {economics.map(([title, copy]) => (
              <article key={title}><h3>{title}</h3><p>{copy}</p></article>
            ))}
          </div>
        </div>
      </section>

      <HomepageProof />

      <section id="contact" className="bi-dark bi-contact" aria-labelledby="bi-contact-title">
        <div className="bi-wrap bi-contact-layout">
          <div>
            <h2 id="bi-contact-title">Let’s capture what’s next.</h2>
            <p>Tell us about your building, location and project goals.</p>
            <QuoteConfirmation />
          </div>
          <div className="bi-actions">
            <a className="bi-button bi-gold-button" href="/contact">Request a quote <span aria-hidden="true">↗</span></a>
            <a className="bi-button bi-outline" href="tel:+15138007366">Call 513-800-7366</a>
          </div>
        </div>
      </section>
      <p className="bi-brand-line">Real spaces. Rich data. Actionable intelligence.</p>
    </main>
  );
}
