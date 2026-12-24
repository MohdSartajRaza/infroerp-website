import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import mysql from 'mysql2/promise';
import bcrypt from 'bcryptjs';
import { seedPartners, seedPosts, seedSettings, seedTestimonials, seedVideos } from './seed.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'infroerp',
  waitForConnections: true,
  connectionLimit: 10,
  charset: 'utf8mb4',
});

/** Creates tables, the first admin and starter posts. Safe to run on every start. */
export async function initDb() {
  const schema = await fs.readFile(path.join(__dirname, '../sql/schema.sql'), 'utf8');
  const statements = schema
    .split('\n')
    .filter((line) => !line.trim().startsWith('--'))
    .join('\n')
    .split(';')
    .map((s) => s.trim())
    .filter(Boolean);
  for (const sql of statements) await pool.query(sql);

  const [[{ admins }]] = await pool.query('SELECT COUNT(*) AS admins FROM admins');
  const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (admins === 0) {
    if (ADMIN_EMAIL && ADMIN_PASSWORD) {
      const hash = await bcrypt.hash(ADMIN_PASSWORD, 12);
      await pool.query('INSERT INTO admins (email, password_hash) VALUES (?, ?)', [
        ADMIN_EMAIL.trim().toLowerCase(),
        hash,
      ]);
      console.log(`Admin account created for ${ADMIN_EMAIL}`);
    } else {
      console.warn('No admin account yet. Set ADMIN_EMAIL and ADMIN_PASSWORD in .env and restart.');
    }
  }

  const [[{ posts }]] = await pool.query('SELECT COUNT(*) AS posts FROM posts');
  if (posts === 0) {
    for (const p of seedPosts) {
      await pool.query(
        'INSERT INTO posts (slug, title, excerpt, body, category) VALUES (?, ?, ?, ?, ?)',
        [p.slug, p.title, p.excerpt, p.body, p.category]
      );
    }
  }

  // Sample videos, partners and testimonials go in once only, so deleting them
  // in the admin panel does not bring them back on the next restart.
  const [flag] = await pool.query("SELECT value FROM settings WHERE name = 'samples_seeded'");
  if (!flag.length) {
    for (const [name, value] of Object.entries(seedSettings))
      await pool.query('INSERT IGNORE INTO settings (name, value) VALUES (?, ?)', [name, value]);
    for (const v of seedVideos) await pool.query('INSERT INTO videos SET ?', [v]);
    for (const p of seedPartners) await pool.query('INSERT INTO partners SET ?', [p]);
    const [[{ n }]] = await pool.query('SELECT COUNT(*) AS n FROM testimonials');
    if (n === 0) for (const t of seedTestimonials) await pool.query('INSERT INTO testimonials SET ?', [t]);
    await pool.query("INSERT INTO settings (name, value) VALUES ('samples_seeded', '1')");
  }
}
