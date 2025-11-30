import express from 'express';
import { getBalanceMensual } from '../controllers/balanceController.js';

const router = express.Router();

// 📊 Ruta para obtener el balance mensual
router.get('/mensual', getBalanceMensual);

export default router;
