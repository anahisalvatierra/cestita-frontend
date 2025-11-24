const pool = require('../config/db');

exports.getProducts = async (req, res) => {
  try {
    const [products] = await pool.execute(
      `SELECT id, name, price, stock, category 
       FROM products 
       WHERE vendor_id = ? AND is_active = TRUE`,
      [req.user.id]
    );
    res.json(products);
  } catch (err) {
    console.error('Error al cargar productos:', err);
    res.status(500).json({ error: 'Error al cargar productos' });
  }
};

exports.addProduct = async (req, res) => {
  const { name, price, stock, category, business_type_id } = req.body;

  // Validar business_type_id (1=verduras, 2=lacteos)
  if (![1, 2].includes(business_type_id)) {
    return res.status(400).json({ error: 'Tipo de negocio no válido' });
  }

  try {
    const [result] = await pool.execute(
      `INSERT INTO products (vendor_id, name, price, stock, category, business_type_id)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [req.user.id, name, price, stock, category, business_type_id]
    );
    res.status(201).json({ id: result.insertId, name, price, stock, category });
  } catch (err) {
    console.error('Error al crear producto:', err);
    res.status(500).json({ error: 'Error al crear producto' });
  }
};

exports.updateStock = async (req, res) => {
  const { id } = req.params;
  const { stock } = req.body;

  if (stock < 0) {
    return res.status(400).json({ error: 'El stock no puede ser negativo' });
  }

  try {
    const [result] = await pool.execute(
      'UPDATE products SET stock = ? WHERE id = ? AND vendor_id = ?',
      [stock, id, req.user.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Producto no encontrado o no autorizado' });
    }

    res.json({ message: 'Stock actualizado correctamente' });
  } catch (err) {
    console.error('Error al actualizar stock:', err);
    res.status(500).json({ error: 'Error al actualizar stock' });
  }
};