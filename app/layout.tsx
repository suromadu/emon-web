import type { Metadata } from "next";
import "./globals.css";
import { SiteShell } from "@/components/site-shell";

export const metadata: Metadata = {
  title: { default: "EMON — Digital Developer Hub", template: "%s | EMON" },
  description: "Project hub, developer tools, notes and portfolio builder by Emon / suromadu.",
  metadataBase: new URL("https://emon.web.id"),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body><SiteShell>{children}</SiteShell></body></html>;
}
