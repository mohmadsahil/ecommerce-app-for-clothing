import express from "express";
import { addProduct, getAllProducts, getProductById, restoreProduct, updateProduct } from "../controllers/productsController.js";

const productRouter = express.Router();
productRouter.post("/add-product",addProduct);
productRouter.post("/all-products",getAllProducts);
productRouter.get("/get-product/:productId",getProductById);
productRouter.put("/update-product/:id",updateProduct);
productRouter.delete("/delete-product/:productId",updateProduct);
productRouter.get("/restore-product/:productId",restoreProduct);

export default productRouter;
