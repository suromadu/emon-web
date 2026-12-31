"use client";
import { FormEvent, useState } from "react";
import Link from "next/link";

type Line={kind:"input"|"output";text:string};
export function CyberTerminal(){
 const [value,setValue]=useState("");const [lines,setLines]=useState<Line[]>([{kind:"output",text:"EMON CORE TERMINAL v1.0.0"},{kind:"output",text:"Type `help` to list available commands."}]);
 function run(e:FormEvent){e.preventDefault();const cmd=value.trim().toLowerCase();if(!cmd)return;let out="";
  switch(cmd){
   case "help":out="help       show available commands\nabout      information about EMON\nprojects   list project links\ntools      open developer tools\nstatus     show platform status\nwhoami     current workspace identity\nclear      clear terminal";break;
   case "about":out="EMON / suromadu\nIndependent digital developer workspace.\nProjects, utilities, notes, and portfolio publishing.";break;
   case "projects":out="Mig33 2027 · Miggy · PinKu · Orb Chatbot · Portofolio · Mig33 Orbit";break;
   case "tools":out="Developer utilities are available at /tools";break;
   case "status":out="CORE: ONLINE\nFRONTEND: NEXT.JS 16\nRUNTIME TARGET: NODE.JS 26 LTS\nBACKEND: FIREBASE / mig33-chat\nHOST: VERCEL";break;
   case "whoami":out="guest@emon.web.id\nworkspace: /digital-hub\nclearance: public";break;
   case "clear":setLines([]);setValue("");return;
   default:out=`command not found: ${cmd}\nType 'help' to see available commands.`;
  }
  setLines(old=>[...old,{kind:"input",text:cmd},{kind:"output",text:out}]);setValue("");
 }
 return <div className="terminal-window"><div className="terminal-bar"><span>● ● ●</span><b>emon@core:~</b><span>LOCAL SIMULATION</span></div><div className="terminal-screen">{lines.map((l,i)=><pre className={l.kind==="input"?"terminal-input-line":"terminal-output-line"} key={i}>{l.kind==="input"?`emon@core:~$ ${l.text}`:l.text}</pre>)}<form onSubmit={run} className="terminal-form"><span>emon@core:~$</span><input autoComplete="off" value={value} onChange={e=>setValue(e.target.value)} aria-label="Terminal command" placeholder="type a command..."/></form></div><div className="terminal-shortcuts"><Link href="/projects">PROJECTS ↗</Link><Link href="/tools">TOOLS ↗</Link><Link href="/notes">NOTES ↗</Link></div></div>;
}
