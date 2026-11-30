import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import localFont from "next/font/local";
import "../globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { GoogleTag } from "@/components/google-tag";
import { headers } from "next/headers";
import { LOCALE_HEADER } from "@/lib/agent/headers";

// Arabic/Persian font (Peyda)
const Peyda = localFont({
  src: [
    {
      path: "../../public/fonts/Peyda-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/Peyda-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/Peyda-SemiBold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/fonts/Peyda-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/Peyda-ExtraBold.woff2",
      weight: "800",
      style: "normal",
    },
    {
      path: "../../public/fonts/Peyda-Black.woff2",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-peyda",
  preload: false,
  display: "swap",
});

// Metadata
export const metadata: Metadata = {
  title: {
    default: "Web Design, Development, SEO & Ads | Lastaar",
    template: "%s | Lastaar",
  },
  description:
    "Lastaar combines branding, UX, and modern engineering to launch high-performing websites and web apps for ambitious brands.",
  generator: "imanak",
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // Middleware tags every page request with its locale, so lang/dir are right in the
  // server HTML (crawlers and AI fetchers that skip JavaScript read Persian/Arabic correctly).
  const requested = (await headers()).get(LOCALE_HEADER);
  const locale = requested === "fa" || requested === "ar" ? requested : "en";
  return (
    <html
      lang={locale}
      dir={locale === "en" ? "ltr" : "rtl"}
      className={`${GeistSans.variable} ${Peyda.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="ard" href="/.well-known/ard.json" type="application/json" />
        <link
          rel="ai-catalog"
          href="/.well-known/ai-catalog.json"
          type="application/json"
        />
        {/* Umami (self-hosted, stats.radya.ir). Plain tag rather than
            next/script so it is present in the server-rendered HTML.
            Cookieless — no consent banner needed. */}
        <script
          defer
          src="https://stats.radya.ir/script.js"
          data-website-id="72c536e9-0679-49ec-910f-c2d94aed7c8f"
        />
      </head>
      <body className="font-sans">
        <GoogleTag />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
