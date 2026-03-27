import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AgentCost — AI Agent Spend Intelligence",
  description: "Track, attribute, and optimize your AI agent costs. Know exactly what every workflow costs, which agents deliver ROI, and where you're wasting spend.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
