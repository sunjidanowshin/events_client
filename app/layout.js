import { Open_Sans } from "next/font/google";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ToastProvider from "@/components/ToastProvider";
import "./globals.css";

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-open-sans",
  display: "swap",
});

const fallbackSiteUrl = "https://events-client-ashy.vercel.app";

function metadataBaseUrl() {
  try {
    return new URL(process.env.BETTER_AUTH_URL || fallbackSiteUrl);
  } catch {
    return new URL(fallbackSiteUrl);
  }
}

export const metadata = {
  metadataBase: metadataBaseUrl(),
  title: {
    default: "CommunityCare",
    template: "%s | CommunityCare",
  },
  description:
    "CommunityCare is a social development events platform to create, join and track community service events.",
  applicationName: "CommunityCare",
  keywords: [
    "community service",
    "volunteer events",
    "cleanup drive",
    "tree plantation",
    "donation campaign",
    "Dhaka",
  ],
  openGraph: {
    type: "website",
    siteName: "CommunityCare",
    title: "CommunityCare",
    description:
      "Find local cleanup drives, plantation days, donation campaigns and winter clothes distributions. Join a cause or start your own event.",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "CommunityCare",
    description:
      "Find local cleanup drives, plantation days, donation campaigns and winter clothes distributions.",
  },
  icons: {
    icon: "/icon.svg",
  },
};

export const viewport = {
  themeColor: "#e0a800",
  colorScheme: "light dark",
};

// Runs before the page paints so the saved theme is applied without a flash.
const themeScript = `
  (function () {
    try {
      var saved = localStorage.getItem("theme");
      var theme = saved === "light" || saved === "dark"
        ? saved
        : (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
      document.documentElement.setAttribute("data-theme", theme);
      document.documentElement.style.colorScheme = theme;
    } catch (e) {}
  })();
`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${openSans.variable} font-sans antialiased`}>
        <div className="flex min-h-screen flex-col bg-base-200">
          <Navbar />

          <main className="flex-1">{children}</main>

          <Footer />
        </div>
        <ToastProvider />
      </body>
    </html>
  );
}
