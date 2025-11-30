import express from 'express';
import { generarCierreCaja, getCierresCaja } from '../controllers/cierreCajaController.js';

const router = express.Router();

// 🧾 Generar cierre de caja del día
router.post('/', generarCierreCaja);

// 📋 Obtener todos los cierres de caja
router.get('/', getCierresCaja);

export default router;
