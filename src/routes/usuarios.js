import express from 'express';
import { createUsuario, getUsuarios, loginUsuario } from '../controllers/usuarioController.js';

const router = express.Router();

router.post('/', createUsuario);
router.get('/', getUsuarios);
router.post('/login', loginUsuario);

export default router;
