import { useRef, useState, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import profileImage from "@/assets/sawabedararin.webp";
import { ABOUT, AWARDS, CERTS, CERTS_FEATURED, PROJECTS, RESEARCH, STACK, WORK } from "./data";
import { hash7 } from "./fx";
import { Out, Section } from "./Section";
import { COVERS } from "./Covers";

/** Terminal-style status for unfinished work, e.g. "[ .. ] in progress". */
function InProgress() {
  return (
    <span className="t-wip">
      <span aria-hidden>[ .. ]</span> in progress
    </span>
  );
}

function ProjectCover({ p, lazy = true }: { p: (typeof PROJECTS)[number]; lazy?: boolean }) {
  if (p.cover) {
    const Cover = COVERS[p.cover];
    return <Cover />;
  }
  return <img src={p.image} alt={`Screenshot of the ${p.title} live app`} loading={lazy ? "lazy" : undefined} />;
}

export function About() {
  return (
    <Section id="about" index="01" cmd="cat about.md" title="about" ext=".md">
      <div className="t-about">
        {/* lead runs full width so the two columns below balance */}
        <Out i={0} as="p" className="t-lead-p">{ABOUT.intro}</Out>
        <div className="t-about-cols">
          <div className="t-about-text">
            {ABOUT.blocks.map(([heading, text], i) => (
              <Out key={heading} i={i + 1}>
                <h3 className="t-h3"><span className="t-faint">## </span>{heading}</h3>
                <p className="t-p">{text}</p>
              </Out>
            ))}
            <Out i={ABOUT.blocks.length + 1} className="t-comment">
              <span className="t-faint">/*</span>
              <p>
                {ABOUT.quote[0]}
                <span className="t-acc">{ABOUT.quote[1]}</span>
                {ABOUT.quote[2]}
              </p>
              <span className="t-faint">*/</span>
            </Out>
          </div>

          <div className="t-about-side">
            <Out i={1} className="t-window">
              <div className="t-window-bar">
                <span className="t-dots" aria-hidden><i /><i /><i /></span>
                <span className="t-dim">darain.jpg</span>
              </div>
              <div className="t-photo">
                <img src={profileImage} alt="Portrait of Darain Hyder" loading="lazy" />
              </div>
            </Out>
            <Out i={2} className="t-json" as="div">
              <div><span className="t-dim">{"{"}</span></div>
              {ABOUT.meta.map(([k, v], i) => (
                <div key={k} className="t-json-row">
                  <span className="t-key">"{k}"</span>
                  <span className="t-dim">: </span>
                  <span className="t-str">{v}</span>
                  {i < ABOUT.meta.length - 1 && <span className="t-dim">,</span>}
                </div>
              ))}
              <div><span className="t-dim">{"}"}</span></div>
            </Out>
          </div>
        </div>
      </div>
    </Section>
  );
}

export function Stack() {
  return (
    <Section id="stack" index="02" cmd="tree ~/stack" title="stack" ext="/">
      <div className="t-stack">
        {STACK.map((g, gi) => (
          <Out key={g.group} i={gi} className="t-stack-group">
            <h3 className="t-stack-dir">
              <span className="t-acc" aria-hidden>▸ </span>
              {g.group}
              <span aria-hidden>/</span>
            </h3>
            <ul>
              {g.items.map((name, si) => (
                <li key={name}>
                  <span className="t-faint" aria-hidden>{si === g.items.length - 1 ? "└── " : "├── "}</span>
                  <span className="t-stack-name">{name}</span>
                </li>
              ))}
            </ul>
          </Out>
        ))}
      </div>
    </Section>
  );
}

export function Work() {
  return (
    <Section id="work" index="03" cmd="git log --graph experience" title="work" ext=".log">
      <ol className="t-log">
        {WORK.map((w, i) => (
          <Out key={w.role + w.company} i={i} as="li" className="t-log-item">
            <div className="t-log-graph" aria-hidden>
              <span className="t-log-dot">*</span>
            </div>
            <div className="t-log-body">
              <div className="t-log-meta">
                <span className="t-hash" aria-hidden>{hash7(w.role + w.company + w.period)}</span>
                {i === 0 && <span className="t-headref" aria-hidden>(HEAD → current)</span>}
                <span className="t-dim">{w.period}</span>
                {w.current ? (
                  <span className="t-live">
                    <i aria-hidden /> now
                  </span>
                ) : (
                  <span className="t-faint">· {w.duration}</span>
                )}
              </div>
              <h3 className="t-log-title">
                {w.role} <span className="t-dim">@</span> <span className="t-acc">{w.company}</span>
              </h3>
              <div className="t-faint t-log-loc">{w.location}</div>
              <p className="t-p">{w.description}</p>
              {w.earlier && <p className="t-log-earlier t-dim">{w.earlier}</p>}
            </div>
          </Out>
        ))}
      </ol>
    </Section>
  );
}

export function Research() {
  return (
    <Section id="research" index="04" cmd="cat ./research/*.md" title="research" ext=".md">
      <div className="t-research">
        {RESEARCH.map((r, i) => (
          <Out key={r.title} i={i} as="article" className="t-research-item">
            <div className="t-log-meta">
              <span className="t-dim">{r.period}</span>
              <span className="t-dim">· {r.detail}</span>
            </div>
            <h3 className="t-log-title">
              {r.title} <span className="t-dim">@</span> <span className="t-acc">{r.org}</span>
            </h3>
            <p className="t-p">{r.description}</p>
            <div className="t-tags">
              {r.tech.map((t) => (
                <span key={t} className="t-tag">{t}</span>
              ))}
            </div>
            {r.link && (
              <div className="t-actions">
                <a href={r.link.href} target="_blank" rel="noopener noreferrer" className="t-btn is-primary">
                  {r.link.label} ↗
                </a>
              </div>
            )}
          </Out>
        ))}
      </div>
    </Section>
  );
}

export function Projects() {
  const [open, setOpen] = useState<number | null>(0);
  const [hover, setHover] = useState<number | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  // the cursor preview is portaled to <body> and mounted on the first hover, so touch devices never build it
  const [previewOn, setPreviewOn] = useState(false);

  const onMove = (e: MouseEvent) => {
    const el = previewRef.current;
    if (el) el.style.transform = `translate(${e.clientX + 24}px, ${e.clientY - 90}px)`;
  };

  return (
    <Section id="projects" index="05" cmd="ls -la ./projects" title="projects" ext="/">
      <Out i={0} className="t-ls-head">
        <span className="t-faint">total {PROJECTS.length}</span>
      </Out>
      <ul className="t-ls" onMouseMove={onMove} onMouseLeave={() => setHover(null)}>
        {PROJECTS.map((p, i) => {
          const isOpen = open === i;
          return (
            <Out key={p.slug} i={i + 1} as="li" className={`t-ls-item ${isOpen ? "is-open" : ""}`}>
              <button
                className="t-ls-row"
                onClick={() => setOpen(isOpen ? null : i)}
                onMouseEnter={() => {
                  setPreviewOn(true);
                  setHover(i);
                }}
                aria-expanded={isOpen}
              >
                <span className="t-faint t-perm">drwxr-xr-x</span>
                <span className="t-dim">{String(i + 1).padStart(2, "0")}</span>
                <span className="t-ls-cell">
                  <span className="t-ls-name">{p.slug}/</span>
                  {p.status === "in-progress" && <InProgress />}
                </span>
                <span className="t-ls-tech t-faint">{p.tech.slice(0, 3).join(" · ")}</span>
                <span className="t-ls-toggle t-dim">{isOpen ? "−" : "+"}</span>
              </button>
              <div className="t-ls-detail">
                <div className="t-ls-detail-inner">
                  <div className="t-ls-grid">
                    <div>
                      <h3 className="t-ls-title">
                        {p.title}
                        {p.status === "in-progress" && <InProgress />}
                      </h3>
                      <p className="t-p">{p.description}</p>
                      <div className="t-tags">
                        {p.tech.map((t) => (
                          <span key={t} className="t-tag">{t}</span>
                        ))}
                      </div>
                      {p.hard && (
                        <details className="t-hard">
                          <summary>
                            <span className="t-acc" aria-hidden>## </span>what was hard
                          </summary>
                          <p className="t-p">{p.hard}</p>
                        </details>
                      )}
                      <div className="t-actions">
                        {p.live && !p.status && (
                          <a href={p.live} target="_blank" rel="noopener noreferrer" className="t-btn is-primary">
                            ./run live ↗
                          </a>
                        )}
                        <a href={p.code} target="_blank" rel="noopener noreferrer" className={`t-btn ${p.live && !p.status ? "" : "is-primary"}`}>
                          git clone ↗
                        </a>
                      </div>
                    </div>
                    <a
                      href={p.live ?? p.code}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="t-shot"
                      tabIndex={-1}
                      aria-label={p.live ? `Open ${p.title} live app` : `Open ${p.title} on GitHub`}
                    >
                      <span className="t-shot-bar" aria-hidden>
                        <span className="t-dots">
                          <i />
                          <i />
                          <i />
                        </span>
                        <span className="t-shot-url">{(p.live ?? p.code).replace(/^https:\/\/|\/$/g, "")}</span>
                      </span>
                      <span className="t-shot-img">
                        {isOpen && <ProjectCover p={p} />}
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </Out>
          );
        })}
      </ul>
      <Out i={PROJECTS.length + 1} className="t-more">
        <a href="https://github.com/DarainHyder" target="_blank" rel="noopener noreferrer" className="t-link">
          more on github -&gt;
        </a>
      </Out>

      {/* portaled: the section's scroll transform would otherwise trap position:fixed */}
      {previewOn &&
        createPortal(
          <div ref={previewRef} className={`t-preview ${hover !== null && hover !== open ? "is-on" : ""}`} aria-hidden>
            {PROJECTS.map((p, i) => (
              <div key={p.slug} className={`t-preview-item ${hover === i ? "is-on" : ""}`}>
                <ProjectCover p={p} lazy={false} />
              </div>
            ))}
          </div>,
          document.body
        )}
    </Section>
  );
}

export function Awards() {
  return (
    <Section id="awards" index="06" cmd="cat awards.log" title="awards" ext=".log">
      <ul className="t-awards">
        {AWARDS.map((a, i) => (
          <Out key={a.title} i={i} as="li" className="t-award">
            <span className="t-ok" aria-hidden>[ ok ]</span>
            <span className="t-award-body">
              <span className="t-award-title">{a.title}</span>
              <span className="t-dim">{a.detail}</span>
              {a.links && (
                <span className="t-award-links">
                  {a.links.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="t-link t-small">
                      {l.label}
                    </a>
                  ))}
                </span>
              )}
            </span>
            <span className="t-dim t-award-date">{a.date}</span>
          </Out>
        ))}
      </ul>
    </Section>
  );
}

export function Certs() {
  const [all, setAll] = useState(false);
  const shown = all ? CERTS : CERTS.slice(0, CERTS_FEATURED);
  return (
    <Section id="certs" index="07" cmd="ls -t ./certs" title="certificates" ext="/">
      <div className="t-table" id="cert-list">
        <Out i={0} className="t-tr t-th">
          <span>date</span>
          <span>title</span>
          <span className="t-hide-sm">issuer</span>
          <span className="t-hide-sm">scope</span>
          <span />
        </Out>
        {shown.map((c, i) => (
          <Out key={c.title} i={Math.min(i, CERTS_FEATURED) + 1} className="t-tr">
            <span className="t-dim">{c.date}</span>
            <span className="t-cert-title">
              {c.title}
              <span className="t-cert-skills t-faint">{c.skills.join(" · ")}</span>
            </span>
            <span className="t-dim t-hide-sm">{c.issuer}</span>
            <span className={`t-hide-sm ${c.scope === "national final" ? "t-acc" : "t-dim"}`}>{c.scope}</span>
            <span className="t-cert-links">
              <a href={c.file} target="_blank" rel="noopener noreferrer" className="t-link" aria-label={`${c.title} certificate (PDF)`}>
                pdf
              </a>
              <a href={c.url} target="_blank" rel="noopener noreferrer" className="t-link" aria-label={`Verify ${c.title}`}>
                verify ↗
              </a>
            </span>
          </Out>
        ))}
      </div>
      <Out i={CERTS_FEATURED + 1} className="t-more">
        <button className="t-link" onClick={() => setAll((v) => !v)} aria-expanded={all} aria-controls="cert-list">
          {all ? "show fewer" : `show all (${CERTS.length})`}
        </button>
      </Out>
    </Section>
  );
}
