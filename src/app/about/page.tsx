import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn how Money Plus Associates helps customers understand and explore loan options in Bengaluru.",
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-grid">
          <div>
            <p className="page-kicker">About our consultancy</p>
            <h1>About Money Plus Associates</h1>
          </div>
          <p>Helping individuals and businesses navigate their financing requirements with clarity and personal attention.</p>
        </div>
      </section>

      <section className="section">
        <div className="container approach-grid">
          <p className="section-index">Our approach</p>
          <div>
            <h2>Understand first. Then explore the options.</h2>
            <p className="large-copy">
              Money Plus Associates acts as a loan consultancy and intermediary. We listen to the requirement,
              explain broad financing categories, and help customers understand possible next steps with a
              lending institution.
            </p>
            <p className="body-copy">
              We do not represent ourselves as a bank or lending institution. Loan availability, interest rates,
              eligibility and terms are determined by the relevant lending institution.
            </p>
          </div>
        </div>
      </section>

      <section className="section values-editorial">
        <div className="container">
          <p className="page-kicker">What matters to us</p>
          <div className="principles-grid">
            {[
              ["Transparency", "Clear communication about the enquiry process and the role of each party."],
              ["Personal Attention", "Time to understand the requirement rather than treating every customer the same."],
              ["Clear Communication", "Plain language, practical explanations and open discussion of next steps."],
              ["Responsible Guidance", "Helping customers make informed enquiries without creating false expectations."],
            ].map(([title, copy]) => (
              <article key={title}>
                <h2>{title}</h2>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section human-section">
        <div className="container human-grid">
          <figure>
            <Image src="/images/advisory.jpg" alt="A team member reviewing financial documents" fill sizes="(max-width: 800px) 100vw, 50vw" />
          </figure>
          <div>
            <p className="page-kicker">Personal assistance</p>
            <h2>A conversation can bring the next step into focus.</h2>
            <p>Our office serves customers from Rajajinagar and surrounding areas in Bengaluru. We keep the process approachable and centred on the customer&apos;s stated requirement.</p>
            <Link className="button button-primary" href="/contact">Talk to Our Team</Link>
          </div>
        </div>
      </section>

      <section className="closing-section">
        <div className="container closing-grid">
          <div><p className="page-kicker">Looking for options</p><h2>Looking for the right financing option?</h2></div>
          <div><p>Share the purpose and broad details of your requirement. We can help explain the next questions to consider.</p><Link className="button button-light" href="/contact">Talk to Our Team</Link></div>
        </div>
      </section>
    </>
  );
}
