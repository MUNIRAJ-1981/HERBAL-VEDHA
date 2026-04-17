import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import multer from 'multer';
import path from 'path';
import db from './db.ts';

const router = express.Router();
const JWT_SECRET = 'super-secret-herbal-vedha'; 

// Setup Multer for Image Uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage });

// Auth Middleware
const authenticate = (req: any, res: any, next: any) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Unauthorized' });
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

const isAdmin = (req: any, res: any, next: any) => {
  if (req.user?.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
  next();
};

// --- AUTH ROUTES ---
router.post('/register', (req, res) => {
  const { name, email, password } = req.body;
  try {
    const hash = bcrypt.hashSync(password, 10);
    const stmt = db.prepare('INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)');
    const result = stmt.run(name, email, hash, 'customer');
    const token = jwt.sign({ id: result.lastInsertRowid, email, role: 'customer' }, JWT_SECRET);
    res.json({ token, user: { id: result.lastInsertRowid, name, email, role: 'customer' } });
  } catch (err: any) {
    if (err.message.includes('UNIQUE')) {
      res.status(400).json({ error: 'Email already exists' });
    } else {
      res.status(500).json({ error: 'Database error' });
    }
  }
});

router.post('/login', (req, res) => {
  const { email, password } = req.body;
  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email) as any;
  if (!user || !bcrypt.compareSync(password, user.password)) {
    return res.status(400).json({ error: 'Invalid credentials' });
  }
  const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET);
  res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
});

router.get('/me', authenticate, (req: any, res: any) => {
  const user = db.prepare('SELECT id, name, email, role FROM users WHERE id = ?').get(req.user.id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json({ user });
});

// --- PRODUCT ROUTES ---
router.get('/products', (req, res) => {
  const search = req.query.search as string;
  let products;
  if (search) {
    products = db.prepare("SELECT * FROM products WHERE name LIKE ? OR description LIKE ?").all(`%${search}%`, `%${search}%`);
  } else {
    products = db.prepare('SELECT * FROM products').all();
  }
  res.json(products);
});

router.post('/products', authenticate, isAdmin, (req, res) => {
  const { name, description, price, image } = req.body;
  const stmt = db.prepare('INSERT INTO products (name, description, price, image) VALUES (?, ?, ?, ?)');
  const result = stmt.run(name, description, price, image);
  res.json({ id: result.lastInsertRowid, name, description, price, image });
});

router.delete('/products/:id', authenticate, isAdmin, (req, res) => {
  db.prepare('DELETE FROM products WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

// --- ORDER ROUTES ---
router.post('/orders', authenticate, (req: any, res: any) => {
  const { items } = req.body; // [{ productId, quantity, price }]
  if (!items || items.length === 0) return res.status(400).json({ error: 'Cart is empty' });
  
  const totalAmount = items.reduce((acc: number, item: any) => acc + (item.price * item.quantity), 0);
  
  const transaction = db.transaction(() => {
    const orderStmt = db.prepare('INSERT INTO orders (user_id, total_amount) VALUES (?, ?)');
    const orderResult = orderStmt.run(req.user.id, totalAmount);
    const orderId = orderResult.lastInsertRowid;
    
    const itemStmt = db.prepare('INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)');
    for (const item of items) {
      itemStmt.run(orderId, item.productId, item.quantity, item.price);
    }
    return orderId;
  });
  
  const orderId = transaction();
  res.json({ success: true, orderId });
});

router.get('/orders', authenticate, (req: any, res: any) => {
  let orders;
  if (req.user.role === 'admin') {
    orders = db.prepare(`
      SELECT o.*, u.name as customer_name, u.email as customer_email 
      FROM orders o JOIN users u ON o.user_id = u.id 
      ORDER BY o.created_at DESC
    `).all();
  } else {
    orders = db.prepare('SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC').all(req.user.id);
  }
  
  // fetch items for each order
  for (let order of orders as any[]) {
    order.items = db.prepare(`
      SELECT oi.*, p.name as product_name 
      FROM order_items oi JOIN products p ON oi.product_id = p.id 
      WHERE oi.order_id = ?
    `).all(order.id);
  }
  res.json(orders);
});

// --- SALES REPORT ---
router.get('/sales', authenticate, isAdmin, (req, res) => {
  // Monthly sales aggregate
  const sales = db.prepare(`
    SELECT strftime('%Y-%m', created_at) as month, SUM(total_amount) as total
    FROM orders
    GROUP BY month
    ORDER BY month ASC
  `).all();
  res.json(sales);
});

router.post('/upload', upload.single('image'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
  const imageUrl = `/uploads/${req.file.filename}`;
  res.json({ url: imageUrl });
});

export default router;
