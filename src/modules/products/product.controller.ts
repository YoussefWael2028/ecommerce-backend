import { Router } from 'express';
import {
  createProduct,
  getProducts,
  updateProduct,
  deleteProduct,
} from './product.service.js';
import { auth } from '../../middleware/auth.middleware.js';

const productRouter = Router();

productRouter.post('/', auth, createProduct);
productRouter.get('/', auth, getProducts);
productRouter.put('/:productId', auth, updateProduct);
productRouter.delete('/:productId', auth, deleteProduct);

export default productRouter;
