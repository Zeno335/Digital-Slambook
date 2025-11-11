import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Digital Slambook",
  description:
    "Capture the glow-up of your crew with a beautifully animated, Formspree-powered digital slambook.",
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
