import { Venta, DetalleVenta, Product, Cliente, sequelize, MovimientoCaja } from '../models/index.js';

// ➕ Crear una nueva venta con detalles
export const createVenta = async (req, res) => {
  const t = await sequelize.transaction();

  try {
    const { cliente_id, detalles, tipoPago, negocioId, usuarioId } = req.body;

    // ✅ Validar cliente si existe
    if (cliente_id) {
      const cliente = await Cliente.findByPk(cliente_id);
      if (!cliente) {
        await t.rollback();
        return res.status(404).json({ message: `El cliente con ID ${cliente_id} no existe` });
      }
    }

    // 🔢 Obtener número correlativo
    const ultimaVenta = await Venta.findOne({
      order: [['numeroVenta', 'DESC']],
      transaction: t
    });
    const nuevoNumero = ultimaVenta ? ultimaVenta.numeroVenta + 1 : 1;

    // 1️⃣ Crear venta principal
    const venta = await Venta.create(
      {
        numeroVenta: nuevoNumero,
        cliente_id: cliente_id || null,
        subtotal: 0,
        iva: 0,
        total: 0,
        tipoPago,
        negocioId,
        usuarioId
      },
      { transaction: t }
    );

    let subtotal = 0;

    // 2️⃣ Recorrer los productos
    for (const item of detalles) {
      const producto = await Product.findByPk(item.producto_id, { transaction: t });
      if (!producto) throw new Error(`Producto ID ${item.producto_id} no encontrado`);

      if (producto.stock < item.cantidad) {
        throw new Error(`Stock insuficiente para ${producto.nombre}`);
      }

      const precioVenta = producto.precio;
      const precioCompra = producto.precio_compra || 0;
      const subtotalItem = item.cantidad * precioVenta;
      const ganancia = (precioVenta - precioCompra) * item.cantidad;

      await DetalleVenta.create(
        {
          venta_id: venta.id,
          producto_id: producto.id,
          cantidad: item.cantidad,
          precio_unitario: precioVenta,
          precio_compra: precioCompra,
          subtotal: subtotalItem,
          ganancia
        },
        { transaction: t }
      );

      producto.stock -= item.cantidad;
      await producto.save({ transaction: t });

      subtotal += subtotalItem;
    }

    // 3️⃣ Calcular IVA y total
    const iva = subtotal * 0.21;
    const total = subtotal + iva;

    venta.subtotal = subtotal;
    venta.iva = iva;
    venta.total = total;
    await venta.save({ transaction: t });

    await t.commit();

    // 💰 Registrar movimiento de ingreso en caja
    try {
      await MovimientoCaja.create({
        tipo: 'ingreso',
        descripcion: `Venta N° ${venta.numeroVenta}`,
        monto: venta.total,
        metodoPago: tipoPago,
        categoria: 'venta',
        negocioId,
        usuarioId
      });
    } catch (err) {
      console.error('⚠️ No se pudo registrar el movimiento de caja:', err.message);
    }

    // ✅ Respuesta final
    res.status(201).json({
      message: '✅ Venta registrada correctamente',
      venta
    });

  } catch (error) {
    await t.rollback();
    console.error('❌ Error al crear venta:', error);
    res.status(500).json({ message: 'Error al crear venta', error: error.message });
  }
};

// 📋 Obtener todas las ventas
export const getVentas = async (req, res) => {
  try {
    const ventas = await Venta.findAll({
      include: [
        { model: Cliente, as: 'cliente' },
        { model: DetalleVenta, as: 'detalles', include: [{ model: Product, as: 'producto' }] }
      ]
    });
    res.json(ventas);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener ventas', error: error.message });
  }
};

// 🔍 Obtener venta por ID
export const getVentaById = async (req, res) => {
  try {
    const venta = await Venta.findByPk(req.params.id, {
      include: [
        { model: Cliente, as: 'cliente' },
        { model: DetalleVenta, as: 'detalles', include: [{ model: Product, as: 'producto' }] }
      ]
    });

    if (!venta) return res.status(404).json({ message: 'Venta no encontrada' });
    res.json(venta);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener venta', error: error.message });
  }
};

// ❌ Anular venta
export const deleteVenta = async (req, res) => {
  const t = await sequelize.transaction();

  try {
    const venta = await Venta.findByPk(req.params.id, {
      include: [{ model: DetalleVenta, as: 'detalles' }],
      transaction: t
    });

    if (!venta) {
      await t.rollback();
      return res.status(404).json({ message: 'Venta no encontrada' });
    }

    for (const detalle of venta.detalles) {
      const producto = await Product.findByPk(detalle.producto_id, { transaction: t });
      if (producto) {
        producto.stock += detalle.cantidad;
        await producto.save({ transaction: t });
      }
    }

    await DetalleVenta.destroy({ where: { venta_id: venta.id }, transaction: t });
    await venta.destroy({ transaction: t });

    await t.commit();

    res.json({ message: `Venta ${venta.id} anulada y stock revertido correctamente` });
  } catch (error) {
    await t.rollback();
    console.error('❌ Error al anular venta:', error);
    res.status(500).json({ message: 'Error al anular venta', error: error.message });
  }
};
