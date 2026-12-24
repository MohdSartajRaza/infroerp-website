import { useState } from 'react';
import { Link } from 'react-router-dom';
import { apps, faqs, highlights, industries, payments, platform, products, reasons } from '../data/site.js';
import { DemoBand, Faq, PostCard, Pricing, SectionHead, useFetch, useTitle } from '../components/Blocks.jsx';
import { useDemo } from '../components/Layout.jsx';
import Icon from '../components/Icon.jsx';
import { useSite, youtubeId } from '../site.jsx';

function InvoiceMock() {
  const rows = [
    ['Paracetamol 500 Tab', '10', '12%', '212.80'],
    ['Vitamin C Chewable', '4', '12%', '179.20'],
    ['Digital Thermometer', '1', '18%', '271.40'],
  ];
  return (
    <div className="mock" aria-hidden="true">
      <div className="mock-bar">
        <span /> <span /> <span />
        <em>Sale invoice · e-Invoice ready</em>
      </div>
      <div className="mock-body">
        <div className="mock-meta">
          <div>
            <small>Bill to</small>
            <b>City Medicos</b>
          </div>
          <div>
            <small>Invoice</small>
            <b>INV-0428</b>
          </div>
        </div>
        <table>
          <thead>
            <tr>
              <th>Item</th>
              <th>Qty</th>
              <th>GST</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r[0]}>
                {r.map((c, i) => (
                  <td key={i}>{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mock-total">
          <span>Grand total</span>
          <b>₹663.40</b>
        </div>
      </div>
      <div className="mock-float mock-float-a">
        <small>Near expiry</small>
        <b>14 items</b>
      </div>
      <div className="mock-float mock-float-b">
        <small>Outstanding</small>
        <b>₹1,84,300</b>
      </div>
    </div>
  );
}

function Video({ video }) {
  const [playing, setPlaying] = useState(false);
  const id = youtubeId(video.url);
  return (
    <figure className="video">
      <div className="video-frame">
        {!id ? (
          <div className="video-empty">
            <Icon name="play" size={34} />
            <span>Video coming soon</span>
          </div>
        ) : playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <button onClick={() => setPlaying(true)} aria-label={`Play video: ${video.title}`}>
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" />
            <span className="play"><Icon name="play" size={30} /></span>
          </button>
        )}
      </div>
      <figcaption>{video.title}</figcaption>
    </figure>
  );
}

export default function Home() {
  useTitle('');
  const openDemo = useDemo();
  const posts = useFetch('/posts?limit=3');
  const { brand, videos, partners, testimonials } = useSite();
  const by = (section) => videos.filter((v) => v.section === section);
  const intro = by('intro')[0];

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">Business software by {brand.company}</p>
            <h1>
              Billing, GST, stock and accounts. <span>One software.</span>
            </h1>
            <p className="lead">
              {brand.name} helps shops, medical stores, wholesalers and distributors bill faster, stay GST compliant and
              know their stock and outstanding at any moment.
            </p>
            <div className="hero-actions">
              <button className="btn btn-primary btn-lg" onClick={() => openDemo()}>
                Request a free demo
              </button>
              <Link className="btn btn-ghost btn-lg" to="/pricing">
                See pricing <Icon name="arrow" size={18} />
              </Link>
            </div>
          </div>
          <InvoiceMock />
        </div>
        <div className="container">
          <ul className="highlights">
            {highlights.map(([a, b]) => (
              <li key={a}>
                <b>{a}</b>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <p className="eyebrow">What is {brand.name}?</p>
            <h2>The daily work of a business, handled in one place</h2>
          </div>
          <div className="prose">
            <p>
              {brand.name} is billing and business management software. A single invoice updates your stock, your
              customer's ledger and your GST report together, so nothing has to be entered twice.
            </p>
            <p>
              It comes in editions for pharmacy, retail counters, wholesale and distribution, and grows from one
              computer to many users and branches without changing software.
            </p>
            <Link className="text-link" to="/about">
              Know more about us <Icon name="arrow" size={16} />
            </Link>
          </div>
        </div>
      </section>

      {intro && (
        <section className="section section-flush">
          <div className="container narrow">
            <Video video={intro} />
          </div>
        </section>
      )}

      <section className="section section-tint">
        <div className="container">
          <SectionHead eyebrow="Why businesses choose it" title="Less typing, fewer mistakes, quicker money" />
          <ol className="reasons">
            {reasons.map(([t, d], i) => (
              <li key={t}>
                <span className="num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" id="products">
        <div className="container">
          <SectionHead
            eyebrow="Products"
            title="Pick the edition that fits your trade"
            text="Every edition shares the same billing, stock and accounting core."
          />
          <div className="product-grid">
            {products.map((p) => (
              <Link className="product-card" to={`/products/${p.slug}`} key={p.slug}>
                <span className="icon-badge">
                  <Icon name={p.icon} size={26} />
                </span>
                <h3>{p.name}</h3>
                <p>{p.short}</p>
                <span className="text-link">
                  Explore <Icon name="arrow" size={16} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {by('latest').length > 0 && (
        <section className="section section-tint">
          <div className="container">
            <SectionHead eyebrow="Videos" title="Watch how it works" />
            <div className="video-grid">
              {by('latest').map((v) => <Video video={v} key={v.id} />)}
            </div>
          </div>
        </section>
      )}

      <section className="section section-dark">
        <div className="container">
          <SectionHead
            eyebrow="One platform"
            title="Tools that remove the small daily delays"
            text="Modules you can switch on as your business needs them."
          />
          <div className="feature-grid">
            {platform.map(([icon, t, d]) => (
              <div className="feature" key={t}>
                <Icon name={icon} size={24} />
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Industries" title="Built around how your trade works" />
          <div className="industry-grid">
            {industries.map((i) => (
              <Link to={`/industries/${i.slug}`} className="industry" key={i.slug}>
                <h3>{i.name}</h3>
                <p>{i.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container two-col">
          <div>
            <SectionHead eyebrow="Mobile apps" title="Your business in your pocket" />
            <ul className="stack-list">
              {apps.map(([t, d]) => (
                <li key={t}>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHead eyebrow="Payments & banking" title="Pay, collect and reconcile" />
            <ul className="stack-list">
              {payments.map(([t, d]) => (
                <li key={t}>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {partners.length > 0 && (
        <section className="section">
          <div className="container">
            <SectionHead eyebrow="Brand partners" title="Partners we work with" />
            <ul className="partner-row">
              {partners.map((p) => {
                const inner = p.logo ? <img src={p.logo} alt={p.name} /> : <span>{p.name}</span>;
                return (
                  <li key={p.id}>
                    {p.url ? <a href={p.url} target="_blank" rel="noreferrer noopener">{inner}</a> : inner}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      <section className="section section-tint" id="pricing">
        <div className="container">
          <SectionHead eyebrow="Pricing" title="Simple yearly plans" text="Start small and upgrade when you add users or branches." />
          <Pricing />
        </div>
      </section>

      <DemoBand />

      {(testimonials.length > 0 || by('customer').length > 0) && (
        <section className="section">
          <div className="container">
            <SectionHead eyebrow="Customers" title="What our customers say" />
            {by('customer').length > 0 && (
              <div className="video-grid">
                {by('customer').map((v) => <Video video={v} key={v.id} />)}
              </div>
            )}
            <div className="quote-grid">
              {testimonials.map((t) => (
                <figure className="quote" key={t.id}>
                  <blockquote>{t.quote}</blockquote>
                  <figcaption>
                    <b>{t.name}</b>
                    <span>{[t.firm, t.city].filter(Boolean).join(', ')}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section section-tint">
        <div className="container narrow">
          <SectionHead eyebrow="FAQ" title="Questions people ask before a demo" />
          <Faq items={faqs} />
        </div>
      </section>

      {posts.data?.length > 0 && (
        <section className="section">
          <div className="container">
            <SectionHead eyebrow="Blog" title="Latest from our blog" />
            <div className="post-grid">
              {posts.data.map((p) => (
                <PostCard post={p} key={p.id} />
              ))}
            </div>
            <p className="center">
              <Link className="btn btn-outline" to="/blog">
                View all articles
              </Link>
            </p>
          </div>
        </section>
      )}
    </>
  );
}
