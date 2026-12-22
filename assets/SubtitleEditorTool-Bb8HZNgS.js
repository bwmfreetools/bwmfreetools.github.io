import{u as f,j as e,d as u}from"./index-CK6KFMWF.js";import{b as x}from"./react-DKmNkfXo.js";import{D as b}from"./download-Cyy7Ma3q.js";import"./pdf-DUYZAeBR.js";function h(l){const s=l.trim().replace(",",".").split(":");if(s.length!==3)return 0;const a=Number(s[0])||0,r=Number(s[1])||0,n=Number(s[2])||0;return Math.max(0,Math.round((a*3600+r*60+n)*1e3))}function p(l,o){const s=Math.max(0,Math.round(l)),a=Math.floor(s/36e5),r=Math.floor(s%36e5/6e4),n=Math.floor(s%6e4/1e3),i=s%1e3,c=o?".":",";return`${String(a).padStart(2,"0")}:${String(r).padStart(2,"0")}:${String(n).padStart(2,"0")}${c}${String(i).padStart(3,"0")}`}function w(l){const o=l.replace(/\r/g,"").replace(/^WEBVTT[^\n]*\n+/,"").split(/\n{2,}/),s=[];for(const a of o){const r=a.split(`
`).map(t=>t.trim()).filter(Boolean),n=r.findIndex(t=>t.includes("-->"));if(n<0)continue;const[i,c]=r[n].split("-->"),d=r.slice(n+1).join(`
`).trim();d&&s.push({startMs:h(i),endMs:h((c??"").split(/\s+/)[0]),text:d})}return s}function T(){const{toast:l}=f(),[o,s]=x.useState(`1
00:00:00,500 --> 00:00:03,200
Welcome to BWM Tools.

2
00:00:03,500 --> 00:00:07,000
Edit, shift, and convert SRT or VTT subtitles privately.`),[a,r]=x.useState(0),n=x.useMemo(()=>w(o).map(t=>({...t,startMs:Math.max(0,t.startMs+a),endMs:Math.max(100,t.endMs+a)})),[o,a]),i=()=>n.map((t,m)=>`${m+1}
${p(t.startMs,!1)} --> ${p(t.endMs,!1)}
${t.text}`).join(`

`),c=()=>`WEBVTT

${n.map(t=>`${p(t.startMs,!0)} --> ${p(t.endMs,!0)}
${t.text}`).join(`

`)}`,d=()=>n.map(t=>t.text.replace(/\n/g," ")).join(`
`);return e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-end gap-4",children:[e.jsxs("div",{children:[e.jsx("label",{htmlFor:"sub-file",className:"bwm-label",children:"Import .srt or .vtt"}),e.jsx("input",{id:"sub-file",type:"file",accept:".srt,.vtt,.txt",onChange:async t=>{const m=t.target.files?.[0];m&&(s(await m.text()),r(0),l(`Loaded ${m.name}`,"success"))},className:"bwm-input text-xs w-56"})]}),e.jsxs("div",{children:[e.jsx("label",{htmlFor:"sub-shift",className:"bwm-label",children:"Global Timing Shift (ms)"}),e.jsx("input",{id:"sub-shift",type:"number",step:100,value:a,onChange:t=>r(Number(t.target.value)||0),className:"bwm-input w-36"})]}),e.jsxs("span",{className:"pb-2.5 text-xs font-bold text-[var(--muted)]",children:[n.length," cues detected"]})]}),e.jsx("textarea",{rows:9,value:o,onChange:t=>s(t.target.value),className:"bwm-input font-mono text-xs leading-relaxed"}),e.jsxs("div",{className:"flex flex-wrap gap-2",children:[e.jsxs("button",{type:"button",disabled:n.length===0,onClick:()=>u(new Blob([i()],{type:"text/plain"}),"subtitles.srt"),className:"bwm-btn-primary",children:[e.jsx(b,{className:"h-4 w-4","aria-hidden":"true"})," Export .SRT"]}),e.jsxs("button",{type:"button",disabled:n.length===0,onClick:()=>u(new Blob([c()],{type:"text/vtt"}),"subtitles.vtt"),className:"bwm-btn-secondary",children:[e.jsx(b,{className:"h-4 w-4","aria-hidden":"true"})," Export .VTT"]}),e.jsxs("button",{type:"button",disabled:n.length===0,onClick:()=>u(new Blob([d()],{type:"text/plain"}),"transcript.txt"),className:"bwm-btn-secondary",children:[e.jsx(b,{className:"h-4 w-4","aria-hidden":"true"})," Plain Transcript (.TXT)"]})]})]})}export{T as default};
