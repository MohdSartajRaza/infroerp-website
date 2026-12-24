import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { api } from '../api.js';
import { products } from '../data/site.js';

const FIELDS = {
  demo: ['name', 'mobile', 'pincode', 'product'],
  contact: ['name', 'mobile', 'email', 'city', 'message'],
  partner: ['name', 'firm', 'mobile', 'email', 'city', 'message'],
  support: ['name', 'firm', 'mobile', 'email', 'product', 'message'],
};

const LABELS = {
  name: 'Your name',
  firm: 'Firm name',
  mobile: 'Mobile number',
  email: 'Email',
  pincode: 'PIN code',
  city: 'City',
  product: 'Product',
  message: 'Message',
};

const REQUIRED = {
  demo: ['name', 'mobile'],
  contact: ['name', 'mobile', 'message'],
  partner: ['name', 'mobile', 'city'],
  support: ['name', 'mobile', 'message'],
};

const DONE = {
  demo: 'Thank you. Our team will call you shortly to arrange your demo.',
  contact: 'Thank you. We have received your message and will get back to you.',
  partner: 'Thank you. Our partner team will contact you with the next steps.',
  support: 'Your request is logged. Our support team will contact you.',
};

export default function LeadForm({ type = 'demo', product = '', submitLabel, idPrefix = type }) {
  const { pathname } = useLocation();
  const [values, setValues] = useState({ product, website: '' });
  const [errors, setErrors] = useState({});
  const [state, setState] = useState('idle'); // idle | sending | done
  const [failure, setFailure] = useState('');

  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    const found = {};
    for (const k of REQUIRED[type]) if (!values[k]?.trim()) found[k] = `${LABELS[k]} is required.`;
    if (values.mobile && !/^\+?[0-9][0-9\s-]{6,16}$/.test(values.mobile.trim()))
      found.mobile = 'Enter a valid mobile number.';
    setErrors(found);
    setFailure('');
    if (Object.keys(found).length) return;

    setState('sending');
    try {
      await api('/leads', { method: 'POST', body: { ...values, type, sourcePage: pathname } });
      setState('done');
    } catch (err) {
      setErrors(err.errors || {});
      setFailure(err.message);
      setState('idle');
    }
  }

  if (state === 'done') {
    return (
      <div className="form-done" role="status">
        <strong>Request received</strong>
        <p>{DONE[type]}</p>
      </div>
    );
  }

  return (
    <form className="lead-form" onSubmit={submit} noValidate>
      {FIELDS[type].map((k) => {
        const id = `${idPrefix}-${k}`;
        const required = REQUIRED[type].includes(k);
        const common = {
          id,
          value: values[k] || '',
          onChange: set(k),
          'aria-invalid': errors[k] ? 'true' : undefined,
          'aria-describedby': errors[k] ? `${id}-err` : undefined,
        };
        return (
          <div className={`field ${k === 'message' ? 'field-wide' : ''}`} key={k}>
            <label htmlFor={id}>
              {LABELS[k]}
              {!required && <span className="optional"> (optional)</span>}
            </label>
            {k === 'message' ? (
              <textarea rows="4" {...common} />
            ) : k === 'product' ? (
              <select {...common}>
                <option value="">Select a product</option>
                {products.map((p) => (
                  <option key={p.slug} value={p.name}>
                    {p.name}
                  </option>
                ))}
                <option value="Not sure">Not sure yet</option>
              </select>
            ) : (
              <input
                type={k === 'email' ? 'email' : k === 'mobile' ? 'tel' : 'text'}
                inputMode={k === 'mobile' ? 'tel' : k === 'pincode' ? 'numeric' : undefined}
                autoComplete={
                  { name: 'name', firm: 'organization', mobile: 'tel', email: 'email', pincode: 'postal-code', city: 'address-level2' }[k]
                }
                {...common}
              />
            )}
            {errors[k] && (
              <p className="field-error" id={`${id}-err`}>
                {errors[k]}
              </p>
            )}
          </div>
        );
      })}
      {/* Honeypot: hidden from people, filled by bots */}
      <div className="hp" aria-hidden="true">
        <label>
          Website
          <input tabIndex="-1" autoComplete="off" value={values.website} onChange={set('website')} />
        </label>
      </div>
      {failure && (
        <p className="form-failure" role="alert">
          {failure}
        </p>
      )}
      <button className="btn btn-primary field-wide" disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending…' : submitLabel || 'Book free demo'}
      </button>
    </form>
  );
}
