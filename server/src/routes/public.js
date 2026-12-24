import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { pool } from '../db.js';
import { clean, isEmail, isMobile, wrap } from '../util.js';

const router = Router();

// Stops form spam: 10 submissions per 15 minutes from one address.
const formLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests. Please try again in a few minutes.' },
});

const LEAD_TYPES = ['demo', 'contact', 'partner', 'support'];

router.get('/health', (_req, res) => res.json({ ok: true }));

router.post(
  '/leads',
  formLimiter,
  wrap(async (req, res) => {
    const b = req.body || {};
    // Hidden field real visitors never fill; bots do.
    if (b.website) return res.status(201).json({ ok: true });

    const lead = {
      type: LEAD_TYPES.includes(b.type) ? b.type : null,
      name: clean(b.name, 120),
      firm: clean(b.firm, 160),
      mobile: clean(b.mobile, 20),
      email: clean(b.email, 160),
      pincode: clean(b.pincode, 12),
      city: clean(b.city, 80),
      product: clean(b.product, 80),
      message: clean(b.message, 2000),
      source_page: clean(b.sourcePage, 200),
    };

    const errors = {};
    if (!lead.type) errors.type = 'Unknown form type.';
    if (!lead.name || lead.name.length < 2) errors.name = 'Please enter your name.';
    if (!isMobile(lead.mobile)) errors.mobile = 'Please enter a valid mobile number.';
    if (lead.email && !isEmail(lead.email)) errors.email = 'Please enter a valid email address.';
    if (lead.pincode && !/^[0-9A-Za-z\s-]{3,10}$/.test(lead.pincode))
      errors.pincode = 'Please enter a valid PIN code.';
    if ((lead.type === 'contact' || lead.type === 'support') && !lead.message)
      errors.message = 'Please tell us how we can help.';
    if (Object.keys(errors).length) return res.status(400).json({ error: 'Please check the form.', errors });

    const [result] = await pool.query('INSERT INTO leads SET ?', [lead]);
    res.status(201).json({ ok: true, id: result.insertId });
  })
);

router.post(
  '/newsletter',
  formLimiter,
  wrap(async (req, res) => {
    const email = clean(req.body?.email, 160)?.toLowerCase();
    if (!isEmail(email)) return res.status(400).json({ error: 'Please enter a valid email address.' });
    await pool.query('INSERT IGNORE INTO subscribers (email) VALUES (?)', [email]);
    res.status(201).json({ ok: true });
  })
);

router.get(
  '/posts',
  wrap(async (req, res) => {
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 50, 1), 100);
    const [rows] = await pool.query(
      'SELECT id, slug, title, excerpt, category, created_at FROM posts WHERE published = 1 ORDER BY created_at DESC, id DESC LIMIT ?',
      [limit]
    );
    res.json(rows);
  })
);

router.get(
  '/posts/:slug',
  wrap(async (req, res) => {
    const [rows] = await pool.query('SELECT * FROM posts WHERE slug = ? AND published = 1', [req.params.slug]);
    if (!rows.length) return res.status(404).json({ error: 'Post not found.' });
    res.json(rows[0]);
  })
);

router.get(
  '/testimonials',
  wrap(async (_req, res) => {
    const [rows] = await pool.query('SELECT id, name, firm, city, quote FROM testimonials ORDER BY id DESC LIMIT 12');
    res.json(rows);
  })
);

// Everything the public pages need that is managed in the admin panel.
router.get(
  '/site',
  wrap(async (_req, res) => {
    const [rows] = await pool.query("SELECT name, value FROM settings WHERE name <> 'samples_seeded'");
    const [videos] = await pool.query('SELECT id, title, url, section FROM videos ORDER BY sort_order, id');
    const [partners] = await pool.query('SELECT id, name, logo, url FROM partners ORDER BY sort_order, id');
    const [testimonials] = await pool.query('SELECT id, name, firm, city, quote FROM testimonials ORDER BY id DESC LIMIT 12');
    res.json({ settings: Object.fromEntries(rows.map((r) => [r.name, r.value])), videos, partners, testimonials });
  })
);

export default router;
