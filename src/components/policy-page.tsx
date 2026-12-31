import Link from 'next/link';

type PolicySection = { title: string; paragraphs?: string[]; bullets?: string[] };
type PolicyPageProps = { eyebrow: string; title: string; intro: string; updated: string; sections: PolicySection[] };

export default function PolicyPage({ eyebrow, title, intro, updated, sections }: PolicyPageProps) {
  return <main className="policy-page">
    <header className="policy-header">
      <Link href="/" className="policy-brand" aria-label="CHATKORA home"><img src="/brand/chatkora-approved-logo-reference.png" alt="CHATKORA — Flavour That Brings Food Alive." /></Link>
      <Link className="policy-back" href="/">Back to Home <span aria-hidden="true">↗</span></Link>
    </header>
    <section className="policy-hero">
      <div className="eyebrow">{eyebrow}</div>
      <h1>{title}</h1>
      <p>{intro}</p>
      <div className="policy-meta">Last updated: {updated}</div>
    </section>
    <div className="policy-draft-notice"><strong>Publication note</strong><span>This is a draft policy page. Please confirm the business details and operational terms before making it live.</span></div>
    <article className="policy-content">
      {sections.map((section, index) => <section className="policy-section" key={section.title}>
        <span className="policy-section-number">{String(index + 1).padStart(2, '0')}</span>
        <div><h2>{section.title}</h2>{section.paragraphs?.map((paragraph, i) => <p key={i}>{paragraph}</p>)}{section.bullets && <ul>{section.bullets.map(item => <li key={item}>{item}</li>)}</ul>}</div>
      </section>)}
      <section className="policy-contact"><span className="eyebrow">NEED A HAND?</span><h2>We’re happy to help.</h2><p>For questions about this policy, contact the CHATKORA customer-care team.</p><a href="mailto:customercare@chatkora.in">customercare@chatkora.in</a></section>
    </article>
    <footer className="policy-footer"><Link href="/">CHATKORA</Link><nav aria-label="Policy pages"><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/shipping-returns">Shipping &amp; Returns</Link></nav><span>Flavour That Brings Food Alive.</span></footer>
  </main>;
}
