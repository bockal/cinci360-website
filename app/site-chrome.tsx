"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import AnimatedBrand from "./animated-brand";
import QuoteConfirmation from "./quote-confirmation";
import "./site-chrome.css";
import "./homepage-chrome.css";

const primaryNav = [
  ["Building Intelligence", "https://app.cinci360.com/"],
  ["Floor Plans", "/floor-plans"],
  ["Scan to Engineering", "/scan-to-bim-revit-cad"],
  ["Due Diligence", "/due-diligence"],
  ["IT Services", "/it-services"],
] as const;

const socialLinks = [
  ["Sketchfab", "https://sketchfab.com/RCE", "digital-twin"],
  ["GitHub", "https://github.com/Cinci360-LLC", "github"],
  ["LinkedIn", "https://www.linkedin.com/in/aubrey", "linkedin"],
  ["YouTube", "https://www.youtube.com/@cinci360", "youtube"],
  ["Instagram", "https://www.instagram.com/cinci360/", "instagram"],
] as const;

function SocialIcon({ icon }: { icon: (typeof socialLinks)[number][2] }) {
  if (icon === "digital-twin") return <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2.5 21 7.5v9L12 21.5 3 16.5v-9L12 2.5Z"/><path d="m3 7.5 9 5 9-5M12 12.5v9"/><path d="m7.5 5 9 5"/></svg>;
  if (icon === "github") return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .8a11.2 11.2 0 0 0-3.5 21.8c.6.1.8-.2.8-.6v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.2-1.7-1.2-1.7-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 .1.6 2.5 3.3 1.8.1-.7.4-1.2.7-1.5-2.6-.3-5.3-1.3-5.3-5.6 0-1.2.4-2.2 1.2-3-.1-.3-.5-1.5.1-3 0 0 .9-.3 3.1 1.1.9-.3 1.9-.4 2.9-.4s2 .1 2.9.4c2.2-1.5 3.1-1.1 3.1-1.1.6 1.5.2 2.7.1 3 .8.8 1.2 1.8 1.2 3 0 4.3-2.7 5.3-5.3 5.6.4.4.8 1.1.8 2.2V22c0 .4.2.7.8.6A11.2 11.2 0 0 0 12 .8Z" /></svg>;
  if (icon === "linkedin") return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.9 7.8H1.5V22h3.4V7.8ZM3.2 2a2 2 0 1 0 0 4.1 2 2 0 0 0 0-4.1ZM22.5 14.1c0-4.2-2.2-6.2-5.2-6.2-2.4 0-3.5 1.3-4.1 2.3h-.1V7.8H9.8V22h3.4v-7c0-1.9.4-3.7 2.7-3.7 2.2 0 2.2 2.1 2.2 3.8V22h3.4v-7.9Z" /></svg>;
  if (icon === "youtube") return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23.3 7.1a3 3 0 0 0-2.1-2.2C19.3 4.4 12 4.4 12 4.4s-7.3 0-9.2.5A3 3 0 0 0 .7 7.1 31 31 0 0 0 .2 12a31 31 0 0 0 .5 4.9 3 3 0 0 0 2.1 2.2c1.9.5 9.2.5 9.2.5s7.3 0 9.2-.5a3 3 0 0 0 2.1-2.2 31 31 0 0 0 .5-4.9 31 31 0 0 0-.5-4.9ZM9.6 15.3V8.7l6.3 3.3-6.3 3.3Z" /></svg>;
  if (icon === "instagram") return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.2 2h9.6A5.2 5.2 0 0 1 22 7.2v9.6a5.2 5.2 0 0 1-5.2 5.2H7.2A5.2 5.2 0 0 1 2 16.8V7.2A5.2 5.2 0 0 1 7.2 2Zm0 2A3.2 3.2 0 0 0 4 7.2v9.6A3.2 3.2 0 0 0 7.2 20h9.6a3.2 3.2 0 0 0 3.2-3.2V7.2A3.2 3.2 0 0 0 16.8 4H7.2Zm4.8 3.8a4.2 4.2 0 1 1 0 8.4 4.2 4.2 0 0 1 0-8.4Zm0 2a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4Zm5-2.7a1 1 0 1 1 0 2.1 1 1 0 0 1 0-2.1Z" /></svg>;
  return <span aria-hidden="true">{icon}</span>;
}

function HeaderContact({ mobile = false, home = false, onClick }: { mobile?: boolean; home?: boolean; onClick?: () => void }) {
  return <div className={mobile ? "header-contact header-contact-mobile" : "header-contact"}>
    {home
      ? <a className="global-header-cta" href="/contact" onClick={onClick}>Request a quote</a>
      : <a className="global-header-cta" href="/contact" onClick={onClick}>Start a project</a>}
    <a className="header-whatsapp" href="https://wa.me/qr/YPZUSO4MFOSQO1?s=r" target="_blank" rel="noopener noreferrer" aria-label="Chat with Cinci360 on WhatsApp" onClick={onClick}>
      <img src="/images/whatsapp-qr.svg" width="64" height="64" alt="Cinci360 WhatsApp QR code"/>
    </a>
  </div>;
}

export function SiteHeader() {
  const home = usePathname() === "/";
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const services = useRef<HTMLDetailsElement>(null);

  const closeNav = () => {
    setOpen(false);
    if (services.current) services.current.open = false;
  };

  return <header className={home ? "global-header bi-header" : "global-header"} onKeyDown={(event) => {
    if (event.key !== "Escape") return;
    if (services.current?.open) {
      services.current.open = false;
      services.current.querySelector("summary")?.focus();
    } else if (open) {
      closeNav();
      menuButton.current?.focus();
    }
  }}>
    {home && <a className="bi-skip" href="#main-content">Skip to content</a>}
    <div className="header-brand"><AnimatedBrand/>{home && <span className="bi-brand-label">Building Intelligence</span>}</div>
    <button ref={menuButton} className={open?"global-menu-button open":"global-menu-button"} aria-label="Toggle site navigation" aria-expanded={open} aria-controls="site-primary-nav" onClick={() => open ? closeNav() : setOpen(true)}><span/><span/></button>
    <nav id="site-primary-nav" className={open?"global-nav open":"global-nav"} aria-label="Primary navigation">
      {home ? <>
        <a href="#platform" onClick={closeNav}>Platform</a>
        <a href="#demos" onClick={closeNav}>Demonstrations</a>
        <details className="bi-nav-services" ref={services} onBlur={(event) => {
          if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
        }}>
          <summary>Services</summary>
          <div>
            <Link href="/3d-laser-scanning-cincinnati" onClick={closeNav}>LiDAR Surveying</Link>
            {primaryNav.slice(1).map(([label, href]) => <Link key={href} href={href} onClick={closeNav}>{label}</Link>)}
          </div>
        </details>
        <a href="#projects" onClick={closeNav}>Projects</a>
        <a href="#team" onClick={closeNav}>About</a>
        <a href="/contact" onClick={closeNav}>Contact</a>
      </> : primaryNav.map(([label,href])=>href.startsWith("http")
        ? <a key={href} href={href} onClick={closeNav}>{label}</a>
        : <Link key={href} href={href} onClick={closeNav}>{label}</Link>)}
      <HeaderContact home={home} mobile onClick={closeNav}/>
    </nav>
    <HeaderContact home={home}/>
  </header>;
}

export function SiteFooter() {
  const home = usePathname() === "/";
  return <footer id={home ? "contact" : undefined} className="global-footer compact-footer">
    {home && <QuoteConfirmation />}
    <div className="compact-footer-main">
      <div>
        <strong>Cinci360 · Women-owned</strong>
      </div>
      <nav aria-label="Footer navigation">
        <Link href="/3d-laser-scanning-cincinnati">Laser Scanning</Link>
        <Link href="/scan-to-bim-revit-cad">Scan to Engineering</Link>
        <Link href="/due-diligence">Due Diligence</Link>
        <a href="https://app.cinci360.com/">Building Intelligence</a>
        <a className="footer-project-cta" href="/contact">Request a Survey</a>
      </nav>
      <nav className="compact-footer-social" aria-label="Social links">
        {socialLinks.map(([label,href,icon])=><a key={label} href={href} target="_blank" rel="noreferrer" aria-label={`Cinci360 on ${label}`} title={label}><SocialIcon icon={icon}/></a>)}
      </nav>
    </div>
    <div style={{textAlign:"center",fontSize:"0.75rem",padding:"0.5rem 1rem 1rem",opacity:0.75}}>
      © {new Date().getFullYear()} Cinci360 · <Link href="/answers">FAQ</Link>
    </div>
  </footer>;
}
