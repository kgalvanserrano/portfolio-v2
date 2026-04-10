import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kevin Galvan Serrano — Software Developer",
  description:
    "Full-stack software developer specializing in React Native, Node.js, and data analytics. Experience at NASA Ames Research Center and Conosi.",
  metadataBase: new URL("https://kgalvan.dev"),
  openGraph: {
    title: "Kevin Galvan Serrano — Software Developer",
    description:
      "Full-stack software developer specializing in React Native, Node.js, and data analytics.",
    url: "https://kgalvan.dev",
    siteName: "Kevin Galvan Serrano",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kevin Galvan Serrano — Software Developer",
    description:
      "Full-stack software developer specializing in React Native, Node.js, and data analytics.",
  },
  robots: {
    index: true,
    follow: true,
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
      className={`${geistSans.variable} ${geistMono.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                const theme = localStorage.getItem('theme');
                if (theme === 'light') {
                  document.documentElement.classList.remove('dark');
                } else {
                  document.documentElement.classList.add('dark');
                }
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
