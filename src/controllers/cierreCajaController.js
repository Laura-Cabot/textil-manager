import { MovimientoCaja, CierreCaja } from '../models/index.js';
import { sequelize } from '../models/index.js';
import { Op } from 'sequelize';

// 🧾 Generar un nuevo cierre de caja (automático)
export const generarCierreCaja = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const { negocioId, usuarioId } = req.body;

    // 📅 Calcular inicio y fin del día actual
    const hoy = new Date();
    const inicio = new Date(hoy.setHours(0, 0, 0, 0));
    const fin = new Date(hoy.setHours(23, 59, 59, 999));

    // 💰 Obtener movimientos del día
    const movimientos = await MovimientoCaja.findAll({
      where: {
        negocioId,
        createdAt: { [Op.between]: [inicio, fin] }
      },
      transaction: t
    });

    if (movimientos.length === 0) {
      await t.rollback();
      return res.status(404).json({ message: 'No hay movimientos para el día actual' });
    }

    // 📊 Calcular totales
    let totalIngresos = 0;
    let totalEgresos = 0;
    const detallePagos = {
      efectivo: 0,
      transferencia: 0,
      tarjeta: 0,
      otros: 0
    };

    movimientos.forEach(mov => {
      if (mov.tipo === 'ingreso') totalIngresos += parseFloat(mov.monto);
      else if (mov.tipo === 'egreso') totalEgresos += parseFloat(mov.monto);

      // Clasificar por método de pago
      const metodo = mov.metodoPago ? mov.metodoPago.toLowerCase() : 'otros';
      if (detallePagos[metodo] !== undefined) detallePagos[metodo] += parseFloat(mov.monto);
      else detallePagos.otros += parseFloat(mov.monto);
    });

    const saldoFinal = totalIngresos - totalEgresos;

    // 💾 Crear el cierre de caja
    const cierre = await CierreCaja.create({
      fecha: new Date(),
      total_ingresos: totalIngresos.toFixed(2),
      total_egresos: totalEgresos.toFixed(2),
      saldo_final: saldoFinal.toFixed(2),
      detalle: detallePagos,
      negocioId,
      usuarioId
    }, { transaction: t });

    await t.commit();

    res.status(201).json({
      message: '✅ Cierre de caja generado correctamente',
      cierre
    });
  } catch (error) {
    await t.rollback();
    console.error('❌ Error al generar cierre de caja:', error);
    res.status(500).json({ message: 'Error al generar cierre de caja', error: error.message });
  }
};

// 📋 Listar cierres de caja
export const getCierresCaja = async (req, res) => {
  try {
    const cierres = await CierreCaja.findAll({
      order: [['createdAt', 'DESC']]
    });
    res.json(cierres);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener cierres de caja', error: error.message });
  }
};
