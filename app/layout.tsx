import type { Metadata } from "next";
import "./globals.css";
import { profile } from "./data/content";

export const metadata: Metadata = {
  title: profile.metaTitle,
  description: profile.metaDescription,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
