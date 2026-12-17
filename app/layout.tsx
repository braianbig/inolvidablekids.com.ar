import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Inolvidable Kids",
  description: "Alquiler de peloteros, metegoles y camas elásticas para cumpleaños en tu casa o donde quieras. ¡Consultá ahora la disponibilidad para tu fecha!",
  formatDetection: {
    telephone: false,
    address: false,
    email: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-AR">
      <head>
        <meta name="color-scheme" content="only light" />
        <link rel="icon" type="image/png" sizes="192x192" href="/inolvidable-kids-icon.png" />
        <link rel="apple-touch-icon" sizes="192x192" href="/inolvidable-kids-icon.png" />
        <link rel="icon" type="image/svg+xml" sizes="any" href="/favicon-brand.svg" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
