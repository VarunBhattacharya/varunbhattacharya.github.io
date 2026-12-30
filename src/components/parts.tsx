import { useId, useState, type ReactNode } from 'react';
import type { Academic, Achievement, CertGroup, Job, Project, SkillGroup } from '../data/content';

/** Small "open in a new tab" icon button used next to titles. */
export function IconLink({ url, label }: { url: string; label: string }) {
  return (
    <a className="ext-icon" href={url} target="_blank" rel="noopener noreferrer" aria-label={`${label} (opens in a new tab)`}>
      <i className="fa fa-external-link" aria-hidden="true" />
    </a>
  );
}

export function ExtLink({ url, className, children }: { url: string; className?: string; children: ReactNode }) {
  return (
    <a className={className} href={url} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

function Bullets({ points, className = '' }: { points: string[]; className?: string }) {
  return (
    <ul className={`bullets ${className}`.trim()}>
      {points.map((p) => <li key={p}>{p}</li>)}
    </ul>
  );
}

function SkillsLine({ text }: { text: string }) {
  return <p className="skills-line"><u>Skills</u>: {text}</p>;
}

export function JobList({ jobs }: { jobs: Job[] }) {
  return (
    <div className="entry-list">
      {jobs.map((job) => (
        <div className="entry" key={`${job.company}-${job.role}`}>
          <h3 className="entry-title">
            <ExtLink url={job.url} className="entry-company">{job.company}</ExtLink>
            <span className="entry-sep" aria-hidden="true"> ⇨ </span>
            <span className="entry-role">{job.role}</span>
          </h3>
          <p className="entry-meta">{job.place} ⇨ {job.period}</p>
          <Bullets points={job.points} />
          {job.skills && <SkillsLine text={job.skills} />}
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------
 * Cards. Two building blocks give the whole site one consistent look:
 *   AccordionList - tap-to-open cards (one open at a time, the first starts open). Used for jobs,
 *                   certificate groups, projects and research, which can grow over the years.
 *   StaticCard    - same look, nothing to unfold. Used for degrees, awards and skill groups.
 * All text stays in the page when a card is folded (good for search engines).
 * ---------------------------------------------------------------- */
interface AccItem { key: string; title: string; sub?: string; meta?: string; url?: string; body: ReactNode }

function AccordionList({ items }: { items: AccItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const uid = useId().replace(/:/g, '');
  return (
    <div className="acc-list">
      {items.map((it, i) => {
        const isOpen = open === i;
        const id = `acc${uid}-${i}`;
        return (
          <div className={`acc-item${isOpen ? ' is-open' : ''}`} key={it.key}>
            <div className="acc-head">
              <button type="button" className="acc-toggle" aria-expanded={isOpen} aria-controls={`${id}-panel`} id={`${id}-btn`}
                onClick={() => setOpen(isOpen ? null : i)}>
                <span className="acc-text">
                  <span className="acc-company">{it.title}</span>
                  {it.sub && <span className="acc-role">{it.sub}</span>}
                  {it.meta && <span className="acc-period">{it.meta}</span>}
                </span>
                <i className="fa fa-angle-down acc-chevron" aria-hidden="true" />
              </button>
              {it.url && <IconLink url={it.url} label={it.title} />}
            </div>
            <div className="acc-panel" id={`${id}-panel`} role="region" aria-labelledby={`${id}-btn`}>
              <div className="acc-panel-inner">{it.body}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function StaticCard({ title, sub, meta, url, children }: { title: string; sub?: string; meta?: string; url?: string; children?: ReactNode }) {
  return (
    <div className="acc-item acc-static">
      <div className="acc-head">
        <div className="acc-toggle">
          <span className="acc-text">
            <span className="acc-company">{title}</span>
            {sub && <span className="acc-role">{sub}</span>}
            {meta && <span className="acc-period">{meta}</span>}
          </span>
        </div>
        {url && <IconLink url={url} label={title} />}
      </div>
      {children && <div className="acc-static-body">{children}</div>}
    </div>
  );
}

export function JobAccordion({ jobs }: { jobs: Job[] }) {
  return (
    <AccordionList
      items={jobs.map((job) => ({
        key: `${job.company}-${job.role}`,
        title: job.company,
        sub: job.role,
        meta: job.period,
        url: job.url,
        body: (
          <>
            <p className="entry-meta">{job.place}</p>
            <Bullets points={job.points} />
            {job.skills && <SkillsLine text={job.skills} />}
          </>
        ),
      }))}
    />
  );
}

export function AchievementCards({ items }: { items: Achievement[] }) {
  return (
    <div className="acc-list">
      {items.map((a) => <StaticCard key={a.name} title={a.name} sub={a.detail} url={a.url} />)}
    </div>
  );
}

export function AchievementList({ items }: { items: Achievement[] }) {
  return (
    <div className="entry-list">
      {items.map((a) => (
        <div className="entry" key={a.name}>
          <h3 className="entry-title"><ExtLink url={a.url} className="entry-company">{a.name}</ExtLink></h3>
          <p className="entry-meta">{a.detail}</p>
        </div>
      ))}
    </div>
  );
}

export function AcademicList({ items }: { items: Academic[] }) {
  return (
    <div className="acc-list">
      {items.map((a) => <StaticCard key={a.degree} title={a.degree} sub={a.school} meta={a.period} />)}
    </div>
  );
}

export function CertGroups({ groups }: { groups: CertGroup[] }) {
  return (
    <AccordionList
      items={groups.map((g) => ({
        key: g.title,
        title: g.title,
        meta: `${g.items.length} ${g.items.length === 1 ? 'certificate' : 'certificates'}`,
        body: (
          <ul className="bullets cert-list">
            {g.items.map((c) => (
              <li key={c.url}>
                <b>{c.issuer}</b> {c.name} <IconLink url={c.url} label={`${c.issuer} ${c.name}`} />
              </li>
            ))}
          </ul>
        ),
      }))}
    />
  );
}

export function ProjectList({ items }: { items: Project[] }) {
  return (
    <AccordionList
      items={items.map((p) => ({
        key: p.name,
        title: p.name,
        url: p.url,
        body: (
          <>
            <Bullets points={[p.description]} />
            <SkillsLine text={p.skills} />
          </>
        ),
      }))}
    />
  );
}

export function SkillGroups({ groups }: { groups: SkillGroup[] }) {
  return (
    <div className="acc-list">
      {groups.map((g) => (
        <StaticCard key={g.title} title={g.title}>
          <ul className="skill-icons">
            {g.items.map((s) => (
              <li key={s.name}>
                <a className="skill-link" href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`${s.name} (opens in a new tab)`}>
                  <img src={`/images/skillIcons/${s.icon}.png`} alt={s.name} title={s.name} width={48} height={48} loading="lazy" />
                </a>
              </li>
            ))}
          </ul>
        </StaticCard>
      ))}
    </div>
  );
}
