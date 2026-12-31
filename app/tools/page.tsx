import type { Metadata } from "next";
import { DevTools } from "@/components/dev-tools";
export const metadata: Metadata = { title: "Developer Tools" };
export default function ToolsPage() { return <><div className="page-intro"><div className="eyebrow">TOOLKIT / 02</div><h1>Developer <span className="gradient-text">utilities.</span></h1><p>Small tools for everyday development. Runs directly in your browser.</p></div><DevTools /></>; }
