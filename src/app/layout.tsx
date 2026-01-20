import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HealthApp - Natural Wellness Education",
  description: "Educational resource for natural health guidance - not medical advice",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}