import { Negocio } from '../models/index.js';

// 🟢 Crear negocio
export const crearNegocio = async (req, res) => {
  try {
    const { nombre, cuit, direccion, telefono, email, vencimiento } = req.body;

    const nuevoNegocio = await Negocio.create({
      nombre,
      cuit,
      direccion,
      telefono,
      email,
      vencimiento,
      activo: true
    });

    res.status(201).json(nuevoNegocio);
  } catch (error) {
    console.error('Error al crear negocio:', error);
    res.status(500).json({ error: 'Error al crear el negocio' });
  }
};

// 🟡 Listar todos los negocios
export const listarNegocios = async (req, res) => {
  try {
    const negocios = await Negocio.findAll();
    res.json(negocios);
  } catch (error) {
    console.error('Error al listar negocios:', error);
    res.status(500).json({ error: 'Error al listar negocios' });
  }
};

// 🟠 Actualizar negocio (activar, desactivar o renovar)
export const actualizarNegocio = async (req, res) => {
  try {
    const { id } = req.params;
    const { activo, vencimiento } = req.body;

    const negocio = await Negocio.findByPk(id);
    if (!negocio) return res.status(404).json({ error: 'Negocio no encontrado' });

    if (activo !== undefined) negocio.activo = activo;
    if (vencimiento) negocio.vencimiento = vencimiento;

    await negocio.save();
    res.json(negocio);
  } catch (error) {
    console.error('Error al actualizar negocio:', error);
    res.status(500).json({ error: 'Error al actualizar negocio' });
  }
};
