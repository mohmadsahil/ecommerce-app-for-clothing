import express from "express";
import userRouter from "./userRoutes.js";
import addressRouter from "./addressRoutes.js";
import authRouter from "./authRoutes.js";
import productRouter from "./productRoutes.js";
import wishlistRouter from "./wishlistRoutes.js";
import subCategoryRouter from "./subcategoryRoutes.js";
import categoryRouter from "./categoryRoutes.js";
import commonRouter from "./commonRoutes.js";
import orderRouter from "./orderRoutes.js";
import cartRouter from "./cartRoutes.js";

const router = express.Router();
router.use("/users", userRouter);
router.use("/address", addressRouter);
router.use("/product", productRouter);
router.use("/category", categoryRouter);
router.use("/sub-category", subCategoryRouter);
router.use("/auth", authRouter);
router.use("/wishlist", wishlistRouter);
router.use("/order", orderRouter);
router.use("/cart", cartRouter);
router.use("/common", commonRouter);

export default router;
