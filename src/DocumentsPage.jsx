import { useState, useRef } from "react";
import { C } from "./theme.js";
import Icon from "./Icon.jsx";
import { api } from "./useApi.js";

const DEMO_DOCS = [
  { id: "1", name: "Harrison's Principles of Internal Medicine.pdf", size: "48.2 MB", chunks: 3241, status: "indexed", ts: "2 days ago" },
  { id: "2", name: "MSD Manual Professional Edition.pdf", size: "22.7 MB", chunks: 1887, status: "indexed", ts: "2 days ago" },
  { id: "3", name: "Oxford Handbook of Clinical Medicine.pdf", size: "12.1 MB", chunks: 904, status: "indexed", ts: "Yesterday" },
  { id: "4", name: "Pharmacology Textbook 9th Ed.pdf", size: "31.4 MB", chunks: 0, status: "processing", ts: "5 min ago" },
];

function StatusBadge({ status }) {
  if (status === "indexed") return <span className="tag-green">indexed</span>;
  if (status === "processing") return <span className="tag-amber" style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><div style={{ width: 8, height: 8, border: `1.5px solid ${C.amber}`, borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />processing</span>;
  if (status === "failed") return <span className="tag-red">failed</span>;
  return null;
}

export default function DocumentsPage() {
  const [docs, setDocs] = useState(DEMO_DOCS);
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef(null);

  const handleFiles = async (files) => {
    const arr = Array.from(files).filter(f => f.name.endsWith(".pdf"));
    if (!arr.length) return;
    setUploading(true);
    for (const file of arr) {
      const newDoc = { id: String(Date.now()), name: file.name, size: `${(file.size / 1024 / 1024).toFixed(1)} MB`, chunks: 0, status: "processing", ts: "Just now" };
      setDocs(d => [newDoc, ...d]);

      try {
        const fd = new FormData();
        fd.append("file", file);
        const { ok, data } = await api.post("/v1/documents/ingest", fd);
        setDocs(d => d.map(doc => doc.id === newDoc.id
          ? { ...doc, status: ok ? "indexed" : "failed", chunks: data?.chunks || 0 }
          : doc));
      } catch {
        setDocs(d => d.map(doc => doc.id === newDoc.id ? { ...doc, status: "failed" } : doc));
      }
    }
    setUploading(false);
  };

  const deleteDoc = async (id) => {
    await api.delete(`/v1/documents/${id}`);
    setDocs(d => d.filter(doc => doc.id !== id));
  };

  const totalChunks = docs.filter(d => d.status === "indexed").reduce((a, d) => a + d.chunks, 0);
  const indexed = docs.filter(d => d.status === "indexed").length;

  return (
    <div style={{ height: "100%", overflowY: "auto" }}>
      <div style={{ maxWidth: 860, margin: "0 auto", padding: "36px 32px" }}>
        {/* Header */}
        <div style={{ marginBottom: 32 }}>
          <div className="eyebrow" style={{ marginBottom: 10 }}>// knowledge base</div>
          <h1 style={{ fontFamily: "'Instrument Serif', serif", fontSize: "2rem", fontWeight: 400, lineHeight: 1.2, marginBottom: 8 }}>Medical documents</h1>
          <p style={{ color: C.textMuted, fontSize: 14 }}>Upload PDF medical texts. They're chunked, embedded, and stored locally in ChromaDB for RAG retrieval.</p>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 28 }}>
          {[
            { label: "Documents indexed", val: indexed, icon: "doc" },
            { label: "Total chunks", val: totalChunks.toLocaleString(), icon: "search" },
            { label: "Processing", val: docs.filter(d => d.status === "processing").length, icon: "refresh" },
          ].map((s, i) => (
            <div key={i} style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 10, padding: "16px 20px", display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ width: 34, height: 34, borderRadius: 8, background: C.greenGlow, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name={s.icon} size={15} color={C.green} />
              </div>
              <div>
                <div style={{ fontSize: 22, fontFamily: "'Instrument Serif', serif", fontWeight: 400, color: C.text }}>{s.val}</div>
                <div style={{ fontSize: 11, color: C.textMuted }}>{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Drop zone */}
        <div
          onDragOver={e => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={e => { e.preventDefault(); setDragging(false); handleFiles(e.dataTransfer.files); }}
          onClick={() => fileRef.current?.click()}
          style={{
            border: `1.5px dashed ${dragging ? C.green : C.border}`,
            borderRadius: 12, padding: "36px 24px", textAlign: "center", cursor: "pointer",
            background: dragging ? C.greenGlow : "transparent",
            transition: "all 0.2s", marginBottom: 24,
          }}>
          <input ref={fileRef} type="file" accept=".pdf" multiple style={{ display: "none" }} onChange={e => handleFiles(e.target.files)} />
          <div style={{ width: 44, height: 44, borderRadius: 10, background: C.bgCard, border: `1px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px" }}>
            <Icon name="upload" size={20} color={dragging ? C.green : C.textMuted} />
          </div>
          <div style={{ fontSize: 15, fontWeight: 500, marginBottom: 4 }}>
            {dragging ? "Drop to upload" : "Drop PDFs here or click to browse"}
          </div>
          <div style={{ fontSize: 12, color: C.textMuted }}>Medical textbooks, guidelines, reference documents</div>
          {uploading && <div style={{ marginTop: 12, fontSize: 12, color: C.greenText, fontFamily: "'DM Mono', monospace" }}>Uploading…</div>}
        </div>

        {/* Docs list */}
        <div style={{ background: C.bgCard, border: `1px solid ${C.border}`, borderRadius: 12, overflow: "hidden" }}>
          <div style={{ padding: "12px 20px", borderBottom: `1px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontSize: 13, fontWeight: 500 }}>Ingested files</span>
            <span style={{ fontSize: 11, fontFamily: "'DM Mono', monospace", color: C.textMuted }}>{docs.length} total</span>
          </div>

          {docs.length === 0 ? (
            <div style={{ padding: "48px 24px", textAlign: "center", color: C.textMuted, fontSize: 14 }}>
              No documents yet. Upload a PDF to get started.
            </div>
          ) : (
            docs.map((doc, i) => (
              <div key={doc.id} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 20px", borderBottom: i < docs.length - 1 ? `1px solid ${C.border}` : "none", transition: "background 0.15s" }}
                onMouseEnter={e => e.currentTarget.style.background = C.bgCardHover}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                <div style={{ width: 34, height: 34, borderRadius: 8, background: "rgba(34,197,94,0.06)", border: `1px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon name="file" size={15} color={C.textMuted} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", marginBottom: 2 }}>{doc.name}</div>
                  <div style={{ fontSize: 11, color: C.textMuted, fontFamily: "'DM Mono', monospace" }}>
                    {doc.size} · {doc.status === "indexed" ? `${doc.chunks.toLocaleString()} chunks` : "—"} · {doc.ts}
                  </div>
                </div>
                <StatusBadge status={doc.status} />
                <button onClick={() => deleteDoc(doc.id)} style={{ background: "none", border: "none", cursor: "pointer", padding: 6, borderRadius: 6, color: C.textMuted, display: "flex", transition: "color 0.15s" }}
                  onMouseEnter={e => e.currentTarget.style.color = C.red}
                  onMouseLeave={e => e.currentTarget.style.color = C.textMuted}>
                  <Icon name="trash" size={14} color="currentColor" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Info box */}
        <div style={{ marginTop: 20, background: "rgba(167,139,250,0.06)", border: `1px solid rgba(167,139,250,0.2)`, borderRadius: 10, padding: "14px 18px", display: "flex", gap: 12 }}>
          <Icon name="alert" size={15} color={C.purple} />
          <div style={{ fontSize: 12, color: C.textMuted, lineHeight: 1.6 }}>
            Documents are chunked into ~800-word segments with 80-word overlap, embedded via <span className="mono" style={{ color: C.purple }}>nomic-embed-text</span>, and stored in <span className="mono" style={{ color: C.purple }}>ChromaDB</span>. Re-uploading the same file is safe — SHA-256 hashing prevents duplicate ingestion.
          </div>
        </div>
      </div>
    </div>
  );
}
