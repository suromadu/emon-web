import type { Metadata } from "next";
export const metadata: Metadata = { title: "Projects" };
const projects = [
  ["Mig33 2027","Komunitas chat gaya Mig33: room, PM, galeri, bot Orbit.","https://mig33.xcel.ch","COMMUNITY / WEB"],
  ["Miggy","Chat Android + web dengan koin, gift, game, dan kosmetik.","https://miggychat.vercel.app","CHAT PLATFORM"],
  ["PinKu","Helper Shopee Affiliate × Pinterest.","https://pinku-suromadu.vercel.app","PRODUCTIVITY"],
  ["Orb Chatbot","Chatbot publik tanpa login.","https://orb-chatbot.vercel.app","AI / CHAT"],
  ["Portofolio","Semua proyek dan catatan di rss.is-a.dev.","https://rss.is-a.dev","PERSONAL WEBSITE"],
  ["Mig33 Orbit","Alamat cadangan Mig33 2027.","https://orbit.is-an.ai","COMMUNITY / WEB"],
];
export default function Projects() { return <><div className="page-intro"><div className="eyebrow">DIRECTORY / 01</div><h1>Selected <span className="gradient-text">projects.</span></h1><p>Produk, eksperimen, dan platform digital yang menjadi bagian dari ekosistem EMON.</p></div><div className="project-grid project-grid-large">{projects.map(([n,d,u,t],i)=><article className="project-card" key={n}><div className="project-top"><span>0{i+1} / {t}</span><span className="arrow">↗</span></div><h3>{n}</h3><p>{d}</p><a href={u} target="_blank" rel="noreferrer">VISIT PROJECT <span>↗</span></a></article>)}</div></>; }
