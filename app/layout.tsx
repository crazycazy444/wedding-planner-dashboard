import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EverAfter - Wedding Planner",
  description: "Manage your wedding planning with ease.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
