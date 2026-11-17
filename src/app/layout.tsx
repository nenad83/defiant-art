import type { Metadata } from "next";
import "./globals.css";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Defiant Art | Premium Outsourcing Studio",
  description: "Your Universes Made Conscious. Defiant Art is a next-gen outsourcing studio specialized in premium digital experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        {children}
        <Footer />
      </body>
    </html>
  );
}
