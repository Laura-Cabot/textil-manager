import express from 'express';
import { createVenta, getVentas, getVentaById, deleteVenta } from '../controllers/ventaController.js';

const router = express.Router();

// ➕ Registrar venta (con o sin cliente)
router.post('/', createVenta);

// 📋 Listar todas las ventas (con cliente y detalles)
router.get('/', getVentas);

// 🔍 Obtener venta por ID
router.get('/:id', getVentaById);

// ❌ Anular venta por ID
router.delete('/:id', deleteVenta);

export default router;
