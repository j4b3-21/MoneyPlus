import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Loan Services",
  description:
    "Explore personal, home, business, property, vehicle and education loan assistance in Bengaluru.",
};

const serviceDetails = [
  {
    id: "personal-loans",
    name: "Personal Loans",
    copy: "Personal loan assistance for eligible individual requirements, such as medical expenses, family needs or planned personal costs.",
    needs: "Personal expenses · Medical requirements · Other eligible needs",
    image: "/images/advisory.jpg",
  },
  {
    id: "home-loans",
    name: "Home Loans",
    copy: "Guidance for customers exploring housing finance for a home purchase, construction or other applicable housing requirements.",
    needs: "Home purchase · Construction · Housing requirements",
    image: "/images/home.jpg",
  },
  {
    id: "business-loans",
    name: "Business Loans",
    copy: "Explore financing options for business expansion, working capital or other operational requirements.",
    needs: "Expansion · Working capital · Business requirements",
    image: "/images/business.jpg",
  },
  {
    id: "loans-against-property",
    name: "Loans Against Property",
    copy: "Understand the general concept of secured financing against eligible residential or commercial property.",
    needs: "Property-backed requirements · Secured finance enquiries",
    image: "/images/home.jpg",
  },
  {
    id: "vehicle-loans",
    name: "Vehicle Loans",
    copy: "Assistance with exploring financing options for eligible vehicle purchases.",
    needs: "Personal vehicles · Commercial vehicles · Eligible purchases",
    image: "/images/vehicle.jpg",
  },
  {
    id: "education-loans",
    name: "Education Loans",
    copy: "Explore possible financing for eligible educational expenses, courses or related requirements.",
    needs: "Tuition · Course expenses · Eligible education needs",
    image: "/images/education.jpg",
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-grid">
          <div>
            <p className="page-kicker">Our services</p>
            <h1>Financing options for different needs.</h1>
          </div>
          <p>Explore different loan categories and discuss your requirements with Money Plus Associates.</p>
        </div>
      </section>

      <section className="services-list">
        {serviceDetails.map((service, index) => (
          <article id={service.id} className="service-detail" key={service.id}>
            <div className="container service-detail-grid">
              <div className="service-detail-copy">
                <p className="service-number">{String(index + 1).padStart(2, "0")}</p>
                <h2>{service.name}</h2>
                <p>{service.copy}</p>
                <p className="service-needs"><strong>Typical requirements</strong><br />{service.needs}</p>
                <Link className="text-link" href="/contact">
                  Enquire about this loan <ArrowRight size={17} />
                </Link>
              </div>
              <figure>
                <Image src={service.image} alt={`Financial guidance for ${service.name.toLowerCase()}`} fill sizes="(max-width: 800px) 100vw, 44vw" />
              </figure>
            </div>
          </article>
        ))}
      </section>

      <section className="closing-section">
        <div className="container closing-grid">
          <div>
            <p className="page-kicker">Not sure where to begin</p>
            <h2>Not sure which loan is right for you?</h2>
          </div>
          <div>
            <p>Tell us about your requirements. Our team can help you understand the available options.</p>
            <Link className="button button-light" href="/contact">Send an Enquiry</Link>
          </div>
        </div>
      </section>
    </>
  );
}
