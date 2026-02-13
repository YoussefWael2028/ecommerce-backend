import express, { Application } from 'express';
import { connectDB } from './DB/DBconnection.js';
import userRouter from './modules/users/user.controller.js';
import productRouter from './modules/products/product.controller.js';
import cartRouter from './modules/carts/cart.controller.js';
import orderRouter from './modules/orders/order.controller.js';
import { errorMiddleware } from './middleware/error.middleware.js';

export const bootstrap = async (): Promise<Application> => {
  const app = express();

  app.use(express.json());

  // Routes
  app.use('/api/users', userRouter);
  app.use('/api/products', productRouter);
  app.use('/api/cart', cartRouter);
  app.use('/api/orders', orderRouter);

  // Error Middleware
  app.use(errorMiddleware);

  // Connect DB
  try {
    await connectDB();
    console.log('✅ MongoDB Connected');
  } catch (err) {
    console.error('❌ Database connection error:', err);
  }

  return app;
};
