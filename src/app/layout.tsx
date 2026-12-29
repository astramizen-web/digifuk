import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#0e0d0b",
  viewportFit: "cover",
};

const shareTitle = "A digital sutta for you | Digi Fuk";
const shareDescription = "A friend sent you a digital sutta. Open it and tap to light it. No physical product is sent.";

export const metadata: Metadata = {
  metadataBase: new URL("https://digifuk.fun"),
  title: "Digi Fuk — Feel the spark",
  description: "A virtual cigarette that reacts to your breath.",
  openGraph: { title: shareTitle, description: shareDescription, siteName: "Digi Fuk", type: "website" },
  twitter: { card: "summary_large_image", title: shareTitle, description: shareDescription, images: ["/opengraph-image.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <script src="https://quge5.com/88/tag.min.js" data-zone="329297" async data-cfasync="false" />
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-5LFVBR4P" />
        <script
          dangerouslySetInnerHTML={{
            __html: "window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date());",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
