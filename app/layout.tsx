import type { Metadata } from "next";
import "../client/src/index.css";

export const metadata: Metadata = {
  title: "Abdul Rafay | Web Developer & Front-end Engineer",
  description:
    "Portfolio of Abdul Rafay, a web developer and computer science graduate building responsive digital solutions with front-end development, AI, and computer vision.",
  openGraph: {
    title: "Abdul Rafay | Web Developer & Front-end Engineer",
    description:
      "Interfaces for ideas that work — explore Abdul Rafay's projects, capabilities, experience, and technical journey.",
    type: "website",
  },
  icons: {
    icon: "/portfolio-assets/ar-monogram.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#080a0f" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
