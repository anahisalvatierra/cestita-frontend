// models/User.js
const db = require('../config/db');
const bcrypt = require('bcryptjs');

class User {
  // Busca usuario por email y trae su rol como texto (JOIN con roles)
  static async findByEmail(email) {
    const [rows] = await db.execute(`
      SELECT u.id, u.name, u.email, u.password, r.name AS role
      FROM users u
      INNER JOIN roles r ON u.role_id = r.id
      WHERE u.email = ? AND u.is_active = TRUE
    `, [email]);

    return rows[0] || null; // Devuelve el primer resultado o null
  }

  // Registrar nuevo usuario (solo para prueba o API)
  static async register(name, email, password, role) {
    // Obtener role_id desde el nombre
    const [roleRows] = await db.execute('SELECT id FROM roles WHERE name = ?', [role]);
    if (roleRows.length === 0) throw new Error('Rol inválido');

    const roleId = roleRows[0].id;
    const hashedPassword = await bcrypt.hash(password, 10);

    const [result] = await db.execute(
      'INSERT INTO users (name, email, password, role_id) VALUES (?, ?, ?, ?)',
      [name, email, hashedPassword, roleId]
    );

    return {
      id: result.insertId,
      name,
      email,
      role
    };
  }
}

module.exports = User;