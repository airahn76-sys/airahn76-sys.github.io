import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingContact } from "@/components/FloatingContact";
import { COMPANY_INFO } from "@/data/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://k-max.kr"),
  title: {
    default: "K-MAX Co., Ltd. | Korean Engine Piston & Ring Specialist",
    template: "%s | K-MAX Co., Ltd.",
  },
  description:
    "South Korean manufacturer and global exporter of APC engine pistons & pins and KPR piston ring sets for Hyundai, Kia, and GM Daewoo vehicles.",
  keywords: [
    "K-MAX",
    "APC piston",
    "KPR piston rings",
    "Korean engine piston manufacturer",
    "Hyundai piston",
    "Kia piston rings",
    "GM Daewoo piston",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "K-MAX Co., Ltd.",
    title: "K-MAX Co., Ltd. | Korean Engine Piston & Ring Specialist",
    description:
      "100% Made in Korea. Factory-direct APC engine pistons & pins and KPR piston ring sets for Hyundai, Kia, and GM Daewoo models worldwide.",
    images: [
      {
        url: "/images/kmax-hero-bg.jpg",
        width: 1600,
        height: 900,
        alt: "K-MAX APC Engine Piston and KPR Piston Ring Sets",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "K-MAX Co., Ltd. | Korean Engine Piston & Ring Specialist",
    description:
      "Factory-direct APC engine pistons and KPR piston ring sets manufactured in South Korea.",
    images: ["/images/kmax-hero-bg.jpg"],
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: COMPANY_INFO.name,
  url: "https://k-max.kr",
  logo: "https://k-max.kr/images/kmax-logo-mark.png",
  email: COMPANY_INFO.email,
  telephone: COMPANY_INFO.tel,
  faxNumber: COMPANY_INFO.fax,
  address: {
    "@type": "PostalAddress",
    streetAddress: "2, Hwangmul-ro 15da-gil, Dongdaemun-gu",
    addressLocality: "Seoul",
    addressCountry: "KR",
  },
  brand: [
    { "@type": "Brand", name: "APC" },
    { "@type": "Brand", name: "KPR" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakarta.variable}`}>
      <body className="flex min-h-screen flex-col bg-white text-slate-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}
