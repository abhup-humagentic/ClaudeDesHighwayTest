// ============================================================
// DIRECTION 3 — PARALLEL TRACKS DASHBOARD
// Four lanes side-by-side, each racing. Sports-broadcast feel.
// ============================================================

const D3 = () => {
  const { sources, extractions: ext, themes } = window.MOCK;

  return (
    <div>
      <DirHeader
        kicker="Direction 03"
        title='The <em>Mission Control</em>'
        desc="Four lanes race side-by-side. Each is its own mini-console — Company, Contact, Signals, Market — with a live feed of sources and extractions. The synthesis layer is a strip at the bottom where themes precipitate out of the four streams."
      />

      {/* Stage 1 — Input */}
      <div className="stage">
        <StageHead num="01" title="Input — full-bleed, serious tone" />
        <AppFrame>
          <div style={{ background: "var(--ink)", color: "#fff", padding: "40px 32px", borderRadius: 10, position: "relative" }}>
            <div className="eyebrow" style={{ color: "#5CE1E6" }}>Mission · New outreach</div>
            <div className="serif" style={{ fontSize: 40, lineHeight: 1.05, marginTop: 6 }}>Who are we <em>talking to?</em></div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr auto", gap: 14, marginTop: 24, alignItems: "end" }}>
              <div>
                <label className="sk-label" style={{ color: "#C2F5F7" }}>Target company</label>
                <input className="sk-input" defaultValue="Meridian Bank" style={{ background: "#111A2E", color: "#fff", borderColor: "#5CE1E6" }}/>
              </div>
              <div>
                <label className="sk-label" style={{ color: "#C2F5F7" }}>Target contact</label>
                <input className="sk-input" defaultValue="Priya Desai" style={{ background: "#111A2E", color: "#fff", borderColor: "#5CE1E6" }}/>
              </div>
              <button className="sk-btn sk-btn--accent" style={{ fontSize: 18 }}>Launch →</button>
            </div>
            <div style={{ marginTop: 28, display: "flex", gap: 24, flexWrap: "wrap" }}>
              {Object.values(window.TRACK).map(t => (
                <div key={t.key} style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <Dot track={t.key} />
                  <span className="hand-body" style={{ color: "#E6E9F0" }}>{t.label} lane</span>
                </div>
              ))}
            </div>
          </div>
        </AppFrame>
      </div>

      {/* Stage 2+3 — Four lanes racing */}
      <div className="stage">
        <StageHead num="02" title="Mission control — four lanes running" desc="Each lane has its own progress, current query, and unfurling source list." />
        <AppFrame>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
            {["co", "ct", "sg", "mk"].map((k, idx) => {
              const t = window.TRACK[k];
              const laneSrc = sources.filter(s => s.track === k);
              const laneExt = ext.filter(e => e.track === k);
              const progress = [92, 100, 78, 55][idx];
              const currentQuery = {
                co: "sec.gov · 10-K risk factors Meridian",
                ct: "medium.com · Priya Desai authored",
                sg: "linkedin.com · AI/ML open reqs",
                mk: "celent.com · regional bank benchmarks",
              }[k];
              return (
                <div key={k} style={{
                  background: t.bg,
                  border: `1.5px solid ${t.ink}`,
                  borderRadius: "10px 14px 11px 13px",
                  padding: 14,
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                  minHeight: 420,
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <Dot track={k} />
                    <div className="hand-label" style={{ fontSize: 18 }}>{t.label}</div>
                    <span className="mono" style={{ marginLeft: "auto", fontSize: 11, color: t.ink }}>{progress}%</span>
                  </div>
                  <div className="sk-progress" style={{ background: "rgba(255,255,255,0.5)" }}>
                    <div className="sk-progress__bar" style={{ width: `${progress}%`, background: t.ink }} />
                  </div>
                  <div style={{ padding: 8, background: "rgba(255,255,255,0.55)", borderRadius: 6, fontSize: 12 }}>
                    <div className="eyebrow" style={{ fontSize: 9, color: t.ink }}>Now searching</div>
                    <div className="mono" style={{ fontSize: 11, color: t.ink, marginTop: 2, display: "flex", alignItems: "center", gap: 6 }}>
                      <span className="sk-spinner" style={{ borderTopColor: t.ink }} />
                      {currentQuery}
                    </div>
                  </div>
                  <div style={{ flex: 1, overflow: "hidden" }}>
                    <div className="eyebrow" style={{ fontSize: 9, color: t.ink, marginBottom: 6 }}>Hits</div>
                    {laneSrc.map(s => {
                      const e = laneExt.find(x => x.srcId === s.id);
                      return (
                        <div key={s.id} style={{ padding: "6px 0", borderBottom: `1px dashed ${t.ink}33` }}>
                          <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                            <Chip mono track={k} style={{ padding: "1px 5px", fontSize: 10 }}>[{s.id}]</Chip>
                            <span className="mono" style={{ fontSize: 10, color: t.ink }}>{s.domain}</span>
                          </div>
                          <div className="hand-body" style={{ fontSize: 12, color: t.ink, marginTop: 2, lineHeight: 1.25 }}>
                            {e ? `"${e.quote.slice(0, 60)}…"` : s.note}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Synthesis strip */}
          <div style={{ marginTop: 18, padding: 14, border: "1.5px dashed var(--ink-3)", borderRadius: 10, background: "var(--paper-2)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
              <div className="hand-label" style={{ fontSize: 17 }}>Synthesis layer</div>
              <span className="hand-note">themes precipitate as lanes finish</span>
              <span className="mono" style={{ marginLeft: "auto", fontSize: 11, color: "var(--ink-3)" }}>3 of 4 themes locked</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
              {themes.map((th, i) => (
                <SkBox key={th.id} variant={i === 0 ? "accent" : "ghost"} className={`sk-r-${(i%3)+1}`} style={{ padding: 10 }}>
                  <div style={{ display: "flex", gap: 4, marginBottom: 4 }}>
                    {th.tracks.map(k => <Dot key={k} track={k} />)}
                    <Chip mono style={{ marginLeft: "auto" }}>{th.id}</Chip>
                  </div>
                  <div className="hand-label" style={{ fontSize: 14 }}>{th.title}</div>
                </SkBox>
              ))}
            </div>
          </div>
        </AppFrame>
      </div>

      {/* Stage 4 — Synthesis deep-dive */}
      <div className="stage">
        <StageHead num="03" title="Synthesis detail — drill into a theme" />
        <AppFrame>
          <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1.6fr", gap: 18 }}>
            <div>
              <div className="eyebrow" style={{ marginBottom: 10 }}>Themes</div>
              <div className="stack-2">
                {themes.map((th, i) => (
                  <div key={th.id} style={{
                    padding: 10,
                    border: i === 0 ? "1.5px solid var(--accent-ink)" : "1px dashed var(--line)",
                    background: i === 0 ? "var(--accent-soft)" : "transparent",
                    borderRadius: 8,
                    cursor: "pointer",
                  }}>
                    <div style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 3 }}>
                      <Chip mono>{th.id}</Chip>
                      {th.tracks.map(k => <Dot key={k} track={k} />)}
                      <Chip variant={th.strength === "high" ? "accent" : ""} style={{ marginLeft: "auto", fontSize: 10 }}>{th.strength}</Chip>
                    </div>
                    <div className="hand-label" style={{ fontSize: 15 }}>{th.title}</div>
                  </div>
                ))}
              </div>
            </div>
            <SkBox className="sk-r-2">
              <div className="eyebrow" style={{ marginBottom: 8 }}>T1 · Explicit cycle-time mandate</div>
              <div className="serif" style={{ fontSize: 22, lineHeight: 1.2, marginBottom: 14 }}>
                The CEO has publicly committed to <em>50% cycle-time reduction in 18 months</em>, and peer benchmarks put Meridian 2.6× behind top-quartile.
              </div>
              <div className="eyebrow" style={{ marginBottom: 6 }}>Built from</div>
              {[2, 3, 12].map(id => {
                const s = sources.find(x => x.id === id);
                const e = ext.find(x => x.srcId === id);
                return <SourceRow key={id} src={s} extraction={e} state="found" />;
              })}
              <div className="eyebrow" style={{ marginTop: 14, marginBottom: 6 }}>Feeds into</div>
              <div style={{ display: "flex", gap: 6 }}>
                <Chip variant="accent">Email · short · ¶2</Chip>
                <Chip variant="accent">Email · long · ¶1, ¶3</Chip>
                <Chip variant="accent">Voice memo · opener</Chip>
              </div>
            </SkBox>
          </div>
        </AppFrame>
      </div>

      {/* Stage 5 — Final + tracks color-coded */}
      <div className="stage">
        <StageHead num="04" title="Final — color-coded to lanes" desc="Each claim is tinted by the lane that generated it. Hover any word to see its source." />
        <AppFrame>
          <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 18 }}>
            <SkBox className="sk-r-1">
              <div style={{ display: "flex", gap: 6, marginBottom: 12 }}>
                <Chip variant="accent">Email · short</Chip>
                <Chip>Email · long</Chip>
                <Chip>LinkedIn</Chip>
                <Chip>Voice</Chip>
              </div>
              <FinalEmailShort highlighted="bench" />
            </SkBox>
            <div className="stack-4">
              <SkBox variant="ghost" className="sk-r-2">
                <div className="eyebrow" style={{ marginBottom: 8 }}>Coverage</div>
                <div className="stack-2">
                  {Object.values(window.TRACK).map(t => (
                    <div key={t.key} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <Dot track={t.key} />
                      <span className="hand-body" style={{ fontSize: 14 }}>{t.label}</span>
                      <div className="sk-progress" style={{ flex: 1, height: 6 }}>
                        <div className="sk-progress__bar" style={{ width: ["80%","90%","40%","60%"][["co","ct","sg","mk"].indexOf(t.key)] }} />
                      </div>
                    </div>
                  ))}
                </div>
              </SkBox>
              <SkBox variant="ghost" className="sk-r-3">
                <div className="eyebrow" style={{ marginBottom: 8 }}>Variants</div>
                <div className="stack-2">
                  {["Email · short", "Email · long", "LinkedIn note", "Voice memo"].map((m, i) => (
                    <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px dashed var(--line-soft)" }}>
                      <span className="hand-body" style={{ fontSize: 14 }}>{m}</span>
                      <span className="mono" style={{ fontSize: 11, color: "var(--ink-3)" }}>{[92,124,38,118][i]} words</span>
                    </div>
                  ))}
                </div>
              </SkBox>
            </div>
          </div>
        </AppFrame>
      </div>

      {/* Stage 6 — Edit */}
      <div className="stage">
        <StageHead num="05" title="Edit — toggle lane influence" desc="Dial any lane up or down and the message rewrites to shift emphasis." />
        <AppFrame>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: 18 }}>
            <SkBox variant="ghost" className="sk-r-1">
              <div className="eyebrow" style={{ marginBottom: 12 }}>Lane emphasis</div>
              <div className="stack-4">
                {Object.values(window.TRACK).map((t, i) => (
                  <div key={t.key}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                      <Dot track={t.key} />
                      <span className="hand-label" style={{ fontSize: 15 }}>{t.label}</span>
                      <span className="mono" style={{ marginLeft: "auto", fontSize: 11 }}>{[60, 90, 50, 40][i]}%</span>
                    </div>
                    <div style={{ height: 6, background: "var(--paper-2)", border: "1px solid var(--line)", borderRadius: 999 }}>
                      <div style={{ height: "100%", width: `${[60,90,50,40][i]}%`, background: t.color, borderRadius: 999 }} />
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 16, paddingTop: 12, borderTop: "1px dashed var(--line)" }}>
                <label className="sk-label">Tone</label>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {["formal","direct","warm","playful"].map((t, i) => (
                    <Chip key={i} variant={i === 1 ? "accent" : ""}>{t}</Chip>
                  ))}
                </div>
              </div>
            </SkBox>
            <SkBox className="sk-r-2">
              <FinalEmailShort />
            </SkBox>
          </div>
        </AppFrame>
      </div>

      {/* Stage 7 — History */}
      <div className="stage">
        <StageHead num="06" title="History — grid of runs with lane chips" />
        <AppFrame>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
            {[
              { co: "Meridian Bank", ct: "Priya Desai", status: "draft", strongest: "ct" },
              { co: "Summit Insurance", ct: "Jon Reyes", status: "replied ✓", strongest: "sg" },
              { co: "Keystone Health", ct: "M. Alvarez", status: "sent", strongest: "co" },
              { co: "Apex Tax", ct: "L. Okafor", status: "replied ✓", strongest: "mk" },
              { co: "Orbit CU", ct: "S. Tanaka", status: "archived", strongest: "ct" },
              { co: "Cascade Financial", ct: "R. Müller", status: "draft", strongest: "sg" },
            ].map((r, i) => (
              <SkBox key={i} variant="ghost" className={`sk-r-${(i%3)+1}`}>
                <div style={{ display: "flex", gap: 4, marginBottom: 8 }}>
                  {["co","ct","sg","mk"].map(k => (
                    <div key={k} style={{ height: 4, flex: 1, background: k === r.strongest ? window.TRACK[k].color : "var(--line)", borderRadius: 2 }} />
                  ))}
                </div>
                <div className="hand-label" style={{ fontSize: 16 }}>{r.co}</div>
                <div className="hand-body" style={{ fontSize: 13, color: "var(--ink-2)" }}>{r.ct}</div>
                <div style={{ marginTop: 8, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <Chip variant={r.status.includes("✓") ? "accent" : ""}>{r.status}</Chip>
                  <span className="mono subtle" style={{ fontSize: 10 }}>open →</span>
                </div>
              </SkBox>
            ))}
          </div>
        </AppFrame>
      </div>
    </div>
  );
};

window.D3 = D3;
