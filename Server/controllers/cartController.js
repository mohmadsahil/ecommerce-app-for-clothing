import { v4 as uuidv4 } from "uuid";
import db from "../models/index.js";
import { customResponse } from "../middleware/customeResponse.js";

const { Order, OrderItem, Product } = db;

// Add to Cart
export const addToCart = async (req, res) => {
  const { user_id, product_id, quantity } = req.body;

  if (!user_id || !product_id || !quantity) {
    return res
      .status(400)
      .send(customResponse(false, 400, null, true, "Missing required fields"));
  }

  try {
    // Check if product exists
    const product = await Product.findByPk(product_id);
    if (!product) {
      return res
        .status(404)
        .send(customResponse(false, 404, null, true, "Product not found"));
    }

    // Find existing pending order
    let order = await Order.findOne({ where: { user_id, status: "pending" } });

    // If no pending order, create one
    if (!order) {
      order = await Order.create({
        id: uuidv4(),
        user_id,
        address_id: null, // can be added at checkout
        status: "pending",
        total_amount: 0,
      });
    }

    // Check if product already exists in order
    let item = await OrderItem.findOne({
      where: { order_id: order.id, product_id },
    });

    if (item) {
      // Update quantity
      item.quantity += quantity;
      await item.save();
    } else {
      // Add new item
      item = await OrderItem.create({
        id: uuidv4(),
        order_id: order.id,
        product_id,
        quantity,
        price: product.price,
      });
    }

    // Update total_amount in order
    const orderItems = await OrderItem.findAll({
      where: { order_id: order.id },
    });
    order.total_amount = orderItems.reduce(
      (sum, i) => sum + i.price * i.quantity,
      0
    );
    await order.save();

    return res
      .status(200)
      .send(
        customResponse(
          true,
          200,
          { order, item },
          false,
          "Product added to cart successfully"
        )
      );
  } catch (err) {
    console.error(err);
    return res
      .status(500)
      .send(
        customResponse(false, 500, null, true, "Failed to add product to cart")
      );
  }
};

// Get Cart (Pending Order) for a user
export const getCart = async (req, res) => {
  const { user_id } = req.params;

  if (!user_id) {
    return res
      .status(400)
      .send(customResponse(false, 400, null, true, "Missing user_id"));
  }

  try {
    const order = await Order.findOne({
      where: { user_id, status: "pending" },
      include: [
        {
          model: OrderItem,
          as: "items",
          include: [{ model: Product, as: "product" }],
        },
      ],
    });

    if (!order) {
      return res
        .status(200)
        .send(customResponse(true, 200, { items: [] }, false, "Cart is empty"));
    }

    return res
      .status(200)
      .send(
        customResponse(true, 200, order, false, "Cart fetched successfully")
      );
  } catch (err) {
    console.error(err);
    return res
      .status(500)
      .send(customResponse(false, 500, null, true, "Failed to fetch cart"));
  }
};

// Remove item from cart
export const removeFromCart = async (req, res) => {
  const { order_item_id } = req.params;

  if (!order_item_id) {
    return res
      .status(400)
      .send(customResponse(false, 400, null, true, "Missing order_item_id"));
  }

  try {
    const deleted = await OrderItem.destroy({ where: { id: order_item_id } });

    if (!deleted) {
      return res
        .status(404)
        .send(customResponse(false, 404, null, true, "Order item not found"));
    }

    return res
      .status(200)
      .send(
        customResponse(
          true,
          200,
          null,
          false,
          "Item removed from cart successfully"
        )
      );
  } catch (err) {
    console.error(err);
    return res
      .status(500)
      .send(
        customResponse(
          false,
          500,
          null,
          true,
          "Failed to remove item from cart"
        )
      );
  }
};
