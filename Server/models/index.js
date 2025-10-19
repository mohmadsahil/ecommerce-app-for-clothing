import sequelize from "../DB/connections.js";
import { Sequelize } from "sequelize";
import userModel from "./userModel.js";
import userAddressModel from "./addressModel.js";
import productsModel from "./productModel.js";
import ProductImageModel from "./productImgModel.js";
import wishlistModel from "./wishlistModel.js";
import OrderModel from "./orderModel.js";
import OrderItemModel from "./orderItemModel.js";
import CategoryModel from "./categoryModel.js";
import SubcategoryModel from "./subCategoryModel.js";

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.User = userModel(sequelize, Sequelize.DataTypes);
db.UserAddress = userAddressModel(sequelize, Sequelize.DataTypes);
db.Product = productsModel(sequelize, Sequelize.DataTypes);
db.ProductImage = ProductImageModel(sequelize, Sequelize.DataTypes);
db.Category = CategoryModel(sequelize, Sequelize.DataTypes);
db.Subcategory = SubcategoryModel(sequelize, Sequelize.DataTypes);
db.Wishlist = wishlistModel(sequelize, Sequelize.DataTypes);
db.Order = OrderModel(sequelize, Sequelize.DataTypes);
db.OrderItem = OrderItemModel(sequelize, Sequelize.DataTypes);

db.User.hasMany(db.UserAddress, { foreignKey: "user_id", as: "addresses" });
db.UserAddress.belongsTo(db.User, { foreignKey: "user_id", as: "user" });

// db.Product.hasMany(db.ProductImage, {
//   foreignKey: "product_id",
//   as: "images",
// });

db.Category.hasMany(db.Subcategory, {
  foreignKey: "categoryId",
  as: "subcategories",
});

db.Subcategory.belongsTo(db.Category, {
  foreignKey: "categoryId",
  as: "category",
});

db.Category.hasMany(db.Product, {
  foreignKey: "categoryId",
  as: "products",
});

db.Product.belongsTo(db.Category, {
  foreignKey: "categoryId",
  as: "category",
});

db.Subcategory.hasMany(db.Product, {
  foreignKey: "subcategoryId",
  as: "products",
});

db.Product.belongsTo(db.Subcategory, {
  foreignKey: "subcategoryId",
  as: "subcategory",
});

db.Product.hasMany(db.ProductImage, {
  foreignKey: "product_id",
  as: "images",
});

db.ProductImage.belongsTo(db.Product, {
  foreignKey: "product_id",
  as: "product",
});

db.Wishlist.belongsTo(db.Product, {
  foreignKey: "product_id",
  as: "product",
});

db.Wishlist.belongsTo(db.User, {
  foreignKey: "user_id",
  as: "user",
});

// Order → hasMany OrderItems
db.Order.hasMany(db.OrderItem, { foreignKey: "order_id", as: "items" });
db.OrderItem.belongsTo(db.Order, { foreignKey: "order_id", as: "order" });

// OrderItem → belongsTo Product
db.Product.hasMany(db.OrderItem, {
  foreignKey: "product_id",
  as: "orderItems",
});
db.OrderItem.belongsTo(db.Product, { foreignKey: "product_id", as: "product" });

// Order → belongsTo User
db.User.hasMany(db.Order, { foreignKey: "user_id", as: "orders" });
db.Order.belongsTo(db.User, { foreignKey: "user_id", as: "user" });

// Order → belongsTo Address
db.UserAddress.hasMany(db.Order, { foreignKey: "address_id", as: "orders" });
db.Order.belongsTo(db.UserAddress, { foreignKey: "address_id", as: "address" });

export default db;
