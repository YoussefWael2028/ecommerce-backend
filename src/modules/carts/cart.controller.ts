import { Router } from 'express';
import {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart,
} from './cart.service.js';
import { auth } from '../../middleware/auth.middleware.js';

const cartRouter = Router();

cartRouter.get('/', auth, getCart);
cartRouter.post('/', auth, addToCart);
cartRouter.put('/:productId', auth, updateCartItem);
cartRouter.delete('/:productId', auth, removeFromCart);
cartRouter.delete('/', auth, clearCart);

export default cartRouter;
