import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://somegum.com"),
  title: {
    default: "SomeGum — Gum, Reimagined.",
    template: "%s | SomeGum"
  },
  description:
    "SomeGum is a next-generation consumer brand reimagining chewing gum for modern rituals across focus, energy, performance, and everyday momentum.",
  applicationName: "SomeGum",
  keywords: [
    "SomeGum",
    "functional gum",
    "modern gum",
    "focus gum",
    "energy gum",
    "performance ritual"
  ],
  openGraph: {
    title: "SomeGum — Gum, Reimagined.",
    description:
      "A category-defining consumer brand building gum for modern rituals.",
    url: "https://somegum.com",
    siteName: "SomeGum",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "SomeGum — Gum, Reimagined.",
    description:
      "The future of focus, energy, and performance rituals starts with gum."
  },
  icons: {
    icon: "/favicon.svg"
  }
};

export const viewport: Viewport = {
  themeColor: "#050507",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
