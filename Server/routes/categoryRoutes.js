import express from "express";
import {
  addCategory,
  getAllCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
} from "../controllers/categoryController.js";

const categoryRouter = express.Router();

categoryRouter.post("/add-category", addCategory);
categoryRouter.get("/get-all-category", getAllCategories);
categoryRouter.get("/get-category/:id", getCategoryById);
categoryRouter.put("/update-category/:id", updateCategory);
categoryRouter.delete("delete-category/:id", deleteCategory);

export default categoryRouter;
