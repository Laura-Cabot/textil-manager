import express from 'express';
import { createMovimiento, getMovimientos, getBalance } from '../controllers/movimientoCajaController.js';

const router = express.Router();

// ➕ Registrar movimiento (ingreso o egreso)
router.post('/', createMovimiento);

// 📋 Listar movimientos
router.get('/', getMovimientos);

// 📊 Obtener balance general
router.get('/balance', getBalance);

export default router;

