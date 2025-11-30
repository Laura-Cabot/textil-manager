import { Venta, Gasto } from '../models/index.js';
import { Op, fn, col } from 'sequelize';

// 📊 Obtener balance mensual completo
export const getBalanceMensual = async (req, res) => {
  try {
    const { anio, mes } = req.query;

    // Si no se pasan parámetros, usa el mes actual
    const inicio = new Date(anio || new Date().getFullYear(), (mes ? mes - 1 : new Date().getMonth()), 1);
    const fin = new Date(anio || new Date().getFullYear(), (mes ? mes : new Date().getMonth() + 1), 0);

    // 🧾 Total de ventas del mes
    const totalVentas = (await Venta.sum('total', {
      where: { createdAt: { [Op.between]: [inicio, fin] } }
    })) || 0;

    // 💸 Total de gastos del mes
    const totalGastos = (await Gasto.sum('monto', {
      where: { createdAt: { [Op.between]: [inicio, fin] } }
    })) || 0;

    // 💳 Ventas agrupadas por método de pago
    const ventasPorPago = await Venta.findAll({
      attributes: [
        'tipoPago',
        [fn('SUM', col('total')), 'total']
      ],
      where: { createdAt: { [Op.between]: [inicio, fin] } },
      group: ['tipoPago']
    });

    // 💵 Gastos agrupados por método de pago
    const gastosPorPago = await Gasto.findAll({
      attributes: [
        'metodoPago',
        [fn('SUM', col('monto')), 'total']
      ],
      where: { createdAt: { [Op.between]: [inicio, fin] } },
      group: ['metodoPago']
    });

    // 🧮 IVA total (21%) calculado desde ventas
    const totalIVA = (await Venta.sum('iva', {
      where: { createdAt: { [Op.between]: [inicio, fin] } }
    })) || 0;

    // 📈 Utilidad neta
    const utilidad = totalVentas - totalGastos;

    res.json({
      mes: `${inicio.getFullYear()}-${String(inicio.getMonth() + 1).padStart(2, '0')}`,
      totales: {
        ventas: totalVentas,
        gastos: totalGastos,
        utilidad,
        iva: totalIVA
      },
      ventasPorPago,
      gastosPorPago
    });

  } catch (error) {
    console.error('❌ Error al obtener balance mensual:', error);
    res.status(500).json({ message: 'Error al obtener balance mensual', error: error.message });
  }
};
