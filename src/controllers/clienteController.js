import { Cliente } from '../models/index.js';

// 🧠 Obtener todos los clientes
export const getClientes = async (req, res) => {
  try {
    const clientes = await Cliente.findAll();
    res.json(clientes);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener clientes', detalle: error.message });
  }
};

// ➕ Crear un nuevo cliente
export const createCliente = async (req, res) => {
  try {
    const { nombre, apellido, email, telefono } = req.body;

    // Si no llega nada, crea "Consumidor Final"
    const nuevo = await Cliente.create({
      nombre: nombre || undefined, // Sequelize usa el defaultValue si no se pasa
      apellido: apellido || null,
      email: email || null,
      telefono: telefono || null
    });

    res.status(201).json(nuevo);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear cliente', detalle: error.message });
  }
};

// 🧠 Actualizar cliente (PUT)
export const updateCliente = async (req, res) => {
  try {
    const cliente = await Cliente.findByPk(req.params.id);
    if (!cliente) return res.status(404).json({ error: 'Cliente no encontrado' });

    await cliente.update(req.body);
    res.json({ mensaje: 'Cliente actualizado correctamente', cliente });
  } catch (error) {
    res.status(400).json({ error: 'Error al actualizar cliente', detalle: error.message });
  }
};

// 🧩 Actualización parcial (PATCH)
export const patchCliente = async (req, res) => {
  try {
    const cliente = await Cliente.findByPk(req.params.id);
    if (!cliente) return res.status(404).json({ error: 'Cliente no encontrado' });

    await cliente.update(req.body, { fields: Object.keys(req.body) });
    res.json({ mensaje: 'Cliente actualizado parcialmente', cliente });
  } catch (error) {
    res.status(400).json({ error: 'Error al actualizar parcialmente', detalle: error.message });
  }
};

// 🗑️ Eliminar cliente
export const deleteCliente = async (req, res) => {
  try {
    const cliente = await Cliente.findByPk(req.params.id);
    if (!cliente) return res.status(404).json({ error: 'Cliente no encontrado' });

    await cliente.destroy();
    res.json({ mensaje: `Cliente ${cliente.nombre} eliminado correctamente` });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar cliente', detalle: error.message });
  }
};
