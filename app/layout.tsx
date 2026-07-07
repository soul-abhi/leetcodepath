import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Soul-Abhi · DSA Path",
  description: "A 30-day LeetCode roadmap. Solve day by day. Track your progress.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
