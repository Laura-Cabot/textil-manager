import { Negocio } from '../models/index.js';

export const verificarNegocioActivo = async (req, res, next) => {
  try {
    if (!req.usuario || !req.usuario.negocioId) {
      return res.status(401).json({ error: 'Usuario o negocio no válido' });
    }

    const negocio = await Negocio.findByPk(req.usuario.negocioId);

    if (!negocio) {
      return res.status(404).json({ error: 'Negocio no encontrado' });
    }

    if (!negocio.activo) {
      return res.status(403).json({ error: 'El negocio está inactivo. Contacte con el administrador.' });
    }

    const hoy = new Date();
    const fechaVencimiento = new Date(negocio.vencimiento);

    if (fechaVencimiento < hoy) {
      return res.status(403).json({ error: 'La cuenta del negocio está vencida.' });
    }

    next();
  } catch (error) {
    console.error('Error en verificarNegocioActivo:', error);
    res.status(500).json({ error: 'Error en la verificación del negocio' });
  }
};
