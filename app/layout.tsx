import type { Metadata, Viewport } from "next";
import { business } from "@/lib/business";
import "./globals.css";

export const metadata: Metadata = {
  title: `${business.name} | ${business.tagline}`,
  description: business.intro,
};

export const viewport: Viewport = {
  themeColor: "#6b1f2a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
