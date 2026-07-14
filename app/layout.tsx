import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
export const metadata: Metadata = {
  title: "Creek Boi Movement | United for Service",
  description: "A youth-driven grassroots movement creating meaningful impact.",
  icons: { icon: "/logo.png", apple: "/logo.png" },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body><Header />{children}<Footer /></body></html>; }
