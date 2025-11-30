import { MovimientoCaja } from '../models/index.js';
import { Op } from 'sequelize';

// ➕ Crear un nuevo movimiento (ingreso o egreso)
export const createMovimiento = async (req, res) => {
  try {
    const { tipo, descripcion, monto, metodoPago, categoria, negocioId, usuarioId } = req.body;

    if (!tipo || !monto) {
      return res.status(400).json({ message: 'Faltan datos obligatorios (tipo o monto).' });
    }

    const movimiento = await MovimientoCaja.create({
      tipo,
      descripcion,
      monto,
      metodoPago,
      categoria,
      negocioId,
      usuarioId
    });

    res.status(201).json({
      message: '✅ Movimiento registrado correctamente',
      movimiento
    });
  } catch (error) {
    console.error('❌ Error al crear movimiento de caja:', error);
    res.status(500).json({ message: 'Error al crear movimiento de caja', error: error.message });
  }
};

// 📋 Listar todos los movimientos
export const getMovimientos = async (req, res) => {
  try {
    const movimientos = await MovimientoCaja.findAll({
      order: [['createdAt', 'DESC']]
    });

    res.json(movimientos);
  } catch (error) {
    console.error('❌ Error al obtener movimientos:', error);
    res.status(500).json({ message: 'Error al obtener movimientos', error: error.message });
  }
};

// 📊 Obtener balance de caja (filtrable por fechas)
export const getBalance = async (req, res) => {
  try {
    const { desde, hasta } = req.query;

    // 🗓️ Construimos el filtro dinámico
    const where = {};
    if (desde && hasta) {
      where.createdAt = {
        [Op.between]: [new Date(desde), new Date(hasta)]
      };
    } else if (desde) {
      where.createdAt = { [Op.gte]: new Date(desde) };
    } else if (hasta) {
      where.createdAt = { [Op.lte]: new Date(hasta) };
    }

    const movimientos = await MovimientoCaja.findAll({ where });

    let totalIngresos = 0;
    let totalEgresos = 0;

    movimientos.forEach(mov => {
      if (mov.tipo === 'ingreso') totalIngresos += parseFloat(mov.monto);
      if (mov.tipo === 'egreso') totalEgresos += parseFloat(mov.monto);
    });

    const saldo = totalIngresos - totalEgresos;

    res.json({
      totalIngresos,
      totalEgresos,
      saldo,
      movimientosTotales: movimientos.length,
      filtro: { desde, hasta }
    });
  } catch (error) {
    console.error('❌ Error al calcular balance:', error);
    res.status(500).json({ message: 'Error al calcular balance', error: error.message });
  }
};
