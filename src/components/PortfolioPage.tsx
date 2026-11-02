"use client";

import { useEffect, useState, useCallback } from "react";
import {
  Moon, Sun, Mail, GraduationCap, ExternalLink, FileText, MapPin, Download,
} from "lucide-react";
import {
  PROFILE, HIGHLIGHTS, NAV, EXPERIENCE, RESEARCH,
  PUBLICATIONS, SKILLS, AWARDS, EDUCATION,
} from "@/lib/content";

// lucide-react no longer ships brand icons; inline the two we need.
function Github({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.17c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.75 2.69 1.25 3.34.95.11-.74.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.66.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function Linkedin({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.55C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.72C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

const SOCIALS = [
  { label: "Email", href: `mailto:${PROFILE.email}`, Icon: Mail },
  { label: "GitHub", href: PROFILE.github, Icon: Github },
  { label: "Google Scholar", href: PROFILE.scholar, Icon: GraduationCap },
  { label: "LinkedIn", href: PROFILE.linkedin, Icon: Linkedin },
];

// ─── Theme ────────────────────────────────────────────────────────────────────

function useTheme() {
  const [isDark, setIsDark] = useState(false);

  // Read whatever the pre-paint script in layout.tsx already applied.
  useEffect(() => {
    setIsDark(document.documentElement.getAttribute("data-theme") === "dark");
  }, []);

  const toggle = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      const root = document.documentElement;
      if (next) root.setAttribute("data-theme", "dark");
      else root.removeAttribute("data-theme");
      try {
        localStorage.setItem("portfolio-theme", next ? "dark" : "light");
      } catch {
        /* private mode / blocked storage — theme still applies for this visit */
      }
      return next;
    });
  }, []);

  return { isDark, toggle };
}

// ─── Primitives ───────────────────────────────────────────────────────────────

/** Renders **bold** spans in a plain string. */
function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={i} style={{ color: "var(--ink)", fontWeight: 600 }}>
            {part.slice(2, -2)}
          </strong>
        ) : (
          part
        )
      )}
    </>
  );
}

function SectionHeader({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <div id={id} style={{ display: "flex", alignItems: "center", gap: 18, margin: "56px 0 26px", scrollMarginTop: 80 }}>
      <span style={{ flex: 1, height: 1, background: "var(--rule)" }} />
      <h2 style={{ fontFamily: "var(--font-serif)", fontSize: 24, fontWeight: 400, letterSpacing: "-0.01em", color: "var(--ink)", margin: 0, whiteSpace: "nowrap" }}>
        {children}
      </h2>
      <span style={{ flex: 1, height: 1, background: "var(--rule)" }} />
    </div>
  );
}

function EntryRow({ org, url, role, where, when, bullets, stack }: {
  org: string; url?: string; role: string; where: string; when: string;
  bullets?: string[]; stack?: string;
}) {
  return (
    <div className="entry" style={{ padding: "18px 0", borderBottom: "1px solid var(--rule)" }}>
      <div style={{ display: "flex", gap: 16, alignItems: "flex-start", flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 380px", minWidth: 240 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontWeight: 600, fontSize: 15.5, color: "var(--ink)" }}>{org}</span>
            {url && (
              <a href={url} target="_blank" rel="noopener noreferrer" title={`Visit ${org}`} style={{ color: "var(--ink-4)", display: "inline-flex" }}>
                <ExternalLink size={13} />
              </a>
            )}
          </div>
          <div style={{ fontSize: 13.5, color: "var(--accent)", marginTop: 3, fontWeight: 500 }}>{role}</div>
        </div>
        <div style={{ textAlign: "right", fontSize: 12.5, color: "var(--ink-4)", lineHeight: 1.7, marginLeft: "auto", whiteSpace: "nowrap" }}>
          <div style={{ color: "var(--ink-3)" }}>{where}</div>
          <div>{when}</div>
        </div>
      </div>

      {bullets && bullets.length > 0 && (
        <ul style={{ margin: "12px 0 0", paddingLeft: 18, display: "flex", flexDirection: "column", gap: 8 }}>
          {bullets.map((b, i) => (
            <li key={i} style={{ fontSize: 13.5, color: "var(--ink-2)", lineHeight: 1.65 }}>
              <RichText text={b} />
            </li>
          ))}
        </ul>
      )}

      {stack && (
        <div style={{ marginTop: 12, fontSize: 12, color: "var(--ink-4)", lineHeight: 1.6, fontFamily: "var(--font-mono)" }}>
          {stack}
        </div>
      )}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function PortfolioPage() {
  const { isDark, toggle } = useTheme();

  return (
    <div style={{ minHeight: "100vh", scrollBehavior: "smooth", fontFamily: "var(--font-ui)", background: "var(--bg)", color: "var(--ink)" }}>

      <header style={{
        position: "sticky", top: 0, zIndex: 20,
        background: "color-mix(in oklab, var(--bg) 82%, transparent)",
        backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)",
        borderBottom: "1px solid var(--rule)",
      }}>
        <div style={{ maxWidth: 1060, margin: "0 auto", padding: "13px 28px", display: "flex", alignItems: "center", gap: 22 }}>
          <a href="#about" style={{ fontWeight: 700, fontSize: 15, color: "var(--ink)", textDecoration: "none", whiteSpace: "nowrap" }}>
            {PROFILE.name}
          </a>
          <span style={{ flex: 1 }} />
          <nav style={{ display: "flex", gap: 18, fontSize: 13, flexWrap: "wrap" }}>
            {NAV.map((item) => (
              <a key={item.href} href={item.href} className="navlink">{item.label}</a>
            ))}
          </nav>
          <button onClick={toggle} className="btn ghost icon" title="Toggle theme" aria-label="Toggle theme">
            {isDark
              ? <Sun size={14} style={{ color: "var(--warn)" }} />
              : <Moon size={14} style={{ color: "var(--ink-3)" }} />}
          </button>
        </div>
      </header>

      <main style={{ maxWidth: 860, margin: "0 auto", padding: "56px 28px 96px" }}>

        {/* ── Hero ── */}
        <div id="about" style={{ display: "flex", gap: 34, alignItems: "center", flexWrap: "wrap", scrollMarginTop: 80 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/krishna.png"
            alt="Portrait of Krishna Yadav"
            style={{ width: 158, height: 158, borderRadius: "50%", objectFit: "cover", border: "1px solid var(--rule)", boxShadow: "var(--shadow-1)" }}
          />
          <div style={{ flex: "1 1 380px", minWidth: 280 }}>
            <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(34px, 4.6vw, 46px)", fontWeight: 400, letterSpacing: "-0.02em", margin: "0 0 8px", color: "var(--ink)" }}>
              {PROFILE.name}
            </h1>
            <p style={{ fontSize: 16, color: "var(--ink-3)", margin: "0 0 10px", lineHeight: 1.5 }}>
              {PROFILE.tagline}
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "var(--ink-4)", marginBottom: 16 }}>
              <MapPin size={13} /> {PROFILE.location}
            </div>
            <div style={{ display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}>
              {SOCIALS.map(({ label, href, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" title={label} style={{ color: "var(--ink-3)", display: "inline-flex" }}>
                  <Icon size={18} />
                </a>
              ))}
              <a href={PROFILE.cv} target="_blank" rel="noopener noreferrer" className="btn sm" style={{ marginLeft: 4 }}>
                <Download size={13} /> Résumé
              </a>
            </div>
          </div>
        </div>

        {/* ── Highlights ── */}
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
          gap: 1, marginTop: 40, background: "var(--rule)",
          border: "1px solid var(--rule)", borderRadius: "var(--r)", overflow: "hidden",
        }}>
          {HIGHLIGHTS.map((h) => (
            <div key={h.label} style={{ background: "var(--paper)", padding: "16px 18px" }}>
              <div style={{ fontFamily: "var(--font-serif)", fontSize: 26, color: "var(--ink)", lineHeight: 1.1 }}>
                {h.value}
              </div>
              <div style={{ fontSize: 11.5, color: "var(--ink-4)", marginTop: 5, lineHeight: 1.4 }}>
                {h.label}
              </div>
            </div>
          ))}
        </div>

        {/* ── Bio ── */}
        <div style={{ marginTop: 36, fontSize: 15, lineHeight: 1.75, color: "var(--ink-2)", display: "flex", flexDirection: "column", gap: 16 }}>
          <p style={{ margin: 0 }}>
            I am a <strong style={{ color: "var(--ink)", fontWeight: 600 }}>Founding AI Engineer</strong> with
            4+ years building AI systems that run in production — multi-agent pipelines, RAG, and federated
            learning. I have been the first AI engineer on the ground twice, at{" "}
            <a href="https://sagitra.com" className="plink" target="_blank" rel="noopener noreferrer">Sagitra</a> and
            at <a href="https://polkassembly.io" className="plink" target="_blank" rel="noopener noreferrer">Polkassembly</a>,
            taking each from an empty repository to a shipped, monitored product.
          </p>
          <p style={{ margin: 0 }}>
            At Sagitra I built a multi-agent peer-review pipeline that returns a full, citation-grounded paper
            review in under five minutes, and a real-time collaborative LaTeX editor whose AI co-author combines a
            ReAct loop for interactive edits with an LLMCompiler-style parallel planner for document-wide
            revisions. On the infrastructure side I cut AI editing cost{" "}
            <strong style={{ color: "var(--ink)", fontWeight: 600 }}>~45×</strong> by moving from full-file
            rewrites on frontier models to a tolerant unified-diff format on cheap open-source models, holding a
            ~98% first-try apply rate.
          </p>
          <p style={{ margin: 0 }}>
            I care about measuring what I build. Benchmarking our reviewer against the field-standard single-agent
            baseline produced ~63% more distinct review points per paper and 20% lower score-prediction error —
            work accepted at <em>NeurIPS AI4Science 2026</em>. A companion study found the standard evaluation
            instrument itself fails test–retest reliability, which led to a 3-run consensus protocol that raised
            measurement reliability to an ICC of 0.88.
          </p>
          <p style={{ margin: 0 }}>
            Before this I led AI engineering at Polkassembly for the Polkadot ecosystem, built production
            computer-vision systems at Zyod, and worked on financial analytics at Clearwater Analytics. I run
            research at the Secure and Artificial Intelligence Lab on federated learning and AI security, with work
            published at <em>AAAI</em>, <em>INFOCOM</em>, and <em>IEEE ICDM</em> and 500+ citations
            (<a href={PROFILE.scholar} className="plink" target="_blank" rel="noopener noreferrer">Google Scholar</a>).
            I hold a B.Tech in Computer Engineering from NIT Kurukshetra.
          </p>
        </div>

        {/* ── Experience ── */}
        <SectionHeader id="experience">Experience</SectionHeader>
        {EXPERIENCE.map((e) => <EntryRow key={e.org} {...e} />)}

        {/* ── Research ── */}
        <SectionHeader id="research">Research</SectionHeader>
        {RESEARCH.map((e) => <EntryRow key={e.org} {...e} where={e.where} />)}

        {/* ── Publications ── */}
        <SectionHeader id="publications">Selected Publications</SectionHeader>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {PUBLICATIONS.map((p) => (
            <div key={p.title} style={{ fontSize: 13.5, lineHeight: 1.65, color: "var(--ink-3)" }}>
              {p.authors.map((a, i) => (
                <span key={a + i}>
                  {i > 0 && ", "}
                  {a === "Krishna Yadav"
                    ? <strong style={{ color: "var(--ink)", fontWeight: 600 }}>{a}</strong>
                    : a}
                </span>
              ))}
              {". "}
              <a
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--ink-2)", textDecoration: "underline", textDecorationColor: "color-mix(in oklab, var(--accent) 40%, transparent)", textUnderlineOffset: 3 }}
              >
                {p.title}
              </a>
              {". "}
              <em>{p.venue}</em>
              <a href={p.link} target="_blank" rel="noopener noreferrer" title="Open paper" style={{ color: "var(--accent)", display: "inline-flex", verticalAlign: "-2px", marginLeft: 7 }}>
                <FileText size={13} />
              </a>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 18, fontSize: 13 }}>
          <a href={PROFILE.scholar} className="plink" target="_blank" rel="noopener noreferrer">
            Full publication list on Google Scholar →
          </a>
        </div>

        {/* ── Skills ── */}
        <SectionHeader id="skills">Technical Skills</SectionHeader>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {SKILLS.map((s) => (
            <div key={s.group} style={{ display: "flex", gap: 18, padding: "13px 0", borderBottom: "1px solid var(--rule)", flexWrap: "wrap" }}>
              <div style={{ flex: "0 0 190px", fontWeight: 600, fontSize: 13.5, color: "var(--ink)" }}>
                {s.group}
              </div>
              <div style={{ flex: "1 1 320px", fontSize: 13, color: "var(--ink-3)", lineHeight: 1.65 }}>
                {s.items}
              </div>
            </div>
          ))}
        </div>

        {/* ── Education ── */}
        <SectionHeader id="education">Education</SectionHeader>
        <EntryRow {...EDUCATION} />

        {/* ── Awards ── */}
        <SectionHeader id="awards">Honors &amp; Awards</SectionHeader>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {AWARDS.map((a) => (
            <div key={a.title} style={{ padding: "13px 0", borderBottom: "1px solid var(--rule)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontWeight: 600, fontSize: 14, color: "var(--ink)" }}>{a.title}</span>
                {a.link && (
                  <a href={a.link} target="_blank" rel="noopener noreferrer" title="Link" style={{ color: "var(--ink-4)", display: "inline-flex" }}>
                    <ExternalLink size={13} />
                  </a>
                )}
              </div>
              <div style={{ fontSize: 13, color: "var(--ink-3)", marginTop: 4, lineHeight: 1.6 }}>{a.desc}</div>
            </div>
          ))}
        </div>

        {/* ── Contact ── */}
        <div style={{ marginTop: 56, padding: "28px 0 0", borderTop: "1px solid var(--rule)", textAlign: "center" }}>
          <p style={{ fontSize: 15, color: "var(--ink-2)", margin: "0 0 16px", lineHeight: 1.6 }}>
            Open to Founding AI Engineer and senior AI/ML engineering roles.
          </p>
          <a href={`mailto:${PROFILE.email}`} className="btn">
            <Mail size={14} /> {PROFILE.email}
          </a>
        </div>

        <p style={{ marginTop: 44, fontSize: 12.5, color: "var(--ink-4)", textAlign: "center" }}>
          © {new Date().getFullYear()} {PROFILE.name}
        </p>
      </main>
    </div>
  );
}
