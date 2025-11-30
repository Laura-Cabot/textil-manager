import express from 'express';
import { createCompra, getCompras, getCompraById } from '../controllers/compraController.js';

const router = express.Router();

// ➕ Registrar una nueva compra
router.post('/', createCompra);

// 📋 Listar todas las compras
router.get('/', getCompras);

// 🔍 Obtener una compra por ID
router.get('/:id', getCompraById);

export default router;
