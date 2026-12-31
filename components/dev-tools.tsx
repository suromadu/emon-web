"use client";
import { useMemo, useState } from "react";

export function DevTools() {
  const [text,setText]=useState(""); const [length,setLength]=useState(18); const [password,setPassword]=useState("");
  const [qr,setQr]=useState(""); const [base,setBase]=useState(""); const [baseOut,setBaseOut]=useState("");
  const [json,setJson]=useState('{"hello":"world"}'); const [jsonOut,setJsonOut]=useState("");
  const [color,setColor]=useState("#00e5ff"); const [num,setNum]=useState("1"); const [unit,setUnit]=useState("km"); const [converted,setConverted]=useState("");
  const [timestamp,setTimestamp]=useState("");
  const count=useMemo(()=>text.trim()?text.trim().split(/\s+/).length:0,[text]);
  function makePassword(){const chars="ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%&*";const bytes=crypto.getRandomValues(new Uint8Array(length));setPassword(Array.from(bytes,b=>chars[b%chars.length]).join(""));}
  function encode(){try{setBaseOut(btoa(unescape(encodeURIComponent(base))))}catch{setBaseOut("Tidak dapat encode teks ini.")}}
  function decode(){try{setBaseOut(decodeURIComponent(escape(atob(base.trim()))))}catch{setBaseOut("Base64 tidak valid.")}}
  function formatJson(){try{setJsonOut(JSON.stringify(JSON.parse(json),null,2))}catch(e){setJsonOut("JSON tidak valid: "+(e as Error).message)}}
  function convert(){const n=Number(num);if(!Number.isFinite(n)){setConverted("Masukkan angka yang valid.");return;}const result:Record<string,string>={km:(n*.621371).toFixed(3)+" mil",kg:(n*2.20462).toFixed(3)+" pon",c:(n*9/5+32).toFixed(1)+" °F",mb:(n/1024).toFixed(4)+" GB"};setConverted(result[unit]);}
  const qrUrl=qr.trim()?`https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(qr.trim())}`:"";
  return <div className="tools-grid">
    <div className="tool-card"><div className="tool-kicker">TEXT / 01</div><h3>Word counter</h3><textarea value={text} onChange={e=>setText(e.target.value)} placeholder="Paste or write your text..." rows={5}/><div className="tool-result"><b>{count}</b> words <span>·</span> <b>{text.length}</b> characters</div></div>
    <div className="tool-card"><div className="tool-kicker">SECURITY / 02</div><h3>Password generator</h3><label>Length <b>{length}</b></label><input type="range" min="8" max="64" value={length} onChange={e=>setLength(Number(e.target.value))}/><button className="button-primary full" onClick={makePassword}>GENERATE PASSWORD ↗</button><div className="tool-result mono">{password||"Your secure password appears here."}</div>{password&&<button className="small-action" onClick={()=>navigator.clipboard.writeText(password)}>COPY PASSWORD</button>}</div>
    <div className="tool-card"><div className="tool-kicker">QR / 03</div><h3>QR generator</h3><input value={qr} onChange={e=>setQr(e.target.value)} placeholder="Text or URL"/>{qrUrl?<div className="qr-output"><img src={qrUrl} alt="Generated QR code"/></div>:<div className="tool-result">Enter text or a URL to generate a QR code.</div>}</div>
    <div className="tool-card"><div className="tool-kicker">ENCODING / 04</div><h3>Base64 encoder</h3><textarea value={base} onChange={e=>setBase(e.target.value)} rows={3} placeholder="Text or Base64..."/><div className="button-row"><button className="button-primary" onClick={encode}>ENCODE</button><button className="button-ghost" onClick={decode}>DECODE</button></div><div className="tool-result mono">{baseOut||"Output..."}</div></div>
    <div className="tool-card"><div className="tool-kicker">DATA / 05</div><h3>JSON formatter</h3><textarea value={json} onChange={e=>setJson(e.target.value)} rows={4}/><button className="button-primary full" onClick={formatJson}>FORMAT JSON ↗</button><pre className="tool-result code-result">{jsonOut||"Formatted JSON appears here."}</pre></div>
    <div className="tool-card"><div className="tool-kicker">COLOR / 06</div><h3>Color laboratory</h3><div className="color-preview" style={{background:color}}/><input type="color" value={color} onChange={e=>setColor(e.target.value)}/><div className="tool-result mono">{color.toUpperCase()}</div><button className="small-action" onClick={()=>navigator.clipboard.writeText(color)}>COPY HEX</button></div>
    <div className="tool-card"><div className="tool-kicker">CONVERTER / 07</div><h3>Unit converter</h3><input type="number" value={num} onChange={e=>setNum(e.target.value)}/><select value={unit} onChange={e=>setUnit(e.target.value)}><option value="km">Kilometer → Mile</option><option value="kg">Kilogram → Pound</option><option value="c">Celsius → Fahrenheit</option><option value="mb">MB → GB</option></select><button className="button-primary full" onClick={convert}>CONVERT ↗</button><div className="tool-result">{converted||"Result..."}</div></div>
    <div className="tool-card"><div className="tool-kicker">TIME / 08</div><h3>Unix timestamp</h3><p className="muted">Generate the current local time and Unix timestamp.</p><button className="button-primary full" onClick={()=>setTimestamp(new Date().toLocaleString("id-ID")+"\nUnix: "+Math.floor(Date.now()/1000))}>GET TIMESTAMP ↗</button><div className="tool-result mono">{timestamp||"Waiting for timestamp..."}</div></div>
  </div>;
}
