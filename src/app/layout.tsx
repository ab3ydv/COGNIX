import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cognix - Student Dashboard",
  description: "Next-gen learning platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased selection:bg-accent-primary/30">
        {children}
      </body>
    </html>
  );
}
