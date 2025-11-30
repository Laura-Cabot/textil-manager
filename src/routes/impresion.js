import express from 'express';
import { generarTicket } from '../controllers/impresionController.js';

const router = express.Router();

// 🖨️ Generar ticket de venta
router.get('/venta/:id', generarTicket);

export default router;
