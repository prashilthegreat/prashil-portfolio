import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://prashilkoirala.com.np"),
  title: "Prashil Koirala | ICT Support Engineer in Darwin",
  description: "Prashil Koirala is an ICT Support Engineer in Darwin specialising in Microsoft 365, Entra ID, Intune, endpoint administration, identity, remote support, and systems troubleshooting.",
  keywords: [
    "Prashil Koirala",
    "ICT Support Engineer Darwin",
    "Microsoft 365 support Darwin",
    "endpoint administration",
    "Microsoft Entra ID",
    "Microsoft Intune",
    "IT support Northern Territory",
  ],
  authors: [{ name: "Prashil Koirala", url: "https://prashilkoirala.com.np" }],
  creator: "Prashil Koirala",
  alternates: { canonical: "/" },
  icons: { icon: [{ url: "/favicon.svg", type: "image/svg+xml" }], shortcut: "/favicon.svg" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: "Prashil Koirala",
    title: "Prashil Koirala | ICT Support Engineer in Darwin",
    description: "Microsoft 365, identity, endpoint administration, and remote ICT support across Darwin and the Northern Territory.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Prashil Koirala - ICT Support Engineer in Darwin" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Prashil Koirala | ICT Support Engineer in Darwin",
    description: "Microsoft 365, identity, endpoint administration, and remote ICT support across Darwin and the Northern Territory.",
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://prashilkoirala.com.np/#person",
  name: "Prashil Koirala",
  jobTitle: "ICT Support Engineer",
  url: "https://prashilkoirala.com.np",
  image: "https://prashilkoirala.com.np/og.png",
  description: "ICT Support Engineer in Darwin specialising in Microsoft 365, identity, endpoint administration, remote support, and systems troubleshooting.",
  worksFor: { "@type": "Organization", name: "Emerge IT" },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Charles Darwin University" },
    { "@type": "CollegeOrUniversity", name: "Tribhuvan University" },
  ],
  address: { "@type": "PostalAddress", addressLocality: "Darwin", addressRegion: "NT", addressCountry: "AU" },
  knowsAbout: ["Microsoft 365", "Microsoft Entra ID", "Microsoft Intune", "Exchange Online", "Active Directory", "Endpoint administration", "Remote ICT support"],
  sameAs: [
    "https://www.linkedin.com/in/prashil-koirala-847777a0/",
    "https://about.me/prashil_koirala",
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
        {children}
      </body>
    </html>
  );
}
