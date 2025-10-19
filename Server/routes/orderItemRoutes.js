import express from "express";
import {
  addOrderItem,
  updateOrderItem,
  removeOrderItem,
} from "../controllers/orderItemController.js";

const orderItemRouter = express.Router();

orderItemRouter.post("/order", addOrderItem);
orderItemRouter.put("order/:id", updateOrderItem);
orderItemRouter.delete("order/:id", removeOrderItem);

export default orderItemRouter;
