import { DataTypes } from "sequelize";

export default (sequelize) => {
  const Product = sequelize.define(
    "Product",
    {
      id: {
        type: DataTypes.CHAR(36),
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      name: { type: DataTypes.STRING, allowNull: false },
      slug: { type: DataTypes.STRING, unique: true, allowNull: false },
      sku: { type: DataTypes.STRING, unique: true, allowNull: false },
      description: { type: DataTypes.TEXT },
      features: { type: DataTypes.JSON, allowNull: true },
      price: { type: DataTypes.FLOAT, allowNull: false },
      originalPrice: { type: DataTypes.FLOAT },
      discount: { type: DataTypes.INTEGER },
      brand: { type: DataTypes.STRING },
      sizes: { type: DataTypes.JSON },
      colors: { type: DataTypes.JSON },
      rating: { type: DataTypes.FLOAT, defaultValue: 0 },
      reviewCount: { type: DataTypes.INTEGER, defaultValue: 0 },
      stock: { type: DataTypes.INTEGER, defaultValue: 0 },
      status: {
        type: DataTypes.ENUM("active", "inactive", "archived"),
        defaultValue: "active",
      },

      categoryId: {
        type: DataTypes.CHAR(36),
        allowNull: true,
        references: { model: "categories", key: "id" },
        onDelete: "SET NULL",
        onUpdate: "CASCADE",
      },
      subcategoryId: {
        type: DataTypes.CHAR(36),
        allowNull: true,
        references: { model: "subcategories", key: "id" },
        onDelete: "SET NULL",
        onUpdate: "CASCADE",
      },
    },
    {
      tableName: "products",
      timestamps: true,
      createdAt: "createdAt",
      updatedAt: "updatedAt",
    }
  );

  // Product.associate = (models) => {
  //   Product.belongsTo(models.Category, { foreignKey: "categoryId", as: "category" });
  //   Product.belongsTo(models.Subcategory, { foreignKey: "subcategoryId", as: "subcategory" });
  //   Product.hasMany(models.ProductImage, { foreignKey: "product_id", as: "images" });
  // };

  return Product;
};
