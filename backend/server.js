const express = require('express');
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
require('dotenv').config();

const app = express();

const is_active = inactive ? 0 : 1;

// ✅ Middlewares PRIMERO
app.use(cors());
app.use(express.json()); // ← esto debe ir ANTES de las rutas

// Conexión a MySQL
const db = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'mimercadito_db'
});

// ────────────────
// 🔐 LOGIN
// ────────────────
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    if (!email || !password) {
      return res.status(400).json({ error: 'Correo y contraseña son obligatorios' });
    }

    const [users] = await db.execute(`
      SELECT u.id, u.name, u.email, u.password, r.name AS role
      FROM users u
      INNER JOIN roles r ON u.role_id = r.id
      WHERE u.email = ? AND u.is_active = TRUE
    `, [email]);

    const user = users[0];
    if (!user) {
      return res.status(400).json({ error: 'Credenciales inválidas' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ error: 'Credenciales inválidas' });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'mi_secreto_jwt_12345',
      { expiresIn: '7d' }
    );

    res.json({
      success: true,
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (err) {
    console.error('Error en login:', err);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// ────────────────
// 🛒 PRODUCTOS
// ────────────────

// ✅ GET /api/products
app.get('/api/products', async (req, res) => {
  try {
    const [rows] = await db.execute(`
      SELECT id, name, price, stock, category, is_active 
      FROM products 
      WHERE is_active = TRUE
    `);

    const products = rows.map(row => ({
      ...row,
      inactive: !row.is_active,
      vendor_name: 'Proveedor',
      business_type: 'Verduras',
      markets: ['triangular']
    }));

    res.json(products);
  } catch (err) {
    console.error('❌ Error al obtener productos:', err);
    res.status(500).json({ error: 'Error al cargar productos' });
  }
});

// ✅ POST /api/products
app.post('/api/products', async (req, res) => {
  const { name, price, stock, category, business_type_id } = req.body;
  const vendor_id = 1; // ← ID fijo por ahora (usa req.user.id cuando tengas auth)

  if (!name || price == null || stock == null || !category || !business_type_id) {
    return res.status(400).json({ error: 'Faltan campos obligatorios' });
  }

  try {
    const [result] = await db.execute(`
      INSERT INTO products (vendor_id, name, price, stock, category, business_type_id)
      VALUES (?, ?, ?, ?, ?, ?)
    `, [vendor_id, name, price, stock, category, business_type_id]);

    res.status(201).json({
      id: result.insertId,
      name,
      message: 'Producto creado exitosamente'
    });
  } catch (err) {
    console.error('Error al crear producto:', err);
    res.status(500).json({ error: 'Error interno al crear producto' });
  }
});

// ✅ PUT /api/products/:id
app.put('/api/products/:id', async (req, res) => {
  const { id } = req.params;
  const { name, price, stock, category, business_type_id, inactive } = req.body;

  if (!name || price == null || stock == null || !category || !business_type_id) {
    return res.status(400).json({ error: 'Faltan campos obligatorios' });
  }

  try {
    const is_active = inactive ? 0 : 1;

    const [result] = await db.execute(`
      UPDATE products 
      SET name = ?, price = ?, stock = ?, category = ?, business_type_id = ?, is_active = ?
      WHERE id = ?
    `, [name, price, stock, category, business_type_id, is_active, id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }

    res.json({ success: true, message: 'Producto actualizado' });
  } catch (err) {
    console.error('Error al actualizar producto:', err);
    res.status(500).json({ error: 'Error al actualizar producto' });
  }
});

// ────────────────
// ▶️ INICIAR SERVIDOR
// ────────────────
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`✅ Backend corriendo en http://localhost:${PORT}`);
  console.log(`🔒 Conectado a MySQL: ${process.env.DB_NAME || 'mimercadito_db'}`);
});