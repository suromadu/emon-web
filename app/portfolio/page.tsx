import type { Metadata } from "next";
import { PortfolioBuilder } from "@/components/portfolio-builder";
export const metadata: Metadata = { title: "Portfolio Builder" };
export default function PortfolioPage(){return <><div className="page-intro"><div className="eyebrow">PUBLISH / 05</div><h1>Your name.<br/><span className="gradient-text">Your domain.</span></h1><p>Buat portofolio gratis dan publikasikan di subdomain <b>nama.emon.web.id</b>. Login Google menggunakan Firebase lama.</p></div><PortfolioBuilder /></>}
