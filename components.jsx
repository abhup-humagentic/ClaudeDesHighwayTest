// ============================================================
// Shared primitives + mock data for the wireframe
// Expose everything on window so sibling babel scripts can use it
// ============================================================

const MOCK = {
  client: {
    name: "Humagentic Technologies",
    value: "human-led agentic AI workforce",
    industries: ["Banking", "Insurance", "Healthcare", "Tax"],
  },
  target: {
    company: "Meridian Bank",
    domain: "meridianbank.com",
    industry: "Regional Banking · Mid-Atlantic",
    size: "4,200 employees · $38B AUM",
    contact: {
      name: "Priya Desai",
      title: "SVP, Digital Transformation",
      linkedin: "linkedin.com/in/priyadesai",
      tenure: "2 years 4 months",
      prior: "BCG · Capital One",
    },
  },
  sources: [
    { id: 1, track: "co", domain: "apollo.io",        title: "Meridian Bank — firmographic record",           note: "Seed data · 4,200 HC · mid-Atlantic" },
    { id: 2, track: "co", domain: "meridianbank.com", title: "2025 Annual Report — Letter to Shareholders",   note: '"Modernize the stack, shrink cycle time."' },
    { id: 3, track: "co", domain: "sec.gov",          title: "10-K · Risk factors · legacy core systems",     note: "Core platform age flagged as material risk" },
    { id: 4, track: "co", domain: "bloomberg.com",    title: "Meridian hires Chief Data Officer",             note: "New exec seat · Jan 2026 · ex-JPM" },
    { id: 5, track: "ct", domain: "apollo.io",        title: "Priya Desai — contact record",                  note: "SVP · Digital Transformation · 2y tenure" },
    { id: 6, track: "ct", domain: "linkedin.com",     title: "Priya Desai · Profile + recent activity",       note: "Reposted Celonis case study · 3d ago" },
    { id: 7, track: "ct", domain: "medium.com",       title: '"Building a workforce model, not a tool model"', note: "Authored Mar 2026 · 8 min read" },
    { id: 8, track: "ct", domain: "finextra.com",     title: "Panelist — Mid-market core modernization",      note: "Keynote · mentions SLA-driven outcomes" },
    { id: 9, track: "sg", domain: "gartner.com",      title: "Meridian evaluating core system replacement",   note: "RFP signal · Q2 2026" },
    { id: 10, track: "sg", domain: "linkedin.com",    title: "7 open reqs · AI / ML / automation roles",      note: "Hiring velocity spike · +38% QoQ" },
    { id: 11, track: "sg", domain: "g2.com",          title: "Reviewed 3 agentic platforms in 90 days",       note: "Active eval phase" },
    { id: 12, track: "mk", domain: "celent.com",      title: "Regional banks · cycle-time benchmarks",        note: "Top-quartile 4.2d vs Meridian 11d" },
    { id: 13, track: "mk", domain: "americanbanker.com", title: "Mid-Atlantic regionals — consolidation pressure", note: "Margin compression · scale imperative" },
    { id: 14, track: "mk", domain: "fdic.gov",        title: "Regulatory filings · operational risk",         note: "People-dependent processes flagged" },
  ],
  extractions: [
    { srcId: 2, track: "co", quote: "we must modernize the stack and shrink end-to-end cycle time by fifty percent within eighteen months", tag: "Stated goal" },
    { srcId: 3, track: "co", quote: "core platform age and manual reconciliation flagged as material operational risks", tag: "Pain · explicit" },
    { srcId: 4, track: "co", quote: "Meridian appoints former JPM executive as first Chief Data Officer, reporting to COO", tag: "Org change" },
    { srcId: 6, track: "ct", quote: "Priya reposted the Celonis case study three days ago with the comment \"this is the model, not the tool\"", tag: "Public endorsement" },
    { srcId: 7, track: "ct", quote: "the point of agentic is not a shinier tool. it is a workforce you own and can replicate", tag: "Authored POV" },
    { srcId: 8, track: "ct", quote: "\"SLA-driven outcomes are the only way to make AI a board-level commitment\" — panel remarks", tag: "POV · enterprise" },
    { srcId: 9, track: "sg", quote: "Meridian listed among regional banks currently in active RFP for core system replacement", tag: "Buying signal" },
    { srcId: 10, track: "sg", quote: "seven open roles in AI/ML/automation posted in the last 60 days — 38% QoQ increase", tag: "Hiring velocity" },
    { srcId: 11, track: "sg", quote: "shortlisted three agentic platforms for evaluation in the past 90 days", tag: "Active eval" },
    { srcId: 12, track: "mk", quote: "top-quartile regional banks clear cycle times in 4.2 days versus Meridian's 11-day median", tag: "Benchmark gap" },
    { srcId: 13, track: "mk", quote: "mid-Atlantic regionals face margin compression; scale via automation is a consolidation alternative", tag: "Macro pressure" },
  ],
  themes: [
    { id: "T1", title: "Explicit cycle-time mandate", tracks: ["co","mk"], srcIds: [2, 3, 12], strength: "high",
      summary: "CEO has publicly committed to 50% cycle-time reduction in 18 months. Internal 10-K flags legacy core as material risk. Peer benchmarks show 2.6× gap." },
    { id: "T2", title: "Priya already believes the pitch", tracks: ["ct"], srcIds: [6, 7, 8], strength: "high",
      summary: "Authored POV maps 1:1 to humagentic's \"workforce you own\" messaging. Public comments on SLA-driven outcomes mirror the comparison band." },
    { id: "T3", title: "Active buying window", tracks: ["sg"], srcIds: [9, 10, 11], strength: "high",
      summary: "RFP in motion, 7 AI/ML reqs in 60 days, three platforms already evaluated. Timing is now, not Q4." },
    { id: "T4", title: "New CDO = fresh mandate", tracks: ["co"], srcIds: [4], strength: "medium",
      summary: "January 2026 CDO hire creates a 6-month political window to reshape the modernization roadmap." },
  ],
  messages: {
    emailShort: {
      subject: "The workforce-not-tool framing, for Meridian's 18-month clock",
      preview: "Saw your Celonis repost and your Medium piece — one question…",
    },
    emailLong: { subject: "A 90-day plan that fits the 50% cycle-time commitment" },
    linkedin:   { subject: "3-line note · connection request" },
    voice:      { subject: "60-second voice memo · Loom script" },
  },
};

window.MOCK = MOCK;

// ------------ Track helpers ------------
const TRACK = {
  co: { key: "co", label: "Company",  color: "#FFB964", bg: "#FFF0DC", ink: "#5A3708", glyph: "CO" },
  ct: { key: "ct", label: "Contact",  color: "#7FB0E8", bg: "#E3EFFC", ink: "#0E2A4A", glyph: "CT" },
  sg: { key: "sg", label: "Signals",  color: "#B78FE2", bg: "#F0E3FC", ink: "#2C0F55", glyph: "SG" },
  mk: { key: "mk", label: "Market",   color: "#7FCF93", bg: "#E7F7EC", ink: "#0E3E1B", glyph: "MK" },
};
window.TRACK = TRACK;

// ------------ Small UI atoms ------------
const SkBox = ({ children, tilt, variant, className = "", style, ...rest }) => {
  const cls = [
    "sk-box",
    variant ? `sk-box--${variant}` : "",
    tilt ? `sk-tilt-${tilt}` : "",
    className,
  ].filter(Boolean).join(" ");
  return <div className={cls} style={style} {...rest}>{children}</div>;
};

const Chip = ({ children, variant = "", track, mono, style }) => {
  const cls = ["sk-chip"];
  if (variant) cls.push(`sk-chip--${variant}`);
  if (track) cls.push(`sk-chip--source-${track}`);
  if (mono) cls.push("sk-chip--mono");
  return <span className={cls.join(" ")} style={style}>{children}</span>;
};

const Dot = ({ track }) => <span className={`dot dot--${track}`} />;

const Cite = ({ track, n }) => (
  <span className={`cite cite--${track}`} title={`source ${n}`}>{n}</span>
);

const Hand = ({ as: As = "span", children, tilt = 0, style, className = "" }) => (
  <As
    className={`hand ${className}`}
    style={{ transform: tilt ? `rotate(${tilt}deg)` : undefined, display: "inline-block", ...style }}
  >{children}</As>
);

const Stick = ({ children, x, y, variant, rotate = -2, w }) => (
  <div
    className={`stick ${variant ? `stick--${variant}` : ""}`}
    style={{
      left: x, top: y,
      transform: `rotate(${rotate}deg)`,
      maxWidth: w,
    }}
  >{children}</div>
);

// ------------ SVG sketch arrow ------------
// draw a rough hand-drawn arrow from (x1,y1) to (x2,y2) inside an SVG
const SketchArrow = ({ x1, y1, x2, y2, curve = 12, muted, accent, label, labelOffset = -12 }) => {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2 - curve;
  const cls = accent ? "sk-arrow sk-arrow--accent" : muted ? "sk-arrow sk-arrow--muted" : "sk-arrow";
  // small arrowhead
  const angle = Math.atan2(y2 - my, x2 - mx);
  const ah = 8;
  const hx1 = x2 - ah * Math.cos(angle - Math.PI / 7);
  const hy1 = y2 - ah * Math.sin(angle - Math.PI / 7);
  const hx2 = x2 - ah * Math.cos(angle + Math.PI / 7);
  const hy2 = y2 - ah * Math.sin(angle + Math.PI / 7);
  return (
    <g>
      <path className={cls} d={`M${x1},${y1} Q${mx},${my} ${x2},${y2}`} />
      <path className={cls} d={`M${hx1},${hy1} L${x2},${y2} L${hx2},${hy2}`} />
      {label && (
        <text x={mx} y={my + labelOffset} textAnchor="middle"
          style={{ fontFamily: "Geist, system-ui, sans-serif", fontSize: 14, fill: "#3E4A63" }}>
          {label}
        </text>
      )}
    </g>
  );
};

// ------------ Browser/app frame ------------
const AppFrame = ({ title = "humagentic · hyperpersonalize", children, height }) => (
  <div className="frame-window" style={{ height }}>
    <div className="frame-bar">
      <div className="dots"><span /><span /><span /></div>
      <div className="url">app.humagentic.ai/hyperpersonalize</div>
      <div style={{ width: 42 }} />
    </div>
    <div style={{ padding: 20, position: "relative", minHeight: 200 }}>
      {children}
    </div>
  </div>
);

// ------------ Tiny logo ------------
const HumaMark = ({ size = 20 }) => (
  <img src="assets/logo-mark.svg" alt="humagentic" style={{ width: size, height: size }} />
);

// ------------ Source row (reusable) ------------
const SourceRow = ({ src, state = "idle", extraction, compact }) => {
  const t = TRACK[src.track];
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "22px 1fr auto",
      gap: 10,
      alignItems: "start",
      padding: compact ? "6px 0" : "10px 2px",
      borderBottom: "1px dashed var(--line-soft)",
    }}>
      <div style={{ paddingTop: 3 }}><Dot track={src.track} /></div>
      <div>
        <div style={{ display: "flex", gap: 8, alignItems: "baseline", flexWrap: "wrap" }}>
          <span className="mono" style={{ color: "var(--ink-3)" }}>{src.domain}</span>
          <span className="hand-body" style={{ fontSize: 15, color: "var(--ink)" }}>{src.title}</span>
        </div>
        {extraction && (
          <div className="hand-body" style={{
            marginTop: 4,
            fontSize: 14,
            color: "var(--ink-2)",
            paddingLeft: 10,
            borderLeft: `2.5px solid ${t.color}`,
            fontStyle: "italic",
          }}>
            "{extraction.quote}"
          </div>
        )}
        {!extraction && !compact && (
          <div className="hand-body" style={{ marginTop: 2, fontSize: 13, color: "var(--ink-3)" }}>
            {src.note}
          </div>
        )}
      </div>
      <div style={{ textAlign: "right" }}>
        {state === "searching" && <span className="sk-spinner" />}
        {state === "found" && <Chip mono track={src.track}>[{src.id}]</Chip>}
        {state === "done" && <Chip mono track={src.track}>[{src.id}]</Chip>}
        {state === "idle" && <span className="mono subtle">queued</span>}
      </div>
    </div>
  );
};

// ------------ Stage Head ------------
const StageHead = ({ num, title, desc }) => (
  <div className="stage-head">
    <div className="stage-num">{num}</div>
    <div>
      <div className="stage-title">{title}</div>
      {desc && <div className="stage-desc">{desc}</div>}
    </div>
  </div>
);

// ------------ Direction header ------------
const DirHeader = ({ kicker, title, desc }) => (
  <div className="dir-header">
    <div className="dir-kicker">{kicker}</div>
    <h2 className="dir-title" dangerouslySetInnerHTML={{ __html: title }} />
    <p className="dir-desc" dangerouslySetInnerHTML={{ __html: desc }} />
  </div>
);

// ============================================================
// Final message mock (shared across all directions)
// ============================================================
const FinalEmailShort = ({ highlighted }) => (
  <div style={{ fontFamily: "var(--font-sans)", fontSize: 14, lineHeight: 1.6, color: "var(--ink)" }}>
    <div style={{ paddingBottom: 10, marginBottom: 12, borderBottom: "1px dashed var(--line)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "var(--ink-3)" }}>
        <span className="mono">To: priya.desai@meridianbank.com</span>
        <span className="mono">from: you</span>
      </div>
      <div style={{ marginTop: 6, fontWeight: 600, fontSize: 15 }}>
        The workforce-not-tool framing, for Meridian's 18-month clock <Cite track="co" n={2} />
      </div>
    </div>
    <p style={{ margin: "0 0 10px" }}>
      Priya — saw your repost of the Celonis piece, <i>"this is the model, not the tool"</i> <Cite track="ct" n={6} />.
      That's the exact distinction we spend our day on.
    </p>
    <p style={{ margin: "0 0 10px" }}>
      Your <span className={highlighted === "mandate" ? "marker--accent marker" : ""}>shareholder letter committed Meridian to cutting cycle time 50% in 18 months</span> <Cite track="co" n={2} /> —
      and the <span className={highlighted === "bench" ? "marker--accent marker" : ""}>11-day median vs. 4.2-day top quartile</span> <Cite track="mk" n={12} /> is the gap you'd need to close.
      We've done this shape of problem at two other regionals with a 90-day <i>Reimagine · Reconfigure · Reconstruct</i> sprint.
    </p>
    <p style={{ margin: "0 0 10px" }}>
      Not pitching a tool. Pitching a <span className="squiggle">digital workforce you own</span> <Cite track="ct" n={7} />, with SLA-driven
      outcomes <Cite track="ct" n={8} /> — which lines up with what you wrote last month.
    </p>
    <p style={{ margin: "0 0 10px" }}>
      20 minutes next week? Happy to walk through the two regional case studies on mute if that's easier.
    </p>
    <p style={{ margin: 0, color: "var(--ink-2)" }}>— Alex</p>
  </div>
);
window.FinalEmailShort = FinalEmailShort;

// ============================================================
// Export
// ============================================================
Object.assign(window, {
  SkBox, Chip, Dot, Cite, Hand, Stick, SketchArrow,
  AppFrame, HumaMark, SourceRow, StageHead, DirHeader,
});
