import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PetClean - Očistite psa za 2 minuta bez kupanja",
  description: "Vlažne rukavice za brzo i bezbedno čišćenje pasa i mačaka. Besplatna dostava i plaćanje pouzećem.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sr">
      <body>{children}</body>
    </html>
  );
}

