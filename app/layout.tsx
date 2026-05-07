import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "AI Tools Blog NL — Beste AI Tools Vergeleken",
    template: "%s | AI Tools Blog NL",
  },
  description:
    "Onafhankelijke reviews en vergelijkingen van de beste AI tools voor Nederlanders. Bespaar geld en vind de juiste tool voor jouw situatie.",
  metadataBase: new URL("https://ai-tools-blog.nl"),
  openGraph: {
    type: "website",
    locale: "nl_NL",
    siteName: "AI Tools Blog NL",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/categorie/ai-schrijftools", label: "Schrijftools" },
  { href: "/categorie/ai-beeldgenerators", label: "Beeldgenerators" },
  { href: "/categorie/ai-chatbots", label: "Chatbots" },
  { href: "/categorie/seo-tools", label: "SEO Tools" },
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="nl" className="h-full">
      <body className={`${inter.className} min-h-full flex flex-col bg-white`}>
        <header className="border-b border-gray-200 bg-white sticky top-0 z-50">
          <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
            <Link href="/" className="font-bold text-xl text-indigo-600">
              AI Tools Blog NL
            </Link>
            <nav className="hidden md:flex gap-6 text-sm text-gray-600">
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="hover:text-indigo-600 transition-colors"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="border-t border-gray-200 bg-gray-50 mt-16">
          <div className="max-w-5xl mx-auto px-4 py-8 text-sm text-gray-500">
            <p className="mb-2">
              <strong>Disclaimer:</strong> Sommige links op deze site zijn
              affiliate links. Wij ontvangen een kleine commissie als je via
              onze link een aankoop doet, zonder extra kosten voor jou.
            </p>
            <p>© {new Date().getFullYear()} AI Tools Blog NL</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
