import type { Metadata } from "next";
import { CyberTerminal } from "@/components/cyber-terminal";
export const metadata: Metadata = { title: "Cyber Terminal" };
export default function TerminalPage(){return <><div className="page-intro"><div className="eyebrow">SYSTEM INTERFACE / 06</div><h1>Cyber <span className="gradient-text">terminal.</span></h1><p>Terminal simulasi untuk menjelajahi direktori EMON. Ketik <code>help</code> untuk melihat perintah yang tersedia.</p></div><CyberTerminal /></>}
