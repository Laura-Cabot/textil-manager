import express from 'express';
import { createGasto, getGastos, getGastosPorFecha } from '../controllers/gastoController.js';

const router = express.Router();

router.post('/', createGasto);
router.get('/', getGastos);
router.get('/filtrar', getGastosPorFecha);

export default router;
