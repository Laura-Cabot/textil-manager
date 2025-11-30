import express from 'express';
import { loginUsuario } from '../controllers/loginController.js';

const router = express.Router();

// Endpoint POST /api/login
router.post('/', loginUsuario);

export default router;
