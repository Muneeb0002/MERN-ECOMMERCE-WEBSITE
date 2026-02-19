import Order from "../models/Order.model.js";
import Product from "../models/Product.model.js";
import generateOrderId from "../utils/generateOrderId.js";
import calculateTotals from "../utils/calculateTotals.js";
import { sendOrderEmail } from "../services/email.service.js";

/* 🏎️ PLACE ORDER (COD) */
export const placeOrder = async (req, res) => {
  try {
    const { items, shippingAddress } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    const populatedItems = [];

    for (const item of items) {
      const product = await Product.findById(item.product);

      if (!product) {
        return res.status(404).json({ message: `Product not found: ${item.product}` });
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({ message: `Insufficient stock for ${product.title}` });
      }

      // Stock update karo
      product.stock -= item.quantity;
      await product.save();

      populatedItems.push({
        product: product._id,
        name: product.title, 
        price: product.price,
        quantity: item.quantity,
      });
    }

    const order = await Order.create({
      orderId: generateOrderId(),
      user: req.user._id, 
      items: populatedItems,
      shippingAddress,
      paymentMethod: "COD",
      totalAmount: calculateTotals(populatedItems),
    });

    // 🔥 Email Bhejne ka Process
    // User ka email req.user se uthayenge jo authMiddleware se aa raha hai
    if (req.user && req.user.email) {
      // Isay await nahi karenge toh response jaldi chala jayega (Background processing)
      sendOrderEmail(req.user.email, order.orderId, order.totalAmount);
    }

    res.status(201).json({ 
      message: "Order placed successfully", 
      order 
    });

  } catch (error) {
    console.error("Order Error:", error);
    res.status(500).json({ message: error.message });
  }
};

/* 📦 GET USER ORDERS (Ye missing tha bhaii) */
export const getMyOrders = async (req, res) => {
  try {
    // req.user._id authMiddleware se aa raha hai
    const orders = await Order.find({ user: req.user._id }).sort({
      createdAt: -1,
    });

    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};