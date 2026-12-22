import{u as w,j as e,d as h,s as g}from"./index-CK6KFMWF.js";import{b as d}from"./react-DKmNkfXo.js";import{J as b}from"./jszip.min-DVvGh1VZ.js";import{D as y}from"./download-Cyy7Ma3q.js";import"./pdf-DUYZAeBR.js";function v(l){return l.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&apos;")}function i(l,t){const r=[];t?.bold&&r.push("<w:b/>"),t?.sizeHalfPt&&r.push(`<w:sz w:val="${t.sizeHalfPt}"/><w:szCs w:val="${t.sizeHalfPt}"/>`);const s=r.length?`<w:rPr>${r.join("")}</w:rPr>`:"",m=v(`${t?.prefix??""}${l}`);return`<w:p><w:r>${s}<w:t xml:space="preserve">${m}</w:t></w:r></w:p>`}function C(){const{toast:l}=w(),[t,r]=d.useState("Project Summary"),[s,m]=d.useState(`# Overview
Write plain text or lightweight headings here to export a real .docx Word file directly from your browser.

## Key Highlights
- Works completely offline
- Opens in Microsoft Word, Google Docs, and LibreOffice
- No cloud upload or account required

## Next Steps
Review your text and click Download .docx below.`),p=async()=>{try{const a=s.split(/\r?\n/),n=[];t.trim()&&n.push(i(t.trim(),{bold:!0,sizeHalfPt:40}));for(const f of a){const o=f.trim();o?o.startsWith("## ")?n.push(i(o.slice(3),{bold:!0,sizeHalfPt:28})):o.startsWith("# ")?n.push(i(o.slice(2),{bold:!0,sizeHalfPt:34})):o.startsWith("- ")||o.startsWith("* ")?n.push(i(o.slice(2),{prefix:"• "})):n.push(i(o)):n.push("<w:p/>")}const c=new b;c.file("[Content_Types].xml",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
</Types>`),c.folder("_rels")?.file(".rels",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`),c.folder("word")?.file("document.xml",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>
    ${n.join(`
    `)}
    <w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440"/></w:sectPr>
  </w:body>
</w:document>`);const u=await c.generateAsync({type:"blob",mimeType:"application/vnd.openxmlformats-officedocument.wordprocessingml.document"});h(u,`${g(t,"document")}.docx`),l("Generated valid .docx file locally.","success")}catch{l("Failed to build .docx archive.","error")}},x=s.trim()?s.trim().split(/\s+/).length:0;return e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{children:[e.jsx("label",{htmlFor:"doc-title",className:"bwm-label",children:"Document Title"}),e.jsx("input",{id:"doc-title",type:"text",value:t,onChange:a=>r(a.target.value),className:"bwm-input max-w-md"})]}),e.jsxs("div",{children:[e.jsxs("label",{htmlFor:"doc-content",className:"bwm-label",children:["Content (use ",e.jsx("code",{children:"# Heading"}),", ",e.jsx("code",{children:"## Subheading"}),", or ",e.jsx("code",{children:"- Bullet"}),")"]}),e.jsx("textarea",{id:"doc-content",rows:12,value:s,onChange:a=>m(a.target.value),className:"bwm-input font-mono text-sm leading-relaxed"})]}),e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[e.jsxs("span",{className:"text-xs font-semibold text-[var(--muted)]",children:[x," words · ",s.split(/\r?\n/).length," lines"]}),e.jsxs("button",{type:"button",onClick:p,className:"bwm-btn-primary",children:[e.jsx(y,{className:"h-4 w-4","aria-hidden":"true"}),"Download .docx File"]})]})]})}export{C as default};
