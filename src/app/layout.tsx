import type { Metadata } from "next";
import Link from "next/link";
import { GithubIcon } from "@/components/icons";
import Navigation, { BrandMark } from "@/components/navigation";
import PageTransition from "@/components/page-transition";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://opensource.akshatksinha.in"),
  
  title: {
    default: "AKS — Open systems, by design",
    template: "%s | Akshat Kumar Sinha",
  },
  description: "Independent open-source software projects from AKS.",


  applicationName: "AKS — Open systems, by design",

  authors: [
    {
      name: "Akshat Kumar Sinha",
      url: "https://opensource.akshatksinha.in",
    },
  ],

  creator: "Akshat Kumar Sinha",
  publisher: "Akshat Kumar Sinha",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    url: "https://opensource.akshatksinha.in",
    siteName: "AKS — Open systems, by design",
    title: "AKS — Open systems, by design",
    description: "Independent open-source software projects from AKS.",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "AKS — Open systems, by design opensource.akshatksinha.in",
      },
    ],
  },

  icons: {
    icon: "/favicon-aks.svg",
    apple: "/logo-aks.svg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <div className="site-noise" />
        <Navigation />
        <PageTransition>{children}</PageTransition>
        <footer className="site-footer">
          <div className="shell footer-grid">
            <div>
              <Link href="/" className="brand">
                <BrandMark />
                <span>
                  AKS<span className="brand-slash">/</span>LAB
                </span>
              </Link>
              <p>
                Independent tools for focused work.
                <br />
                Open by design.
              </p>
            </div>
            <div className="footer-links">
              <span>Explore</span>
              <Link href="/#projects">Projects</Link>
              <Link href="/#technologies">Technologies</Link>
              <Link href="/#contribute">Contribute</Link>
            </div>
            <div className="footer-links">
              <span>Connect</span>
              <a
                href="https://github.com/aks1727"
                target="_blank"
                rel="noreferrer"
              >
                GitHub <GithubIcon />
              </a>
              <a
                href="https://github.com/aks1727/VaiaksCPRunnerExtension_for_vscode/issues"
                target="_blank"
                rel="noreferrer"
              >
                Contact / issues ↗
              </a>
              <Link href="/">Main website ↗</Link>
            </div>
            <div className="footer-stamp">
              <span>AKS</span>
              <i /> <span>© {new Date().getFullYear()}</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
