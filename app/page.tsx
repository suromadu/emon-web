import Link from "next/link";

const stats = [["06", "LIVE PROJECT LINKS"], ["08", "DEVELOPER UTILITIES"], ["01", "FIREBASE BACKEND"]];
const projects = [
  ["Mig33 2027", "Komunitas chat gaya Mig33: room, PM, galeri, bot Orbit.", "https://mig33.xcel.ch", "COMMUNITY"],
  ["Miggy", "Chat Android + web dengan koin, gift, game, dan kosmetik.", "https://miggychat.vercel.app", "CHAT PLATFORM"],
  ["PinKu", "Helper Shopee Affiliate × Pinterest.", "https://pinku-suromadu.vercel.app", "PRODUCTIVITY"],
  ["Orb Chatbot", "Chatbot publik tanpa login.", "https://orb-chatbot.vercel.app", "AI / CHAT"],
  ["Portofolio", "Semua proyek dan catatan di rss.is-a.dev.", "https://rss.is-a.dev", "PERSONAL"],
  ["Mig33 Orbit", "Alamat cadangan Mig33 2027.", "https://orbit.is-an.ai", "COMMUNITY"],
];

export default function Home() {
  return <>
    <section className="hero">
      <div className="eyebrow"><span className="pulse" /> PERSONAL DEVELOPER ENVIRONMENT <span className="eyebrow-line" /></div>
      <h1>BUILD THE<br/><span className="gradient-text">UNORDINARY.</span></h1>
      <p className="hero-copy">Satu ruang untuk produk digital, eksperimen, tools, dan ide yang sedang dibangun. Welcome to the EMON digital ecosystem.</p>
      <div className="hero-actions"><Link className="button-primary" href="/projects">EXPLORE PROJECTS <span>↗</span></Link><Link className="button-ghost" href="/portfolio">CREATE PORTFOLIO</Link></div>
      <div className="hero-orbit"><div className="orbit-ring ring-one"/><div className="orbit-ring ring-two"/><div className="orbit-core">E<span>.</span></div><span className="orbit-caption">DIGITAL<br/>MATTER</span><span className="orbit-coordinate">07°09&apos; S / 112°39&apos; E</span></div>
      <div className="hero-bottom"><span>INDEPENDENT DEVELOPER</span><span>INDONESIA · ID</span><span>SCROLL TO EXPLORE ↓</span></div>
    </section>
    <section className="section-block">
      <div className="section-heading"><div><div className="eyebrow">01 / SYSTEM SNAPSHOT</div><h2>Current <span className="gradient-text">status.</span></h2></div><span className="section-note">THE ECOSYSTEM AT A GLANCE</span></div>
      <div className="stats-grid">{stats.map(([n,l])=><div className="stat-card" key={l}><strong>{n}</strong><span>{l}</span><i>↗</i></div>)}</div>
    </section>
    <section className="section-block">
      <div className="section-heading"><div><div className="eyebrow">02 / SELECTED WORK</div><h2>Digital <span className="gradient-text">projects.</span></h2></div><Link href="/projects" className="text-link">VIEW ALL PROJECTS ↗</Link></div>
      <div className="project-grid">{projects.slice(0,3).map(([name,desc,url,tag],i)=><article className="project-card" key={name}><div className="project-top"><span>0{i+1} / {tag}</span><span className="arrow">↗</span></div><h3>{name}</h3><p>{desc}</p><a href={url} target="_blank" rel="noreferrer">OPEN PROJECT <span>↗</span></a></article>)}</div>
    </section>
    <section className="feature-band"><div><div className="eyebrow">03 / YOUR SPACE ON THE WEB</div><h2>Make your own<br/><span className="gradient-text">digital identity.</span></h2><p>Publish a personal portfolio with a custom subdomain under emon.web.id, powered by the existing Firebase platform.</p><Link className="button-primary" href="/portfolio">OPEN PORTFOLIO BUILDER ↗</Link></div><div className="feature-code"><span>PORTFOLIO.CONFIG</span><pre>{`{
  "platform": "EMON",
  "hosting": "VERCEL",
  "backend": "FIREBASE",
  "identity": "YOUR_NAME",
  "status": "READY_TO_BUILD"
}`}</pre><i>● ● ●</i></div></section>
  </>;
}
