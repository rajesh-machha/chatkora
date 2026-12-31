import Link from 'next/link';
import BackToTop from './back-to-top';

type PolicySection = { title: string; paragraphs?: string[]; bullets?: string[] };
type PolicyPageProps = { eyebrow: string; title: string; intro: string; updated: string; sections: PolicySection[] };

function sectionId(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export default function PolicyPage({ eyebrow, title, intro, updated, sections }: PolicyPageProps) {
  const kind = title.startsWith('Privacy') ? 'privacy' : title.startsWith('Terms') ? 'terms' : 'shipping';
  const descriptor = kind === 'privacy' ? 'Clarity. Care. Confidence.' : kind === 'terms' ? 'A thoughtful way to do business.' : 'Good things, delivered with care.';
  return <main className={`policy-page policy-${kind}`}>
    <header className="policy-header">
      <Link href="/" className="policy-brand" aria-label="CHATKORA home"><img src="/brand/chatkora-approved-logo-reference.png" alt="CHATKORA — Flavour That Brings Food Alive." /></Link>
      <Link className="policy-back" href="/"> <span aria-hidden="true">←</span> Back to Home</Link>
    </header>

    <section className="policy-hero">
      <div className="policy-hero-copy">
        <div className="eyebrow"><span className="policy-eyebrow-mark" />{eyebrow}</div>
        <h1>{title}</h1>
        <p className="policy-descriptor">{descriptor}</p>
        <p className="policy-intro">{intro}</p>
        <div className="policy-meta"><span className="policy-meta-dot" /> Last updated: {updated}</div>
      </div>
      <div className="policy-hero-art" aria-hidden="true">
        <span className="policy-art-orbit policy-art-orbit-one" />
        <span className="policy-art-orbit policy-art-orbit-two" />
        <span className="policy-art-leaf policy-art-leaf-one" />
        <span className="policy-art-leaf policy-art-leaf-two" />
        <span className="policy-art-leaf policy-art-leaf-three" />
        <span className="policy-art-stamp">C</span>
        <span className="policy-art-caption">MADE WITH CARE<br/>SHARED WITH HEART</span>
      </div>
    </section>

    <div className="policy-reading-layout">
      <aside className="policy-index" aria-label="On this page">
        <span className="policy-index-label">ON THIS PAGE</span>
        <nav>{sections.map((section, index) => <a href={`#${sectionId(section.title)}`} key={section.title}><span>{String(index + 1).padStart(2, '0')}</span>{section.title}</a>)}</nav>
        <div className="policy-index-note"><span className="policy-index-leaf">✳</span><span>Questions? Our team is here to help.</span><a href="mailto:customercare@chatkora.in">Talk to us ↗</a></div>
      </aside>

      <article className="policy-content">
        <div className="policy-content-intro"><span className="policy-content-kicker">THE DETAILS, MADE CLEAR</span><p>We believe good relationships begin with clear communication. Here’s the information you need, set out simply.</p></div>
        {sections.map((section, index) => <section className="policy-section" id={sectionId(section.title)} key={section.title}>
          <span className="policy-section-number">{String(index + 1).padStart(2, '0')}</span>
          <div className="policy-section-body"><h2>{section.title}</h2>{section.paragraphs?.map((paragraph, i) => <p key={i}>{paragraph}</p>)}{section.bullets && <ul>{section.bullets.map(item => <li key={item}>{item}</li>)}</ul>}</div>
        </section>)}
        <section className="policy-contact"><div className="policy-contact-symbol" aria-hidden="true">✳</div><div className="policy-contact-copy"><span className="eyebrow">NEED A HAND?</span><h2>We’re happy to help.</h2><p>For questions about this policy, reach out to the CHATKORA customer-care team. We’ll be glad to hear from you.</p><a href="mailto:customercare@chatkora.in">customercare@chatkora.in <span aria-hidden="true">↗</span></a></div></section>
      </article>
    </div>

    <BackToTop />

    <footer className="policy-footer"><Link href="/" className="policy-footer-brand" aria-label="CHATKORA home"><img src="/brand/chatkora-approved-logo-reference.png" alt="CHATKORA — Flavour That Brings Food Alive." /></Link><nav aria-label="Policy pages"><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/shipping-returns">Shipping &amp; Returns</Link></nav><span>Flavour That Brings Food Alive.</span></footer>
  </main>;
}
