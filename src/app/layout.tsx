import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.domain),
  title: {
    default: "Money Plus Associates | Loan Assistance in Bengaluru",
    template: "%s | Money Plus Associates",
  },
  description:
    "Personal, home, business and property loan assistance with clear, human guidance in Bengaluru.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Money Plus Associates",
    description: "Clear loan guidance and personal assistance in Bengaluru.",
    url: siteConfig.domain,
    siteName: "Money Plus Associates",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
