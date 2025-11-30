import jwt from 'jsonwebtoken';

// Clave secreta (podés moverla a .env)
const SECRET_KEY = 'textilmanager_secret_key';

// 🔐 Middleware de autenticación
export const verificarToken = (req, res, next) => {
  const header = req.headers['authorization'];

  if (!header) {
    return res.status(401).json({ message: 'Acceso denegado. No se envió token.' });
  }

  // El formato esperado es "Bearer token"
  const token = header.split(' ')[1];

  try {
    const verificado = jwt.verify(token, SECRET_KEY);
    req.usuario = verificado; // guarda los datos del usuario en la request
    next();
  } catch (error) {
    return res.status(403).json({ message: 'Token inválido o expirado.' });
  }
};

// 🧩 Middleware para roles
export const verificarRol = (rolPermitido) => {
  return (req, res, next) => {
    if (!req.usuario || req.usuario.rol !== rolPermitido) {
      return res.status(403).json({ message: 'No tenés permisos para esta acción.' });
    }
    next();
  };
};
