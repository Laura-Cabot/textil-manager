import express from 'express';
import { createProveedor, getProveedores } from '../controllers/proveedorController.js';

const router = express.Router();

router.post('/', createProveedor);
router.get('/', getProveedores);

export default router;
