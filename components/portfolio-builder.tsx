"use client";
import { useEffect, useState } from "react";
import { GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut, User } from "firebase/auth";
import { doc, getDoc, runTransaction, serverTimestamp } from "firebase/firestore";
import { firebaseReady, getFirebase } from "@/lib/firebase";

const RESERVED = new Set(["www","api","admin","mail","ftp","emon","portal","tools","blog","app","support","help","login","daftar","status","docs"]);
type FormData = { sub:string; name:string; title:string; bio:string; skills:string; projects:string; contact:string; theme:string };
const blank:FormData = {sub:"",name:"",title:"",bio:"",skills:"",projects:"",contact:"",theme:"biru"};

export function PortfolioBuilder(){
  const [user,setUser]=useState<User|null>(null); const [form,setForm]=useState<FormData>(blank);
  const [locked,setLocked]=useState(false); const [status,setStatus]=useState(""); const [busy,setBusy]=useState(false);
  useEffect(()=>{
    if(!firebaseReady()) return;
    const {auth,db}=getFirebase();
    return onAuthStateChanged(auth,async current=>{
      setUser(current);
      if(!current){setForm(blank);setLocked(false);return;}
      setForm(f=>({...f,name:current.displayName||f.name}));
      try{
        const ownerSnap=await getDoc(doc(db,"portfolioOwners",current.uid));
        if(ownerSnap.exists()){
          const sub=String(ownerSnap.data().sub||"");
          const profile=await getDoc(doc(db,"portfolios",sub));
          if(profile.exists()){
            const d=profile.data();
            setForm({sub,name:d.name||"",title:d.title||"",bio:d.bio||"",skills:d.skills||"",projects:d.projects||"",contact:d.contact||"",theme:d.theme||"biru"});
            setLocked(true);
            setStatus(`Portofolio ditemukan: ${sub}.emon.web.id`);
          }
        }
      }catch(e){setStatus("Tidak dapat membaca profil: "+(e as Error).message);}
    });
  },[]);
  function update<K extends keyof FormData>(key:K,value:FormData[K]){setForm(f=>({...f,[key]:value}));}
  async function login(){try{setStatus("Membuka Google Sign-In...");const {auth}=getFirebase();await signInWithPopup(auth,new GoogleAuthProvider());setStatus("Login berhasil.");}catch(e){setStatus("Login gagal: "+(e as Error).message);}}
  async function logout(){try{const {auth}=getFirebase();await signOut(auth);setStatus("Anda telah keluar.");}catch(e){setStatus((e as Error).message);}}
  async function save(){
    if(!user)return;
    const sub=form.sub.trim().toLowerCase();
    if(!/^[a-z0-9][a-z0-9-]{2,29}$/.test(sub)||RESERVED.has(sub)){setStatus("Subdomain tidak valid. Gunakan 3–30 huruf kecil, angka, atau strip; tidak boleh memakai kata khusus.");return;}
    if(!form.name.trim()){setStatus("Nama tampil wajib diisi.");return;}
    setBusy(true);setStatus("Menyimpan ke Firebase...");
    try{
      const {db}=getFirebase();
      await runTransaction(db,async tx=>{
        const profileRef=doc(db,"portfolios",sub);
        const ownerRef=doc(db,"portfolioOwners",user.uid);
        const [profileSnap,ownerSnap]=await Promise.all([tx.get(profileRef),tx.get(ownerRef)]);
        if(ownerSnap.exists() && ownerSnap.data().sub !== sub) throw new Error("Akun ini sudah memiliki subdomain lain. Hubungi admin untuk perubahan subdomain.");
        if(profileSnap.exists() && profileSnap.data().owner !== user.uid) throw new Error("Subdomain sudah digunakan. Pilih nama lain.");
        tx.set(profileRef,{owner:user.uid,name:form.name.trim(),title:form.title.trim(),bio:form.bio.trim(),skills:form.skills.trim(),projects:form.projects.trim(),contact:form.contact.trim(),theme:form.theme,updatedAt:serverTimestamp()});
        tx.set(ownerRef,{sub});
      });
      setLocked(true);setStatus(`Berhasil diterbitkan: https://${sub}.emon.web.id`);
    }catch(e){setStatus("Gagal menyimpan: "+(e as Error).message);}
    finally{setBusy(false);}
  }
  if(!firebaseReady()) return <div className="builder-card"><div className="eyebrow">FIREBASE CONFIG REQUIRED</div><h2>Connect your backend.</h2><p>Isi variabel Firebase di <code>.env.local</code> menggunakan konfigurasi dari aplikasi lama. Project ID harus tetap <b>mig33-chat</b>.</p><p className="muted">Lihat README untuk daftar variabel dan langkah konfigurasi.</p></div>;
  return <div className="builder-card">
    <div className="builder-head"><div><div className="eyebrow">FIREBASE / GOOGLE AUTH</div><h2>Portfolio <span className="gradient-text">builder.</span></h2></div><span className="backend-pill"><i/> MIG33-CHAT</span></div>
    {!user?<><p className="muted">Login dengan akun Google untuk membuat atau mengelola portofolio.</p><button className="button-primary" onClick={login}>CONTINUE WITH GOOGLE ↗</button></>:<>
      <div className="signed-user"><span className="user-avatar">{(user.displayName||user.email||"E").slice(0,1).toUpperCase()}</span><div><b>{user.displayName||"Signed in"}</b><small>{user.email}</small></div><button className="small-action" onClick={logout}>SIGN OUT</button></div>
      <div className="form-grid">
        <label>SUBDOMAIN<div className="domain-input"><input value={form.sub} onChange={e=>update("sub",e.target.value)} placeholder="nama-kamu" disabled={locked}/><span>.emon.web.id</span></div></label>
        <label>NAMA TAMPIL<input value={form.name} onChange={e=>update("name",e.target.value)} maxLength={60}/></label>
        <label className="span-2">JUDUL / PROFESI<input value={form.title} onChange={e=>update("title",e.target.value)} placeholder="Web Developer" maxLength={80}/></label>
        <label className="span-2">BIO<textarea value={form.bio} onChange={e=>update("bio",e.target.value)} rows={3} maxLength={500}/></label>
        <label className="span-2">SKILLS · DIPISAH KOMA<input value={form.skills} onChange={e=>update("skills",e.target.value)} placeholder="HTML, JavaScript, UI Design" maxLength={200}/></label>
        <label className="span-2">PROJECTS · SATU PER BARIS: NAMA | URL<textarea value={form.projects} onChange={e=>update("projects",e.target.value)} rows={4} maxLength={1000}/></label>
        <label className="span-2">CONTACT / LINK<input value={form.contact} onChange={e=>update("contact",e.target.value)} placeholder="https://..." maxLength={120}/></label>
        <label>THEME<select value={form.theme} onChange={e=>update("theme",e.target.value)}><option value="biru">Electric Blue</option><option value="ungu">Neon Purple</option><option value="hijau">Cyber Green</option><option value="emas">Solar Gold</option></select></label>
      </div>
      <div className="builder-actions"><button className="button-primary" onClick={save} disabled={busy||locked}>{busy?"PUBLISHING...":locked?"ALREADY PUBLISHED":"SAVE & PUBLISH ↗"}</button>{locked&&<a className="button-ghost" href={`https://${form.sub}.emon.web.id`} target="_blank" rel="noreferrer">VIEW LIVE ↗</a>}</div>
    </>}
    {status&&<div className="status-message">{status}</div>}
    <p className="tiny-note">Data disimpan di Firestore project mig33-chat · collections: portfolios / portfolioOwners.</p>
  </div>;
}
