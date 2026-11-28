import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { profile } from "@/data/profile";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageLoader } from "@/components/layout/PageLoader";

export const metadata = {
  metadataBase: new URL(profile.seo.siteUrl),
  title: {
    default: profile.seo.defaultTitle,
    template: profile.seo.titleTemplate,
  },
  description: profile.seo.description,
  keywords: profile.seo.keywords,
  authors: [{ name: profile.fullName }],
  creator: profile.fullName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: profile.seo.siteUrl,
    siteName: profile.brand,
    title: profile.seo.defaultTitle,
    description: profile.seo.description,
  },
  twitter: {
    card: "summary_large_image",
    title: profile.seo.defaultTitle,
    description: profile.seo.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#101114] text-[#F5F5F5] antialiased">
        <PageLoader />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-emerald-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#101114]"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="min-h-[calc(100vh-4.5rem)]">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
