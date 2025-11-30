import express from 'express';
import { crearNegocio, listarNegocios, actualizarNegocio } from '../controllers/negocioController.js';
import { verificarToken } from '../middleware/verificarToken.js';
import { verificarRolSuperadmin } from '../middleware/verificarRolSuperadmin.js';

const router = express.Router();

// Solo superadmin accede a estas rutas
router.post('/', verificarToken, verificarRolSuperadmin, crearNegocio);
router.get('/', verificarToken, verificarRolSuperadmin, listarNegocios);
router.patch('/:id', verificarToken, verificarRolSuperadmin, actualizarNegocio);

export default router;
