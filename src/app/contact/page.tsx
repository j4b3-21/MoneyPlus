import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Send an enquiry to Money Plus Associates for loan assistance and financing guidance in Bengaluru.",
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-grid">
          <div>
            <p className="page-kicker">Contact us</p>
            <h1>Let&apos;s start a conversation.</h1>
          </div>
          <p>Have a loan requirement or a question? Share a few details and our team will get in touch.</p>
        </div>
      </section>

      <section className="section contact-section">
        <div className="container contact-grid">
          <aside className="contact-details">
            <p className="page-kicker">Office information</p>
            <dl>
              <div>
                <dt>Business</dt>
                <dd>{siteConfig.name}</dd>
              </div>
              <div>
                <dt>Office address</dt>
                <dd>{siteConfig.officeAddress}</dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd>
                  {siteConfig.phone ? (
                    <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}>{siteConfig.phone}</a>
                  ) : "To be published after verification"}
                </dd>
              </div>
              <div>
                <dt>WhatsApp</dt>
                <dd>
                  {siteConfig.whatsapp ? (
                    <a href={`https://wa.me/${siteConfig.whatsapp}`}>Message us on WhatsApp</a>
                  ) : "To be published after verification"}
                </dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>{siteConfig.email || "To be published after verification"}</dd>
              </div>
              <div>
                <dt>Business hours</dt>
                <dd>{siteConfig.businessHours || "To be published after verification"}</dd>
              </div>
            </dl>
            <div className="privacy-notice" id="privacy">
              <h2>Privacy notice</h2>
              <p>
                We collect your name, contact number and any optional requirement details only to respond to your
                enquiry. Information is retained only for the period reasonably needed to handle the enquiry or
                meet applicable legal requirements. We do not collect Aadhaar, PAN, banking credentials or financial documents.
              </p>
            </div>
          </aside>
          <div>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
