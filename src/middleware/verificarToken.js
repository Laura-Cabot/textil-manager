import jwt from 'jsonwebtoken';
import { Usuario } from '../models/index.js';

export const verificarToken = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({ error: 'Token no proporcionado' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const usuario = await Usuario.findByPk(decoded.id);

    if (!usuario) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    req.usuario = {
      id: usuario.id,
      rol: usuario.rol,
      negocioId: usuario.negocioId
    };

    next();
  } catch (error) {
    console.error('Error en verificarToken:', error);
    res.status(401).json({ error: 'Token inválido o expirado' });
  }
};
