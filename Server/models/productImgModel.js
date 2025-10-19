import { DataTypes } from "sequelize";

export default (sequelize) => {
  const ProductImage = sequelize.define(
    "ProductImage",
    {
      id: {
        type: DataTypes.CHAR(36),
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      product_id: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
          model: "products",
          key: "id",
        },
        onDelete: "CASCADE",
      },
      image_url: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      alt_text: {
        type: DataTypes.STRING,
      },
      is_primary: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
    },
    {
      tableName: "product_images",
      timestamps: true,
      createdAt: "createdAt",
      updatedAt: "updatedAt",
    }
  );

  // ProductImage.associate = (models) => {
  //   ProductImage.belongsTo(models.Product, {
  //     foreignKey: "product_id",
  //     as: "product",
  //   });
  // };

  return ProductImage;
};
