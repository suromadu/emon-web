"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import type { CSSProperties } from "react";
import { doc, getDoc } from "firebase/firestore";
import { firebaseReady, getFirebase } from "@/lib/firebase";

type Profile={name?:string;title?:string;bio?:string;skills?:string;projects?:string;contact?:string;theme?:string};
const colors:Record<string,string>={biru:"#00e5ff",ungu:"#b66bff",hijau:"#47f5a6",emas:"#ffc857"};
export default function PublicPortfolio({params}:{params:Promise<{sub:string}>}){
  const [sub,setSub]=useState("");const [profile,setProfile]=useState<Profile|null>(null);const [loading,setLoading]=useState(true);
  useEffect(()=>{document.body.classList.add("public-mode");let active=true;params.then(async({sub:s})=>{setSub(s);if(!firebaseReady()){setLoading(false);return;}try{const {db}=getFirebase();const snap=await getDoc(doc(db,"portfolios",s));if(active&&snap.exists())setProfile(snap.data() as Profile);}catch{}finally{if(active)setLoading(false);}});return()=>{active=false;document.body.classList.remove("public-mode")};},[params]);
  const accent=colors[profile?.theme||"biru"]||colors.biru;
  if(loading)return <main className="public-wrap"><p className="eyebrow">LOADING PORTFOLIO...</p></main>;
  if(!profile)return <main className="public-wrap"><div className="eyebrow">404 / PROFILE NOT FOUND</div><h1>{sub||"Unknown"}.emon.web.id</h1><p>Subdomain ini belum memiliki portofolio yang diterbitkan.</p><Link className="button-primary" href="/portfolio">CLAIM YOUR SUBDOMAIN ↗</Link></main>;
  const projectLines=(profile.projects||"").split("\n").filter(Boolean);
  return <main className="public-wrap" style={{"--profile-accent":accent} as CSSProperties}>
    <div className="public-top"><span>EMON / PORTFOLIO</span><span>{sub}.EMON.WEB.ID</span></div>
    <div className="public-hero"><div className="eyebrow">PERSONAL PROFILE / {sub.toUpperCase()}</div><h1>{profile.name||sub}<span>.</span></h1><h2>{profile.title}</h2><p>{profile.bio}</p></div>
    {!!profile.skills&&<section className="public-section"><div className="eyebrow">01 / CAPABILITIES</div><h3>Skills & expertise</h3><div className="skill-list">{profile.skills.split(",").map(s=><span key={s}>{s.trim()}</span>)}</div></section>}
    {!!projectLines.length&&<section className="public-section"><div className="eyebrow">02 / SELECTED WORK</div><h3>Projects</h3>{projectLines.map((line,i)=>{const [name,url]=line.split("|").map(x=>(x||"").trim());return <div className="public-project" key={i}>{url&&/^https?:\/\//i.test(url)?<a href={url} target="_blank" rel="noreferrer">{name||url} ↗</a>:<span>{name}</span>}</div>})}</section>}
    {!!profile.contact&&<section className="public-section"><div className="eyebrow">03 / CONNECT</div><h3>Contact</h3>{/^https?:\/\//i.test(profile.contact)?<a href={profile.contact} target="_blank" rel="noreferrer">{profile.contact} ↗</a>:<p>{profile.contact}</p>}</section>}
    <footer className="public-footer">POWERED BY <a href="https://emon.web.id">EMON.WEB.ID</a></footer>
  </main>;
}
