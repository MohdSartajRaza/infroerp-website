import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { plans } from '../data/site.js';
import { api } from '../api.js';
import { useDemo } from './Layout.jsx';
import Icon from './Icon.jsx';
import LeadForm from './LeadForm.jsx';

export function useTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | InfroERP` : 'InfroERP | Billing, GST, Inventory and Accounting Software';
  }, [title]);
}

export function PageHero({ eyebrow, title, text, children }) {
  return (
    <section className="page-hero">
      <div className="container">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {text && <p className="lead">{text}</p>}
        {children}
      </div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, text }) {
  return (
    <div className="section-head">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export function Faq({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq">
      {items.map(([q, a], i) => (
        <div className={`faq-item ${open === i ? 'is-open' : ''}`} key={q}>
          <h3>
            <button aria-expanded={open === i} aria-controls={`faq-${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
              {q}
              <Icon name="chevron" size={18} />
            </button>
          </h3>
          <div id={`faq-${i}`} hidden={open !== i}>
            <p>{a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function Pricing() {
  const [cur, setCur] = useState('inr');
  const openDemo = useDemo();
  const fmt = (n) => (cur === 'inr' ? `₹${n.toLocaleString('en-IN')}` : `$${n.toLocaleString('en-US')}`);
  return (
    <div className="pricing">
      <div className="tabs" role="tablist" aria-label="Region">
        {[
          ['inr', 'India & South Asia'],
          ['usd', 'Other countries'],
        ].map(([k, label]) => (
          <button key={k} role="tab" aria-selected={cur === k} className={cur === k ? 'is-active' : ''} onClick={() => setCur(k)}>
            {label}
          </button>
        ))}
      </div>
      <div className="plan-grid">
        {plans.map((p) => (
          <article className={`plan ${p.popular ? 'is-popular' : ''}`} key={p.name}>
            {p.popular && <span className="plan-tag">Most chosen</span>}
            <h3>{p.name}</h3>
            <p className="plan-for">{p.for}</p>
            <p className="plan-price">
              {p[cur] ? (
                <>
                  {fmt(p[cur])} <small>/ year{cur === 'inr' ? ' + GST' : ''}</small>
                </>
              ) : (
                'Talk to us'
              )}
            </p>
            <ul>
              {p.features.map((f) => (
                <li key={f}>
                  <Icon name="check" size={17} /> {f}
                </li>
              ))}
            </ul>
            <button className={`btn ${p.popular ? 'btn-primary' : 'btn-outline'}`} onClick={() => openDemo()}>
              {p[cur] ? 'Book demo' : 'Get a quote'}
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}

export function DemoBand({ product = '' }) {
  return (
    <section className="section demo-band" id="demo">
      <div className="container demo-band-grid">
        <div>
          <p className="eyebrow">Free demo</p>
          <h2>See it working on your kind of business</h2>
          <p>
            Tell us where you are and what you sell. We call you, understand how you bill today, and show the software
            with your own items and invoice format.
          </p>
          <ul className="ticks">
            <li><Icon name="check" size={18} /> No payment or card needed</li>
            <li><Icon name="check" size={18} /> Demo online or at your shop</li>
            <li><Icon name="check" size={18} /> Help moving data from your current software</li>
          </ul>
        </div>
        <div className="card form-card">
          <h3>Book your free demo</h3>
          <LeadForm type="demo" product={product} idPrefix="band-demo" />
        </div>
      </div>
    </section>
  );
}

export function PostCard({ post }) {
  return (
    <article className="post-card">
      <span className="chip">{post.category}</span>
      <h3>
        <Link to={`/blog/${post.slug}`}>{post.title}</Link>
      </h3>
      <p>{post.excerpt}</p>
      <time dateTime={post.created_at}>
        {new Date(post.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
      </time>
    </article>
  );
}

/** Loads data from the API and reports loading and error states. */
export function useFetch(path) {
  const [state, setState] = useState({ data: null, loading: true, error: '' });
  useEffect(() => {
    let live = true;
    setState({ data: null, loading: true, error: '' });
    api(path)
      .then((data) => live && setState({ data, loading: false, error: '' }))
      .catch((e) => live && setState({ data: null, loading: false, error: e.message, status: e.status }));
    return () => {
      live = false;
    };
  }, [path]);
  return state;
}
