import type { Metadata } from "next";
import localFont from "next/font/local";
import { ThemeProvider } from "next-themes";
import "./globals.css";

const sans = localFont({ src: "./fonts/GeistVF.woff", weight: "100 900" });
const mono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  weight: "100 900",
  variable: "--mono",
});

export const metadata: Metadata = {
  title: "Khairul Islam — AI Developer in Dhaka",
  description:
    "I build AI agents, retrieval systems and computer vision applications. Explore my work on e-commerce, Bengali textbook search and electricity meter reading.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className={sans.className + " " + mono.variable}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
