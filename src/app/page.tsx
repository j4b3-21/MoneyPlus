import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { EMICalculator } from "@/components/calculator/EMICalculator";
import { siteConfig } from "@/config/site";

const serviceLinks = [
  ["personal-loans", "Personal loans", "For individual and eligible personal requirements"],
  ["home-loans", "Home loans", "For purchase, construction and housing finance"],
  ["business-loans", "Business loans", "For growth, expansion and working needs"],
  ["loans-against-property", "Loans against property", "For secured financing against eligible property"],
  ["vehicle-loans", "Vehicle loans", "For eligible vehicle purchases"],
  ["education-loans", "Education loans", "For eligible course and education expenses"],
];

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FinancialService",
            name: siteConfig.name,
            description: siteConfig.description,
            address: {
              "@type": "PostalAddress",
              streetAddress: "#16, 1st Floor, 6th Cross, 60 Feet Road, Shivajinagar",
              addressLocality: "Rajajinagar",
              addressRegion: "Karnataka",
              postalCode: "560010",
              addressCountry: "IN",
            },
          }),
        }}
      />

      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="page-kicker">Loan consultancy in Bengaluru</p>
            <h1>Finding the right loan should feel simpler.</h1>
            <p className="hero-lede">
              From personal financing to home and business loans, Money Plus Associates helps you explore
              options with clear guidance and personal assistance.
            </p>
            <div className="button-row">
              <Link className="button button-primary" href="/contact">Discuss Your Requirement</Link>
              <Link className="text-link" href="/services">Explore our services <ArrowRight size={17} /></Link>
            </div>
          </div>
          <figure className="hero-photo">
            <Image
              src="/images/consultation.jpg"
              alt="A financial adviser discussing requirements with a customer"
              fill
              priority
              sizes="(max-width: 800px) 100vw, 48vw"
            />
            <figcaption>
              <span>Local guidance</span>
              <strong>One conversation at a time</strong>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section intro-section">
        <div className="container intro-grid">
          <p className="section-index">01 / Understanding</p>
          <div>
            <h2>Financial guidance, with a human approach.</h2>
            <p className="large-copy">
              We help individuals and businesses understand their loan requirements and explore suitable
              financing options, without confusing terminology or unnecessary pressure.
            </p>
          </div>
        </div>
      </section>

      <section className="section services-overview">
        <div className="container">
          <div className="section-heading-row">
            <div>
              <p className="page-kicker">Financing options</p>
              <h2>Explore what you need.</h2>
            </div>
            <Link className="text-link" href="/services">View all services <ArrowRight size={17} /></Link>
          </div>
          <div className="service-directory">
            {serviceLinks.map(([slug, name, summary], index) => (
              <Link key={slug} href={`/services#${slug}`} className="service-directory-row">
                <span className="service-number">{String(index + 1).padStart(2, "0")}</span>
                <strong>{name}</strong>
                <span>{summary}</span>
                <ArrowRight size={18} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section values-section">
        <div className="container values-grid">
          <div>
            <p className="page-kicker">Why work with us</p>
            <h2>Guidance that puts your needs first.</h2>
          </div>
          <div className="values-list">
            {[
              "Personalised attention",
              "Help understanding your options",
              "Clear communication throughout the enquiry",
              "Assistance across multiple financing categories",
            ].map((item) => (
              <p key={item}><Check size={18} />{item}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section emi-preview">
        <div className="container">
          <div className="section-heading-row">
            <div>
              <p className="page-kicker">Plan with clarity</p>
              <h2>Planning a loan? Understand your EMI.</h2>
            </div>
            <Link className="text-link" href="/emi-calculator">Open calculator <ArrowRight size={17} /></Link>
          </div>
          <EMICalculator compact />
        </div>
      </section>

      <section className="closing-section">
        <div className="container closing-grid">
          <div>
            <p className="page-kicker">Start a conversation</p>
            <h2>Let&apos;s discuss your requirements.</h2>
          </div>
          <div>
            <p>Every financial requirement is different. Tell us what you are looking for, and our team can help you explore the next steps.</p>
            <Link className="button button-light" href="/contact">Get in Touch</Link>
          </div>
        </div>
      </section>
    </>
  );
}
