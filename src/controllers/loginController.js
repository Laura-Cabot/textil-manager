import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { Usuario, Negocio } from '../models/index.js';

export const loginUsuario = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Buscar usuario por email
    const usuario = await Usuario.findOne({ where: { email } });

    if (!usuario) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    // Comparar contraseñas
    // 🔍 Test de comparación manual
console.log('Password plano recibido:', password);
console.log('Hash guardado:', usuario.password);

const passwordValida = await bcrypt.compare(password, usuario.password);
console.log('Resultado comparación bcrypt:', passwordValida);

if (!passwordValida) {
  // Probamos manualmente una comparación fija para debug
  const testHash = '$2b$10$UxXuq0Y1HpXf1TgzXkMsMe3mnL9aC8LPblcc8jsh6SMbqoe9LK/Xa';
  const test = await bcrypt.compare('admin123', testHash);
  console.log('Test comparación directa con hash:', test);

  return res.status(401).json({ error: 'Contraseña incorrecta (debug activado)' });
}


    // ⚙️ Tu bloque de verificación de negocio (perfecto como lo tenías)
    if (usuario.negocioId) {
      const negocio = await Negocio.findByPk(usuario.negocioId);

      if (!negocio) {
        return res.status(400).json({ error: 'Negocio no encontrado' });
      }

      if (!negocio.activo) {
        return res.status(403).json({ error: 'El negocio está inactivo' });
      }

      const hoy = new Date();
      const vencimiento = new Date(negocio.vencimiento);

      if (vencimiento < hoy) {
        return res.status(403).json({ error: 'El negocio está vencido' });
      }
    }

    // Generar token JWT
    const token = jwt.sign(
      {
        id: usuario.id,
        rol: usuario.rol,
        negocioId: usuario.negocioId
      },
      process.env.JWT_SECRET || 'claveultrasecreta',
      { expiresIn: '12h' }
    );

    // Respuesta final
    res.json({
      token,
      usuario: {
        id: usuario.id,
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.rol,
        negocioId: usuario.negocioId
      }
    });

  } catch (error) {
    console.error('Error en loginUsuario:', error);
    res.status(500).json({ error: 'Error en el servidor al iniciar sesión' });
  }
};
