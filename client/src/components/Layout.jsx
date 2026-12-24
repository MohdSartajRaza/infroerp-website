import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { nav, products } from '../data/site.js';
import { useSite } from '../site.jsx';
import { api } from '../api.js';
import Icon from './Icon.jsx';
import LeadForm from './LeadForm.jsx';

const DemoContext = createContext(() => {});
export const useDemo = () => useContext(DemoContext);

export function LogoMark({ size = 40 }) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true">
      <defs>
        <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1c3566" />
          <stop offset="1" stopColor="#0c1730" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="12" fill="url(#logo-g)" />
      <rect x="11" y="11" width="7" height="26" rx="2" fill="#ff7a1a" />
      <rect x="22" y="11" width="15" height="6" rx="2" fill="#fff" />
      <rect x="22" y="21" width="10" height="6" rx="2" fill="#fff" />
      <rect x="22" y="31" width="15" height="6" rx="2" fill="#fff" />
    </svg>
  );
}

/** InfroERP logo. A logo image uploaded in Admin > Settings replaces it. */
export function Logo() {
  const { brand } = useSite();
  return (
    <Link to="/" className="logo" aria-label={`${brand.name} home`}>
      {brand.logo ? (
        <img src={brand.logo} alt={`${brand.name} logo`} />
      ) : (
        <>
          <LogoMark />
          <span className="logo-text">
            Infro<b>ERP</b>
            <small>Billing · GST · Accounts</small>
          </span>
        </>
      )}
    </Link>
  );
}

function Header({ onDemo }) {
  const { brand } = useSite();
  const [open, setOpen] = useState(false); // mobile menu
  const [drop, setDrop] = useState(null); // open dropdown label
  const { pathname } = useLocation();
  const ref = useRef(null);

  useEffect(() => {
    setOpen(false);
    setDrop(null);
  }, [pathname]);

  useEffect(() => {
    const away = (e) => !ref.current?.contains(e.target) && setDrop(null);
    const esc = (e) => e.key === 'Escape' && (setDrop(null), setOpen(false));
    document.addEventListener('mousedown', away);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('mousedown', away);
      document.removeEventListener('keydown', esc);
    };
  }, []);

  return (
    <header className="site-header" ref={ref}>
      <div className="topbar">
        <div className="container topbar-inner">
          <span>{brand.hours}</span>
          <span className="topbar-links">
            <a href={`tel:${brand.phone.replace(/\s/g, '')}`}>
              <Icon name="phone" size={15} /> {brand.phone}
            </a>
            <a href={`mailto:${brand.email}`}>
              <Icon name="mail" size={15} /> {brand.email}
            </a>
          </span>
        </div>
      </div>
      <div className="container header-inner">
        <Logo />
        <button className="menu-toggle" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>
          <Icon name={open ? 'close' : 'menu'} />
          <span className="sr-only">Menu</span>
        </button>
        <nav id="main-nav" className={`main-nav ${open ? 'is-open' : ''}`} aria-label="Main">
          <ul>
            {nav.map((item) =>
              item.children ? (
                <li key={item.label} className={`has-drop ${drop === item.label ? 'is-open' : ''}`}>
                  <button aria-expanded={drop === item.label} onClick={() => setDrop(drop === item.label ? null : item.label)}>
                    {item.label} <Icon name="chevron" size={15} />
                  </button>
                  <div className="dropdown">
                    {item.children.map((c) => (
                      <Link key={c.to} to={c.to}>
                        <strong>{c.label}</strong>
                        <span>{c.text}</span>
                      </Link>
                    ))}
                  </div>
                </li>
              ) : (
                <li key={item.label}>
                  <NavLink to={item.to}>{item.label}</NavLink>
                </li>
              )
            )}
          </ul>
          <button className="btn btn-primary" onClick={() => onDemo()}>
            Book free demo
          </button>
        </nav>
      </div>
    </header>
  );
}

function Newsletter() {
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState(null);
  async function submit(e) {
    e.preventDefault();
    try {
      await api('/newsletter', { method: 'POST', body: { email } });
      setMsg({ ok: true, text: 'Subscribed. Thank you.' });
      setEmail('');
    } catch (err) {
      setMsg({ ok: false, text: err.message });
    }
  }
  return (
    <form className="newsletter" onSubmit={submit} noValidate>
      <label htmlFor="nl-email">Get GST and business tips by email</label>
      <div>
        <input id="nl-email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
        <button className="btn btn-primary">Subscribe</button>
      </div>
      {msg && (
        <p role="status" className={msg.ok ? 'ok' : 'bad'}>
          {msg.text}
        </p>
      )}
    </form>
  );
}

function Footer({ onDemo }) {
  const { brand } = useSite();
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Logo />
          <p className="footer-about">
            {brand.tagline}. Made by {brand.company} for shops, distributors and retail chains.
          </p>
          <Newsletter />
        </div>
        <div>
          <h3>Products</h3>
          <ul>
            {products.map((p) => (
              <li key={p.slug}>
                <Link to={`/products/${p.slug}`}>{p.name}</Link>
              </li>
            ))}
            <li>
              <Link to="/pricing">Pricing</Link>
            </li>
          </ul>
        </div>
        <div>
          <h3>Company</h3>
          <ul>
            <li><Link to="/about">About us</Link></li>
            <li><Link to="/partner">Become a partner</Link></li>
            <li><Link to="/blog">Blog</Link></li>
            <li><Link to="/support">Support</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><button className="linklike" onClick={() => onDemo()}>Book a demo</button></li>
          </ul>
        </div>
        <div>
          <h3>Reach us</h3>
          <ul className="footer-contact">
            <li><Icon name="phone" size={16} /> <a href={`tel:${brand.phone.replace(/\s/g, '')}`}>{brand.phone}</a></li>
            <li><Icon name="mail" size={16} /> <a href={`mailto:${brand.email}`}>{brand.email}</a></li>
            <li><Icon name="pin" size={16} /> <span>{brand.address}</span></li>
            <li><Icon name="clock" size={16} /> <span>{brand.hours}</span></li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <span className="product-of">
          A product of <img src="/infrobyte-logo.png" alt={brand.company} />
          <span>© {new Date().getFullYear()} {brand.company}. All rights reserved.</span>
        </span>
        <span>
          <Link to="/privacy">Privacy policy</Link>
          <Link to="/terms">Terms of use</Link>
        </span>
      </div>
    </footer>
  );
}

function DemoModal({ product, onClose }) {
  const { brand } = useSite();
  const ref = useRef(null);
  useEffect(() => {
    const prev = document.activeElement;
    ref.current?.querySelector('input')?.focus();
    const esc = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', esc);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', esc);
      document.body.style.overflow = '';
      prev?.focus?.();
    };
  }, [onClose]);

  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="demo-title" ref={ref}>
        <button className="modal-close" onClick={onClose} aria-label="Close">
          <Icon name="close" />
        </button>
        <h2 id="demo-title">Book your free demo</h2>
        <p>Share your details and our team will call you to show {brand.name} on your kind of business.</p>
        <LeadForm type="demo" product={product} idPrefix="modal-demo" />
      </div>
    </div>
  );
}

export default function Layout() {
  const { brand } = useSite();
  const [demo, setDemo] = useState(null); // null = closed, string = preselected product
  const { pathname } = useLocation();
  const openDemo = (product = '') => setDemo(typeof product === 'string' ? product : '');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // Offer the demo form once per visit, after the visitor has had time to read.
  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem('demo_prompted') === '1';
    } catch {
      /* ignore */
    }
    if (seen) return;
    const t = setTimeout(() => {
      setDemo((d) => (d === null ? '' : d));
      try {
        sessionStorage.setItem('demo_prompted', '1');
      } catch {
        /* ignore */
      }
    }, 20000);
    return () => clearTimeout(t);
  }, []);

  return (
    <DemoContext.Provider value={openDemo}>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header onDemo={openDemo} />
      <main id="main">
        <Outlet />
      </main>
      <Footer onDemo={openDemo} />
      {brand.whatsapp && (
        <a className="wa-float" href={`https://wa.me/${brand.whatsapp}`} target="_blank" rel="noreferrer">
          Chat on WhatsApp
        </a>
      )}
      {demo !== null && <DemoModal product={demo} onClose={() => setDemo(null)} />}
    </DemoContext.Provider>
  );
}
