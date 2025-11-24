const jwt = require('jsonwebtoken');
const User = require('../models/User');
require('dotenv').config();

const protect = async (req, res, next) => {
  let token = req.headers.authorization?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ error: 'Acceso denegado: token requerido' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findByEmail(decoded.email);
    if (!user) return res.status(401).json({ error: 'Usuario no válido' });

    req.user = { id: user.id, role: user.role };
    next();
  } catch (err) {
    res.status(401).json({ error: 'Token inválido' });
  }
};

const vendorOnly = (req, res, next) => {
  if (req.user.role !== 'vendor') {
    return res.status(403).json({ error: 'Acceso denegado: solo proveedores' });
  }
  next();
};

module.exports = { protect, vendorOnly };