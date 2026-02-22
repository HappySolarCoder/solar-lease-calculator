import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Solar Lease Calculator",
  description: "Compare your utility costs vs solar lease over 25 years",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
