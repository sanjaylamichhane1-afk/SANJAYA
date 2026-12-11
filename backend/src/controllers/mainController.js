const pool = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.getMenu = async (req, res, next) => {
  try {
    const r = await pool.query(`SELECT c.name AS category, c.slug, i.id, i.name, i.description, i.price, i.image_url
      FROM menu_items i JOIN menu_categories c ON c.id=i.category_id ORDER BY c.id, i.id`);
    res.json(r.rows);
  } catch (e) { next(e); }
};

exports.createReservation = async (req, res, next) => {
  try {
    const { name, phone, guests, date, time, requests } = req.body;
    const r = await pool.query(
      `INSERT INTO reservations (name,phone,guests,date,time,requests) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
      [name, phone, guests, date, time, requests || null]);
    res.status(201).json(r.rows[0]);
  } catch (e) { next(e); }
};

exports.createContact = async (req, res, next) => {
  try {
    const { name, email, message } = req.body;
    const r = await pool.query(
      `INSERT INTO contact_messages (name,email,message) VALUES ($1,$2,$3) RETURNING *`,
      [name, email, message]);
    res.status(201).json(r.rows[0]);
  } catch (e) { next(e); }
};

exports.adminLogin = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const r = await pool.query('SELECT * FROM users WHERE email=$1', [email]);
    const user = r.rows[0];
    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
    res.json({ token });
  } catch (e) { next(e); }
};

exports.adminReservations = async (req, res, next) => {
  try {
    const r = await pool.query('SELECT * FROM reservations ORDER BY created_at DESC');
    res.json(r.rows);
  } catch (e) { next(e); }
};

exports.updateReservation = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status, name, phone, guests, date, time, requests } = req.body;
    const r = await pool.query(
      `UPDATE reservations SET status=COALESCE($1,status), name=COALESCE($2,name), phone=COALESCE($3,phone),
       guests=COALESCE($4,guests), date=COALESCE($5,date), time=COALESCE($6,time), requests=COALESCE($7,requests)
       WHERE id=$8 RETURNING *`,
      [status, name, phone, guests, date, time, requests, id]);
    res.json(r.rows[0]);
  } catch (e) { next(e); }
};

exports.adminContacts = async (req, res, next) => {
  try {
    const r = await pool.query('SELECT * FROM contact_messages ORDER BY created_at DESC');
    res.json(r.rows);
  } catch (e) { next(e); }
};

exports.adminCategories = async (req, res, next) => {
  try {
    const r = await pool.query('SELECT * FROM menu_categories ORDER BY id');
    res.json(r.rows);
  } catch (e) { next(e); }
};

exports.createMenuItem = async (req, res, next) => {
  try {
    const { category_id, name, description, price, image_url } = req.body;
    const r = await pool.query(
      `INSERT INTO menu_items (category_id,name,description,price,image_url) VALUES ($1,$2,$3,$4,$5) RETURNING *`,
      [category_id, name, description, price, image_url]);
    res.status(201).json(r.rows[0]);
  } catch (e) { next(e); }
};

exports.updateMenuItem = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { category_id, name, description, price, image_url } = req.body;
    const r = await pool.query(
      `UPDATE menu_items SET category_id=COALESCE($1,category_id), name=COALESCE($2,name),
       description=COALESCE($3,description), price=COALESCE($4,price), image_url=COALESCE($5,image_url)
       WHERE id=$6 RETURNING *`,
      [category_id, name, description, price, image_url, id]);
    res.json(r.rows[0]);
  } catch (e) { next(e); }
};

exports.deleteMenuItem = async (req, res, next) => {
  try {
    await pool.query('DELETE FROM menu_items WHERE id=$1', [req.params.id]);
    res.json({ ok: true });
  } catch (e) { next(e); }
};

exports.adminStats = async (req, res, next) => {
  try {
    const [r, p, c, m] = await Promise.all([
      pool.query('SELECT COUNT(*) FROM reservations'),
      pool.query("SELECT COUNT(*) FROM reservations WHERE status='pending'"),
      pool.query("SELECT COUNT(*) FROM reservations WHERE status='confirmed'"),
      pool.query('SELECT COUNT(*) FROM menu_items'),
    ]);
    res.json({
      total: +r.rows[0].count,
      pending: +p.rows[0].count,
      confirmed: +c.rows[0].count,
      cancelled: 0,
      menuItems: +m.rows[0].count
    });
  } catch (e) { next(e); }
};
  const r = await pool.query('SELECT COUNT(*) FROM users');
  if (parseInt(r.rows[0].count) === 0) {
    const hash = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);
    await pool.query('INSERT INTO users (name,email,password_hash) VALUES ($1,$2,$3)',
      ['Admin', process.env.ADMIN_EMAIL, hash]);
    console.log('Seeded admin user');
  }
};
