import { v4 as uuidv4 } from "uuid";
import db from "../models/index.js";
import { customResponse } from "../middleware/customeResponse.js";

const { Order, OrderItem, User, UserAddress, Product, sequelize } = db;

// Create new order with items
export const createOrder = async (req, res) => {
  const { user_id, address_id, items } = req.body;

  if (!user_id || !address_id || !items || !items.length) {
    return res
      .status(400)
      .send(customResponse(false, 400, null, true, "Missing required fields"));
  }

  try {
    let total_amount = 0;
    items.forEach((item) => {
      total_amount += item.price * item.quantity;
    });

    const result = await sequelize.transaction(async (t) => {
      const order = await Order.create(
        {
          id: uuidv4(),
          user_id,
          address_id,
          total_amount,
        },
        { transaction: t }
      );

      const orderItems = items.map((item) => ({
        id: uuidv4(),
        order_id: order.id,
        product_id: item.product_id,
        quantity: item.quantity,
        price: item.price,
      }));

      await OrderItem.bulkCreate(orderItems, { transaction: t });

      return order;
    });

    res
      .status(201)
      .send(customResponse(true, 201, result, false, "Order created successfully"));
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .send(customResponse(false, 500, null, true, "Failed to create order"));
  }
};

// Get order by ID
export const getOrderById = async (req, res) => {
  const { id } = req.params;

  try {
    const order = await Order.findOne({
      where: { id },
      include: [
        {
          model: OrderItem,
          as: "order_items",
          include: [{ model: Product, as: "product" }],
        },
        { model: User, as: "user" },
        { model: UserAddress, as: "address" },
      ],
    });

    if (!order) {
      return res
        .status(404)
        .send(customResponse(false, 404, null, true, "Order not found"));
    }

    res
      .status(200)
      .send(customResponse(true, 200, order, false, "Order fetched successfully"));
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .send(customResponse(false, 500, null, true, "Failed to fetch order"));
  }
};

// Get orders by user
export const getOrdersByUser = async (req, res) => {
  const { user_id } = req.params;

  try {
    const orders = await Order.findAll({
      where: { user_id },
      include: [
        {
          model: OrderItem,
          as: "order_items",
          include: [{ model: Product, as: "product" }],
        },
        { model: UserAddress, as: "address" },
      ],
      order: [["createdAt", "DESC"]],
    });

    res
      .status(200)
      .send(customResponse(true, 200, orders, false, "Orders fetched successfully"));
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .send(customResponse(false, 500, null, true, "Failed to fetch orders"));
  }
};

// Update order status
export const updateOrderStatus = async (req, res) => {
  const { id } = req.params;
  const { status, payment_status } = req.body;

  try {
    const order = await Order.findByPk(id);

    if (!order) {
      return res
        .status(404)
        .send(customResponse(false, 404, null, true, "Order not found"));
    }

    if (status) order.status = status;
    if (payment_status) order.payment_status = payment_status;

    await order.save();

    res
      .status(200)
      .send(customResponse(true, 200, order, false, "Order updated successfully"));
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .send(customResponse(false, 500, null, true, "Failed to update order"));
  }
};

// Delete order
export const deleteOrder = async (req, res) => {
  const { id } = req.params;

  try {
    const deleted = await Order.destroy({ where: { id } });

    if (!deleted) {
      return res
        .status(404)
        .send(customResponse(false, 404, null, true, "Order not found"));
    }

    res
      .status(200)
      .send(customResponse(true, 200, null, false, "Order deleted successfully"));
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .send(customResponse(false, 500, null, true, "Failed to delete order"));
  }
};
