import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, Noto_Sans_Arabic } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingContact } from "@/components/FloatingContact";
import { COMPANY_INFO, SITE_URL } from "@/data/site";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const notoArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "K-MAX | APC Pistons & KPR Rings for Korean Engines",
    template: "%s | K-MAX Co., Ltd.",
  },
  description:
    "K-MAX Co., Ltd. operates APC Pistons (Made in Korea), supplies KPR piston rings (Korea), and backs its own HDR piston ring brand for additional models and oversizes — STD, +0.25 mm, +0.50 mm.",
  keywords: [
    "K-MAX",
    "APC Pistons",
    "KPR piston rings",
    "HDR piston rings",
    "Korean engine piston",
    "поршни для корейских авто",
    "مكابس سيارات كورية",
    "Hyundai piston oversize",
    "Kia piston rings",
    "GM Daewoo piston",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "K-MAX Co., Ltd.",
    title: "K-MAX | APC Pistons for High-Demand Korean Engines",
    description:
      "K-MAX operates the APC Pistons brand and supplies KPR piston ring sets for legacy & export-volume Hyundai, Kia, and GM Daewoo engines in STD, +0.25, and +0.50 mm.",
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
    title: "K-MAX | APC Pistons for High-Demand Korean Engines",
    description:
      "Aftermarket APC pistons and KPR piston ring sets for Hyundai, Kia, and GM Daewoo engines — STD, +0.25 mm, +0.50 mm.",
    images: ["/images/kmax-hero-bg.jpg"],
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: COMPANY_INFO.name,
  url: SITE_URL,
  logo: `${SITE_URL}/images/kmax-logo-mark.png`,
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
    {
      "@type": "Brand",
      name: "APC Pistons",
      description: "K-MAX Co., Ltd.’s Korean engine piston brand",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${inter.variable} ${plusJakarta.variable} ${notoArabic.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-white text-slate-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <Providers>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingContact />
        </Providers>
      </body>
    </html>
  );
}
