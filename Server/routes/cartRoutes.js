import express from "express";
import { addToCart, getCart, removeFromCart } from "../controllers/cartController.js";

const cartRouter = express.Router();

cartRouter.post("/add", addToCart);
cartRouter.get("/:user_id", getCart);
cartRouter.delete("/remove/:order_item_id", removeFromCart);

export default cartRouter;
