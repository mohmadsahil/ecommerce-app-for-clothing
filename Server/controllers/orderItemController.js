import { v4 as uuidv4 } from "uuid";
import db from "../models/index.js";
import { customResponse } from "../middleware/customeResponse.js";

const { OrderItem, Product } = db;

// Add new item to an existing order
export const addOrderItem = async (req, res) => {
  const { order_id, product_id, quantity, price } = req.body;

  if (!order_id || !product_id || !quantity || !price) {
    return res
      .status(400)
      .send(customResponse(false, 400, null, true, "Missing required fields"));
  }

  try {
    const item = await OrderItem.create({
      id: uuidv4(),
      order_id,
      product_id,
      quantity,
      price,
    });

    res
      .status(201)
      .send(customResponse(true, 201, item, false, "Order item added successfully"));
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .send(customResponse(false, 500, null, true, "Failed to add order item"));
  }
};

// Update order item (quantity/price)
export const updateOrderItem = async (req, res) => {
  const { id } = req.params;
  const { quantity, price } = req.body;

  try {
    const item = await OrderItem.findByPk(id);

    if (!item) {
      return res
        .status(404)
        .send(customResponse(false, 404, null, true, "Order item not found"));
    }

    if (quantity) item.quantity = quantity;
    if (price) item.price = price;

    await item.save();

    res
      .status(200)
      .send(customResponse(true, 200, item, false, "Order item updated successfully"));
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .send(customResponse(false, 500, null, true, "Failed to update order item"));
  }
};

// Remove order item
export const removeOrderItem = async (req, res) => {
  const { id } = req.params;

  try {
    const deleted = await OrderItem.destroy({ where: { id } });

    if (!deleted) {
      return res
        .status(404)
        .send(customResponse(false, 404, null, true, "Order item not found"));
    }

    res
      .status(200)
      .send(customResponse(true, 200, null, false, "Order item removed successfully"));
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .send(customResponse(false, 500, null, true, "Failed to remove order item"));
  }
};
