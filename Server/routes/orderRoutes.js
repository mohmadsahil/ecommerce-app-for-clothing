import express from "express";
import {
  createOrder,
  getOrderById,
  getOrdersByUser,
} from "../controllers/orderControllers.js";

const orderRouter = express.Router();

orderRouter.post("/create-order", createOrder);
orderRouter.get("order/:id", getOrderById);
orderRouter.get("/all-user-order/:user_id", getOrdersByUser);
// orderRouter.put("order/:id/status", updateOrderStatus);
// orderRouter.delete("order/:id", deleteOrder);

export default orderRouter;
