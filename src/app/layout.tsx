import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const atAero = localFont({
  src: [
    {
      path: "../../public/fonts/at_aero-regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/at_aero-bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-at-aero",
  display: "swap",
});

export const metadata: Metadata = {
  title: "QR Challenge SSI",
  description: "Caça ao tesouro digital - Encontre QR Codes físicos, some pontos e dispute o topo do ranking.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-br"
      className={`${atAero.variable} h-full antialiased`}
    >
      <body className="font-aero min-h-full flex flex-col bg-background-primary text-content-primary">
        {children}
      </body>
    </html>
  );
}
