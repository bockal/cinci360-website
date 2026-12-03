import Image from "next/image";
import { Fragment } from "react";
import "./reviews.css";

const people = [
  ["Aubrey", "Founder · Reality Capture", "/assets/team/aubrey.jpg"],
  ["Steve", "Field Operations", "/assets/team/steve.jpg"],
  ["Courtney", "Project Support", "/assets/team/courtney.jpg"],
  ["Nolan", "Field Technician", "/assets/team/nolan.jpeg"],
];
const reviews = [
  { quote: "Aubrey was amazing to work with. We loved our finished product! She created a virtual tour of The Bell Event Centre, which is extremely helpful for our guests and potential clients. Highly recommend!", name: "Alexis Brickner · Bell Event Centre" },
  { quote: "Aubrey did a 360 tour of our shop and warehouse. She was thorough, professional and talented. We are very excited that we now have a virtual 3D tour for our customers!", name: "Baroque Violin Shop" },
  { quote: "Aubrey is such a great person to work with—very helpful and great at answering questions about her process. I will recommend her service to my colleagues.", name: "Ron Biernat" },
];
const reviewPhotos = [
  { src: "/assets/reviews/field-review-1.jpg", alt: "Cinci360 project team with a survey camera at an Estée Lauder facility", caption: "Project team · Cinci360", position: "center" },
  { src: "/assets/reviews/field-review-2.jpg", alt: "Cinci360 technician operating a Matterport camera outside a Kia dealership", caption: "Retail capture · Cinci360", position: "center" },
  { src: "/assets/reviews/field-review-dayton.jpg", alt: "Reality-capture survey of the Dayton Art Institute", caption: "Dayton Art Institute · Cinci360", position: "center" },
  { src: "/assets/reviews/field-review-nippert.jpg", alt: "Reality-capture survey of Nippert Stadium in Cincinnati", caption: "Nippert Stadium · Cinci360", position: "center" },
];
const logos = [
  ["80acres.jpg", "80 Acres Farms"], ["84-51.jpg", "84.51°"], ["fc-cincinnati.png", "FC Cincinnati"],
  ["aac.jpg", "AAC"], ["cartridge-brewing.jpg", "Cartridge Brewing"], ["change-up.png", "ChangeUp"],
  ["cincinnati-observatory.jpg", "Cincinnati Observatory"], ["cjrc.jpg", "Cincinnati Junior Rowing Club"],
  ["core-impact.png", "Core Impact"], ["dwell513.jpg", "Dwell513"], ["kroger.jpg", "Kroger"],
  ["lithco-restoration.jpg", "Lithco Restoration"], ["livful.png", "LivFul"], ["pad.jpg", "PAD"],
  ["ppl.png", "PPL"], ["vts.png", "VTS"], ["women-empowered.png", "Women Empowered"], ["1628.png", "1628"],
];

export function HomepageProof() {
  return <>
    <section id="projects" className="bi-case-study"><div className="bi-wrap"><p>Reality capture and scan to engineering in the field</p><a href="/projects/estee-lauder-plant">Read the Estée Lauder case study ↗</a></div></section>
    <section id="field-videos" className="section" aria-labelledby="field-videos-heading" style={{maxWidth: "1200px", margin: "0 auto"}}><div className="section-heading"><p className="eyebrow">From the Field · Video</p><h2 id="field-videos-heading">See what building data can reveal.</h2><p>Explore practical ideas in reality capture, digital twins and building intelligence, then see how Cinci360 can help with your next project.</p></div><div style={{display:"flex",flexWrap:"wrap",gap:"2rem",alignItems:"center"}}><div style={{flex:"0 1 330px",width:"100%",maxWidth:"330px",aspectRatio:"9 / 16",background:"#111",borderRadius:"14px",overflow:"hidden"}}><iframe title="Cinci360 featured YouTube Short about building intelligence" src="https://www.youtube-nocookie.com/embed/iBXu5pB-O0o" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen style={{border:0,width:"100%",height:"100%"}} /></div><div style={{flex:"1 1 250px"}}><h3>Building intelligence, explained.</h3><p>Watch our latest featured video and discover how 3D capture helps document existing conditions and support better building decisions.</p><p><a className="button button-gold" href="https://www.youtube.com/@cinci360" target="_blank" rel="noopener noreferrer">Explore the Cinci360 YouTube channel ↗</a></p><p><a className="text-link" href="/contact">Discuss your building project ↗</a></p></div></div></section>
    <section className="clients" aria-label="Cinci360 clients">
      <p className="eyebrow">Trusted across Cincinnati and beyond</p>
      <ul className="bi-wrap bi-client-grid">
        {logos.map(([file, name]) => (
          <li key={file}><img src={`/assets/logos/${file}`} alt={name} loading="lazy" decoding="async" /></li>
        ))}
      </ul>
    </section>
    <section id="team" className="section team"><div className="team-copy"><p className="eyebrow">Cinci360 field team</p><h2>National reach.<br/>Field-proven expertise.</h2><p>With technicians based in Miami, New York, Cincinnati and Denver, our team supports multi-site and one-off projects nationwide using consistent capture standards across architecture, construction, insurance and manufacturing.</p></div><div className="team-grid">{people.map(p=><article key={p[0]}><div className="portrait">{p[2]?<Image src={p[2]} alt={p[0]} fill sizes="300px"/>:<span>SB</span>}</div><h3>{p[0]}</h3><p>{p[1]}</p></article>)}</div></section>
    <section id="reviews" className="reviews"><div className="reviews-heading"><div><p className="eyebrow">Five stars on Google</p><h2>5.0 · Google reviews</h2><p>Customer stories and field photos from Cinci360.</p></div><a className="google-reviews-link" href="https://www.google.com/maps/place/Cinci360+3D+Laser+Survey+%26+Blueprint+Provider" target="_blank" rel="noreferrer">Read the reviews on Google ↗</a></div><div className="review-track" aria-label="Google reviews and Cinci360 field photos">{reviewPhotos.map((photo,index)=><Fragment key={photo.src}><figure className="review-photo"><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 700px) 82vw, 350px" style={{objectPosition: photo.position}}/><figcaption>{photo.caption}</figcaption></figure>{reviews[index]&&<article className="review-card"><span className="review-stars" aria-label="5 out of 5 stars">★★★★★</span><blockquote>“{reviews[index].quote}”</blockquote><div className="review-meta"><p>{reviews[index].name}</p><a href="https://www.google.com/maps/place/Cinci360+3D+Laser+Survey+%26+Blueprint+Provider" target="_blank" rel="noreferrer">Verified on Google ↗</a></div></article>}</Fragment>)}</div><p className="review-hint">Scroll to see more →</p></section>
  </>;
}
