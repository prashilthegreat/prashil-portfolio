import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://prashilkoirala.com.np"),
  title: "Prashil Koirala | User & Endpoint Support",
  description: "Darwin-based user and endpoint support technician focused on dependable Microsoft-first support, clear communication, and reliable outcomes.",
  alternates: { canonical: "/" },
  icons: { icon: [{ url: "/favicon.svg", type: "image/svg+xml" }], shortcut: "/favicon.svg" },
  openGraph: { title: "Prashil Koirala", description: "Calm user support. Reliable endpoints.", images: ["/og.png"] },
  twitter: { card: "summary_large_image", title: "Prashil Koirala", description: "Calm user support. Reliable endpoints.", images: ["/og.png"] },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Prashil Koirala",
  jobTitle: "User & Endpoint Support Technician",
  url: "https://prashilkoirala.com.np",
  image: "https://prashilkoirala.com.np/og.png",
  worksFor: { "@type": "Organization", name: "Emerge IT" },
  address: { "@type": "PostalAddress", addressLocality: "Darwin", addressRegion: "NT", addressCountry: "AU" },
  sameAs: ["https://www.linkedin.com/in/prashil-koirala-847777a0/"],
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
