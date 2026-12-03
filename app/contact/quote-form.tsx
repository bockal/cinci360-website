"use client";

import { useQuoteSent } from "../quote-confirmation";

export default function QuoteForm() {
  const sent = useQuoteSent();
  if (sent) {
    return (
      <div className="contact-confirmation" role="status">
        <p className="eyebrow">Message sent</p>
        <h2>Thanks. We’ll be in touch.</h2>
        <p>Your project details are on their way to Aubrey. You can email plans or attachments to <a href="mailto:aubrey@cinci360.com">aubrey@cinci360.com</a>.</p>
      </div>
    );
  }

  return (
    <form action="https://formsubmit.co/aubrey@cinci360.com" method="POST">
      <input type="hidden" name="_subject" value="New Cinci360 project inquiry" />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_next" value="https://cinci360.com/contact?sent=1#contact" />
      <input type="text" name="_honey" className="form-honeypot" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label>Your name<input name="name" required autoComplete="name" placeholder="Jane Smith" /></label>
      <label>Email address<input name="email" type="email" required autoComplete="email" placeholder="jane@company.com" /></label>
      <label>Company <span>Optional</span><input name="company" autoComplete="organization" placeholder="Organization" /></label>
      <label>Tell us about the project<textarea name="project" required placeholder="Building type, location, approximate size and deliverables…" /></label>
      <button type="submit" className="button button-gold">Request my survey quote</button>
    </form>
  );
}
