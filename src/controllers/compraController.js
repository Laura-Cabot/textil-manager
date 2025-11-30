import { Compra, Product, Proveedor, Gasto, MovimientoCaja } from '../models/index.js';
import { sequelize } from '../models/index.js';

// ➕ Registrar una nueva compra
export const createCompra = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const {
      proveedorId,
      productoId,
      cantidad,
      precio_unitario,
      metodoPago,
      comprobante,
      negocioId,
      usuarioId
    } = req.body;

    // ✅ Verificar o crear producto
    let producto = await Product.findByPk(productoId, { transaction: t });

    if (!producto) {
      // 🆕 Si no existe, crear uno nuevo
      producto = await Product.create(
        {
          nombre: req.body.nombre || 'Producto sin nombre',
          precio: precio_unitario,
          precio_compra: precio_unitario,
          stock: cantidad,
          categoria: req.body.categoria || 'Sin categoría',
          codigo: req.body.codigo || null,
          negocioId
        },
        { transaction: t }
      );
    } else {
      // Si ya existe, solo actualizar stock
      producto.stock += cantidad;
      producto.precio_compra = precio_unitario;
      await producto.save({ transaction: t });
    }

    // 🔗 Guardar el ID real del producto (nuevo o existente)
    const productoIdReal = producto.id;

    // ✅ Verificar proveedor (si se pasó uno)
    if (proveedorId) {
      const proveedor = await Proveedor.findByPk(proveedorId);
      if (!proveedor) {
        await t.rollback();
        return res.status(404).json({ message: 'Proveedor no encontrado' });
      }
    }

    // 💰 Calcular total
    const total = cantidad * precio_unitario;

    // 🧾 Crear la compra
    const compra = await Compra.create(
      {
        proveedorId: proveedorId || null,
        productoId: productoIdReal,
        cantidad,
        precio_unitario,
        total,
        metodoPago,
        comprobante,
        negocioId,
        usuarioId
      },
      { transaction: t }
    );

    // 📦 Actualizar stock del producto
    producto.stock += cantidad;
    producto.precio_compra = precio_unitario; // actualiza último costo
    await producto.save({ transaction: t });

    // 💸 Registrar gasto automáticamente
    await Gasto.create(
      {
        descripcion: `Compra de ${producto.nombre}`,
        monto: total,
        tipo: 'mercaderia',
        metodoPago,
        comprobante,
        proveedorId: proveedorId || null,
        negocioId,
        usuarioId
      },
      { transaction: t }
    );

    // 💰 Registrar movimiento en caja (egreso)
    await MovimientoCaja.create(
      {
        tipo: 'egreso',
        descripcion: `Compra de ${producto.nombre}`,
        monto: total,
        metodoPago,
        categoria: 'compra',
        negocioId,
        usuarioId
      },
      { transaction: t }
    );

    await t.commit();

    res.status(201).json({
      message: '✅ Compra registrada correctamente',
      compra
    });
  } catch (error) {
    await t.rollback();
    console.error('❌ Error al registrar compra:', error);
    res
      .status(500)
      .json({ message: 'Error al registrar compra', error: error.message });
  }
};

// 📋 Listar todas las compras
export const getCompras = async (req, res) => {
  try {
    const compras = await Compra.findAll({
      include: [
        { model: Proveedor, as: 'proveedor' },
        { model: Product, as: 'producto' }
      ],
      order: [['createdAt', 'DESC']]
    });
    res.json(compras);
  } catch (error) {
    console.error('❌ Error al obtener compras:', error);
    res
      .status(500)
      .json({ message: 'Error al obtener compras', error: error.message });
  }
};

// 🔍 Obtener compra por ID
export const getCompraById = async (req, res) => {
  try {
    const compra = await Compra.findByPk(req.params.id, {
      include: [
        { model: Proveedor, as: 'proveedor' },
        { model: Product, as: 'producto' }
      ]
    });

    if (!compra)
      return res.status(404).json({ message: 'Compra no encontrada' });
    res.json(compra);
  } catch (error) {
    console.error('❌ Error al obtener compra:', error);
    res
      .status(500)
      .json({ message: 'Error al obtener compra', error: error.message });
  }
};
