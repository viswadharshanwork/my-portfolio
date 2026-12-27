import type { Metadata, Viewport } from "next";
import { Geist_Mono, Onest } from "next/font/google";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const onest = Onest({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-onest",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Viswa Dharshan S — Mechatronics, AI & Software Portfolio",
  description:
    "Portfolio of Viswa Dharshan S, a B.Tech Mechatronics and Automation Engineering student at VIT Chennai building intelligent systems across AI/ML, embedded systems, IoT, robotics, CAD, and software development.",
  keywords: [
    "Viswa Dharshan S",
    "Mechatronics and Automation",
    "VIT Chennai",
    "AI & ML Portfolio",
    "Embedded Systems",
    "ESP32",
    "Arduino",
    "SolidWorks",
    "Machine Learning",
  ],
  openGraph: {
    title: "Viswa Dharshan S — Mechatronics, AI & Software Portfolio",
    description:
      "Building intelligent systems at the intersection of engineering and technology.",
    type: "website",
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('vd-theme');
    if (saved === 'dark' || saved === 'light') {
      document.documentElement.setAttribute('data-mode', saved);
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${onest.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen overflow-x-clip bg-background text-foreground font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
