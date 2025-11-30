import { Gasto, MovimientoCaja, Proveedor } from '../models/index.js';

// ➕ Crear un nuevo gasto
export const createGasto = async (req, res) => {
  try {
    const { descripcion, monto, tipo, metodoPago, comprobante, proveedorId, negocioId, usuarioId } = req.body;

    // ✅ Validar proveedor si se envía uno
    if (proveedorId) {
      const proveedor = await Proveedor.findByPk(proveedorId);
      if (!proveedor) {
        return res.status(400).json({ message: `El proveedor con ID ${proveedorId} no existe` });
      }
    }

    // 🧾 Crear gasto
    const gasto = await Gasto.create({
      descripcion,
      monto,
      tipo,
      metodoPago,
      comprobante,
      proveedorId: proveedorId || null,
      negocioId,
      usuarioId
    });

    // 💸 Registrar movimiento en caja (egreso)
    await MovimientoCaja.create({
      tipo: 'egreso',
      descripcion: `Gasto: ${descripcion}`,
      monto,
      metodoPago,
      categoria: tipo,
      negocioId,
      usuarioId
    });

    res.status(201).json({
      message: '✅ Gasto registrado correctamente',
      gasto
    });

  } catch (error) {
    console.error('❌ Error al registrar gasto:', error);
    res.status(500).json({ message: 'Error al registrar gasto', error: error.message });
  }
};

// 📋 Obtener todos los gastos
export const getGastos = async (req, res) => {
  try {
    const gastos = await Gasto.findAll({
      include: [{ model: Proveedor, as: 'proveedor' }],
      order: [['createdAt', 'DESC']]
    });
    res.json(gastos);
  } catch (error) {
    console.error('❌ Error al obtener gastos:', error);
    res.status(500).json({ message: 'Error al obtener gastos', error: error.message });
  }
};

// 🔍 Obtener gastos por rango de fechas
export const getGastosPorFecha = async (req, res) => {
  try {
    const { desde, hasta } = req.query;

    const gastos = await Gasto.findAll({
      where: {
        createdAt: {
          [Op.between]: [new Date(desde), new Date(hasta)]
        }
      },
      include: [{ model: Proveedor, as: 'proveedor' }],
      order: [['createdAt', 'DESC']]
    });

    res.json(gastos);
  } catch (error) {
    console.error('❌ Error al filtrar gastos por fecha:', error);
    res.status(500).json({ message: 'Error al filtrar gastos por fecha', error: error.message });
  }
};
