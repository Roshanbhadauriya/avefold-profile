import localFont from "next/font/local";
import { ThemeProvider } from "next-themes";
import { profile } from "@/data/profile";
import "./globals.css";

const sora = localFont({
  src: "../../node_modules/@fontsource-variable/sora/files/sora-latin-wght-normal.woff2",
  variable: "--sora",
  weight: "100 800",
});
const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--inter",
  weight: "100 900",
});

export const metadata = {
  title: profile.name + " | " + profile.role,
  description:
    "Explore how Roshan uses React, TypeScript and Next.js in this interactive profile.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={sora.variable + " " + inter.variable}
    >
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          storageKey="roshan-profile-theme"
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
