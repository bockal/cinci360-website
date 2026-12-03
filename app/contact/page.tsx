import type { Metadata } from "next";
import QuoteForm from "./quote-form";
import "../contact-form.css";

export const metadata: Metadata = {
  title: "Request a Quote",
  description: "Tell Cinci360 about your building, location and reality capture or Building Intelligence project.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main>
      <section id="contact" className="contact" aria-labelledby="quote-title">
        <div>
          <p className="eyebrow">Cinci360 project inquiries</p>
          <h1 id="quote-title">Get a quote for your building.</h1>
          <p>Tell Aubrey where the building is, roughly how large it is and what your team needs. An address is enough to start. Plans are optional.</p>
          <a href="mailto:aubrey@cinci360.com">aubrey@cinci360.com</a><br />
          <a href="tel:+15138007366">Call 513-800-7366</a>
        </div>
        <QuoteForm />
      </section>
    </main>
  );
}
