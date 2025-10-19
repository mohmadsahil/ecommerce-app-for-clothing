import db from "../models/index.js";
import { customResponse } from "../middleware/customeResponse.js";

const Subcategory = db.Subcategory;
const Category = db.Category;

// Add a new subcategory
export const addSubcategory = async (req, res) => {
  try {
    const { name, categoryId } = req.body;

    // Validate category
    const category = await Category.findByPk(categoryId);
    if (!category) {
      return res.status(400).send(customResponse(false, 400, false, false, "Invalid Category!"));
    }

    const subcategory = await Subcategory.create({ name, categoryId });
    res.status(201).send(customResponse(true, 201, subcategory, false, "Subcategory created successfully"));
  } catch (error) {
    console.error("Error in addSubcategory:", error);
    res.status(500).send(customResponse(false, 500, false, error, "Error creating subcategory"));
  }
};

// Get all subcategories
export const getAllSubcategories = async (req, res) => {
  try {
    const subcategories = await Subcategory.findAll({ include: [{ model: Category, as: "category" }] });
    res.status(200).send(customResponse(true, 200, subcategories, false, "Subcategories fetched successfully"));
  } catch (error) {
    console.error("Error in getAllSubcategories:", error);
    res.status(500).send(customResponse(false, 500, false, error, "Error fetching subcategories"));
  }
};

// Get subcategories by category
export const getSubcategoriesByCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;
    const subcategories = await Subcategory.findAll({ where: { categoryId } });
    res.status(200).send(customResponse(true, 200, subcategories, false, "Subcategories fetched successfully"));
  } catch (error) {
    console.error("Error in getSubcategoriesByCategory:", error);
    res.status(500).send(customResponse(false, 500, false, error, "Error fetching subcategories"));
  }
};

// Update a subcategory
export const updateSubcategory = async (req, res) => {
  try {
    const { id } = req.params;
    const subcategory = await Subcategory.findByPk(id);
    if (!subcategory) return res.status(404).send(customResponse(false, 404, false, false, "Subcategory not found"));

    const updatedSubcategory = await subcategory.update(req.body);
    res.status(200).send(customResponse(true, 200, updatedSubcategory, false, "Subcategory updated successfully"));
  } catch (error) {
    console.error("Error in updateSubcategory:", error);
    res.status(500).send(customResponse(false, 500, false, error, "Error updating subcategory"));
  }
};

// Delete a subcategory
export const deleteSubcategory = async (req, res) => {
  try {
    const { id } = req.params;
    const subcategory = await Subcategory.findByPk(id);
    if (!subcategory) return res.status(404).send(customResponse(false, 404, false, false, "Subcategory not found"));

    await subcategory.destroy();
    res.status(200).send(customResponse(true, 200, false, false, "Subcategory deleted successfully"));
  } catch (error) {
    console.error("Error in deleteSubcategory:", error);
    res.status(500).send(customResponse(false, 500, false, error, "Error deleting subcategory"));
  }
};
