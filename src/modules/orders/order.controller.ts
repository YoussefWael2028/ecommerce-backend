import { Router } from 'express';
import { auth } from '../../middleware/auth.middleware.js';
import {
  createOrder,
  getMyOrders,
} from './order.service.js';

const orderRouter = Router();

orderRouter.post('/', auth, createOrder);
orderRouter.get('/my', auth, getMyOrders);

export default orderRouter;
