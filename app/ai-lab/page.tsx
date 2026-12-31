import type { Metadata } from "next";
import { PromptLab } from "@/components/prompt-lab";
export const metadata: Metadata = { title: "AI Lab" };
export default function AILab(){return <><div className="page-intro"><div className="eyebrow">EXPERIMENTS / 03</div><h1>AI <span className="gradient-text">laboratory.</span></h1><p>Ruang meracik prompt untuk coding, desain, gambar, dan video. Prompt dibuat lokal di browser—tidak ada API AI yang dipanggil.</p></div><PromptLab /></>}
