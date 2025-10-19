import express from "express";
import { findAll, registration } from "../controllers/userControllers.js";
import { verifyToken } from "../middleware/authToken.js";
import { addToWishlist, getWishlist, removeFromWishlist } from "../controllers/wishListControllers.js";

const wishlistRouter = express.Router();
wishlistRouter.post("/add-wishlist",verifyToken,addToWishlist);
wishlistRouter.get("/get-all-wishlist",verifyToken, getWishlist);
wishlistRouter.get("/remove-wishlist/:product_id",verifyToken, removeFromWishlist);

export default wishlistRouter;
