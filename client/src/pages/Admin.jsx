import { useCallback, useEffect, useState } from 'react';
import { api, auth } from '../api.js';
import { Logo } from '../components/Layout.jsx';
import { useTitle } from '../components/Blocks.jsx';
import { useSite } from '../site.jsx';

const STATUSES = ['new', 'contacted', 'demo_done', 'converted', 'closed'];
const TYPES = ['demo', 'contact', 'partner', 'support'];
const label = (s) => s.replace('_', ' ').replace(/^./, (c) => c.toUpperCase());
const when = (d) => new Date(d).toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });

function Login({ onDone }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const r = await api('/admin/login', { method: 'POST', body: { email, password } });
      auth.set(r.token);
      onDone();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="admin-login">
      <form className="card form-card" onSubmit={submit}>
        <Logo />
        <h1 className="h3">Admin login</h1>
        <div className="field">
          <label htmlFor="adm-email">Email</label>
          <input id="adm-email" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="field">
          <label htmlFor="adm-pass">Password</label>
          <input id="adm-pass" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        {error && <p className="form-failure" role="alert">{error}</p>}
        <button className="btn btn-primary" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
      </form>
    </div>
  );
}

function Leads({ call }) {
  const [filter, setFilter] = useState({ type: '', status: '', q: '', page: 1 });
  const [data, setData] = useState(null);
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  const load = useCallback(() => {
    const qs = new URLSearchParams(Object.entries(filter).filter(([, v]) => v)).toString();
    call(`/admin/leads?${qs}`).then(setData).catch((e) => setError(e.message));
    call('/admin/stats').then(setStats).catch(() => {});
  }, [filter, call]);
  useEffect(load, [load]);

  const patch = (id, body) => call(`/admin/leads/${id}`, { method: 'PATCH', body }).then(load).catch((e) => setError(e.message));
  const remove = (id) => window.confirm('Delete this lead permanently?') && call(`/admin/leads/${id}`, { method: 'DELETE' }).then(load).catch((e) => setError(e.message));

  async function exportCsv() {
    try {
      const qs = new URLSearchParams(Object.entries({ ...filter, page: '' }).filter(([, v]) => v)).toString();
      const res = await call(`/admin/leads.csv?${qs}`, { raw: true });
      const url = URL.createObjectURL(await res.blob());
      const a = Object.assign(document.createElement('a'), { href: url, download: 'leads.csv' });
      a.click();
      URL.revokeObjectURL(url);
    } catch (e) {
      setError(e.message);
    }
  }

  const set = (k) => (e) => setFilter((f) => ({ ...f, [k]: e.target.value, page: 1 }));
  const count = (t) => stats?.byType.find((x) => x.type === t);

  return (
    <>
      {stats && (
        <div className="stat-row">
          <div className="stat"><small>Today</small><b>{stats.today}</b></div>
          {TYPES.map((t) => (
            <div className="stat" key={t}>
              <small>{label(t)}</small>
              <b>{count(t)?.total || 0}</b>
              <span>{Number(count(t)?.fresh || 0)} new</span>
            </div>
          ))}
          <div className="stat"><small>Subscribers</small><b>{stats.subscribers}</b></div>
        </div>
      )}
      <div className="admin-filters">
        <select aria-label="Form type" value={filter.type} onChange={set('type')}>
          <option value="">All forms</option>
          {TYPES.map((t) => <option key={t} value={t}>{label(t)}</option>)}
        </select>
        <select aria-label="Status" value={filter.status} onChange={set('status')}>
          <option value="">All statuses</option>
          {STATUSES.map((s) => <option key={s} value={s}>{label(s)}</option>)}
        </select>
        <input aria-label="Search" placeholder="Search name, firm, mobile, city" value={filter.q} onChange={set('q')} />
        <button className="btn btn-outline" onClick={exportCsv}>Export CSV</button>
      </div>
      {error && <p className="form-failure" role="alert">{error}</p>}
      {!data ? (
        <p className="muted">Loading…</p>
      ) : data.rows.length === 0 ? (
        <p className="muted">No leads match these filters yet.</p>
      ) : (
        <>
          <div className="table-wrap">
            <table className="admin-table">
              <thead>
                <tr><th>Received</th><th>Form</th><th>Contact</th><th>Details</th><th>Status</th><th>Notes</th><th></th></tr>
              </thead>
              <tbody>
                {data.rows.map((r) => (
                  <tr key={r.id}>
                    <td>{when(r.created_at)}</td>
                    <td><span className="chip">{label(r.type)}</span></td>
                    <td>
                      <b>{r.name}</b>
                      {r.firm && <div>{r.firm}</div>}
                      <div><a href={`tel:${r.mobile}`}>{r.mobile}</a></div>
                      {r.email && <div><a href={`mailto:${r.email}`}>{r.email}</a></div>}
                    </td>
                    <td>
                      {[r.city, r.pincode].filter(Boolean).join(' · ')}
                      {r.product && <div>{r.product}</div>}
                      {r.message && <div className="msg">{r.message}</div>}
                    </td>
                    <td>
                      <select aria-label="Lead status" value={r.status} onChange={(e) => patch(r.id, { status: e.target.value })}>
                        {STATUSES.map((s) => <option key={s} value={s}>{label(s)}</option>)}
                      </select>
                    </td>
                    <td>
                      <textarea
                        aria-label="Notes"
                        rows="2"
                        defaultValue={r.notes || ''}
                        onBlur={(e) => e.target.value !== (r.notes || '') && patch(r.id, { notes: e.target.value })}
                      />
                    </td>
                    <td><button className="linklike danger" onClick={() => remove(r.id)}>Delete</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="pager">
            <button className="btn btn-outline" disabled={data.page <= 1} onClick={() => setFilter((f) => ({ ...f, page: f.page - 1 }))}>Previous</button>
            <span>Page {data.page} of {data.pages} · {data.total} leads</span>
            <button className="btn btn-outline" disabled={data.page >= data.pages} onClick={() => setFilter((f) => ({ ...f, page: f.page + 1 }))}>Next</button>
          </div>
        </>
      )}
    </>
  );
}

const EMPTY_POST = { title: '', category: '', excerpt: '', body: '' };

function Posts({ call }) {
  const [rows, setRows] = useState(null);
  const [form, setForm] = useState(EMPTY_POST);
  const [error, setError] = useState('');
  const load = useCallback(() => call('/admin/posts').then(setRows).catch((e) => setError(e.message)), [call]);
  useEffect(() => { load(); }, [load]);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function save(e) {
    e.preventDefault();
    setError('');
    try {
      await call(form.id ? `/admin/posts/${form.id}` : '/admin/posts', { method: form.id ? 'PUT' : 'POST', body: form });
      setForm(EMPTY_POST);
      load();
    } catch (err) {
      setError(err.message);
    }
  }
  const remove = (id) => window.confirm('Delete this article?') && call(`/admin/posts/${id}`, { method: 'DELETE' }).then(load);

  return (
    <div className="admin-split">
      <form className="card form-card" onSubmit={save}>
        <h2 className="h3">{form.id ? 'Edit article' : 'New article'}</h2>
        <div className="field"><label htmlFor="p-title">Title</label><input id="p-title" value={form.title} onChange={set('title')} /></div>
        <div className="field"><label htmlFor="p-cat">Category</label><input id="p-cat" value={form.category} onChange={set('category')} placeholder="GST, Pharmacy, Inventory…" /></div>
        <div className="field"><label htmlFor="p-ex">Short summary</label><textarea id="p-ex" rows="2" value={form.excerpt} onChange={set('excerpt')} /></div>
        <div className="field">
          <label htmlFor="p-body">Content</label>
          <textarea id="p-body" rows="12" value={form.body} onChange={set('body')} />
          <p className="hint">Leave a blank line between paragraphs. Start a line with ## for a sub-heading.</p>
        </div>
        {error && <p className="form-failure" role="alert">{error}</p>}
        <div className="row">
          <button className="btn btn-primary">{form.id ? 'Save changes' : 'Publish article'}</button>
          {form.id && <button type="button" className="btn btn-outline" onClick={() => setForm(EMPTY_POST)}>Cancel</button>}
        </div>
      </form>
      <div>
        {!rows ? <p className="muted">Loading…</p> : rows.length === 0 ? <p className="muted">No articles yet. Write your first one.</p> : (
          <ul className="admin-list">
            {rows.map((p) => (
              <li key={p.id}>
                <div><b>{p.title}</b><small>{p.category} · {when(p.created_at)}</small></div>
                <span>
                  <button className="linklike" onClick={() => setForm({ id: p.id, title: p.title, category: p.category, excerpt: p.excerpt, body: p.body })}>Edit</button>
                  <button className="linklike danger" onClick={() => remove(p.id)}>Delete</button>
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

/** File picker that turns a small image into text the database can store. */
function ImageField({ id, value, onChange, onError }) {
  function pick(e) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (file.size > 500 * 1024) return onError('Please choose an image under 500 KB.');
    const reader = new FileReader();
    reader.onload = () => onChange(reader.result);
    reader.readAsDataURL(file);
  }
  return (
    <div className="image-field">
      {value && <img className="thumb" src={value} alt="Current" />}
      <input id={id} type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" onChange={pick} />
      {value && <button type="button" className="linklike danger" onClick={() => onChange('')}>Remove</button>}
    </div>
  );
}

function Field({ f, idPrefix, value, onChange, onError }) {
  const id = `${idPrefix}-${f.key}`;
  return (
    <div className="field">
      <label htmlFor={id}>{f.label}</label>
      {f.type === 'textarea' ? (
        <textarea id={id} rows="4" value={value} onChange={(e) => onChange(e.target.value)} />
      ) : f.type === 'select' ? (
        <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
          {f.options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
      ) : f.type === 'image' ? (
        <ImageField id={id} value={value} onChange={onChange} onError={onError} />
      ) : (
        <input id={id} type={f.type === 'number' ? 'number' : 'text'} placeholder={f.placeholder} value={value} onChange={(e) => onChange(e.target.value)} />
      )}
      {f.hint && <p className="hint">{f.hint}</p>}
    </div>
  );
}

/** Add / edit / delete screen shared by testimonials, videos and partners. */
function Crud({ call, path, noun, hint, fields, summary }) {
  const { reload } = useSite();
  const empty = Object.fromEntries(fields.map((f) => [f.key, f.initial ?? '']));
  const [rows, setRows] = useState(null);
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');
  const load = useCallback(() => call(path).then(setRows).catch((e) => setError(e.message)), [call, path]);
  useEffect(() => { load(); }, [load]);
  const done = () => { load(); reload(); };

  async function save(e) {
    e.preventDefault();
    setError('');
    try {
      await call(form.id ? `${path}/${form.id}` : path, { method: form.id ? 'PUT' : 'POST', body: form });
      setForm(empty);
      done();
    } catch (err) {
      setError(err.message);
    }
  }
  const edit = (row) => setForm({ id: row.id, ...Object.fromEntries(fields.map((f) => [f.key, row[f.key] ?? ''])) });
  const remove = (id) => window.confirm(`Delete this ${noun}?`) && call(`${path}/${id}`, { method: 'DELETE' }).then(done).catch((e) => setError(e.message));

  return (
    <div className="admin-split">
      <form className="card form-card" onSubmit={save}>
        <h2 className="h3">{form.id ? `Edit ${noun}` : `Add ${noun}`}</h2>
        {hint && <p className="hint">{hint}</p>}
        {fields.map((f) => (
          <Field key={f.key} f={f} idPrefix={noun} value={form[f.key]} onChange={(v) => setForm((x) => ({ ...x, [f.key]: v }))} onError={setError} />
        ))}
        {error && <p className="form-failure" role="alert">{error}</p>}
        <div className="row">
          <button className="btn btn-primary">{form.id ? 'Save changes' : `Add ${noun}`}</button>
          {form.id && <button type="button" className="btn btn-outline" onClick={() => setForm(empty)}>Cancel</button>}
        </div>
      </form>
      <div>
        {!rows ? <p className="muted">Loading…</p> : rows.length === 0 ? <p className="muted">Nothing here yet. This section stays hidden on the website until you add one.</p> : (
          <ul className="admin-list">
            {rows.map((row) => (
              <li key={row.id}>
                <div>{summary(row)}</div>
                <span>
                  <button className="linklike" onClick={() => edit(row)}>Edit</button>
                  <button className="linklike danger" onClick={() => remove(row.id)}>Delete</button>
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

const SECTIONS = [['intro', 'Main video (top of home page)'], ['latest', 'Product videos'], ['customer', 'Customer videos']];
const ORDER = { key: 'sort_order', label: 'Display order', type: 'number', initial: 0, hint: 'Lower numbers show first.' };

const Testimonials = ({ call }) => (
  <Crud
    call={call}
    path="/admin/testimonials"
    noun="testimonial"
    hint="Only publish words a real customer has given you permission to use."
    fields={[
      { key: 'name', label: 'Customer name' },
      { key: 'firm', label: 'Firm' },
      { key: 'city', label: 'City' },
      { key: 'quote', label: 'What they said', type: 'textarea' },
    ]}
    summary={(t) => <><b>{t.name}</b><small>{[t.firm, t.city].filter(Boolean).join(', ')}</small><p>{t.quote}</p></>}
  />
);

const Videos = ({ call }) => (
  <Crud
    call={call}
    path="/admin/videos"
    noun="video"
    hint="Upload the video to your YouTube channel, then paste its link here. A video without a link shows as “Video coming soon”."
    fields={[
      { key: 'title', label: 'Title' },
      { key: 'url', label: 'YouTube link', placeholder: 'https://www.youtube.com/watch?v=...' },
      { key: 'section', label: 'Where it appears', type: 'select', options: SECTIONS, initial: 'latest' },
      ORDER,
    ]}
    summary={(v) => <><b>{v.title}</b><small>{SECTIONS.find(([k]) => k === v.section)?.[1]}</small><small>{v.url || 'No link yet'}</small></>}
  />
);

const Partners = ({ call }) => (
  <Crud
    call={call}
    path="/admin/partners"
    noun="partner"
    hint="Only list brands you really work with, and use their logo with permission."
    fields={[
      { key: 'name', label: 'Partner name' },
      { key: 'logo', label: 'Logo image', type: 'image', hint: 'PNG, JPG, WebP or SVG under 500 KB. Without a logo, the name is shown.' },
      { key: 'url', label: 'Website', placeholder: 'https://' },
      ORDER,
    ]}
    summary={(p) => <>{p.logo && <img className="thumb" src={p.logo} alt="" />}<b>{p.name}</b><small>{p.url}</small></>}
  />
);

const SETTINGS = [
  { key: 'logo', label: 'Logo', type: 'image', hint: 'Leave empty to use the built-in InfroERP logo.' },
  { key: 'phone', label: 'Phone number' },
  { key: 'whatsapp', label: 'WhatsApp number', placeholder: '917310880215', hint: 'Digits only with country code. Leave empty to hide the WhatsApp button.' },
  { key: 'email', label: 'Sales email' },
  { key: 'support_email', label: 'Support email' },
  { key: 'hours', label: 'Working hours' },
  { key: 'address', label: 'Address', type: 'textarea' },
];

function Settings({ call }) {
  const { reload } = useSite();
  const [form, setForm] = useState(null);
  const [msg, setMsg] = useState(null);
  useEffect(() => {
    call('/admin/settings').then((s) => setForm(Object.fromEntries(SETTINGS.map((f) => [f.key, s[f.key] || ''])))).catch((e) => setMsg({ bad: true, text: e.message }));
  }, [call]);
  async function save(e) {
    e.preventDefault();
    setMsg(null);
    try {
      await call('/admin/settings', { method: 'PUT', body: form });
      reload();
      setMsg({ text: 'Saved. The website now shows these details.' });
    } catch (err) {
      setMsg({ bad: true, text: err.message });
    }
  }
  if (!form) return msg ? <p className="form-failure">{msg.text}</p> : <p className="muted">Loading…</p>;
  return (
    <form className="card form-card settings-form" onSubmit={save}>
      {SETTINGS.map((f) => (
        <Field key={f.key} f={f} idPrefix="set" value={form[f.key]} onChange={(v) => setForm((x) => ({ ...x, [f.key]: v }))} onError={(text) => setMsg({ bad: true, text })} />
      ))}
      {msg && <p className={msg.bad ? 'form-failure' : 'form-ok'} role="status">{msg.text}</p>}
      <button className="btn btn-primary">Save settings</button>
    </form>
  );
}

function Subscribers({ call }) {
  const [rows, setRows] = useState(null);
  useEffect(() => { call('/admin/subscribers').then(setRows).catch(() => setRows([])); }, [call]);
  if (!rows) return <p className="muted">Loading…</p>;
  if (!rows.length) return <p className="muted">No newsletter subscribers yet.</p>;
  return (
    <ul className="admin-list">
      {rows.map((s) => <li key={s.id}><div><b>{s.email}</b><small>{when(s.created_at)}</small></div></li>)}
    </ul>
  );
}

export default function Admin() {
  useTitle('Admin');
  const [signedIn, setSignedIn] = useState(Boolean(auth.get()));
  const [tab, setTab] = useState('Leads');

  // All admin calls go through here so an expired login returns to the sign-in screen.
  const call = useCallback(async (path, opts = {}) => {
    try {
      return await api(path, { ...opts, admin: true });
    } catch (e) {
      if (e.status === 401) {
        auth.set(null);
        setSignedIn(false);
      }
      throw e;
    }
  }, []);

  if (!signedIn) return <Login onDone={() => setSignedIn(true)} />;
  const tabs = { Leads, Blog: Posts, Videos, Testimonials, Partners, Subscribers, Settings };
  const Tab = tabs[tab];
  return (
    <div className="admin">
      <header className="admin-header">
        <Logo />
        <nav aria-label="Admin sections">
          {Object.keys(tabs).map((t) => (
            <button key={t} className={tab === t ? 'is-active' : ''} onClick={() => setTab(t)}>{t}</button>
          ))}
        </nav>
        <button className="btn btn-outline" onClick={() => { auth.set(null); setSignedIn(false); }}>Sign out</button>
      </header>
      <main className="admin-main">
        <h1 className="h3">{tab}</h1>
        <Tab call={call} />
      </main>
    </div>
  );
}
