export const verificarRolSuperadmin = (req, res, next) => {
  try {
    if (!req.usuario) {
      return res.status(401).json({ error: 'No autenticado' });
    }

    if (req.usuario.rol !== 'superadmin') {
      return res.status(403).json({ error: 'Acceso denegado. Solo el superadmin puede realizar esta acción.' });
    }

    next();
  } catch (error) {
    console.error('Error en verificarRolSuperadmin:', error);
    res.status(500).json({ error: 'Error interno en la verificación de rol' });
  }
};
