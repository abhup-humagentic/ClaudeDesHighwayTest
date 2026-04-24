// ============================================================
// DIRECTION 1 — LINEAR PIPELINE
// Stages flow top → bottom as a single conveyor. Emphasis on
// the "same artifact travels through stages" metaphor.
// ============================================================

const D1 = () => {
  const sources = window.MOCK.sources;
  const ext = window.MOCK.extractions;
  const themes = window.MOCK.themes;

  return (
    <div>
      <DirHeader
        kicker="Direction 01"
        title='The <em>Pipeline</em>'
        desc="A single conveyor belt. Every source enters at the top, passes through extraction and synthesis, and arrives as a cited sentence in the final message. The user's metaphor is a factory floor — you can stand beside any station and watch the artifact change shape."
      />

      {/* ---- Stage 1 — Input ---- */}
      <div className="stage">
        <StageHead num="01" title="Kick-off form" desc="Minimal. Two fields. Client context is already loaded in the background." />
        <div style={{ position: "relative" }}>
          <AppFrame>
            <div style={{ maxWidth: 640, margin: "20px auto" }}>
              <div className="eyebrow" style={{ marginBottom: 6 }}>New outreach</div>
              <h3 className="serif" style={{ fontSize: 32, margin: "0 0 18px", lineHeight: 1.1 }}>
                Who are we reaching <em>today?</em>
              </h3>
              <div className="stack-4">
                <div>
                  <label className="sk-label">Target company</label>
                  <input className="sk-input" defaultValue="Meridian Bank" />
                </div>
                <div>
                  <label className="sk-label">Target contact <span className="hand-note" style={{ fontSize: 13 }}>— name or LinkedIn URL</span></label>
                  <input className="sk-input" defaultValue="Priya Desai · SVP Digital Transformation" />
                </div>
                <div style={{ marginTop: 10, display: "flex", gap: 10, alignItems: "center" }}>
                  <button className="sk-btn sk-btn--accent">Start research →</button>
                  <span className="hand-note">~3 min · 14 sources</span>
                </div>
              </div>
            </div>
          </AppFrame>
          <Stick x={-20} y={140} variant="teal" rotate={-4} w={180}>
            client context loaded silently — no "acting as" badge
          </Stick>
        </div>
      </div>

      {/* ---- Stage 2+3 — Research + Extraction (combined live view) ---- */}
      <div className="stage">
        <StageHead num="02" title="Research, live — the conveyor" desc="Four lanes stream simultaneously. Each lane shows what it's looking for, which sources it opened, and what it pulled out." />
        <AppFrame>
          <div style={{ marginBottom: 16, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div className="eyebrow" style={{ color: "var(--accent-ink)" }}>Researching · Meridian Bank / Priya Desai</div>
              <div className="serif" style={{ fontSize: 22, marginTop: 4 }}>11 of 14 sources reviewed</div>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <Chip mono>01:47 elapsed</Chip>
              <Chip mono variant="accent">est. 1m left</Chip>
            </div>
          </div>

          <div className="sk-progress" style={{ marginBottom: 20 }}>
            <div className="sk-progress__bar" style={{ width: "78%" }} />
          </div>

          {/* Four lanes */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
            {["co", "ct", "sg", "mk"].map((k) => {
              const t = window.TRACK[k];
              const laneSrc = sources.filter(s => s.track === k);
              return (
                <SkBox key={k} variant="ghost" className="sk-r-1" style={{ padding: 12 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                    <Dot track={k} />
                    <div className="hand-label" style={{ fontSize: 17 }}>{t.label}</div>
                    {k !== "mk" && <span className="sk-pulse" style={{ marginLeft: "auto" }} />}
                  </div>
                  <div className="hand-body" style={{ fontSize: 13, color: "var(--ink-3)", marginBottom: 8 }}>
                    {k === "co" && "What does the company say they're trying to do?"}
                    {k === "ct" && "What does she publicly believe?"}
                    {k === "sg" && "Why now? What triggers a buy?"}
                    {k === "mk" && "What's the peer benchmark gap?"}
                  </div>
                  {laneSrc.slice(0, 3).map((s, i) => (
                    <div key={s.id} style={{ padding: "6px 0", borderBottom: i < 2 ? "1px dashed var(--line-soft)" : "none" }}>
                      <div style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 2 }}>
                        {i === 0 && k !== "mk" ? <span className="sk-spinner" /> : <Chip mono track={k} style={{ padding: "1px 5px", fontSize: 10 }}>[{s.id}]</Chip>}
                        <span className="mono" style={{ fontSize: 11, color: "var(--ink-3)" }}>{s.domain}</span>
                      </div>
                      <div className="hand-body" style={{ fontSize: 12, color: "var(--ink-2)" }}>{s.note}</div>
                    </div>
                  ))}
                </SkBox>
              );
            })}
          </div>

          {/* Live extraction tape */}
          <div style={{ marginTop: 22 }}>
            <div className="eyebrow" style={{ marginBottom: 10 }}>Latest extractions · streaming</div>
            <SkBox variant="ghost">
              {ext.slice(0, 4).map(e => (
                <SourceRow key={e.srcId}
                  src={sources.find(s => s.id === e.srcId)}
                  extraction={e} state="found" />
              ))}
            </SkBox>
          </div>
        </AppFrame>
      </div>

      {/* ---- Stage 4 — Synthesis ---- */}
      <div className="stage">
        <StageHead num="03" title="Synthesis — themes emerge" desc="Extractions are clustered into 3–5 themes. Each theme cites which sources built it." />
        <AppFrame>
          <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1px 1fr", gap: 28 }}>
            {/* Left: raw extractions collapse into themes */}
            <div>
              <div className="eyebrow" style={{ marginBottom: 12 }}>Raw extractions (11)</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {ext.map(e => (
                  <Chip key={e.srcId} mono track={e.track}>[{e.srcId}] {e.tag}</Chip>
                ))}
              </div>
              <div style={{ marginTop: 24 }} className="hand-note">↓ grouped into 4 themes</div>
            </div>

            <div style={{ background: "var(--line)" }} />

            {/* Right: themes */}
            <div className="stack-4">
              {themes.map(th => (
                <SkBox key={th.id} tilt={th.id === "T2" ? "r" : "l"} className="sk-r-2">
                  <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 6 }}>
                    <Chip mono>{th.id}</Chip>
                    {th.tracks.map(k => <Dot key={k} track={k} />)}
                    <Chip variant="accent" style={{ marginLeft: "auto" }}>{th.strength}</Chip>
                  </div>
                  <div className="hand-label" style={{ fontSize: 18, marginBottom: 4 }}>{th.title}</div>
                  <div className="hand-body" style={{ fontSize: 14, color: "var(--ink-2)" }}>{th.summary}</div>
                  <div style={{ marginTop: 8, display: "flex", gap: 4 }}>
                    {th.srcIds.map(sid => {
                      const s = sources.find(x => x.id === sid);
                      return <Chip key={sid} mono track={s.track}>[{sid}]</Chip>;
                    })}
                  </div>
                </SkBox>
              ))}
            </div>
          </div>
        </AppFrame>
      </div>

      {/* ---- Stage 5 — Final messages with attribution ---- */}
      <div className="stage">
        <StageHead num="04" title="Final messages — with inline citations" desc="Four lengths. Numbered citations hop to the source panel on hover." />
        <AppFrame>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
            {[
              { k: "Email · short", time: "38 sec read" },
              { k: "Email · long", time: "2 min read" },
              { k: "LinkedIn DM", time: "3-line note" },
              { k: "Voice memo", time: "60 sec script" },
            ].map((m, i) => (
              <SkBox key={i} variant={i === 0 ? "accent" : ""} className="sk-r-1">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <div className="hand-label" style={{ fontSize: 18 }}>{m.k}</div>
                  <span className="mono" style={{ fontSize: 11, color: "var(--ink-3)" }}>{m.time}</span>
                </div>
                <div className="hand-body" style={{ fontSize: 14, marginTop: 4, color: "var(--ink-2)" }}>
                  {i === 0 ? "Meridian's 18-month clock — the workforce framing" : i === 1 ? "90-day plan mapping to Priya's stated goals" : i === 2 ? "Connection request · 3 lines" : "Loom script, conversational"}
                </div>
              </SkBox>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1.7fr 1fr", gap: 18 }}>
            {/* Message body */}
            <SkBox className="sk-r-2" variant="">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <Chip variant="accent">Email · short</Chip>
                <div className="hand-note" style={{ fontSize: 13 }}>hover a [number] to see the source</div>
              </div>
              <FinalEmailShort highlighted="mandate" />
            </SkBox>

            {/* Sources panel */}
            <SkBox variant="ghost" className="sk-r-3">
              <div className="eyebrow" style={{ marginBottom: 10 }}>Sources used (5 of 14)</div>
              <div>
                {[2, 6, 7, 8, 12].map(id => {
                  const s = sources.find(x => x.id === id);
                  const e = ext.find(x => x.srcId === id);
                  return (
                    <div key={id} style={{ padding: "8px 0", borderBottom: "1px dashed var(--line-soft)" }}>
                      <div style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 3 }}>
                        <Cite track={s.track} n={id} />
                        <span className="mono" style={{ fontSize: 11, color: "var(--ink-3)" }}>{s.domain}</span>
                      </div>
                      <div className="hand-body" style={{ fontSize: 13, color: "var(--ink-2)" }}>
                        {s.title}
                      </div>
                      {e && (
                        <div className="hand-body" style={{ fontSize: 12, color: "var(--ink-3)", marginTop: 2, fontStyle: "italic" }}>
                          "{e.quote.slice(0, 110)}…"
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </SkBox>
          </div>

          <div style={{ marginTop: 18, display: "flex", gap: 10 }}>
            <button className="sk-btn sk-btn--accent">Send via Gmail →</button>
            <button className="sk-btn">Edit in workspace</button>
            <button className="sk-btn sk-btn--ghost">Regenerate with different tone</button>
          </div>
        </AppFrame>
      </div>

      {/* ---- Stage 6 — Editing experience ---- */}
      <div className="stage">
        <StageHead num="05" title="Tweaking — source-aware edits" desc="Select any sentence to see its sources, swap citations, or ask the agent to rewrite that line only." />
        <div style={{ position: "relative" }}>
        <AppFrame>
          <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 18 }}>
            <SkBox className="sk-r-1">
              <div className="hand-body" style={{ fontSize: 14, lineHeight: 1.7 }}>
                <p>Priya — saw your repost of the Celonis piece <Cite track="ct" n={6}/> and your Medium essay <Cite track="ct" n={7}/>.</p>
                <p style={{ padding: 8, background: "var(--accent-soft)", border: "1.5px dashed var(--accent-ink)", borderRadius: 6, margin: "6px 0" }}>
                  <span style={{ fontSize: 11, color: "var(--accent-ink)", fontFamily: "var(--font-mono)" }}>SELECTED SENTENCE ↓</span><br/>
                  Your shareholder letter committed Meridian to cutting cycle time 50% in 18 months <Cite track="co" n={2}/> — and the 11-day median vs. 4.2-day top quartile <Cite track="mk" n={12}/> is the gap you'd need to close.
                </p>
                <p className="muted" style={{ fontSize: 13 }}>…continues below</p>
              </div>
            </SkBox>

            <div className="stack-4">
              <SkBox variant="accent" className="sk-r-2">
                <div className="eyebrow" style={{ marginBottom: 8 }}>Sources backing this line</div>
                <div className="stack-2">
                  <div style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                    <Cite track="co" n={2} />
                    <div className="hand-body" style={{ fontSize: 13 }}>
                      <div className="strong">Annual Report · shareholder letter</div>
                      <div className="muted">"modernize the stack, shrink cycle time…"</div>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                    <Cite track="mk" n={12} />
                    <div className="hand-body" style={{ fontSize: 13 }}>
                      <div className="strong">Celent benchmark report</div>
                      <div className="muted">4.2d vs 11d median</div>
                    </div>
                  </div>
                </div>
              </SkBox>

              <SkBox variant="ghost" className="sk-r-1">
                <div className="eyebrow" style={{ marginBottom: 8 }}>Swap this sentence for…</div>
                <div className="stack-2">
                  <div className="hand-body" style={{ fontSize: 13, padding: 8, border: "1px dashed var(--ink-3)", borderRadius: 6 }}>
                    · Lead with the <strong>CDO hire</strong> angle <Cite track="co" n={4}/>
                  </div>
                  <div className="hand-body" style={{ fontSize: 13, padding: 8, border: "1px dashed var(--ink-3)", borderRadius: 6 }}>
                    · Lead with the <strong>buying window</strong> <Cite track="sg" n={9}/> <Cite track="sg" n={11}/>
                  </div>
                  <div className="hand-body" style={{ fontSize: 13, padding: 8, border: "1px dashed var(--ink-3)", borderRadius: 6 }}>
                    · Ask the agent for a new angle…
                  </div>
                </div>
              </SkBox>
            </div>
          </div>
        </AppFrame>
        <Stick x={"auto"} y={40} variant="pink" rotate={3} w={180} style={{ right: -24 }}>
          selecting a sentence opens its provenance + rewrite options
        </Stick>
        </div>
      </div>

      {/* ---- Stage 7 — History ---- */}
      <div className="stage">
        <StageHead num="06" title="History — past runs" desc="Searchable by target, contact, status, and outcome." />
        <AppFrame>
          <div style={{ display: "flex", gap: 10, marginBottom: 14 }}>
            <input className="sk-input" style={{ maxWidth: 320 }} placeholder="Search company or contact…" />
            <Chip>All time</Chip>
            <Chip>Sent</Chip>
            <Chip variant="accent">Replied · 2</Chip>
          </div>
          <div>
            {[
              { co: "Meridian Bank", ct: "Priya Desai", ago: "now", status: "draft", badge: "accent" },
              { co: "Summit Insurance", ct: "Jon Reyes", ago: "yesterday", status: "sent · replied", badge: "" },
              { co: "Keystone Health", ct: "Dr. M. Alvarez", ago: "3 days ago", status: "sent", badge: "" },
              { co: "Apex Tax", ct: "L. Okafor", ago: "last week", status: "sent · replied", badge: "" },
              { co: "Orbit Credit Union", ct: "S. Tanaka", ago: "2 weeks ago", status: "archived", badge: "" },
            ].map((r, i) => (
              <div key={i} style={{
                display: "grid",
                gridTemplateColumns: "1.3fr 1.3fr 0.8fr 0.8fr 0.5fr",
                gap: 12,
                alignItems: "center",
                padding: "12px 4px",
                borderBottom: "1px dashed var(--line)",
              }}>
                <div className="hand-label" style={{ fontSize: 16 }}>{r.co}</div>
                <div className="hand-body" style={{ fontSize: 14 }}>{r.ct}</div>
                <div className="mono" style={{ fontSize: 11, color: "var(--ink-3)" }}>{r.ago}</div>
                <div><Chip variant={r.badge}>{r.status}</Chip></div>
                <div style={{ textAlign: "right" }}><button className="sk-btn sk-btn--ghost" style={{ padding: "6px 12px", fontSize: 15 }}>open</button></div>
              </div>
            ))}
          </div>
        </AppFrame>
      </div>
    </div>
  );
};

window.D1 = D1;
