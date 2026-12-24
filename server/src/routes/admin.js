import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { pool } from '../db.js';
import { clean, slugify, wrap } from '../util.js';

const router = Router();
const secret = () => process.env.JWT_SECRET;

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many login attempts. Try again later.' },
});

router.post(
  '/login',
  loginLimiter,
  wrap(async (req, res) => {
    const email = clean(req.body?.email, 160)?.toLowerCase();
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    const [rows] = await pool.query('SELECT * FROM admins WHERE email = ?', [email]);
    const ok = rows.length && (await bcrypt.compare(password, rows[0].password_hash));
    if (!ok) return res.status(401).json({ error: 'Wrong email or password.' });
    const token = jwt.sign({ sub: rows[0].id, email: rows[0].email }, secret(), { expiresIn: '12h' });
    res.json({ token, email: rows[0].email });
  })
);

// Everything below needs a valid login token.
router.use((req, res, next) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  try {
    req.admin = jwt.verify(token, secret());
    next();
  } catch {
    res.status(401).json({ error: 'Please log in again.' });
  }
});

const STATUSES = ['new', 'contacted', 'demo_done', 'converted', 'closed'];
const TYPES = ['demo', 'contact', 'partner', 'support'];

function leadFilter(q) {
  const where = [];
  const params = [];
  if (TYPES.includes(q.type)) (where.push('type = ?'), params.push(q.type));
  if (STATUSES.includes(q.status)) (where.push('status = ?'), params.push(q.status));
  const search = clean(q.q, 80);
  if (search) {
    where.push('(name LIKE ? OR firm LIKE ? OR mobile LIKE ? OR email LIKE ? OR city LIKE ?)');
    params.push(...Array(5).fill(`%${search}%`));
  }
  return { sql: where.length ? `WHERE ${where.join(' AND ')}` : '', params };
}

router.get(
  '/stats',
  wrap(async (_req, res) => {
    const [byType] = await pool.query('SELECT type, COUNT(*) AS total, SUM(status = "new") AS fresh FROM leads GROUP BY type');
    const [[{ subscribers }]] = await pool.query('SELECT COUNT(*) AS subscribers FROM subscribers');
    const [[{ today }]] = await pool.query('SELECT COUNT(*) AS today FROM leads WHERE DATE(created_at) = CURDATE()');
    res.json({ byType, subscribers, today });
  })
);

router.get(
  '/leads',
  wrap(async (req, res) => {
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const size = 25;
    const f = leadFilter(req.query);
    const [[{ total }]] = await pool.query(`SELECT COUNT(*) AS total FROM leads ${f.sql}`, f.params);
    const [rows] = await pool.query(
      `SELECT * FROM leads ${f.sql} ORDER BY created_at DESC, id DESC LIMIT ? OFFSET ?`,
      [...f.params, size, (page - 1) * size]
    );
    res.json({ rows, total, page, pages: Math.max(Math.ceil(total / size), 1) });
  })
);

router.get(
  '/leads.csv',
  wrap(async (req, res) => {
    const f = leadFilter(req.query);
    const [rows] = await pool.query(`SELECT * FROM leads ${f.sql} ORDER BY created_at DESC, id DESC`, f.params);
    const cols = ['id', 'created_at', 'type', 'status', 'name', 'firm', 'mobile', 'email', 'pincode', 'city', 'product', 'message', 'notes', 'source_page'];
    const cell = (v) => {
      if (v == null) return '';
      let s = v instanceof Date ? v.toISOString() : String(v);
      // Neutralise spreadsheet formulas in visitor-supplied text.
      if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
      return `"${s.replace(/"/g, '""')}"`;
    };
    const csv = [cols.join(','), ...rows.map((r) => cols.map((c) => cell(r[c])).join(','))].join('\r\n');
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="leads.csv"');
    res.send('\uFEFF' + csv);
  })
);

router.patch(
  '/leads/:id',
  wrap(async (req, res) => {
    const set = {};
    if (STATUSES.includes(req.body?.status)) set.status = req.body.status;
    if (typeof req.body?.notes === 'string') set.notes = req.body.notes.slice(0, 2000);
    if (!Object.keys(set).length) return res.status(400).json({ error: 'Nothing to update.' });
    await pool.query('UPDATE leads SET ? WHERE id = ?', [set, req.params.id]);
    res.json({ ok: true });
  })
);

router.delete(
  '/leads/:id',
  wrap(async (req, res) => {
    await pool.query('DELETE FROM leads WHERE id = ?', [req.params.id]);
    res.json({ ok: true });
  })
);

router.get(
  '/subscribers',
  wrap(async (_req, res) => {
    const [rows] = await pool.query('SELECT * FROM subscribers ORDER BY id DESC');
    res.json(rows);
  })
);

// ---- Blog posts ----
router.get(
  '/posts',
  wrap(async (_req, res) => {
    const [rows] = await pool.query('SELECT * FROM posts ORDER BY created_at DESC, id DESC');
    res.json(rows);
  })
);

function postFromBody(b = {}) {
  const post = {
    title: clean(b.title, 200),
    excerpt: clean(b.excerpt, 400),
    body: clean(b.body, 100000),
    category: clean(b.category, 60) || 'General',
    published: b.published === false ? 0 : 1,
  };
  if (!post.title || !post.excerpt || !post.body) return null;
  return post;
}

router.post(
  '/posts',
  wrap(async (req, res) => {
    const post = postFromBody(req.body);
    if (!post) return res.status(400).json({ error: 'Title, summary and content are required.' });
    let slug = slugify(post.title) || `post-${Date.now()}`;
    const [dup] = await pool.query('SELECT id FROM posts WHERE slug = ?', [slug]);
    if (dup.length) slug = `${slug}-${Date.now().toString(36)}`;
    const [r] = await pool.query('INSERT INTO posts SET ?', [{ ...post, slug }]);
    res.status(201).json({ ok: true, id: r.insertId, slug });
  })
);

router.put(
  '/posts/:id',
  wrap(async (req, res) => {
    const post = postFromBody(req.body);
    if (!post) return res.status(400).json({ error: 'Title, summary and content are required.' });
    await pool.query('UPDATE posts SET ? WHERE id = ?', [post, req.params.id]);
    res.json({ ok: true });
  })
);

router.delete(
  '/posts/:id',
  wrap(async (req, res) => {
    await pool.query('DELETE FROM posts WHERE id = ?', [req.params.id]);
    res.json({ ok: true });
  })
);

// ---- Testimonials, videos, partners: same add / edit / delete routes ----
const isImage = (v) => typeof v === 'string' && /^data:image\/(png|jpeg|webp|svg\+xml);base64,/.test(v) && v.length < 700000;
const isLink = (v) => /^https?:\/\/\S+$/i.test(v || '');
const isYouTube = (v) => /^https:\/\/(www\.)?(youtube\.com|youtu\.be)\//i.test(v || '');
const order = (v) => Math.min(Math.max(parseInt(v, 10) || 0, 0), 9999);

const collections = {
  testimonials: {
    orderBy: 'id DESC',
    shape(b) {
      const row = { name: clean(b.name, 120), firm: clean(b.firm, 160), city: clean(b.city, 80), quote: clean(b.quote, 1000) };
      return row.name && row.quote ? row : 'Name and quote are required.';
    },
  },
  videos: {
    orderBy: 'section, sort_order, id',
    shape(b) {
      const row = {
        title: clean(b.title, 200),
        url: clean(b.url, 300),
        section: ['intro', 'latest', 'customer'].includes(b.section) ? b.section : 'latest',
        sort_order: order(b.sort_order),
      };
      if (!row.title) return 'Title is required.';
      if (row.url && !isYouTube(row.url)) return 'Please paste a YouTube link (https://www.youtube.com/... or https://youtu.be/...).';
      return row;
    },
  },
  partners: {
    orderBy: 'sort_order, id',
    shape(b) {
      const row = { name: clean(b.name, 120), url: clean(b.url, 300), logo: b.logo || null, sort_order: order(b.sort_order) };
      if (!row.name) return 'Name is required.';
      if (row.url && !isLink(row.url)) return 'Website must start with http:// or https://';
      if (row.logo && !isImage(row.logo)) return 'Logo must be a PNG, JPG, WebP or SVG image under 500 KB.';
      return row;
    },
  },
};

for (const [table, { orderBy, shape }] of Object.entries(collections)) {
  router.get(`/${table}`, wrap(async (_req, res) => {
    const [rows] = await pool.query(`SELECT * FROM ${table} ORDER BY ${orderBy}`);
    res.json(rows);
  }));
  router.post(`/${table}`, wrap(async (req, res) => {
    const row = shape(req.body || {});
    if (typeof row === 'string') return res.status(400).json({ error: row });
    const [r] = await pool.query(`INSERT INTO ${table} SET ?`, [row]);
    res.status(201).json({ ok: true, id: r.insertId });
  }));
  router.put(`/${table}/:id`, wrap(async (req, res) => {
    const row = shape(req.body || {});
    if (typeof row === 'string') return res.status(400).json({ error: row });
    await pool.query(`UPDATE ${table} SET ? WHERE id = ?`, [row, req.params.id]);
    res.json({ ok: true });
  }));
  router.delete(`/${table}/:id`, wrap(async (req, res) => {
    await pool.query(`DELETE FROM ${table} WHERE id = ?`, [req.params.id]);
    res.json({ ok: true });
  }));
}

// ---- Site settings: contact details and logo ----
const SETTING_KEYS = ['phone', 'email', 'support_email', 'whatsapp', 'hours', 'address', 'logo'];

router.get('/settings', wrap(async (_req, res) => {
  const [rows] = await pool.query('SELECT name, value FROM settings WHERE name IN (?)', [SETTING_KEYS]);
  res.json(Object.fromEntries(rows.map((r) => [r.name, r.value])));
}));

router.put('/settings', wrap(async (req, res) => {
  const b = req.body || {};
  if (b.logo && !isImage(b.logo)) return res.status(400).json({ error: 'Logo must be a PNG, JPG, WebP or SVG image under 500 KB.' });
  if (b.whatsapp && !/^[0-9]{8,15}$/.test(b.whatsapp)) return res.status(400).json({ error: 'WhatsApp number: digits only with country code, e.g. 917310880215.' });
  for (const key of SETTING_KEYS) {
    if (!(key in b)) continue;
    const value = key === 'logo' ? b.logo || '' : clean(b[key], 300) || '';
    await pool.query('INSERT INTO settings (name, value) VALUES (?, ?) ON DUPLICATE KEY UPDATE value = VALUES(value)', [key, value]);
  }
  res.json({ ok: true });
}));

export default router;
