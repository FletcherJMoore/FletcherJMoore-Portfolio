import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getSettings } from "@/lib/content";
import { portfolioIntro, site as sampleSite } from "@/lib/data";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSettings();
  return {
    title: {
      default: site.role && site.role !== sampleSite.role ? `${site.name} — ${site.role}` : site.name,
      template: `%s · ${site.name}`,
    },
    description: site.tagline === sampleSite.tagline ? portfolioIntro : site.tagline,
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const site = await getSettings();
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Navbar name={site.name} />
        <main id="main-content" tabIndex={-1} className="flex-1">{children}</main>
        <Footer
          name={site.name}
          github={site.socials.github}
          linkedin={site.socials.linkedin}
        />
      </body>
    </html>
  );
}
