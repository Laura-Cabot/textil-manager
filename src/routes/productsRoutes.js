import express from 'express';
import {
  getProducts,
  getProductoByCodigo,
  createProduct,
  updateProduct,
  patchProduct,
  deleteProduct
} from '../controllers/productController.js';

const router = express.Router();

router.get('/', getProducts);
router.post('/', createProduct);
router.put('/:id', updateProduct);
router.patch('/:id', patchProduct);
router.delete('/:id', deleteProduct);
router.get('/codigo/:codigo', getProductoByCodigo);

export default router;
