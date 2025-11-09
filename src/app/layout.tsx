import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EventBudget Pro - AI-Powered Event Budget Management",
  description: "Professional event budget management with AI assistance",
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
