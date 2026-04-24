// ============================================================
// DIRECTION 4 — GRAPH / NODE NETWORK
// Sources ─▶ extractions ─▶ themes ─▶ sentences.
// Every claim in the message traces back through the graph.
// ============================================================

const D4 = () => {
  const { sources, extractions: ext, themes } = window.MOCK;

  return (
    <div>
      <DirHeader
        kicker="Direction 04"
        title='The <em>Evidence Graph</em>'
        desc="Every source is a node. Every extraction is an edge. Themes are clusters; sentences in the final message are endpoints. You can stand at any sentence and trace the chain of evidence backwards — or start at a source and see every claim it supports."
      />

      {/* Stage 1 — Input */}
      <div className="stage">
        <StageHead num="01" title="Input — a new node enters the graph" />
        <AppFrame>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, alignItems: "center", padding: "20px 0" }}>
            <div>
              <div className="eyebrow" style={{ marginBottom: 6 }}>New run</div>
              <h3 className="serif" style={{ fontSize: 30, margin: "0 0 18px" }}>Drop a target, grow a graph</h3>
              <div className="stack-4">
                <div>
                  <label className="sk-label">Target company</label>
                  <input className="sk-input" defaultValue="Meridian Bank" />
                </div>
                <div>
                  <label className="sk-label">Target contact</label>
                  <input className="sk-input" defaultValue="Priya Desai" />
                </div>
                <button className="sk-btn sk-btn--accent" style={{ alignSelf: "flex-start" }}>Grow the graph →</button>
              </div>
            </div>
            {/* tiny graph preview */}
            <div style={{ position: "relative", height: 240 }}>
              <svg viewBox="0 0 320 240" width="100%" height="100%">
                <SketchArrow x1={160} y1={120} x2={80}  y2={60}  curve={-4} muted />
                <SketchArrow x1={160} y1={120} x2={250} y2={60}  curve={-4} muted />
                <SketchArrow x1={160} y1={120} x2={80}  y2={190} curve={8}  muted />
                <SketchArrow x1={160} y1={120} x2={250} y2={190} curve={8}  muted />
                <circle cx={160} cy={120} r={28} fill="#5CE1E6" stroke="#1A2236" strokeWidth={1.5} />
                <text x={160} y={126} textAnchor="middle" style={{ fontFamily: "Geist, system-ui, sans-serif", fontSize: 15, fill: "#053C40", fontWeight: 600 }}>Meridian</text>
                {[[80,60,"CO"], [250,60,"CT"], [80,190,"SG"], [250,190,"MK"]].map(([x,y,l], i) => (
                  <g key={i}>
                    <circle cx={x} cy={y} r={18} fill="#FAFAF7" stroke="#1A2236" strokeWidth={1.5} strokeDasharray="3 3" />
                    <text x={x} y={y+4} textAnchor="middle" style={{ fontFamily: "Geist Mono, monospace", fontSize: 10, fill: "#1A2236" }}>{l}</text>
                  </g>
                ))}
              </svg>
            </div>
          </div>
        </AppFrame>
      </div>

      {/* Stage 2+3 — Graph growing live */}
      <div className="stage">
        <StageHead num="02" title="Graph grows — sources attach, extractions crystallize" />
        <AppFrame height={620}>
          <div style={{ position: "relative", height: 560 }}>
            <svg viewBox="0 0 900 560" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
              {/* edges */}
              {[
                [160, 280, 340, 90], [160, 280, 340, 180], [160, 280, 340, 270],
                [160, 280, 340, 360], [160, 280, 340, 450],
                [340, 90, 560, 110], [340, 180, 560, 190],
                [340, 270, 560, 275], [340, 360, 560, 360],
                [340, 450, 560, 440],
                [560, 110, 760, 170], [560, 190, 760, 170],
                [560, 275, 760, 280], [560, 360, 760, 280],
                [560, 440, 760, 390],
              ].map(([x1,y1,x2,y2], i) => (
                <SketchArrow key={i} x1={x1} y1={y1} x2={x2} y2={y2} curve={6} muted />
              ))}

              {/* labels */}
              <text x={160} y={40} textAnchor="middle" className="hand" style={{ fontFamily: "Geist, system-ui, sans-serif", fontSize: 16, fill: "#6B7790" }}>target</text>
              <text x={340} y={40} textAnchor="middle" style={{ fontFamily: "Geist, system-ui, sans-serif", fontSize: 16, fill: "#6B7790" }}>sources</text>
              <text x={560} y={40} textAnchor="middle" style={{ fontFamily: "Geist, system-ui, sans-serif", fontSize: 16, fill: "#6B7790" }}>extractions</text>
              <text x={760} y={40} textAnchor="middle" style={{ fontFamily: "Geist, system-ui, sans-serif", fontSize: 16, fill: "#6B7790" }}>themes</text>
            </svg>

            {/* nodes as positioned divs */}
            <Node x={130} y={265} size={60} variant="target">Meridian<br/>· Priya</Node>

            {[
              { x: 320, y: 74,  s: sources[1] },  // 2
              { x: 320, y: 164, s: sources[5] },  // 6
              { x: 320, y: 254, s: sources[6] },  // 7
              { x: 320, y: 344, s: sources[8] },  // 9
              { x: 320, y: 434, s: sources[11] }, // 12
            ].map(({ x, y, s }) => (
              <Node key={s.id} x={x} y={y} variant="source" track={s.track} small>
                <div style={{ fontFamily: "Geist Mono", fontSize: 9 }}>[{s.id}]</div>
                <div style={{ fontFamily: "Geist Mono", fontSize: 9, color: "var(--ink-3)" }}>{s.domain}</div>
              </Node>
            ))}

            {[
              { x: 540, y: 95,  e: ext[0], track: "co" },
              { x: 540, y: 175, e: ext[3], track: "ct" },
              { x: 540, y: 260, e: ext[4], track: "ct" },
              { x: 540, y: 345, e: ext[6], track: "sg" },
              { x: 540, y: 425, e: ext[9], track: "mk" },
            ].map(({ x, y, e, track }, i) => (
              <div key={i} style={{
                position: "absolute", left: x, top: y, width: 190,
                padding: 8, background: window.TRACK[track].bg,
                border: `1.25px solid ${window.TRACK[track].ink}`, borderRadius: 8,
                fontFamily: "var(--font-hand-body)", fontSize: 12, color: window.TRACK[track].ink, lineHeight: 1.2,
              }}>
                "{e.quote.slice(0, 64)}…"
              </div>
            ))}

            {[
              { x: 740, y: 155, th: themes[0] },
              { x: 740, y: 265, th: themes[1] },
              { x: 740, y: 375, th: themes[2] },
            ].map(({ x, y, th }) => (
              <div key={th.id} style={{
                position: "absolute", left: x, top: y, width: 140,
                padding: 10, background: "var(--paper)", border: "1.5px solid var(--ink)",
                borderRadius: "10px 14px 11px 13px",
                boxShadow: "2px 2px 0 var(--ink)",
              }}>
                <div style={{ display: "flex", gap: 4, marginBottom: 4 }}>
                  <Chip mono>{th.id}</Chip>
                  {th.tracks.map(k => <Dot key={k} track={k} />)}
                </div>
                <div className="hand-label" style={{ fontSize: 14 }}>{th.title}</div>
              </div>
            ))}

            {/* legend */}
            <div style={{ position: "absolute", right: 0, bottom: 0, padding: 10, background: "var(--paper-2)", border: "1px dashed var(--line)", borderRadius: 6, fontSize: 11 }} className="mono">
              <div>14 sources · 11 extractions · 4 themes</div>
              <div style={{ color: "var(--ink-3)", marginTop: 2 }}>still growing · 3 sources queued</div>
            </div>
          </div>
        </AppFrame>
      </div>

      {/* Stage 4 — Synthesis: theme drill-in */}
      <div className="stage">
        <StageHead num="03" title="Theme drill-in — trace the chain" desc="Click a theme, the graph reduces to only the nodes that support it." />
        <AppFrame>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: 18 }}>
            <SkBox variant="accent" className="sk-r-1">
              <div style={{ display: "flex", gap: 6, marginBottom: 6 }}>
                <Chip mono>T2</Chip>
                <Dot track="ct" />
                <Chip variant="accent" style={{ marginLeft: "auto" }}>high</Chip>
              </div>
              <div className="hand-title">Priya already believes the pitch</div>
              <div className="hand-body" style={{ fontSize: 14, marginTop: 6, color: "var(--ink-2)" }}>
                {themes[1].summary}
              </div>
              <div className="eyebrow" style={{ marginTop: 12, marginBottom: 6 }}>Chain</div>
              <div className="hand-body" style={{ fontSize: 13, color: "var(--ink-2)" }}>
                3 sources → 3 extractions → 1 theme → 2 sentences in final draft
              </div>
            </SkBox>

            <SkBox className="sk-r-2" style={{ minHeight: 320, position: "relative", padding: 16 }}>
              <svg viewBox="0 0 540 300" width="100%" height="300">
                {[[70,150,220,60],[70,150,220,150],[70,150,220,240],
                  [220,60,390,80],[220,150,390,150],[220,240,390,220],
                  [390,80,500,150],[390,150,500,150],[390,220,500,150]].map(([x1,y1,x2,y2],i) => (
                  <SketchArrow key={i} x1={x1} y1={y1} x2={x2} y2={y2} curve={6} accent />
                ))}
                <text x={70}  y={30} textAnchor="middle" style={{ fontFamily: "Geist, system-ui, sans-serif", fontSize: 13, fill: "#6B7790" }}>target</text>
                <text x={220} y={30} textAnchor="middle" style={{ fontFamily: "Geist, system-ui, sans-serif", fontSize: 13, fill: "#6B7790" }}>sources</text>
                <text x={390} y={30} textAnchor="middle" style={{ fontFamily: "Geist, system-ui, sans-serif", fontSize: 13, fill: "#6B7790" }}>extractions</text>
                <text x={500} y={30} textAnchor="middle" style={{ fontFamily: "Geist, system-ui, sans-serif", fontSize: 13, fill: "#6B7790" }}>theme</text>

                <circle cx={70} cy={150} r={22} fill="#5CE1E6" stroke="#1A2236" strokeWidth={1.5} />
                <text x={70} y={154} textAnchor="middle" style={{ fontFamily: "Geist, system-ui, sans-serif", fontSize: 12, fill: "#053C40" }}>Priya</text>

                {[[220,60,"[6]","linkedin"],[220,150,"[7]","medium"],[220,240,"[8]","finextra"]].map(([x,y,id,dom],i) => (
                  <g key={i}>
                    <rect x={x-38} y={y-14} width={76} height={28} fill="#E3EFFC" stroke="#0E2A4A" strokeWidth={1.25} rx={6} />
                    <text x={x} y={y-1} textAnchor="middle" style={{ fontFamily: "Geist Mono", fontSize: 10, fill: "#0E2A4A" }}>{id}</text>
                    <text x={x} y={y+10} textAnchor="middle" style={{ fontFamily: "Geist Mono", fontSize: 9, fill: "#0E2A4A" }}>{dom}</text>
                  </g>
                ))}
                {[80, 150, 220].map((y, i) => (
                  <g key={i}>
                    <rect x={340} y={y-14} width={100} height={28} fill="#F0E3FC" stroke="#6F3CB4" strokeWidth={1.25} rx={6} />
                    <text x={390} y={y+3} textAnchor="middle" style={{ fontFamily: "Geist, system-ui, sans-serif", fontSize: 11, fill: "#2C0F55" }}>
                      {["endorsement","authored POV","SLA remark"][i]}
                    </text>
                  </g>
                ))}
                <circle cx={500} cy={150} r={26} fill="#FFF59D" stroke="#1A2236" strokeWidth={1.5} />
                <text x={500} y={148} textAnchor="middle" style={{ fontFamily: "Geist, system-ui, sans-serif", fontSize: 11, fill: "#1A2236", fontWeight: 600 }}>T2</text>
                <text x={500} y={160} textAnchor="middle" style={{ fontFamily: "Geist, system-ui, sans-serif", fontSize: 10, fill: "#1A2236" }}>believes</text>
              </svg>
            </SkBox>
          </div>
        </AppFrame>
      </div>

      {/* Stage 5 — Final w/ trace-back */}
      <div className="stage">
        <StageHead num="04" title="Final — every sentence has a trace-back" desc="Hover a sentence and its entire evidence chain highlights in the side graph." />
        <AppFrame>
          <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 18 }}>
            <SkBox className="sk-r-1">
              <div style={{ display: "flex", gap: 6, marginBottom: 12 }}>
                <Chip variant="accent">Email · short</Chip>
                <Chip>Email · long</Chip>
                <Chip>LinkedIn</Chip>
                <Chip>Voice</Chip>
              </div>
              <FinalEmailShort highlighted="mandate" />
            </SkBox>
            <SkBox variant="ghost" className="sk-r-2">
              <div className="eyebrow" style={{ marginBottom: 8 }}>Trace · selected sentence</div>
              <div className="hand-body" style={{ fontSize: 13, padding: 10, background: "var(--accent-soft)", border: "1.5px dashed var(--accent-ink)", borderRadius: 6, marginBottom: 14 }}>
                <i>"Your shareholder letter committed Meridian to cutting cycle time 50% in 18 months — and the 11-day median vs. 4.2-day top quartile is the gap you'd need to close."</i>
              </div>
              <div style={{ paddingLeft: 10, borderLeft: "2px solid var(--accent)" }}>
                <div className="hand-body" style={{ fontSize: 13, marginBottom: 8 }}>← <Chip mono>T1</Chip> mandate theme</div>
                <div className="hand-body" style={{ fontSize: 13, marginBottom: 6, paddingLeft: 14 }}>← <Chip mono track="co">[2]</Chip> annual report extraction</div>
                <div className="hand-body" style={{ fontSize: 13, marginBottom: 6, paddingLeft: 28 }}>← meridianbank.com/annual-2025</div>
                <div className="hand-body" style={{ fontSize: 13, marginBottom: 6, paddingLeft: 14 }}>← <Chip mono track="mk">[12]</Chip> Celent benchmark</div>
                <div className="hand-body" style={{ fontSize: 13, marginBottom: 6, paddingLeft: 28 }}>← celent.com/regional-cycle-2025</div>
              </div>
              <button className="sk-btn sk-btn--ghost" style={{ marginTop: 14 }}>View full chain in graph →</button>
            </SkBox>
          </div>
        </AppFrame>
      </div>

      {/* Stage 6 — Edit by removing a source node */}
      <div className="stage">
        <StageHead num="05" title="Edit — prune a source, watch downstream collapse" desc="Ruthless provenance. Remove a node and any sentence that depended only on it is flagged for rewrite." />
        <AppFrame>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 18 }}>
            <SkBox variant="ghost" className="sk-r-1">
              <div className="eyebrow" style={{ marginBottom: 10 }}>Source ledger</div>
              {[2, 6, 7, 8, 12].map(id => {
                const s = sources.find(x => x.id === id);
                const removed = id === 12;
                return (
                  <div key={id} style={{ padding: "8px 0", borderBottom: "1px dashed var(--line-soft)", opacity: removed ? 0.5 : 1 }}>
                    <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                      <Cite track={s.track} n={id} />
                      <span className="mono" style={{ fontSize: 11 }}>{s.domain}</span>
                      <Chip style={{ marginLeft: "auto", fontSize: 11 }} variant={removed ? "" : ""}>{removed ? "removed" : "2 uses"}</Chip>
                    </div>
                    <div className={"hand-body " + (removed ? "marker--strike" : "")} style={{ fontSize: 13, color: removed ? "var(--ink-4)" : "var(--ink-2)", marginTop: 2 }}>
                      {s.title}
                    </div>
                  </div>
                );
              })}
            </SkBox>
            <SkBox className="sk-r-2">
              <div className="hand-body" style={{ fontSize: 14, lineHeight: 1.7 }}>
                <p>Priya — saw your Celonis repost <Cite track="ct" n={6}/> and your Medium essay <Cite track="ct" n={7}/>.</p>
                <p style={{ background: "#FFD6D6", padding: 8, borderRadius: 6, border: "1.5px dashed #B81A1A" }}>
                  <span className="mono" style={{ fontSize: 10, color: "#6B1414" }}>⚠ FLAGGED · depends on removed [12]</span><br/>
                  Your shareholder letter committed Meridian to cutting cycle time 50% <Cite track="co" n={2}/> — <span className="marker--strike">and the 11-day median vs. 4.2-day top quartile is the gap you'd need to close.</span>
                </p>
                <p className="muted" style={{ fontSize: 13 }}>Agent suggests: rewrite without benchmark OR pull a new market source.</p>
              </div>
              <div style={{ marginTop: 10, display: "flex", gap: 8 }}>
                <button className="sk-btn sk-btn--accent">Rewrite w/o [12]</button>
                <button className="sk-btn">Find replacement source</button>
              </div>
            </SkBox>
          </div>
        </AppFrame>
      </div>

      {/* Stage 7 — History */}
      <div className="stage">
        <StageHead num="06" title="History — graphs as thumbnails" />
        <AppFrame>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
            {[
              { co: "Meridian Bank", ct: "Priya Desai", n: 14, reused: 3 },
              { co: "Summit Ins.", ct: "Jon Reyes", n: 11, reused: 0 },
              { co: "Keystone Health", ct: "M. Alvarez", n: 16, reused: 2 },
              { co: "Apex Tax", ct: "L. Okafor", n: 9, reused: 1 },
            ].map((r, i) => (
              <SkBox key={i} variant="ghost" className={`sk-r-${(i%3)+1}`}>
                <svg viewBox="0 0 140 80" width="100%" height="60">
                  {[[20,40,60,20],[20,40,60,40],[20,40,60,60],[60,20,100,30],[60,40,100,40],[60,60,100,50],[100,30,120,40],[100,40,120,40],[100,50,120,40]].map(([x1,y1,x2,y2], j) => (
                    <path key={j} d={`M${x1},${y1} L${x2},${y2}`} stroke="#A3ACC0" strokeWidth={0.75} fill="none" />
                  ))}
                  <circle cx={20} cy={40} r={5} fill="#5CE1E6" stroke="#1A2236" strokeWidth={1} />
                  {[20, 40, 60].map(y => <circle key={y} cx={60} cy={y} r={3.5} fill="#FAFAF7" stroke="#1A2236" strokeWidth={1} />)}
                  {[30, 40, 50].map(y => <circle key={y} cx={100} cy={y} r={3} fill="#FFF0DC" stroke="#C77A22" strokeWidth={1} />)}
                  <circle cx={120} cy={40} r={5} fill="#FFF59D" stroke="#1A2236" strokeWidth={1} />
                </svg>
                <div className="hand-label" style={{ fontSize: 15, marginTop: 4 }}>{r.co}</div>
                <div className="hand-body" style={{ fontSize: 12, color: "var(--ink-3)" }}>{r.ct}</div>
                <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
                  <Chip mono>{r.n} nodes</Chip>
                  {r.reused > 0 && <Chip variant="accent" mono>↻ {r.reused}</Chip>}
                </div>
              </SkBox>
            ))}
          </div>
        </AppFrame>
      </div>
    </div>
  );
};

// --- graph node helper ---
const Node = ({ x, y, size = 40, variant, track, small, children }) => {
  const style = {
    position: "absolute", left: x, top: y,
    display: "flex", alignItems: "center", justifyContent: "center",
    textAlign: "center",
    fontFamily: "var(--font-hand)",
    fontSize: small ? 11 : 13,
    lineHeight: 1.1,
    padding: 6,
  };
  if (variant === "target") {
    return <div style={{ ...style, width: size, height: size, borderRadius: "50%", background: "#5CE1E6", border: "1.5px solid #1A2236", color: "#053C40", fontWeight: 600, boxShadow: "2px 2px 0 #1A2236" }}>{children}</div>;
  }
  if (variant === "source") {
    const t = window.TRACK[track];
    return <div style={{ ...style, width: 70, height: 36, borderRadius: 6, background: t.bg, border: `1.25px solid ${t.ink}`, color: t.ink }}>{children}</div>;
  }
  return <div style={style}>{children}</div>;
};

window.D4 = D4;
