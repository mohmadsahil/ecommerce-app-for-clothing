import { Sequelize } from "sequelize";
import { customResponse } from "../middleware/customeResponse.js";
import db from "../models/index.js";

const Product = db.Product;
const ProductImage = db.ProductImage;
const Category = db.Category;
const Subcategory = db.Subcategory;

// ---------------------- Add Product ----------------------
export const addProduct = async (req, res) => {
  const transaction = await db.sequelize.transaction();
  try {
    const {
      name,
      slug,
      sku,
      description,
      features,
      price,
      originalPrice,
      discount,
      brand,
      sizes,
      colors,
      rating,
      reviewCount,
      stock,
      status,
      categoryId,
      subcategoryId,
      images,
    } = req.body;

    // Validate category and subcategory exist
    const category = await Category.findByPk(categoryId);
    if (!category) {
      return res
        .status(400)
        .send(customResponse(false, 400, false, false, "Invalid Category!"));
    }

    const subcategory = await Subcategory.findByPk(subcategoryId);
    if (!subcategory) {
      return res
        .status(400)
        .send(customResponse(false, 400, false, false, "Invalid Subcategory!"));
    }

    // Create Product
    const product = await Product.create(
      {
        name,
        slug,
        sku,
        description,
        features,
        price,
        originalPrice,
        discount,
        brand,
        sizes,
        colors,
        rating,
        reviewCount,
        stock,
        status,
        categoryId,
        subcategoryId,
        images,
      },
      { transaction }
    );

    // Create Images
    if (images && images.length > 0) {
      const imagesRecords = images.map((img) => ({
        product_id: product.id,
        image_url: img.image_url || img.url,
        alt_text: img.alt_text || null,
        is_primary: img.is_primary || false,
      }));

      await ProductImage.bulkCreate(imagesRecords, { transaction });
    }

    await transaction.commit();

    const productWithImages = await Product.findByPk(product.id, {
      include: [
        { model: ProductImage, as: "images" },
        { model: Category, as: "category" },
        { model: Subcategory, as: "subcategory" },
      ],
    });

    res
      .status(201)
      .send(
        customResponse(
          true,
          201,
          false,
          false,
          "Product Added Successfully!",
          productWithImages
        )
      );
  } catch (error) {
    console.error("Error in addProduct:", error);
    await transaction.rollback();
    if (
      error.name === "SequelizeValidationError" ||
      error.name === "SequelizeUniqueConstraintError"
    ) {
      const errObj = {};
      error.errors.forEach((e) => (errObj[e.path] = e.message));
      return res
        .status(400)
        .send(customResponse(false, 400, false, errObj, "Validation Error"));
    }
    return res
      .status(500)
      .send(
        customResponse(
          false,
          500,
          false,
          error,
          error.message || "Some error occurred while creating the Product."
        )
      );
  }
};

// ---------------------- Get All Products ----------------------
// export const getAllProducts = async (req, res) => {
//   try {
//     const products = await Product.findAll({
//       include: [
//         {
//           model: ProductImage,
//           as: "images",
//           attributes: ["id", "image_url", "alt_text"],
//         },
//         { model: Category, as: "category", attributes: ["id", "name"] },
//         { model: Subcategory, as: "subcategory", attributes: ["id", "name"] },
//       ],
//     });
//     const getTotalCount = products.length;
//     return res
//       .status(200)
//       .send(
//         customResponse(
//           true,
//           200,
//           false,
//           false,
//           "Got products details",
//           products,
//           getTotalCount
//         )
//       );
//   } catch (error) {
//     console.error("Error in getAllProducts:", error);
//     return res.status(500).json({ success: false, message: error.message });
//   }
// };

export const getAllProducts = async (req, res) => {
  try {
    const { filter } = req.body || {}; // 'topRated' | 'bestDeals' | undefined

    // Base include for images
    const includeArr = [
      {
        model: ProductImage,
        as: "images",
        attributes: ["id", "image_url", "alt_text"],
        where: { is_primary: true },
        required: false,
      },
      { model: Category, as: "category", attributes: ["id", "name"] },
      { model: Subcategory, as: "subcategory", attributes: ["id", "name"] },
    ];

    // Base attributes
    let attributes = { include: [] };
    let order = []; 

    // Apply filter logic
    if (filter === "topRated") {
      attributes.include.push([
        Sequelize.literal("rating * LOG(1 + reviewCount)"),
        "weightedRating",
      ]);
      order.push([Sequelize.literal("weightedRating"), "DESC"]);
    } else if (filter === "bestDeals") {
      attributes.include.push([
        Sequelize.literal(
          "ROUND((originalPrice - price) / originalPrice * 100, 2)"
        ),
        "discountPercentage",
      ]);
      order.push([Sequelize.literal("discountPercentage"), "DESC"]);
    }

    const products = await Product.findAll({
      where: { status: "active" },
      include: includeArr,
      attributes,
      order,
      limit: filter ? 4 : undefined, // limit only for filtered views
    });

    const getTotalCount = products.length;

    return res
      .status(200)
      .send(
        customResponse(
          true,
          200,
          false,
          false,
          "Got products details",
          products,
          getTotalCount
        )
      );
  } catch (error) {
    console.error("Error in getAllProducts:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

// ---------------------- Get Product By ID ----------------------
export const getProductById = async (req, res) => {
  try {
    const { productId } = req.params;
    const product = await Product.findByPk(productId, {
      include: [
        { model: ProductImage, as: "images" },
        { model: Category, as: "category" },
        { model: Subcategory, as: "subcategory" },
      ],
    });
    if (!product) {
      return res
        .status(404)
        .send(customResponse(false, 404, false, false, "Product Not Found!"));
    }
    res
      .status(200)
      .send(customResponse(true, 200, product, false, "Got Product Details"));
  } catch (error) {
    console.error("Error in getProductById:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

// ---------------------- Update Product ----------------------
export const updateProduct = async (req, res) => {
  const transaction = await db.sequelize.transaction();
  try {
    const { id } = req.params;
    const product = await Product.findByPk(id);
    if (!product) {
      return res
        .status(404)
        .send(customResponse(false, 404, false, false, "Product Not Found!"));
    }

    // If updating category/subcategory, validate
    const { categoryId, subcategoryId } = req.body;
    if (categoryId) {
      const category = await Category.findByPk(categoryId);
      if (!category) throw new Error("Invalid Category!");
    }
    if (subcategoryId) {
      const subcategory = await Subcategory.findByPk(subcategoryId);
      if (!subcategory) throw new Error("Invalid Subcategory!");
    }

    const updatedProduct = await product.update(req.body, { transaction });
    await transaction.commit();

    const productWithImages = await Product.findByPk(product.id, {
      include: [
        { model: ProductImage, as: "images" },
        { model: Category, as: "category" },
        { model: Subcategory, as: "subcategory" },
      ],
    });

    res
      .status(200)
      .send(
        customResponse(
          true,
          200,
          updatedProduct,
          false,
          "Product Updated Successfully!"
        )
      );
  } catch (error) {
    console.error("Error in updateProduct:", error);
    await transaction.rollback();
    res.status(500).json({ success: false, message: error.message });
  }
};

// ---------------------- Delete Product ----------------------
export const deleteProduct = async (req, res) => {
  try {
    const { productId } = req.params;
    const product = await Product.findByPk(productId);
    if (!product) {
      return res
        .status(404)
        .send(customResponse(false, 404, false, false, "Product Not Found!"));
    }

    await product.destroy(); // also deletes images if foreign key CASCADE
    res
      .status(200)
      .send(
        customResponse(true, 200, false, false, "Product Deleted Successfully!")
      );
  } catch (error) {
    console.error("Error in deleteProduct:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ---------------------- Restore Product ----------------------
export const restoreProduct = async (req, res) => {
  try {
    const { productId } = req.params;
    await Product.restore({ where: { id: productId } });

    const restoredProduct = await Product.findByPk(productId, {
      include: [
        { model: ProductImage, as: "images" },
        { model: Category, as: "category" },
        { model: Subcategory, as: "subcategory" },
      ],
    });

    if (!restoredProduct) {
      return res
        .status(404)
        .send(customResponse(false, 404, false, false, "Not Found!"));
    }

    return res
      .status(200)
      .send(
        customResponse(true, 200, restoredProduct, false, "Product Restored!")
      );
  } catch (error) {
    console.error("Error in restoreProduct:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
};
