import { Response, NextFunction } from 'express';
import { Cart } from '../../DB/models/cart.model.js';
import { Product } from '../../DB/models/product.model.js';
import {
  addToCartSchema,
  updateCartSchema,
} from './cart.validation.js';

// ================= Get Cart =================
export const getCart = async (req: any, res: Response, next: NextFunction) => {
  try {
    const cart = await Cart.findOne({ userId: req.user.userId })
      .populate('items.productId', 'name price');

    if (!cart) {
      return res.json({ items: [] });
    }

    res.json(cart);
  } catch (err) {
    next(err);
  }
};

// ================= Add To Cart =================
export const addToCart = async (req: any, res: Response, next: NextFunction) => {
  try {
    const { error } = addToCartSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }

    const { productId, quantity } = req.body;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    let cart = await Cart.findOne({ userId: req.user.userId });

    if (!cart) {
      cart = await Cart.create({
        userId: req.user.userId,
        items: [{ productId, quantity }],
      });
    } else {
      const itemIndex = cart.items.findIndex(
        (item) => item.productId.toString() === productId
      );

      if (itemIndex > -1) {
        cart.items[itemIndex].quantity += quantity;
      } else {
        cart.items.push({ productId, quantity });
      }

      await cart.save();
    }

    res.status(201).json({
      message: 'Product added to cart',
      cart,
    });
  } catch (err) {
    next(err);
  }
};

// ================= Update Cart Item =================
export const updateCartItem = async (
  req: any,
  res: Response,
  next: NextFunction
) => {
  try {
    const { error } = updateCartSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }

    const { productId } = req.params;
    const { quantity } = req.body;

    const cart = await Cart.findOne({ userId: req.user.userId });
    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    const item = cart.items.find(
      (item) => item.productId.toString() === productId
    );

    if (!item) {
      return res.status(404).json({ message: 'Item not found in cart' });
    }

    item.quantity = quantity;
    await cart.save();

    res.json({ message: 'Cart updated', cart });
  } catch (err) {
    next(err);
  }
};

// ================= Remove From Cart =================
export const removeFromCart = async (
  req: any,
  res: Response,
  next: NextFunction
) => {
  try {
    const { productId } = req.params;

    const cart = await Cart.findOne({ userId: req.user.userId });
    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    cart.items.pull({ productId });
    await cart.save();

    res.json({ message: 'Item removed from cart', cart });
  } catch (err) {
    next(err);
  }
};


// ================= Clear Cart =================
export const clearCart = async (req: any, res: Response, next: NextFunction) => {
  try {
    await Cart.findOneAndDelete({ userId: req.user.userId });
    res.json({ message: 'Cart cleared successfully' });
  } catch (err) {
    next(err);
  }
};
