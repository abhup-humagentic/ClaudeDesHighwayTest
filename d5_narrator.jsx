// ============================================================
// DIRECTION 5 — NARRATIVE STREAM
// Chat-like, agent narrates in first person as it works.
// Artifacts appear inline in the stream — the message gets
// WRITTEN IN FRONT OF YOU, sentence by sentence, with citations
// popping in as they're minted.
// ============================================================

const D5 = () => {
  const { sources, extractions: ext, themes } = window.MOCK;

  return (
    <div>
      <DirHeader
        kicker="Direction 05"
        title='The <em>Narrator</em>'
        desc="The agent speaks. Every step of the process is a short line in a single conversational stream, interleaved with inline source cards, extractions, and the draft being written. Low visual overhead, high feeling of being read-to."
      />

      {/* Stage 1 — Input */}
      <div className="stage">
        <StageHead num="01" title="Input — a conversational prompt" />
        <AppFrame>
          <div style={{ maxWidth: 620, margin: "20px auto" }}>
            <div style={{ display: "flex", gap: 12, marginBottom: 24 }}>
              <div className="sk-avatar" style={{ background: "var(--accent)" }}>hg</div>
              <div className="stack-2" style={{ flex: 1 }}>
                <div className="hand-body" style={{ fontSize: 16, color: "var(--ink-2)" }}>Hi. Who are we reaching out to today?</div>
                <div className="hand-body" style={{ fontSize: 13, color: "var(--ink-3)" }}>company + contact — I'll take it from there.</div>
              </div>
            </div>
            <div style={{
              border: "1.5px solid var(--ink)",
              borderRadius: "14px 18px 16px 20px",
              padding: 12,
              background: "var(--paper)",
              boxShadow: "2px 3px 0 var(--ink)",
            }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 10 }}>
                <input className="sk-input" style={{ border: "1px dashed var(--ink-3)" }} defaultValue="Meridian Bank" placeholder="Company" />
                <input className="sk-input" style={{ border: "1px dashed var(--ink-3)" }} defaultValue="Priya Desai" placeholder="Contact or LinkedIn" />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="hand-note">⏎ to start</span>
                <button className="sk-btn sk-btn--accent">Go →</button>
              </div>
            </div>
          </div>
        </AppFrame>
      </div>

      {/* Stage 2+3 — Narrative research stream */}
      <div className="stage">
        <StageHead num="02" title="Narrated research — agent reads to you" desc="Each move is a line. Sources become inline cards. Extractions appear as quote cards." />
        <AppFrame>
          <div style={{ maxWidth: 720, margin: "0 auto" }}>
            <Bubble kind="agent">
              <div className="hand-body" style={{ fontSize: 15 }}>
                OK — <strong>Meridian Bank</strong> and <strong>Priya Desai</strong>. I'll pull seed data first, then split into four tracks: company, contact, signals, market.
              </div>
            </Bubble>

            <ToolLine>pulled apollo → 4,200 HC · mid-Atlantic · $38B AUM</ToolLine>
            <ToolLine>pulled apollo → Priya · SVP Digital Transformation · 2y tenure · prior BCG</ToolLine>

            <Bubble kind="agent">
              <div className="hand-body" style={{ fontSize: 15 }}>
                Her title and your "workforce you own" pitch are a close fit. Let me see if she's written about it anywhere.
              </div>
            </Bubble>

            <SearchLine>medium.com · Priya Desai authored</SearchLine>

            <SourceCard src={sources[6]} extraction={ext[4]} />

            <Bubble kind="agent">
              <div className="hand-body" style={{ fontSize: 15 }}>
                Found it — she wrote this in March. That line "the point of agentic is not a shinier tool" <Cite track="ct" n={7} /> is almost your comparison band verbatim. I'm marking this as a high-strength signal.
              </div>
            </Bubble>

            <SearchLine>meridianbank.com · annual report 2025 cycle time</SearchLine>
            <SourceCard src={sources[1]} extraction={ext[0]} />

            <Bubble kind="agent">
              <div className="hand-body" style={{ fontSize: 15 }}>
                Her CEO went on record with a <strong>50% cycle-time cut in 18 months</strong> <Cite track="co" n={2} />. That's a clock. Next I'll check whether there's a matching buying signal.
              </div>
            </Bubble>

            <SearchLine>gartner · Meridian core replacement</SearchLine>
            <SourceCard src={sources[8]} extraction={ext[6]} />

            <ToolLine muted>+ 4 more sources searched · 6 extractions total so far</ToolLine>

            <Bubble kind="agent" thinking>
              <div className="hand-body" style={{ fontSize: 15, fontStyle: "italic", color: "var(--ink-3)" }}>
                <span className="sk-pulse" /> running market benchmark track…
              </div>
            </Bubble>
          </div>
        </AppFrame>
      </div>

      {/* Stage 4 — Synthesis narration */}
      <div className="stage">
        <StageHead num="03" title="Synthesis — agent narrates themes forming" />
        <AppFrame>
          <div style={{ maxWidth: 720, margin: "0 auto" }}>
            <Bubble kind="agent">
              <div className="hand-body" style={{ fontSize: 15 }}>
                Research done. 14 sources, 11 useful extractions. Before drafting, here's how I'd group them into themes — click any to adjust.
              </div>
            </Bubble>

            <div style={{ marginLeft: 52, marginTop: -4, marginBottom: 16, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {themes.map((th, i) => (
                <SkBox key={th.id} variant={i === 0 ? "accent" : "ghost"} className={`sk-r-${(i%3)+1}`} style={{ padding: 10 }}>
                  <div style={{ display: "flex", gap: 4, marginBottom: 4, alignItems: "center" }}>
                    <Chip mono>{th.id}</Chip>
                    {th.tracks.map(k => <Dot key={k} track={k} />)}
                    <Chip variant={th.strength === "high" ? "accent" : ""} style={{ marginLeft: "auto", fontSize: 10 }}>{th.strength}</Chip>
                  </div>
                  <div className="hand-label" style={{ fontSize: 14 }}>{th.title}</div>
                  <div className="hand-body" style={{ fontSize: 12, color: "var(--ink-2)", marginTop: 2 }}>
                    {th.summary.slice(0, 90)}…
                  </div>
                </SkBox>
              ))}
            </div>

            <Bubble kind="agent">
              <div className="hand-body" style={{ fontSize: 15 }}>
                My read: <strong>T2</strong> is the leading angle — she's already written your thesis back to you. I'd open with that, then anchor to the <strong>cycle-time mandate</strong> for credibility. Want me to draft?
              </div>
            </Bubble>

            <div style={{ marginLeft: 52, display: "flex", gap: 8 }}>
              <button className="sk-btn sk-btn--accent">Draft all 4 variants</button>
              <button className="sk-btn sk-btn--ghost">Adjust themes first</button>
            </div>
          </div>
        </AppFrame>
      </div>

      {/* Stage 5 — Writing live */}
      <div className="stage">
        <StageHead num="04" title="Final — the draft appears, sentence by sentence" desc="Citations pop in as each sentence is finished. The full sources panel rides along below." />
        <AppFrame>
          <div style={{ maxWidth: 720, margin: "0 auto" }}>
            <Bubble kind="agent">
              <div className="hand-body" style={{ fontSize: 15 }}>
                Drafting <strong>email · short</strong> first — ~90 words, leads with her own quote. I'll write it out here so you can see each citation land.
              </div>
            </Bubble>

            <div style={{
              marginLeft: 52, marginBottom: 14,
              background: "var(--paper)",
              border: "1.5px solid var(--ink)",
              borderRadius: "10px 14px 11px 13px",
              padding: 18,
              boxShadow: "2px 3px 0 var(--ink)",
            }}>
              <div className="mono" style={{ fontSize: 10, color: "var(--ink-3)", marginBottom: 8, display: "flex", justifyContent: "space-between" }}>
                <span>email · short · subject: "The workforce-not-tool framing…"</span>
                <span><span className="sk-pulse" /> writing</span>
              </div>
              <FinalEmailShort />
            </div>

            <Bubble kind="agent">
              <div className="hand-body" style={{ fontSize: 15 }}>
                Done. 5 sources cited, every claim has provenance. Want me to draft <strong>long email</strong> / <strong>LinkedIn</strong> / <strong>voice memo</strong> too, or tweak this one first?
              </div>
            </Bubble>

            <div style={{ marginLeft: 52, display: "flex", gap: 8, flexWrap: "wrap" }}>
              <button className="sk-btn sk-btn--accent">Send via Gmail</button>
              <button className="sk-btn">Draft the other 3</button>
              <button className="sk-btn sk-btn--ghost">Tweak the tone</button>
            </div>
          </div>
        </AppFrame>
      </div>

      {/* Stage 6 — Edit in-stream */}
      <div className="stage">
        <StageHead num="05" title="Edit — keep talking, agent rewrites inline" desc="No separate editor. Tell the agent what to change; it diffs the draft in place." />
        <AppFrame>
          <div style={{ maxWidth: 720, margin: "0 auto" }}>
            <Bubble kind="user">
              <div className="hand-body" style={{ fontSize: 15 }}>
                make the second paragraph less data-heavy, and drop the benchmark stat.
              </div>
            </Bubble>

            <Bubble kind="agent">
              <div className="hand-body" style={{ fontSize: 15 }}>
                Got it. Removing <Cite track="mk" n={12} /> and softening the mandate line.
              </div>
            </Bubble>

            <div style={{
              marginLeft: 52, marginBottom: 14,
              background: "var(--paper)",
              border: "1.5px solid var(--ink)",
              borderRadius: 10,
              padding: 16,
            }}>
              <div className="hand-body" style={{ fontSize: 14, lineHeight: 1.7 }}>
                <p>Priya — saw your Celonis repost <Cite track="ct" n={6}/> and your Medium essay <Cite track="ct" n={7}/>.</p>
                <p style={{ background: "#FFE8A6", padding: 6, borderRadius: 6, border: "1px dashed #9C7700" }}>
                  <span className="mono" style={{ fontSize: 10, color: "#6B5000" }}>CHANGED ·</span>{" "}
                  <span className="marker--strike">Your shareholder letter committed Meridian to cutting cycle time 50% in 18 months — and the 11-day median vs. 4.2-day top quartile is the gap you'd need to close.</span>{" "}
                  <span style={{ background: "var(--accent-mid)", padding: "0 2px" }}>
                    Your shareholder letter set an 18-month clock on cycle time <Cite track="co" n={2}/> — a big lift on legacy infrastructure.
                  </span>
                </p>
                <p className="muted" style={{ fontSize: 13 }}>…rest of email</p>
              </div>
            </div>

            <Bubble kind="agent">
              <div className="hand-body" style={{ fontSize: 15 }}>
                Down to 4 sources cited · 78 words. Want to ship it or keep tweaking?
              </div>
            </Bubble>
          </div>
        </AppFrame>
      </div>

      {/* Stage 7 — History */}
      <div className="stage">
        <StageHead num="06" title="History — conversations, searchable" />
        <AppFrame>
          <div style={{ maxWidth: 720, margin: "0 auto" }}>
            <div style={{ display: "flex", gap: 10, marginBottom: 14 }}>
              <input className="sk-input" style={{ maxWidth: 320 }} placeholder="Search conversations…" />
              <Chip variant="accent">Replied · 2</Chip>
              <Chip>Drafts · 1</Chip>
            </div>
            <div className="stack-2">
              {[
                { co: "Meridian Bank", ct: "Priya Desai", ago: "now", snip: "Drafting email · short first — ~90 words, leads with her own quote…", active: true, status: "draft" },
                { co: "Summit Insurance", ct: "Jon Reyes", ago: "yesterday", snip: "Their open AI ops role + Jon's SLA talk made this a layup. 3 sources cited.", status: "replied ✓" },
                { co: "Keystone Health", ct: "M. Alvarez", ago: "3 days", snip: "No public writing from M. — leaned on company signals instead.", status: "sent" },
                { co: "Apex Tax", ct: "L. Okafor", ago: "1 week", snip: "Used the Celent study as the opener. Short and sharp.", status: "replied ✓" },
              ].map((r, i) => (
                <div key={i} style={{
                  padding: 14,
                  border: r.active ? "1.5px solid var(--accent-ink)" : "1px dashed var(--line)",
                  background: r.active ? "var(--accent-soft)" : "var(--paper)",
                  borderRadius: "10px 14px 11px 13px",
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 4 }}>
                    <div>
                      <span className="hand-label" style={{ fontSize: 16 }}>{r.co}</span>
                      <span className="hand-body" style={{ fontSize: 14, color: "var(--ink-2)", marginLeft: 8 }}>· {r.ct}</span>
                    </div>
                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                      <Chip variant={r.status.includes("✓") ? "accent" : ""}>{r.status}</Chip>
                      <span className="mono" style={{ fontSize: 11, color: "var(--ink-3)" }}>{r.ago}</span>
                    </div>
                  </div>
                  <div className="hand-body" style={{ fontSize: 13, color: "var(--ink-2)", fontStyle: "italic" }}>
                    "{r.snip}"
                  </div>
                </div>
              ))}
            </div>
          </div>
        </AppFrame>
      </div>
    </div>
  );
};

// ---- chat bubble ----
const Bubble = ({ kind = "agent", thinking, children }) => {
  const isAgent = kind === "agent";
  return (
    <div style={{ display: "flex", gap: 12, marginBottom: 14, flexDirection: isAgent ? "row" : "row-reverse" }}>
      {isAgent ? (
        <div className="sk-avatar" style={{ background: "var(--accent)", color: "var(--accent-ink)" }}>hg</div>
      ) : (
        <div className="sk-avatar" style={{ background: "var(--ink)", color: "#fff" }}>you</div>
      )}
      <div style={{
        flex: 1,
        padding: "10px 14px",
        background: isAgent ? "var(--paper)" : "var(--ink)",
        color: isAgent ? "var(--ink)" : "#fff",
        border: isAgent ? "1.25px solid var(--line)" : "none",
        borderRadius: isAgent ? "4px 14px 14px 14px" : "14px 4px 14px 14px",
        maxWidth: "85%",
      }}>
        {children}
      </div>
    </div>
  );
};

const ToolLine = ({ children, muted }) => (
  <div style={{ marginLeft: 52, marginBottom: 10, fontFamily: "var(--font-mono)", fontSize: 11, color: muted ? "var(--ink-4)" : "var(--ink-3)", display: "flex", gap: 8, alignItems: "center" }}>
    <span style={{ color: "var(--accent-ink)", fontSize: 10 }}>▸</span>
    {children}
  </div>
);
const SearchLine = ({ children }) => (
  <div style={{ marginLeft: 52, marginBottom: 10, display: "flex", gap: 8, alignItems: "center" }}>
    <span className="mono" style={{ fontSize: 10, color: "var(--ink-4)", letterSpacing: "0.1em", textTransform: "uppercase" }}>SEARCH</span>
    <span className="mono" style={{ fontSize: 12, color: "var(--ink-2)", padding: "2px 8px", background: "var(--paper-2)", border: "1px dashed var(--line)", borderRadius: 4 }}>{children}</span>
  </div>
);
const SourceCard = ({ src, extraction }) => {
  const t = window.TRACK[src.track];
  return (
    <div style={{
      marginLeft: 52, marginBottom: 10, padding: 10,
      background: t.bg, border: `1.25px solid ${t.ink}`, borderRadius: 8,
      maxWidth: 540,
    }}>
      <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 4 }}>
        <Chip mono track={src.track}>[{src.id}]</Chip>
        <span className="mono" style={{ fontSize: 11, color: t.ink }}>{src.domain}</span>
        <span className="hand-body" style={{ fontSize: 12, color: t.ink, marginLeft: "auto" }}>{src.title}</span>
      </div>
      {extraction && (
        <div className="hand-body" style={{ fontSize: 13, color: t.ink, fontStyle: "italic", paddingLeft: 8, borderLeft: `2px solid ${t.ink}` }}>
          "{extraction.quote}"
        </div>
      )}
    </div>
  );
};

window.D5 = D5;
