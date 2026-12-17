import Link from 'next/link'
import type { ReactNode } from 'react'

// Text for the legal pages (Privacy, Terms): sections of paragraphs and lists.
// Inside a string, **bold** and [label](/path or mailto:...) are understood.
export type LegalBlock = { p: string } | { ul: string[] }
export type LegalSection = { title: string; blocks: LegalBlock[] }

const TOKEN = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g

function inline(text: string): ReactNode[] {
  return text.split(TOKEN).filter(Boolean).map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>
    const m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part)
    if (m) {
      const [, label, href] = m
      return href.startsWith('/') ? <Link key={i} href={href}>{label}</Link> : <a key={i} href={href}>{label}</a>
    }
    return part
  })
}

export function LegalPage({ title, updated, intro, sections }:
  { title: string; updated: string; intro: string[]; sections: LegalSection[] }) {
  return (
    <>
      <section className="section padding-section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h1>{title}</h1>
          <p style={{ marginTop: 8, fontSize: 14, opacity: 0.8 }}>{updated}</p>
        </div>
      </section>
      <section className="section padding-section" style={{ marginBottom: 150 }}>
        <div className="container" style={{ maxWidth: 800, margin: '0 auto', lineHeight: 1.6 }}>
          {intro.map((p, i) => <p key={i} style={{ marginBottom: 16 }}>{inline(p)}</p>)}
          {sections.map((s, i) => (
            <div key={s.title}>
              <h3 style={{ marginTop: 24, marginBottom: 8, fontSize: 18, fontWeight: 600 }}>{i + 1}. {s.title}</h3>
              {s.blocks.map((b, j) => 'p' in b
                ? <p key={j} style={{ marginBottom: 16 }}>{inline(b.p)}</p>
                : (
                  <ul key={j} style={{ marginTop: 0, marginBottom: 16, paddingLeft: '1.2em', color: 'var(--text-secondary)' }}>
                    {b.ul.map((li, k) => <li key={k} style={{ padding: '4px 0' }}>{inline(li)}</li>)}
                  </ul>
                ))}
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
