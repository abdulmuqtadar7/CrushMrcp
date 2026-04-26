import type { Metadata } from "next";
import "./globals.css";
import { ThemeBootstrap } from "@/components/ThemeBootstrap";

export const metadata: Metadata = {
  title: "CrushMrcp — MRCP 1 Practice Question Bank",
  description:
    "An interactive MRCP 1-style question bank with 600+ original AI-authored clinical vignettes, detailed explanations, and UWorld-style review tools.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeBootstrap />
        {children}
      </body>
    </html>
  );
}
