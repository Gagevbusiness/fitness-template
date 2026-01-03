import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "West Coast Manny | Transform Your Physique in 8-12 Weeks",
  description:
    "Proven fitness coaching for busy professionals. Get shredded with personalized training, minimal equipment, and expert accountability. Book your free culture call today.",
  keywords: [
    "fitness coaching",
    "personal training",
    "weight loss",
    "muscle building",
    "busy professionals",
  ],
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
