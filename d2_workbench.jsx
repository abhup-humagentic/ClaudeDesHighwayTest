// ============================================================
// DIRECTION 2 — SPLIT PANE
// Agent reasoning log on left, live artifacts on right.
// IDE / Claude-code style. "Watch the agent think."
// ============================================================

const D2 = () => {
  const { sources, extractions: ext, themes } = window.MOCK;

  return (
    <div>
      <DirHeader
        kicker="Direction 02"
        title='The <em>Workbench</em>'
        desc="An IDE for outreach. The left pane is an append-only agent log — every decision, query, and extraction in order. The right pane mutates live: at the start it's the input form, then becomes the growing source list, then the themes, then the message."
      />

      {/* Stage 1 — Input */}
      <div className="stage">
        <StageHead num="01" title="Input — right pane accepts the brief" />
        <AppFrame>
          <SplitLayout
            left={<AgentLog entries={[
              { t: "00:00", kind: "sys", text: "Workbench ready. Client context: humagentic." },
              { t: "00:00", kind: "sys", text: "Awaiting target…" },
            ]} />}
            right={<div style={{ padding: 20 }}>
              <div className="serif" style={{ fontSize: 24, marginBottom: 16 }}>New brief</div>
              <div className="stack-4">
                <div>
                  <label className="sk-label">Company</label>
                  <input className="sk-input" defaultValue="Meridian Bank" />
                </div>
                <div>
                  <label className="sk-label">Contact</label>
                  <input className="sk-input" defaultValue="Priya Desai" />
                </div>
                <button className="sk-btn sk-btn--accent" style={{ alignSelf: "flex-start" }}>Run →</button>
              </div>
            </div>}
          />
        </AppFrame>
      </div>

      {/* Stage 2+3 — Research & extraction */}
      <div className="stage">
        <StageHead num="02" title="Research & extraction — log streams, artifacts grow" />
        <AppFrame>
          <SplitLayout
            left={<AgentLog entries={[
              { t: "00:02", kind: "plan", text: "Planning 4 research tracks: company · contact · signals · market" },
              { t: "00:04", kind: "tool", text: "apollo.lookup(company='Meridian Bank') → 4,200 HC, mid-Atlantic" },
              { t: "00:06", kind: "tool", text: "apollo.lookup(contact='Priya Desai') → SVP Digital Transformation" },
              { t: "00:09", kind: "think", text: "Her title + client's \"workforce\" positioning overlap. Prioritize contact authored POV." },
              { t: "00:11", kind: "search", text: 'web.search("Priya Desai medium.com site:medium.com OR site:substack.com")' },
              { t: "00:13", kind: "found", text: "found: \"Building a workforce model, not a tool model\" — Mar 2026", cite: 7 },
              { t: "00:15", kind: "extract", text: 'extracted: "the point of agentic is not a shinier tool…" (quote)', cite: 7 },
              { t: "00:18", kind: "search", text: 'web.search("Meridian Bank annual report 2025 cycle time")' },
              { t: "00:21", kind: "found", text: "found: shareholder letter · 50% cycle-time commitment", cite: 2 },
              { t: "00:24", kind: "think", text: "Strong alignment. Route to Theme bucket T1 (mandate)." },
              { t: "00:27", kind: "search", text: 'gartner.recent_signals("Meridian Bank core replacement")' },
              { t: "00:30", kind: "found", text: "signal: active RFP · Q2 2026", cite: 9 },
              { t: "00:34", kind: "running", text: "running lane: Market · peer benchmarks…" },
            ]} />}
            right={<ArtifactsPanel sources={sources} extractions={ext} state="researching" />}
          />
        </AppFrame>
      </div>

      {/* Stage 4 — Synthesis */}
      <div className="stage">
        <StageHead num="03" title="Synthesis — log reasons, artifacts resolve to themes" />
        <AppFrame>
          <SplitLayout
            left={<AgentLog entries={[
              { t: "01:42", kind: "think", text: "14 extractions collected. Clustering on semantic similarity + track overlap." },
              { t: "01:44", kind: "synth", text: "Cluster α: cycle-time mandate (co+mk) — 3 extractions" },
              { t: "01:46", kind: "synth", text: "Cluster β: workforce-vs-tool POV (ct) — 3 extractions · very strong" },
              { t: "01:48", kind: "synth", text: "Cluster γ: buying window (sg) — 3 extractions" },
              { t: "01:50", kind: "synth", text: "Cluster δ: CDO org shift (co) — 1 extraction · supporting" },
              { t: "01:52", kind: "think", text: "Drop noisy extractions [13] (too macro), keep as market context only." },
              { t: "01:54", kind: "think", text: "Dominant angle: β maps 1:1 to client messaging. Lead with it." },
              { t: "01:57", kind: "done", text: "4 themes locked. Drafting 4 message variants…" },
            ]} />}
            right={<div style={{ padding: 16 }}>
              <div className="eyebrow" style={{ marginBottom: 10 }}>Themes panel</div>
              <div className="stack-4">
                {themes.map(th => (
                  <SkBox key={th.id} variant="ghost" className="sk-r-1" style={{ padding: 12 }}>
                    <div style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 4 }}>
                      <Chip mono>{th.id}</Chip>
                      {th.tracks.map(k => <Dot key={k} track={k} />)}
                      <span className="hand-label" style={{ fontSize: 16, marginLeft: 4 }}>{th.title}</span>
                    </div>
                    <div className="hand-body" style={{ fontSize: 13, color: "var(--ink-2)" }}>{th.summary}</div>
                    <div style={{ marginTop: 6, display: "flex", gap: 3 }}>
                      {th.srcIds.map(sid => {
                        const s = sources.find(x => x.id === sid);
                        return <Chip key={sid} mono track={s.track}>[{sid}]</Chip>;
                      })}
                    </div>
                  </SkBox>
                ))}
              </div>
            </div>}
          />
        </AppFrame>
      </div>

      {/* Stage 5 — Final messages */}
      <div className="stage">
        <StageHead num="04" title="Final — log diffs as it writes, message appears on the right" />
        <AppFrame>
          <SplitLayout
            left={<AgentLog entries={[
              { t: "02:01", kind: "write", text: "Drafting: Email · short (subject variant 1 of 3)" },
              { t: "02:03", kind: "cite", text: "Sentence 1 ← [6] Celonis repost (contact voice)" },
              { t: "02:04", kind: "cite", text: "Sentence 2 ← [2] shareholder letter + [12] Celent benchmark" },
              { t: "02:05", kind: "cite", text: "Sentence 3 ← [7] authored POV + [8] panel SLA remark" },
              { t: "02:07", kind: "think", text: "Checked: every claim has ≥1 source. OK." },
              { t: "02:09", kind: "write", text: "Drafting: Email · long · LinkedIn DM · Voice memo" },
              { t: "02:22", kind: "done", text: "4 variants ready. Handing off." },
            ]} />}
            right={<div style={{ padding: 16 }}>
              <div style={{ display: "flex", gap: 6, marginBottom: 12 }}>
                <Chip variant="accent">Email · short</Chip>
                <Chip>Email · long</Chip>
                <Chip>LinkedIn</Chip>
                <Chip>Voice</Chip>
              </div>
              <SkBox className="sk-r-2">
                <FinalEmailShort />
              </SkBox>
            </div>}
          />
        </AppFrame>
      </div>

      {/* Stage 6 — Edit */}
      <div className="stage">
        <StageHead num="05" title="Edit — command-palette style on the left, document on the right" />
        <AppFrame>
          <SplitLayout
            left={<div style={{ padding: 14 }}>
              <div className="eyebrow" style={{ marginBottom: 8 }}>Command · ⌘K</div>
              <SkBox variant="ghost" className="sk-r-1" style={{ padding: 10, marginBottom: 10 }}>
                <input className="sk-input" style={{ border: "none", padding: 4, fontSize: 15 }} defaultValue="make it sound less formal" />
              </SkBox>
              <div className="eyebrow" style={{ marginBottom: 6 }}>Suggestions</div>
              <div className="stack-2">
                <SkBox variant="ghost" className="sk-r-2" style={{ padding: 10 }}>
                  <div className="hand-label" style={{ fontSize: 15 }}>Rewrite selected paragraph · casual</div>
                  <div className="hand-body muted" style={{ fontSize: 12 }}>keep all citations</div>
                </SkBox>
                <SkBox variant="ghost" className="sk-r-2" style={{ padding: 10 }}>
                  <div className="hand-label" style={{ fontSize: 15 }}>Swap [12] for a softer benchmark</div>
                </SkBox>
                <SkBox variant="ghost" className="sk-r-2" style={{ padding: 10 }}>
                  <div className="hand-label" style={{ fontSize: 15 }}>Drop the CDO reference entirely</div>
                </SkBox>
              </div>
            </div>}
            right={<div style={{ padding: 16 }}>
              <SkBox className="sk-r-1">
                <FinalEmailShort highlighted="mandate" />
              </SkBox>
            </div>}
          />
        </AppFrame>
      </div>

      {/* Stage 7 — History */}
      <div className="stage">
        <StageHead num="06" title="History — runs as branchable sessions" />
        <AppFrame>
          <SplitLayout
            left={<div style={{ padding: 14 }}>
              <div className="eyebrow" style={{ marginBottom: 10 }}>Sessions</div>
              <div className="stack-2">
                {[
                  ["Meridian · Priya", "now · draft", true],
                  ["Summit · Jon Reyes", "yesterday · replied", false],
                  ["Keystone · M. Alvarez", "3d · sent", false],
                  ["Apex · L. Okafor", "1w · replied", false],
                ].map(([t, s, on], i) => (
                  <div key={i} style={{
                    padding: 10,
                    borderRadius: 8,
                    background: on ? "var(--accent-soft)" : "transparent",
                    border: on ? "1.5px solid var(--accent-ink)" : "1px dashed var(--line)",
                  }}>
                    <div className="hand-label" style={{ fontSize: 15 }}>{t}</div>
                    <div className="mono" style={{ fontSize: 11, color: "var(--ink-3)" }}>{s}</div>
                  </div>
                ))}
              </div>
            </div>}
            right={<div style={{ padding: 16 }}>
              <div className="eyebrow" style={{ marginBottom: 10 }}>Meridian · Priya — timeline</div>
              <div style={{ position: "relative", paddingLeft: 20 }}>
                <div style={{ position: "absolute", left: 6, top: 6, bottom: 6, width: 1.5, background: "var(--line)", borderRight: "1.5px dashed var(--ink-3)" }} />
                {[
                  ["02:24", "run complete · 4 variants"],
                  ["02:01", "synthesis · 4 themes"],
                  ["00:04", "research started · 14 sources"],
                  ["00:00", "session opened"],
                ].map(([t, d], i) => (
                  <div key={i} style={{ position: "relative", padding: "8px 0" }}>
                    <div style={{ position: "absolute", left: -18, top: 12, width: 10, height: 10, borderRadius: "50%", background: i === 0 ? "var(--accent)" : "var(--paper)", border: "1.5px solid var(--ink)" }} />
                    <span className="mono" style={{ fontSize: 11, color: "var(--ink-3)" }}>{t}</span>
                    <span className="hand-body" style={{ marginLeft: 10, fontSize: 14 }}>{d}</span>
                  </div>
                ))}
              </div>
            </div>}
          />
        </AppFrame>
      </div>
    </div>
  );
};

// ---- Split-pane layout ----
const SplitLayout = ({ left, right, h = 460 }) => (
  <div style={{
    display: "grid",
    gridTemplateColumns: "0.95fr 1.3fr",
    gap: 0,
    height: h,
    border: "1.5px dashed var(--line)",
    borderRadius: 10,
    overflow: "hidden",
  }}>
    <div style={{ borderRight: "1.5px dashed var(--line)", background: "#1A2236", color: "#E6E9F0", overflow: "auto" }}>
      {left}
    </div>
    <div style={{ background: "var(--paper)", overflow: "auto" }}>
      {right}
    </div>
  </div>
);

const AgentLog = ({ entries }) => {
  const kindColor = {
    sys: "#A3ACC0", plan: "#5CE1E6", tool: "#FFB964", think: "#B78FE2",
    search: "#7FB0E8", found: "#7FCF93", extract: "#5CE1E6", running: "#FFB964",
    synth: "#B78FE2", write: "#5CE1E6", cite: "#7FCF93", done: "#5CE1E6",
  };
  return (
    <div style={{ padding: 14, fontFamily: "var(--font-mono)", fontSize: 12, lineHeight: 1.55 }}>
      <div style={{ color: "#5CE1E6", marginBottom: 10, fontFamily: "var(--font-hand)", fontSize: 16 }}>agent.log</div>
      {entries.map((e, i) => (
        <div key={i} style={{ display: "grid", gridTemplateColumns: "48px 60px 1fr", gap: 8, padding: "3px 0" }}>
          <span style={{ color: "#6B7790" }}>{e.t}</span>
          <span style={{ color: kindColor[e.kind] || "#A3ACC0", textTransform: "uppercase", fontSize: 10, letterSpacing: "0.06em", paddingTop: 2 }}>{e.kind}</span>
          <span style={{ color: "#E6E9F0" }}>
            {e.text}
            {e.cite && <span style={{ color: "#5CE1E6", marginLeft: 6 }}>[{e.cite}]</span>}
          </span>
        </div>
      ))}
      <div style={{ display: "grid", gridTemplateColumns: "48px 60px 1fr", gap: 8, padding: "3px 0" }}>
        <span style={{ color: "#6B7790" }}>—</span>
        <span style={{ color: "#5CE1E6" }}><span className="sk-pulse" /></span>
        <span style={{ color: "#A3ACC0", fontStyle: "italic" }}>thinking…</span>
      </div>
    </div>
  );
};

const ArtifactsPanel = ({ sources, extractions }) => (
  <div style={{ padding: 16 }}>
    <div style={{ display: "flex", gap: 6, marginBottom: 10 }}>
      <Chip variant="accent">Sources · 11/14</Chip>
      <Chip>Extractions · 8</Chip>
      <Chip>Themes · building</Chip>
    </div>
    <SkBox variant="ghost" className="sk-r-1" style={{ padding: 8 }}>
      {sources.slice(0, 9).map((s, i) => {
        const e = extractions.find(x => x.srcId === s.id);
        return <SourceRow key={s.id} src={s} extraction={e} state={i < 8 ? "found" : "searching"} compact />;
      })}
    </SkBox>
  </div>
);

window.D2 = D2;
