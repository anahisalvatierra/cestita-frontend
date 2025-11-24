// backend/crear-usuario.js
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');

(async () => {
  try {
    // Conéctate a MySQL (ajusta password si usas uno)
    const db = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: '', // ← ¡cambia esto si tu MySQL tiene contraseña!
      database: 'mimercadito_db'
    });

    // Datos del nuevo usuario
    const name = 'Admin Prueba';
    const email = 'admin@cestita.com';
    const plainPassword = '123456';
    const roleId = 1; // 1 = admin, 2 = buyer, 3 = vendor

    // Verificar si ya existe
    const [existing] = await db.execute('SELECT id FROM users WHERE email = ?', [email]);
    if (existing.length > 0) {
      console.log('⚠️ El usuario ya existe. Usa otro email o elimínalo primero.');
      await db.end();
      return;
    }

    // Hashear la contraseña
    const hashedPassword = await bcrypt.hash(plainPassword, 10);

    // Insertar en la base de datos
    await db.execute(
      'INSERT INTO users (name, email, password, role_id, is_active) VALUES (?, ?, ?, ?, TRUE)',
      [name, email, hashedPassword, roleId]
    );

    console.log('✅ ¡Usuario creado con éxito!');
    console.log('📧 Email: admin@cestita.com');
    console.log('🔑 Contraseña: 123456');
    console.log('📌 Ahora puedes usarlo para hacer login.');

    await db.end();
  } catch (err) {
    console.error('❌ Error al crear usuario:', err.message);
    if (err.code === 'ER_ACCESS_DENIED_ERROR') {
      console.error('💡 ¿Tu MySQL tiene contraseña? Edita la línea "password: \'\'" en este script.');
    }
    if (err.code === 'ER_BAD_DB_ERROR') {
      console.error('💡 La base de datos "mimercadito_db" no existe. Crea primero tu esquema SQL.');
    }
  }
})();