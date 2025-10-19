import { customResponse } from "../middleware/customeResponse.js";
import db from "../models/index.js";
const { Wishlist, Product } = db;

export const addToWishlist = async (req, res) => {
  try {
    const { product_id } = req.body;
    const user_id = req.user.id;

    const exists = await Wishlist.findOne({ where: { user_id, product_id } });
    if (exists) {
      return res
        .status(400)
        .send(
          customResponse(false, 400, null, true, "Product already in wishlist")
        );
    }

    const wishlistItem = await Wishlist.create({ user_id, product_id });

    return res
      .status(201)
      .send(
        customResponse(
          true,
          201,
          wishlistItem,
          false,
          "Product added to wishlist"
        )
      );
  } catch (error) {
    return res
      .status(500)
      .send(customResponse(false, 500, null, true, error.message));
  }
};

export const getWishlist = async (req, res) => {
  try {
    const user_id = req.user.id
    console.log("REQQ",req)

    const wishlist = await Wishlist.findAll({
      where: { user_id },
      include: [{ model: Product, as: "product" }],
    });

    return res
      .status(200)
      .send(
        customResponse(
          true,
          200,
          wishlist,
          false,
          "Wishlist fetched successfully"
        )
      );
  } catch (error) {
    return res
      .status(500)
      .send(customResponse(false, 500, null, true, error.message));
  }
};

export const removeFromWishlist = async (req, res) => {
  try {
    const { product_id } = req.params;
    const user_id = req.user.id;

    const deleted = await Wishlist.destroy({
      where: { user_id, product_id },
    });

    if (!deleted) {
      return res
        .status(404)
        .send(
          customResponse(
            false,
            404,
            null,
            true,
            "Product not found in wishlist"
          )
        );
    }

    return res
      .status(200)
      .send(
        customResponse(true, 200, null, false, "Product removed from wishlist")
      );
  } catch (error) {
    return res
      .status(500)
      .send(customResponse(false, 500, null, true, error.message));
  }
};
