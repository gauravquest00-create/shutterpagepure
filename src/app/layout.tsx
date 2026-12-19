import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Cormorant_Garamond, Plus_Jakarta_Sans, Alex_Brush } from "next/font/google";
import {
  getContactData,
  getNavigationData,
  getSiteConfig,
  getSocialLinksData,
} from "@/lib/data";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageTransition from "@/components/animations/PageTransition";
import WhatsAppButton from "@/components/shared/WhatsAppButton";
import CustomCursor from "@/components/cursor/CustomCursor";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

const alexBrush = Alex_Brush({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-alex-brush",
  display: "swap",
});

const siteConfig = getSiteConfig();
const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || siteConfig.siteUrl;

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: siteConfig.seo.defaultTitle,
    template: siteConfig.seo.titleTemplate,
  },
  description: siteConfig.seo.defaultDescription,
  keywords: siteConfig.seo.keywords,
  icons: {
    icon: [
      { url: "/logos/favicon.png", type: "image/png" },
      { url: siteConfig.logoPath, type: "image/png" },
    ],
    apple: [{ url: siteConfig.logoPath, type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.fullBrandName,
    title: siteConfig.seo.defaultTitle,
    description: siteConfig.seo.defaultDescription,
    images: [
      {
        url: siteConfig.seo.ogImage,
        width: 1200,
        height: 900,
        alt: siteConfig.fullBrandName,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.defaultTitle,
    description: siteConfig.seo.defaultDescription,
    images: [siteConfig.seo.ogImage],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const navigation = getNavigationData();
  const contact = getContactData();
  const socialLinks = getSocialLinksData();

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${alexBrush.variable}`}
    >
      <body>
        <CustomCursor />
        <Header siteConfig={siteConfig} navigation={navigation} />
        <main>
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer
          siteConfig={siteConfig}
          navigation={navigation}
          contact={contact}
          socialLinks={socialLinks}
        />
        <WhatsAppButton
          phoneNumber={contact.whatsapp.number}
          message={contact.whatsapp.defaultMessage}
          label="WhatsApp"
          variant="floating"
        />
      </body>
    </html>
  );
}
