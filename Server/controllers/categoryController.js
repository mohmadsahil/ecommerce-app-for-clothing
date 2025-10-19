import db from "../models/index.js";
import { customResponse } from "../middleware/customeResponse.js";

const Category = db.Category;

// Add a new category
export const addCategory = async (req, res) => {
  try {
    const { name } = req.body;
    const category = await Category.create({ name });
    res
      .status(201)
      .send(
        customResponse(
          true,
          201,
          category,
          false,
          "Category created successfully"
        )
      );
  } catch (error) {
    console.error("Error in addCategory:", error);
    res
      .status(500)
      .send(
        customResponse(false, 500, false, error, "Error creating category")
      );
  }
};

// Get all categories
export const getAllCategories = async (req, res) => {
  try {
    const categories = await Category.findAll();
    res
      .status(200)
      .send(
        customResponse(
          true,
          200,
          categories,
          false,
          "Categories fetched successfully"
        )
      );
  } catch (error) {
    console.error("Error in getAllCategories:", error);
    res
      .status(500)
      .send(
        customResponse(false, 500, false, error, "Error fetching categories")
      );
  }
};

// Get single category by ID
export const getCategoryById = async (req, res) => {
  try {
    const { id } = req.params;
    const category = await Category.findByPk(id);
    if (!category) {
      return res
        .status(404)
        .send(customResponse(false, 404, false, false, "Category not found"));
    }
    res
      .status(200)
      .send(
        customResponse(
          true,
          200,
          category,
          false,
          "Category fetched successfully"
        )
      );
  } catch (error) {
    console.error("Error in getCategoryById:", error);
    res
      .status(500)
      .send(
        customResponse(false, 500, false, error, "Error fetching category")
      );
  }
};

// Update a category
export const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const category = await Category.findByPk(id);
    if (!category)
      return res
        .status(404)
        .send(customResponse(false, 404, false, false, "Category not found"));

    const updatedCategory = await category.update(req.body);
    res
      .status(200)
      .send(
        customResponse(
          true,
          200,
          updatedCategory,
          false,
          "Category updated successfully"
        )
      );
  } catch (error) {
    console.error("Error in updateCategory:", error);
    res
      .status(500)
      .send(
        customResponse(false, 500, false, error, "Error updating category")
      );
  }
};

// Delete a category
export const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const category = await Category.findByPk(id);
    if (!category)
      return res
        .status(404)
        .send(customResponse(false, 404, false, false, "Category not found"));

    await category.destroy();
    res
      .status(200)
      .send(
        customResponse(true, 200, false, false, "Category deleted successfully")
      );
  } catch (error) {
    console.error("Error in deleteCategory:", error);
    res
      .status(500)
      .send(
        customResponse(false, 500, false, error, "Error deleting category")
      );
  }
};
