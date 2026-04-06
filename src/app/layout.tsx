import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Meeting Bingo — Survive any meeting",
  description: "A fun bingo card generator for meeting buzzwords and corporate jargon. Play during live meetings!",
  openGraph: {
    title: "Meeting Bingo",
    description: "Survive any meeting. One buzzword at a time.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
