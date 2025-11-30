import { Venta, DetalleVenta, Product, Cliente } from '../models/index.js';

// 🖨️ Generar ticket de venta en formato imprimible
export const generarTicket = async (req, res) => {
  try {
    const { id } = req.params;

    const venta = await Venta.findByPk(id, {
      include: [
        { model: Cliente, as: 'cliente' },
        { model: DetalleVenta, as: 'detalles', include: [{ model: Product, as: 'producto' }] }
      ]
    });

    if (!venta) {
      return res.status(404).json({ message: 'Venta no encontrada' });
    }

    let ticket = `\n=== TEXTILMANAGER ===\n`;
    ticket += `Venta N°: ${venta.numeroVenta}\n`;
    ticket += `Fecha: ${new Date(venta.createdAt).toLocaleString()}\n`;
    ticket += `Cliente: ${venta.cliente ? venta.cliente.nombre : 'Mostrador'}\n`;
    ticket += `-----------------------------\n`;

    venta.detalles.forEach(det => {
      ticket += `${det.producto.nombre} x${det.cantidad} - $${det.precio_unitario}\n`;
    });

    ticket += `-----------------------------\n`;
    ticket += `SUBTOTAL: $${venta.subtotal}\nIVA: $${venta.iva}\nTOTAL: $${venta.total}\n`;
    ticket += `-----------------------------\n`;
    ticket += `Método de pago: ${venta.tipoPago}\n`;
    ticket += `Gracias por su compra 💕\n\n`;

    res.json({ ticket });
  } catch (error) {
    console.error('❌ Error al generar ticket:', error);
    res.status(500).json({ message: 'Error al generar ticket', error: error.message });
  }
};
