import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fish Good MAM",
  description: "Caisse tactile Fish Good MAM"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
