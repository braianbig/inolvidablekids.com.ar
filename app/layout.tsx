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
  icons: {
    icon: { url: "/inolvidable-kids-icon.png", type: "image/png", sizes: "192x192" },
    shortcut: "/inolvidable-kids-icon.png",
    apple: "/inolvidable-kids-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-AR">
      <head><meta name="color-scheme" content="only light" /></head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
