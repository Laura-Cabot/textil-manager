import express from 'express';


import {
  getClientes,
  createCliente,
  updateCliente,
  patchCliente,
  deleteCliente
} from '../controllers/clienteController.js';

const router = express.Router();

router.get('/', getClientes);
router.post('/', createCliente);
router.put('/:id', updateCliente);
router.patch('/:id', patchCliente);
router.delete('/:id', deleteCliente);

export default router;
