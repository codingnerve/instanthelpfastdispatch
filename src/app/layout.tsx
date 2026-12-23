import type { Metadata, Viewport } from "next";
import { Bevan, Overpass } from "next/font/google";
import Script from "next/script";
import { CallBar } from "@/components/call-bar";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const bevan = Bevan({ weight: "400", subsets: ["latin"], variable: "--font-bevan" });
const overpass = Overpass({ subsets: ["latin"], variable: "--font-overpass" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME}: 24/7 emergency help at home and on the road`, template: `%s | ${SITE_NAME}` },
  description:
    "One number for emergency plumbers, locksmiths, heating engineers, pest control, drains, breakdown recovery and windscreens. We connect you with independent local tradespeople across the UK.",
};

export const viewport: Viewport = { themeColor: "#001a46" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${bevan.variable} ${overpass.variable} antialiased`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-white focus:px-4 focus:py-2">
          Skip to main content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <CallBar />
        <Script id="gtag-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
        </Script>
        <Script src="https://www.googletagmanager.com/gtm.js?id=GTM-KPLBWZM5" strategy="afterInteractive" />
      </body>
    </html>
  );
}
