import { Product } from '../models/index.js';

// 🧠 Obtener todos los productos
export const getProducts = async (req, res) => {
  try {
    const productos = await Product.findAll();
    res.json(productos);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener productos', detalle: error.message });
  }
};

// ➕ Crear producto
export const createProduct = async (req, res) => {
  try {
    const nuevo = await Product.create(req.body);
    res.status(201).json(nuevo);
  } catch (error) {
    res.status(400).json({ error: 'Error al crear producto', detalle: error.message });
  }
};

// 🧠 Actualizar producto (PUT)
export const updateProduct = async (req, res) => {
  try {
    const producto = await Product.findByPk(req.params.id);
    if (!producto) return res.status(404).json({ error: 'Producto no encontrado' });

    await producto.update(req.body);
    res.json({ mensaje: 'Producto actualizado correctamente', producto });
  } catch (error) {
    res.status(400).json({ error: 'Error al actualizar producto', detalle: error.message });
  }
};

// 🧩 Actualización parcial (PATCH)
export const patchProduct = async (req, res) => {
  try {
    const producto = await Product.findByPk(req.params.id);
    if (!producto) return res.status(404).json({ error: 'Producto no encontrado' });

    await producto.update(req.body, { fields: Object.keys(req.body) });
    res.json({ mensaje: 'Producto actualizado parcialmente', producto });
  } catch (error) {
    res.status(400).json({ error: 'Error al actualizar parcialmente', detalle: error.message });
  }
};

// 🗑️ Eliminar producto
export const deleteProduct = async (req, res) => {
  try {
    const producto = await Product.findByPk(req.params.id);
    if (!producto) return res.status(404).json({ error: 'Producto no encontrado' });

    await producto.destroy();
    res.json({ mensaje: `Producto ${producto.nombre} eliminado correctamente` });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar producto', detalle: error.message });
  }
};

// 🔍 Buscar producto por código de barras
export const getProductoByCodigo = async (req, res) => {
  try {
    const { codigo } = req.params;
    const producto = await Product.findOne({ where: { codigo } });

    if (!producto) {
      return res.status(404).json({ message: 'Producto no encontrado' });
    }

    res.json(producto);
  } catch (error) {
    console.error('❌ Error al buscar producto por código:', error);
    res.status(500).json({ message: 'Error interno del servidor', error: error.message });
  }
};

