import { Open_Sans } from "next/font/google";
import Link from "next/link";
import { FaHandsHelping } from "react-icons/fa";
import ThemeToggle from "@/components/ThemeToggle";
import ToastProvider from "@/components/ToastProvider";
import "./globals.css";

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-open-sans",
  display: "swap",
});

export const metadata = {
  title: {
    default: "CommunityCare",
    template: "%s | CommunityCare",
  },
  description:
    "CommunityCare is a social development events platform to create, join and track community service events.",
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
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${openSans.variable} font-sans antialiased`}>
        <div className="flex min-h-screen flex-col bg-base-200">
          <header className="navbar bg-secondary px-4 text-secondary-content shadow-sm sm:px-6 lg:px-8">
            <div className="flex flex-1 items-center">
              <Link href="/" className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-content">
                  <FaHandsHelping className="text-lg" />
                </span>
                <span className="text-xl font-bold tracking-tight">CommunityCare</span>
              </Link>
            </div>
            <div className="flex items-center gap-2">
              <ThemeToggle />
            </div>
          </header>

          <main className="flex-1">{children}</main>

          <footer className="bg-secondary px-4 py-8 text-secondary-content sm:px-6 lg:px-8">
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-content">
                  <FaHandsHelping />
                </span>
                <span className="text-lg font-bold">CommunityCare</span>
              </div>
              <p className="text-center text-sm text-white/70 sm:text-right">
                Small acts, stronger communities.
              </p>
            </div>
            <div className="mx-auto mt-6 max-w-6xl border-t border-white/15 pt-4 text-center text-xs text-white/60">
              &copy; {new Date().getFullYear()} CommunityCare. All rights reserved.
            </div>
          </footer>
        </div>
        <ToastProvider />
      </body>
    </html>
  );
}
