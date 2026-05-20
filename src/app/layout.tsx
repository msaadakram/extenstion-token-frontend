import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Earn Credits - UCP Live Grade",
  description: "Earn free credits for UCP Live Grade extension",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white antialiased">
        {children}
      </body>
    </html>
  );
}
