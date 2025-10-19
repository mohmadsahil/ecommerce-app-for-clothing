import express from "express";
import {
  addSubcategory,
  getAllSubcategories,
  getSubcategoriesByCategory,
  updateSubcategory,
  deleteSubcategory,
} from "../controllers/subcategoryController.js";

const subCategoryRouter = express.Router();

subCategoryRouter.post("/add-sub-category", addSubcategory);
subCategoryRouter.get("/get-all-sub-category", getAllSubcategories);
subCategoryRouter.get("/sub-category/:categoryId", getSubcategoriesByCategory);
subCategoryRouter.put("update-sub-category/:id", updateSubcategory);
subCategoryRouter.delete("delete-sub-category/:id", deleteSubcategory);

export default subCategoryRouter;
