import Link from "next/link";
import { siteConfig } from "@/config/site";
import { services } from "@/config/services";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link className="footer-brand" href="/">
            Money Plus Associates
          </Link>
          <p>{siteConfig.description}</p>
        </div>
        <div>
          <h2>Pages</h2>
          <Link href="/about">About</Link>
          <Link href="/services">Services</Link>
          <Link href="/emi-calculator">EMI Calculator</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div>
          <h2>Services</h2>
          {services.slice(0, 5).map((service) => (
            <Link key={service.slug} href={`/services#${service.slug}`}>
              {service.name}
            </Link>
          ))}
        </div>
        <div>
          <h2>Office</h2>
          <address>{siteConfig.officeAddress}</address>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© 2026 {siteConfig.name}</p>
        <Link href="/contact#privacy">Privacy notice</Link>
      </div>
    </footer>
  );
}
