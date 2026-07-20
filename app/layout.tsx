import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Reportwise — AI Report Builder",
  description: "Turn complex business data into publication-ready reports.",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
