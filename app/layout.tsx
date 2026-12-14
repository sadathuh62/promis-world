import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/components/store-provider";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
export const metadata: Metadata = { title: "Promi's World | Wear Your World", description: "Discover modern everyday fashion at Promi's World." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><StoreProvider><Header/><main className="min-h-[60vh]">{children}</main><Footer/></StoreProvider></body></html>;
}