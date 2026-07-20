"use client";

import { useEffect, useMemo, useState } from "react";

type Screen = "login" | "composer" | "setup" | "processing" | "editor";

const initialFiles = [
  { name: "Finance_Q2.xlsx", kind: "XLSX", tone: "green" },
  { name: "Operations_Update.pdf", kind: "PDF", tone: "red" },
  { name: "Safety_Statistics.png", kind: "IMG", tone: "blue" },
];

const processingSteps = [
  "Files uploaded securely",
  "Tables and text extracted",
  "Duplicate information checked",
  "Report structure prepared",
];

export default function Home() {
  const [screen, setScreen] = useState<Screen>("login");
  const [email, setEmail] = useState("anita@gail.co.in");
  const [prompt, setPrompt] = useState(
    "Create a quarterly performance report for Q2 FY 2026–27 using the attached files.",
  );
  const [files, setFiles] = useState(initialFiles);
  const [addOpen, setAddOpen] = useState(false);
  const [processIndex, setProcessIndex] = useState(0);
  const [pageCount, setPageCount] = useState(6);
  const [activePage, setActivePage] = useState(2);
  const [shareOpen, setShareOpen] = useState(false);
  const [assistantText, setAssistantText] = useState("");
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (screen !== "processing") return;
    if (processIndex >= processingSteps.length) {
      const done = setTimeout(() => setScreen("editor"), 750);
      return () => clearTimeout(done);
    }
    const timer = setTimeout(() => setProcessIndex((value) => value + 1), 650);
    return () => clearTimeout(timer);
  }, [screen, processIndex]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 2200);
    return () => clearTimeout(timer);
  }, [toast]);

  const completion = useMemo(
    () => Math.min(100, Math.round((processIndex / processingSteps.length) * 100)),
    [processIndex],
  );

  function addDemoFile(kind: string) {
    const examples: Record<string, { name: string; kind: string; tone: string }> = {
      Note: { name: "Management note", kind: "NOTE", tone: "amber" },
      Image: { name: "Plant_Photo.jpg", kind: "IMG", tone: "blue" },
      PDF: { name: "Project_Update.pdf", kind: "PDF", tone: "red" },
      Word: { name: "Chairman_Message.docx", kind: "DOCX", tone: "blue" },
      Excel: { name: "Performance_Data.csv", kind: "CSV", tone: "green" },
    };
    const next = examples[kind];
    if (next && !files.some((file) => file.name === next.name)) setFiles([...files, next]);
    setAddOpen(false);
  }

  function startProcessing() {
    setProcessIndex(0);
    setScreen("processing");
  }

  function runAssistant() {
    if (!assistantText.trim()) return;
    setToast("AI change prepared — preview added to page 2");
    setAssistantText("");
  }

  if (screen === "login") {
    return (
      <main className="entry-shell">
        <header className="public-header">
          <Brand />
          <div className="header-links"><span>How it works</span><span>Security</span><span>Help</span></div>
        </header>
        <section className="entry-grid">
          <div className="entry-copy">
            <div className="eyebrow">AI-ASSISTED REPORTING</div>
            <h1>From complex data to <em>publication-ready</em> reports.</h1>
            <p>Upload business data, create meaningful visuals and narratives, collaborate on approvals, and publish securely.</p>
            <div className="benefit-row">
              <div><b>01</b><span>Create from your data</span></div>
              <div><b>02</b><span>Visualize key insights</span></div>
              <div><b>03</b><span>Review and approve</span></div>
            </div>
          </div>
          <div className="login-card">
            <div className="secure-mark">Invitation-only access</div>
            <h2>Welcome back</h2>
            <p>Use your authorized work email to continue.</p>
            <label>Work email</label>
            <input value={email} onChange={(event) => setEmail(event.target.value)} aria-label="Work email" />
            <button className="primary-button" onClick={() => setScreen("composer")}>Continue securely <span>→</span></button>
            <small>By continuing, you agree to the acceptable-use and privacy policies.</small>
          </div>
        </section>
      </main>
    );
  }

  if (screen === "composer") {
    return (
      <main className="app-shell composer-shell">
        <AppHeader onReports={() => setToast("Reports library opened in the full product")} />
        <section className="composer-stage">
          <div className="welcome-pill"><span>✦</span> AI report workspace</div>
          <h1>What report are we creating today?</h1>
          <p className="composer-subtitle">Describe your outcome, add the material you have, and we’ll structure the rest with you.</p>
          <div className="composer-box">
            <textarea value={prompt} onChange={(event) => setPrompt(event.target.value)} aria-label="Report request" />
            <div className="file-chips">
              {files.map((file) => (
                <div className="file-chip" key={file.name}>
                  <span className={`file-kind ${file.tone}`}>{file.kind}</span>
                  <span>{file.name}</span>
                  <button onClick={() => setFiles(files.filter((item) => item.name !== file.name))} aria-label={`Remove ${file.name}`}>×</button>
                </div>
              ))}
            </div>
            <div className="composer-actions">
              <div className="add-wrap">
                <button className="icon-button" onClick={() => setAddOpen(!addOpen)} aria-label="Add material">+</button>
                {addOpen && (
                  <div className="add-menu">
                    {[["✎", "Note"], ["▧", "Image"], ["PDF", "PDF"], ["W", "Word"], ["▦", "Excel"]].map(([icon, label]) => (
                      <button key={label} onClick={() => addDemoFile(label)}><b>{icon}</b><span>Add {label}</span></button>
                    ))}
                  </div>
                )}
              </div>
              <span className="attach-hint">Add notes, images, PDF, Word, Excel or CSV</span>
              <button className="voice-button" aria-label="Voice input">⌁</button>
              <button className="start-button" onClick={() => setScreen("setup")}>Continue <span>↑</span></button>
            </div>
          </div>
          <div className="suggestions">
            <span>Try:</span>
            <button onClick={() => setPrompt("Create the FY 2025–26 annual report using our approved template.")}>Annual report from a template</button>
            <button onClick={() => setPrompt("Create a quarterly performance report using the attached files.")}>Quarterly performance report</button>
          </div>
        </section>
        {toast && <Toast message={toast} />}
      </main>
    );
  }

  if (screen === "setup") {
    return (
      <main className="app-shell setup-shell">
        <AppHeader />
        <div className="setup-backdrop">
          <section className="setup-card">
            <div className="setup-progress"><span className="active">1</span><i></i><span>2</span><i></i><span>3</span></div>
            <div className="eyebrow">REPORT SETUP</div>
            <h1>Let’s confirm the essentials.</h1>
            <p>We filled what we understood. You can change any detail before processing begins.</p>
            <div className="form-grid">
              <label>Report type<select defaultValue="quarterly"><option value="quarterly">Quarterly Performance Report</option><option>Annual Report</option><option>Sustainability Report</option></select></label>
              <label>Reporting period<div className="inline-fields"><select defaultValue="q2"><option value="q2">Q2</option><option>Q1</option><option>Q3</option><option>Q4</option></select><select defaultValue="fy27"><option value="fy27">FY 2026–27</option><option>FY 2025–26</option></select></div></label>
              <label>Comparison<select defaultValue="none"><option value="none">No comparison</option><option>Same quarter last year</option><option>Previous quarter</option><option>Custom period</option></select><small>We will not compare unless you choose to.</small></label>
              <label>Design source<select defaultValue="brand"><option value="brand">GAIL brand kit + suggested structure</option><option>Upload a template</option><option>Use a previous report</option><option>Start blank</option></select></label>
            </div>
            <div className="source-summary">
              <div><span>Attached sources</span><b>{files.length} files ready</b></div>
              <div className="mini-files">{files.slice(0, 4).map((file) => <span key={file.name}>{file.kind}</span>)}</div>
            </div>
            <div className="setup-actions">
              <button className="secondary-button" onClick={() => setScreen("composer")}>Back</button>
              <button className="primary-button" onClick={startProcessing}>Process files and create draft <span>→</span></button>
            </div>
          </section>
        </div>
      </main>
    );
  }

  if (screen === "processing") {
    return (
      <main className="processing-shell">
        <Brand />
        <section className="processing-card">
          <div className="processing-orbit"><span>{completion}%</span></div>
          <div className="eyebrow">PREPARING YOUR REPORT</div>
          <h1>Turning source material into a structured draft.</h1>
          <p>We’re extracting content, checking quality and preserving the source of every value.</p>
          <div className="progress-track"><span style={{ width: `${completion}%` }} /></div>
          <div className="step-list">
            {processingSteps.map((step, index) => (
              <div className={index < processIndex ? "done" : index === processIndex ? "current" : ""} key={step}>
                <span>{index < processIndex ? "✓" : index === processIndex ? "•" : ""}</span>{step}
              </div>
            ))}
          </div>
          <small>You can close this page. Processing will continue securely.</small>
        </section>
      </main>
    );
  }

  return (
    <main className="editor-shell">
      <header className="editor-header">
        <Brand compact />
        <div className="document-title"><b>Q2 FY 2026–27 Performance Report</b><span>Saved to cloud · just now</span></div>
        <div className="editor-header-actions"><button onClick={() => setToast("Version history opened")}>History</button><button onClick={() => setShareOpen(true)} className="share-button">Share & finalize</button><div className="avatar">AY</div></div>
      </header>
      <div className="editor-body">
        <aside className="tool-rail">
          {[['▤', 'Pages'], ['T', 'Text'], ['▦', 'Charts'], ['▥', 'Tables'], ['▧', 'Images'], ['↑', 'Uploads'], ['◈', 'Brand']].map(([icon, label], index) => <button className={index === 0 ? "active" : ""} key={label}><b>{icon}</b><span>{label}</span></button>)}
        </aside>
        <aside className="page-panel">
          <div className="panel-title"><b>Pages</b><button onClick={() => { setPageCount(pageCount + 1); setActivePage(pageCount + 1); setToast("Blank page added"); }}>＋</button></div>
          <div className="page-list">
            {Array.from({ length: pageCount }).map((_, index) => {
              const number = index + 1;
              return <button key={number} className={activePage === number ? "active" : ""} onClick={() => setActivePage(number)}><span>{number}</span><div className={`thumb thumb-${number}`}><i></i><i></i><i></i></div></button>;
            })}
          </div>
        </aside>
        <section className="canvas-area">
          <div className="canvas-toolbar"><button>↶</button><button>↷</button><span></span><select aria-label="Font"><option>Aptos</option><option>Arial</option><option>Georgia</option></select><select aria-label="Font size"><option>12</option><option>14</option><option>18</option></select><button><b>B</b></button><button><i>I</i></button><button>☷</button><button>●</button></div>
          <div className="report-page">
            <div className="report-brand"><span>GAIL</span><small>Performance Report</small></div>
            <div className="report-kicker">QUARTERLY PERFORMANCE</div>
            <h1>Performance at a glance</h1>
            <p className="report-intro">A concise view of financial, operational and sustainability performance for Q2 FY 2026–27.</p>
            <div className="metric-grid">
              <div><small>Revenue</small><b>₹ 32,180 cr</b><span>Current reporting period</span></div>
              <div><small>Natural gas transmission</small><b>126.4 MMSCMD</b><span>Average volume</span></div>
              <div><small>Pipeline network</small><b>16,240 km</b><span>Operational network</span></div>
            </div>
            <div className="chart-card">
              <div className="chart-heading"><div><small>SEGMENT PERFORMANCE</small><b>Operational contribution</b></div><span>Q2 FY 2026–27</span></div>
              <div className="bar-chart">
                {[72, 55, 84, 46].map((height, index) => <div key={height}><span style={{ height: `${height}%` }}></span><small>{['Transmission', 'Marketing', 'Petchem', 'LPG'][index]}</small></div>)}
              </div>
              <div className="source-line">Source: Sample prototype data · Values shown for demonstration only</div>
            </div>
            <div className="report-footer"><span>GAIL · Q2 FY 2026–27</span><span>{activePage}</span></div>
          </div>
          <div className="zoom-control"><button>−</button><span>72%</span><button>＋</button></div>
        </section>
        <aside className="assistant-panel">
          <div className="assistant-title"><div><span>✦</span><div><b>AI Assistant</b><small>Working with page {activePage}</small></div></div><button>•••</button></div>
          <div className="assistant-content">
            <div className="assistant-note"><span>✓</span><div><b>Your report draft is ready.</b><p>I found 18 tables and 42 metrics. Two values need verification before publishing.</p></div></div>
            <p className="assistant-prompt">What would you like to change?</p>
            <div className="quick-actions"><button onClick={() => setAssistantText("Add a new page for sustainability highlights")}>Add a new page</button><button onClick={() => setAssistantText("Change the selected header to a more formal style")}>Change this header</button><button onClick={() => setAssistantText("Turn this section into a comparison chart")}>Create a chart</button></div>
          </div>
          <div className="assistant-composer"><textarea placeholder="Ask for any content or design change..." value={assistantText} onChange={(event) => setAssistantText(event.target.value)} /><div><button>＋</button><span>Page {activePage} selected</span><button className="send" onClick={runAssistant}>↑</button></div></div>
        </aside>
      </div>
      {shareOpen && <ShareModal close={() => setShareOpen(false)} confirm={(message) => { setShareOpen(false); setToast(message); }} />}
      {toast && <Toast message={toast} />}
    </main>
  );
}

function Brand({ compact = false }: { compact?: boolean }) {
  return <div className={`brand ${compact ? "compact" : ""}`}><span>R</span><div><b>Reportwise</b>{!compact && <small>AI report builder</small>}</div></div>;
}

function AppHeader({ onReports }: { onReports?: () => void }) {
  return <header className="app-header"><Brand compact /><nav><button onClick={onReports}>Reports</button><button>Help</button><div className="avatar">AY</div></nav></header>;
}

function Toast({ message }: { message: string }) {
  return <div className="toast"><span>✓</span>{message}</div>;
}

function ShareModal({ close, confirm }: { close: () => void; confirm: (message: string) => void }) {
  const [selected, setSelected] = useState("view");
  const choices = [
    ["view", "View", "Share a secure, read-only version"],
    ["confirm", "Confirm", "Ask recipients to confirm or request changes"],
    ["sign", "Sign", "Freeze this version and request signatures"],
  ];
  return <div className="modal-backdrop"><section className="share-modal"><button className="modal-close" onClick={close}>×</button><div className="eyebrow">SHARE & FINALIZE</div><h2>How should this report be shared?</h2><p>Each option records the exact version recipients receive.</p><div className="share-options">{choices.map(([id, title, text]) => <button className={selected === id ? "active" : ""} onClick={() => setSelected(id)} key={id}><span>{id === "view" ? "◉" : id === "confirm" ? "✓" : "✦"}</span><div><b>{title}</b><small>{text}</small></div></button>)}</div><label>Invite by email<input placeholder="name@company.com" /></label><div className="modal-settings"><label><input type="checkbox" defaultChecked /> Add draft watermark</label><label><input type="checkbox" /> Allow downloads</label></div><button className="primary-button" onClick={() => confirm(selected === "sign" ? "Frozen version sent for signature" : selected === "confirm" ? "Confirmation request sent" : "Secure viewing link created")}>{selected === "sign" ? "Send for signature" : selected === "confirm" ? "Request confirmation" : "Create viewing link"} <span>→</span></button></section></div>;
}
