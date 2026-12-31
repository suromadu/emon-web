import type { Metadata } from "next";
export const metadata: Metadata = { title: "Developer Notes" };
const notes = [
  ["31 DEC 2026","PLATFORM","emon.web.id is evolving","Domain resmi untuk seluruh proyek. Portal, tools, catatan, dan portfolio kini berada dalam satu atap."],
  ["2026","BUILD LOG","Membangun produk digital","Mig33 2027, Miggy, Guardian, dan PinKu — dibangun dengan iterasi kecil, pengujian langsung, dan layanan cloud modern."],
  ["FIELD NOTE","AI / INFRA","AI lokal vs cloud","Model cloud itu dapur restoran besar, LLM lokal kompor portabel. Server kelas menengah impian: RTX 3090 bekas 24GB atau 5060 Ti 16GB."],
];
export default function Notes(){return <><div className="page-intro"><div className="eyebrow">LOGBOOK / 03</div><h1>Developer <span className="gradient-text">notes.</span></h1><p>Catatan proses, eksperimen, dan ide yang membentuk ekosistem digital.</p></div><div className="notes-list">{notes.map(([date,tag,title,body],i)=><article className="note-card" key={title}><div className="note-meta"><span>{date}</span><span>{tag}</span><span>0{i+1}</span></div><div><h2>{title}</h2><p>{body}</p></div></article>)}</div></>}
