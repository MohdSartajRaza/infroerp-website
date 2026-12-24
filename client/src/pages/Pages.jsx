import { Link, useParams } from 'react-router-dom';
import { faqs, industries, products } from '../data/site.js';
import { useSite } from '../site.jsx';
import { DemoBand, Faq, PageHero, PostCard, Pricing, SectionHead, useFetch, useTitle } from '../components/Blocks.jsx';
import { useDemo } from '../components/Layout.jsx';
import Icon from '../components/Icon.jsx';
import LeadForm from '../components/LeadForm.jsx';

export function Products() {
  useTitle('Products');
  return (
    <>
      <PageHero eyebrow="Products" title="Software for every counter and godown" text="Four editions on one billing, stock and accounting core." />
      <section className="section">
        <div className="container product-grid">
          {products.map((p) => (
            <Link className="product-card" to={`/products/${p.slug}`} key={p.slug}>
              <span className="icon-badge"><Icon name={p.icon} size={26} /></span>
              <h3>{p.name}</h3>
              <p>{p.short}</p>
              <span className="text-link">Explore <Icon name="arrow" size={16} /></span>
            </Link>
          ))}
        </div>
      </section>
      <DemoBand />
    </>
  );
}

export function Product() {
  const { slug } = useParams();
  const p = products.find((x) => x.slug === slug);
  const openDemo = useDemo();
  useTitle(p?.name || 'Not found');
  if (!p) return <NotFound />;
  return (
    <>
      <PageHero eyebrow={p.name} title={p.headline} text={p.intro}>
        <div className="hero-actions">
          <button className="btn btn-primary btn-lg" onClick={() => openDemo(p.name)}>Book free demo</button>
          <Link className="btn btn-ghost btn-lg" to="/pricing">See pricing <Icon name="arrow" size={18} /></Link>
        </div>
      </PageHero>
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Features" title={`What ${p.name} does`} />
          <div className="feature-grid feature-grid-light">
            {p.features.map(([t, d]) => (
              <div className="feature" key={t}>
                <Icon name="check" size={22} />
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-tint">
        <div className="container split">
          <div>
            <p className="eyebrow">Who uses it</p>
            <h2>Made for</h2>
            <ul className="chips">
              {p.suits.map((s) => <li className="chip" key={s}>{s}</li>)}
            </ul>
          </div>
          <div>
            <Faq items={[...p.faqs, ...faqs.slice(2, 5)]} />
          </div>
        </div>
      </section>
      <DemoBand product={p.name} />
      <section className="section">
        <div className="container">
          <SectionHead title="Other products" />
          <div className="product-grid">
            {products.filter((x) => x.slug !== slug).map((o) => (
              <Link className="product-card" to={`/products/${o.slug}`} key={o.slug}>
                <span className="icon-badge"><Icon name={o.icon} size={26} /></span>
                <h3>{o.name}</h3>
                <p>{o.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function Industry() {
  const { slug } = useParams();
  const ind = industries.find((x) => x.slug === slug);
  useTitle(ind ? `${ind.name} software` : 'Not found');
  if (!ind) return <NotFound />;
  const p = products.find((x) => x.slug === ind.product);
  return (
    <>
      <PageHero eyebrow="Industries" title={`Software for ${ind.name}`} text={ind.text} />
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Recommended edition" title={p.name} text={p.intro} />
          <div className="feature-grid feature-grid-light">
            {p.features.slice(0, 6).map(([t, d]) => (
              <div className="feature" key={t}>
                <Icon name="check" size={22} />
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
          <p className="center">
            <Link className="btn btn-outline" to={`/products/${p.slug}`}>See all features</Link>
          </p>
        </div>
      </section>
      <DemoBand product={p.name} />
    </>
  );
}

export function PricingPage() {
  useTitle('Pricing');
  return (
    <>
      <PageHero eyebrow="Pricing" title="Plans for every size of business" text="Yearly licences with updates and support included. Not sure which plan fits? Book a demo and we will suggest one." />
      <section className="section">
        <div className="container"><Pricing /></div>
      </section>
      <section className="section section-tint">
        <div className="container narrow">
          <SectionHead title="Pricing questions" />
          <Faq
            items={[
              ['Is there a free demo?', 'Yes. The demo is free and there is no obligation to buy.'],
              ['Can I upgrade later?', 'Yes. You can move to a higher plan at any time and pay only the difference for the remaining period.'],
              ['Are updates included?', 'Yes. Software updates, including GST changes, are included while your plan is active.'],
              ['Do you help with setup?', 'Yes. Installation, opening data and staff training are part of onboarding.'],
            ]}
          />
        </div>
      </section>
      <DemoBand />
    </>
  );
}

export function About() {
  const { brand } = useSite();
  useTitle('About us');
  return (
    <>
      <PageHero eyebrow="About us" title={`${brand.company} builds software that small businesses can actually run`} text={`${brand.name} is our business management product for billing, GST, inventory and accounting.`} />
      <section className="section">
        <div className="container split">
          <div>
            <p className="eyebrow">Our story</p>
            <h2>Started at the shop counter</h2>
          </div>
          <div className="prose">
            <p>
              {brand.company} is a software development company. {brand.name} grew out of work with traders,
              medical stores and distributors who needed one dependable system instead of a billing tool, a stock
              register and a separate set of books.
            </p>
            <p>
              We keep three rules: the bill screen must be fast, the numbers must match your returns, and a real
              person must answer when you call for help.
            </p>
          </div>
        </div>
      </section>
      <section className="section section-tint">
        <div className="container">
          <SectionHead eyebrow="What we stand for" title="How we work" />
          <ol className="reasons">
            {[
              ['Simple first', 'If a cashier cannot learn a screen in a day, we redesign the screen.'],
              ['Your data is yours', 'Export everything at any time, in formats your accountant can open.'],
              ['Support you can reach', 'Onboarding, training and help in plain language.'],
            ].map(([t, d], i) => (
              <li key={t}>
                <span className="num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <DemoBand />
    </>
  );
}

function ContactCards() {
  const { brand } = useSite();
  return (
    <ul className="contact-cards">
      <li><Icon name="phone" /> <div><b>Call us</b><a href={`tel:${brand.phone.replace(/\s/g, '')}`}>{brand.phone}</a></div></li>
      <li><Icon name="mail" /> <div><b>Email</b><a href={`mailto:${brand.email}`}>{brand.email}</a></div></li>
      <li><Icon name="pin" /> <div><b>Office</b><span>{brand.address}</span></div></li>
      <li><Icon name="clock" /> <div><b>Hours</b><span>{brand.hours}</span></div></li>
    </ul>
  );
}

export function Contact() {
  useTitle('Contact');
  return (
    <>
      <PageHero eyebrow="Contact" title="Talk to our team" text="Sales questions, a quote, or anything else. We reply on working days." />
      <section className="section">
        <div className="container two-col">
          <ContactCards />
          <div className="card form-card">
            <h2 className="h3">Send us a message</h2>
            <LeadForm type="contact" submitLabel="Send message" />
          </div>
        </div>
      </section>
    </>
  );
}

export function Partner() {
  const { brand } = useSite();
  useTitle('Become a partner');
  return (
    <>
      <PageHero eyebrow="Partner programme" title={`Sell and support ${brand.name} in your city`} text="For software dealers, accountants, tax consultants and IT service providers." />
      <section className="section">
        <div className="container two-col">
          <div>
            <SectionHead title="Why partner with us" />
            <ul className="stack-list">
              {[
                ['Recurring income', 'Earn on every new licence and every yearly renewal from your customers.'],
                ['Leads in your area', 'Demo requests from your PIN codes are passed to you.'],
                ['Training and material', 'Product training, demo data and sales material for your team.'],
                ['Partner support desk', 'A direct line to our team for installation and escalations.'],
              ].map(([t, d]) => (
                <li key={t}><h3>{t}</h3><p>{d}</p></li>
              ))}
            </ul>
          </div>
          <div className="card form-card">
            <h2 className="h3">Apply to become a partner</h2>
            <LeadForm type="partner" submitLabel="Submit application" />
          </div>
        </div>
      </section>
    </>
  );
}

export function Support() {
  const { brand } = useSite();
  useTitle('Support');
  return (
    <>
      <PageHero eyebrow="Support" title="Help when you need it" text="Raise a request and our support team will contact you. Existing customers, please mention your firm name." />
      <section className="section">
        <div className="container two-col">
          <div>
            <SectionHead title="Common questions" />
            <Faq
              items={[
                ['How do I take a backup?', 'Use the backup option in the utilities menu and keep a copy on a pen drive or cloud folder. Scheduled backups can be switched on in settings.'],
                ['How do I add a new user?', 'The owner login can create users and choose which screens each user can open, edit or delete.'],
                ['My printer is not printing the bill properly', 'Check the paper size selected in the invoice format. If it still looks wrong, raise a request with a photo of the print.'],
                ['How do I renew my plan?', 'Raise a request here or call us. Renewal keeps your updates and support active.'],
              ]}
            />
            <p className="note">Email: <a href={`mailto:${brand.supportEmail}`}>{brand.supportEmail}</a> · Phone: {brand.phone}</p>
          </div>
          <div className="card form-card">
            <h2 className="h3">Raise a support request</h2>
            <LeadForm type="support" submitLabel="Submit request" />
          </div>
        </div>
      </section>
    </>
  );
}

export function Blog() {
  useTitle('Blog');
  const { data, loading, error } = useFetch('/posts');
  return (
    <>
      <PageHero eyebrow="Blog" title="Guides on GST, billing and running a business" />
      <section className="section">
        <div className="container">
          {loading && <p className="muted">Loading articles…</p>}
          {error && <p className="form-failure">Articles could not be loaded. Please refresh the page.</p>}
          {data && data.length === 0 && <p className="muted">No articles yet. Please check back soon.</p>}
          {data?.length > 0 && <div className="post-grid">{data.map((p) => <PostCard post={p} key={p.id} />)}</div>}
        </div>
      </section>
    </>
  );
}

/** Renders stored post text: blank line = new paragraph, "## " = sub-heading. */
function PostBody({ text }) {
  return text.split(/\n\s*\n/).map((block, i) => {
    const lines = block.trim().split('\n');
    const out = [];
    if (lines[0].startsWith('## ')) out.push(<h2 key="h">{lines.shift().slice(3)}</h2>);
    if (lines.length) out.push(<p key="p">{lines.join(' ')}</p>);
    return <div key={i}>{out}</div>;
  });
}

export function BlogPost() {
  const { slug } = useParams();
  const { data, loading, error, status } = useFetch(`/posts/${slug}`);
  useTitle(data?.title || 'Blog');
  if (loading) return <section className="section"><div className="container narrow"><p className="muted">Loading…</p></div></section>;
  if (status === 404) return <NotFound />;
  if (error) return <section className="section"><div className="container narrow"><p className="form-failure">This article could not be loaded. Please refresh the page.</p></div></section>;
  return (
    <>
      <PageHero eyebrow={data.category} title={data.title} text={data.excerpt} />
      <section className="section">
        <article className="container narrow prose article">
          <PostBody text={data.body} />
          <p><Link className="text-link" to="/blog">← All articles</Link></p>
        </article>
      </section>
      <DemoBand />
    </>
  );
}

export function Legal({ kind }) {
  const { brand } = useSite();
  const privacy = kind === 'privacy';
  useTitle(privacy ? 'Privacy policy' : 'Terms of use');
  return (
    <>
      <PageHero title={privacy ? 'Privacy policy' : 'Terms of use'} />
      <section className="section">
        <div className="container narrow prose">
          {privacy ? (
            <>
              <h2>What we collect</h2>
              <p>When you fill in a form on this website we collect the details you enter, such as your name, firm name, mobile number, email, PIN code and message.</p>
              <h2>How we use it</h2>
              <p>We use these details to contact you about your enquiry, arrange a demo, provide support, and, if you subscribe, send you our newsletter. We do not sell your details.</p>
              <h2>Your choices</h2>
              <p>You can ask us to correct or delete your details, or to stop contacting you, by writing to {brand.email}.</p>
            </>
          ) : (
            <>
              <h2>Using this website</h2>
              <p>The information on this website describes {brand.name} in general terms. Features can differ between plans and may change as the product is updated.</p>
              <h2>Enquiries</h2>
              <p>Submitting a form is a request for us to contact you. It is not a purchase and creates no obligation on either side.</p>
              <h2>Contact</h2>
              <p>Questions about these terms can be sent to {brand.email}.</p>
            </>
          )}
        </div>
      </section>
    </>
  );
}

export function NotFound() {
  useTitle('Page not found');
  return (
    <PageHero eyebrow="404" title="This page does not exist" text="The link may be old or mistyped.">
      <div className="hero-actions"><Link className="btn btn-primary" to="/">Go to home page</Link></div>
    </PageHero>
  );
}
