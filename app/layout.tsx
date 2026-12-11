
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Abdul Rahman | Python Backend & Full-Stack Developer",
  description:
    "Explore Abdul Rahman's portfolio featuring Python development, backend engineering, Django, FastAPI, full-stack projects, and machine learning applications.",
  keywords: [
    "Abdul Rahman",
    "Python Developer",
    "Backend Developer",
    "Full-Stack Developer",
    "Django",
    "Django REST Framework",
    "FastAPI",
    "Machine Learning",
    "Portfolio",
  ],
  authors: [{ name: "Abdul Rahman" }],
  creator: "Abdul Rahman",
  openGraph: {
    title: "Abdul Rahman | Developer Portfolio",
    description:
      "Python Backend Developer and Full-Stack Developer portfolio.",
    type: "website",
  },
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
