import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#0e0d0b",
};

export const metadata: Metadata = {
  title: "Digi Fuk — Feel the spark",
  description: "A virtual cigarette that reacts to your breath.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
