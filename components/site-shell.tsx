import Link from "next/link";

const nav = [
  ["/", "Overview"], ["/projects", "Projects"], ["/tools", "Dev Tools"], ["/ai-lab", "AI Lab"],
  ["/notes", "Dev Notes"], ["/portfolio", "Portfolio Builder"], ["/terminal", "Cyber Terminal"], ["/about", "About"],
];

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Link href="/" className="brand"><span className="brand-mark">E</span><span>EMON<span className="brand-dot">.</span><small> DIGITAL DEVELOPER HUB</small></span></Link>
        <div className="side-label">WORKSPACE</div>
        <nav className="side-nav">
          {nav.map(([href, label], i) => <Link key={href} href={href} className="nav-link"><span className="nav-index">0{i + 1}</span>{label}</Link>)}
        </nav>
        <div className="sidebar-bottom">
          <div className="online"><i /> SYSTEM ONLINE</div>
          <p>Built for experiments.<br/>Designed for the future.</p>
          <span className="side-version">EMON CORE / 2026—27</span>
        </div>
      </aside>
      <div className="main-column">
        <header className="topbar">
          <div className="crumb"><span>EMON</span><b>/</b> DIGITAL SPACE</div>
          <div className="top-status"><i /> ALL SYSTEMS NOMINAL</div>
        </header>
        <main className="content">{children}</main>
        <footer className="footer"><span>EMON.WEB.ID</span><span>© 2026—2027 · Emon / suromadu</span><span>CRAFTED IN THE FUTURE_</span></footer>
      </div>
    </div>
  );
}
