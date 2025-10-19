import { DataTypes } from "sequelize";

export default (sequelize) => {
  const UserAddress = sequelize.define(
    "UserAddress",
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },

      user_id: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
          model: "Users",
          key: "id",
        },
        onDelete: "CASCADE",
      },

      address_line1: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notNull: { msg: "Address Line 1 is required" },
          notEmpty: { msg: "Address Line 1 cannot be empty" },
          len: {
            args: [3, 255],
            msg: "Address Line 1 must be between 3 and 255 characters",
          },
        },
      },

      address_line2: {
        type: DataTypes.STRING,
        allowNull: true,
        validate: {
          len: {
            args: [0, 255],
            msg: "Address Line 2 must not exceed 255 characters",
          },
        },
      },

      city: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notNull: { msg: "City is required" },
          notEmpty: { msg: "City cannot be empty" },
        },
      },

      state: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notNull: { msg: "State is required" },
          notEmpty: { msg: "State cannot be empty" },
        },
      },

      country: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notNull: { msg: "Country is required" },
          notEmpty: { msg: "Country cannot be empty" },
        },
      },

      postal_code: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notNull: { msg: "Postal code is required" },
          notEmpty: { msg: "Postal code cannot be empty" },
          is: {
            args: /^[0-9]{1,10}$/,
            msg: "Postal code must be between 4 and 10 digits",
          },
        },
      },

      landmark: {
        type: DataTypes.STRING,
        allowNull: true,
      },

      address_type: {
        type: DataTypes.ENUM("home", "office", "other"),
        defaultValue: "home",
        validate: {
          isIn: {
            args: [["home", "office", "other"]],
            msg: "Address type must be either home, office, or other",
          },
        },
      },
    },
    {
      tableName: "user_addresses",
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at", 
    }
  );

  return UserAddress;
};
