import { Request, Response, NextFunction } from 'express';
import { Order } from '../../DB/models/order.model.js';
import { Cart } from '../../DB/models/cart.model.js';

export const createOrder = async (
  req: any,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user.userId;

    const cart = await Cart.findOne({ userId }).populate(
      'items.productId'
    );

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    const items = cart.items.map((item: any) => ({
      productId: item.productId._id,
      quantity: item.quantity,
      price: item.productId.price,
    }));

    const totalPrice = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const order = await Order.create({
      userId,
      items,
      totalPrice,
    });

cart.items.splice(0, cart.items.length);
await cart.save();

    res.status(201).json(order);
  } catch (err) {
    next(err);
  }
};

export const getMyOrders = async (
  req: any,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user.userId;

    const orders = await Order.find({ userId }).populate(
      'items.productId'
    );

    res.json(orders);
  } catch (err) {
    next(err);
  }
};
