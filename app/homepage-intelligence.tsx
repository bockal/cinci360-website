import Image from "next/image";
import CopyMcpUrl from "./copy-mcp-url";
import "./homepage-intelligence.css";

const assetPath = "/images/building-intelligence";
const serverUrl = "https://app.cinci360.com/mcp";
const setupUrl = "https://app.cinci360.com/connector/";

const environment = [
  "3D geometry and dimensions",
  "Spatial relationships",
  "Identified objects and assets",
  "Measurements and clearances",
  "Layouts and capacity",
  "Operational context",
  "Searchable spatial evidence",
] as const;

const tools = [
  ["query_lidar", "Inspect LiDAR returns and obstructions"],
  ["measure_between_features", "Measure between verified BIM features"],
  ["query_building_geometry", "Review building geometry and openings"],
  ["search_objects", "Find captured objects and BIM elements"],
  ["get_accuracy_gate", "Check a capture’s measurement status"],
  ["navigate_to_location", "Find an object in a supported walkthrough"],
] as const;

const iconPaths = {
  cost: "M4 6c0-2 3-3 6-3s6 1 6 3-3 3-6 3-6-1-6-3Zm0 0v4c0 2 3 3 6 3m-6-3v4c0 2 3 3 6 3m-6-3v4c0 2 3 3 6 3m3-9c0-2 2-3 5-3s5 1 5 3-2 3-5 3-5-1-5-3Zm0 0v6c0 2 2 3 5 3s5-1 5-3v-6",
  clock: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-5v5l-3 2",
  box: "m12 2 9 5v10l-9 5-9-5V7l9-5ZM3 7l9 5 9-5m-9 5v10",
  people: "M15 7a3 3 0 1 0 0-.01M4 8a3 3 0 1 0 6 0 3 3 0 0 0-6 0Zm-2 12v-2a5 5 0 0 1 10 0v2m2-4a4 4 0 0 1 8 1v3",
  shop: "M4 10v10h16V10M2 10l3-6h14l3 6c0 2-4 3-6 0-2 3-6 3-8 0-2 3-6 2-6 0Zm8 10v-5h4v5",
  robot: "M12 3v3M6 6h12a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3Zm3 6h.01m6 0h.01M9 16h6",
  shield: "M12 22c6-3 8-7 8-15l-8-4-8 4c0 8 2 12 8 15Zm-3-10 2 2 4-4",
  layers: "m12 3 10 5-10 5L2 8l10-5Zm10 9-10 5-10-5m20 4-10 5-10-5",
  email: "M3 5h18v14H3V5Zm0 1 9 7 9-7",
} as const;

type IconName = keyof typeof iconPaths;

function Icon({ name }: { name: IconName }) {
  return <svg className="bi-intel-icon" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={iconPaths[name]} /></svg>;
}

const benefits = [
  ["cost", "Replacement-cost planning"],
  ["clock", "Faster storefront development"],
  ["box", "Simulations based on real spaces"],
  ["people", "Historical or licensed celebrity agents"],
] as const;

const economics = [
  ["shop", "Build retail faster", "Start with a capture of your store and fixtures, then add a catalog and shopping features."],
  ["clock", "Reduce development costs", "Reuse captured geometry, imagery and object data across projects."],
  ["robot", "Simulate the real world", "Use captured layouts for robotics and operations planning. Validate physics and simulation readiness."],
  ["people", "Bring spaces to life", "Develop interactive guides, historical characters and trainers. Celebrity likenesses require licensing and separate development."],
  ["shield", "Preserve what exists", "Record assets and existing conditions before loss, renovation or replacement."],
  ["layers", "Capture once. Reuse it.", "Adapt the same captured environment as business needs evolve."],
] as const;

function TwinStack() {
  return (
    <div className="bi-twin-stack" aria-hidden="true">
      <span className="bi-twin-points" />
      <span className="bi-twin-heat" />
      <span className="bi-twin-grid" />
      <span className="bi-twin-photo">
        <Image src={`${assetPath}/service-bay.webp`} alt="" fill sizes="260px" />
      </span>
    </div>
  );
}

function BridgeArt() {
  return (
    <svg className="bi-bridge-art" viewBox="0 0 240 100" width="240" height="100" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="bi-bridge-gold" x2="0" y2="1">
          <stop stopColor="#52371a" />
          <stop offset=".49" stopColor="#b68a41" />
          <stop offset="1" stopColor="#68461f" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#bi-bridge-gold)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 77C64 3 176 3 229 77M15 82c55-68 155-68 210 0M4 93c70-44 162-44 232 0M4 86c70-44 162-44 232 0" />
        <path d="M37 57v11m19-26v19m20-30v24m21-31v27m23-28v27m23-26v27m21-20v24m20-13v19m19-4v11" strokeWidth="2.2" />
      </g>
    </svg>
  );
}

export default function HomepageIntelligence() {
  return (
    <>
      <section id="spatial-data" className="bi-band bi-dark bi-data" aria-labelledby="bi-data-title">
        <div className="bi-wrap bi-data-story">
          <div className="bi-data-intro">
            <p className="bi-kicker">The richness of spatial data</p>
            <h2 id="bi-data-title">An entire world of knowledge hiding in plain sight.</h2>
            <p>A single capture can preserve the imagery, geometry, objects and relationships of a real place.</p>
          </div>
          <Image className="bi-data-marble" src={`${assetPath}/galaxy-marble.webp`} alt="" width={480} height={480} sizes="(max-width: 760px) 45vw, 230px" />
          <div className="bi-data-compare">
            <div className="bi-email">
              <p><Icon name="email" /><strong>10 KB email</strong></p>
              <p className="bi-email-body"><b>Subject</b> Service Bay<br /><i>“The bay is 24 feet wide.”</i></p>
            </div>
            <span className="bi-compare-versus">vs.</span>
            <div className="bi-data-amount">
              <strong>100,000,000×</strong>
              <span>illustrative data volume</span>
              <p>1 TB spatial dataset ÷ 10 KB email</p>
            </div>
          </div>
          <div className="bi-data-twin">
            <TwinStack />
            <div className="bi-environment">
              <h3><Icon name="box" />Building Intelligence Environment</h3>
              <ul>{environment.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          </div>
        </div>
        <p className="bi-wrap bi-data-note">Illustrative email and file sizes in decimal units. The ratio measures data volume. Usable knowledge depends on processing, evidence and validation.</p>
      </section>

      <section id="agent-bridge" className="bi-band bi-light bi-bridge" aria-labelledby="bi-bridge-title">
        <div className="bi-wrap">
          <div className="bi-bridge-layout">
            <div className="bi-bridge-copy">
              <p className="bi-kicker">Powered by the Cinci360 MCP server</p>
              <h2 id="bi-bridge-title">The Cinci360 Agent Bridge</h2>
              <p className="bi-bridge-tagline">Turn spatial knowledge into actionable business decisions.</p>
              <p>Compatible AI agents can use the Model Context Protocol (MCP) to search approved captures, check measurements and navigate to evidence. The server provides read-only access.</p>
              <div className="bi-bridge-actions">
                <a className="bi-button bi-ink-button" href={setupUrl}>
                  MCP setup guide <span aria-hidden="true">↗</span>
                </a>
                <CopyMcpUrl url={serverUrl} />
              </div>
              <p className="bi-mcp-note">Server URL for MCP clients <code>{serverUrl}</code></p>
            </div>
            <ol className="bi-bridge-flow" aria-label="From real-world capture to AI agents">
              <li className="bi-bridge-stage bi-capture-stage">
                <strong>Real-world capture <span aria-hidden="true">→</span> Digital twin</strong>
                <Image
                  src={`${assetPath}/capture-to-digital-twin.webp`}
                  alt="Illustration of a Cinci360 technician using a laser scanner as a floor plan overlays the workspace."
                  width={580}
                  height={280}
                  sizes="(max-width: 520px) 93vw, (max-width: 825px) 55vw, 360px"
                />
              </li>
              <li className="bi-bridge-crossing">
                <strong>The Agent Bridge <span>(MCP)</span></strong>
                <BridgeArt />
                <span>Search · Measure · Navigate</span>
              </li>
              <li className="bi-bridge-stage">
                <strong>AI agents</strong>
                <Image src={`${assetPath}/ai-agent.webp`} alt="" width={400} height={400} sizes="170px" />
              </li>
            </ol>
            <div className="bi-mcp-tools">
              <h3>Agent capabilities <span>(MCP tools)</span></h3>
              <ul>
                {tools.map(([name, description]) => <li key={name}><code>{name}</code><span>{description}</span></li>)}
              </ul>
            </div>
          </div>
          <div className="bi-benefits">
            <h3>Business benefits</h3>
            <ul>{benefits.map(([icon, title]) => <li key={title}><Icon name={icon} />{title}</li>)}</ul>
          </div>
          <p className="bi-bridge-note">Tool coverage varies by capture. Check its accuracy status and validate critical dimensions on site. Simulation and embodied agents require project-specific setup and validation.</p>
        </div>
      </section>

      <section id="economics" className="bi-band bi-dark bi-economics" aria-labelledby="bi-economics-title">
        <div className="bi-wrap bi-economics-layout">
          <div className="bi-economics-copy">
            <p className="bi-kicker">The economics of Building Intelligence</p>
            <h2 id="bi-economics-title">Why rebuild a world that already exists?</h2>
            <p>Use one capture as the starting point for a storefront, engineering work, insurance documentation or an interactive experience. Savings depend on what your project can reuse.</p>
          </div>
          <ul className="bi-economics-grid">
            {economics.map(([icon, title, copy]) => (
              <li key={title}><Icon name={icon} /><div><h3>{title}</h3><p>{copy}</p></div></li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
