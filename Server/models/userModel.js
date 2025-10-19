import { DataTypes } from "sequelize";

export default (sequelize) => {
  const User = sequelize.define(
    "User",
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },

      full_name: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: {
            msg: "Full name is required",
          },
          len: {
            args: [3, 100],
            msg: "Full name must be between 3 and 100 characters",
          },
        },
      },

      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: {
          msg: "Email already exists",
        },
        validate: {
          notEmpty: {
            msg: "Email is required",
          },
          isEmail: {
            msg: "Please provide a valid email address",
          },
        },
      },
      phone: {
        type: DataTypes.STRING,
        unique: {
          msg: "Phone number already exists",
        },
        allowNull: true,
        validate: {
          is: {
            args: /^[0-9]{10,15}$/,
            msg: "Phone number must be 10 to 15 digits",
          },
        },
      },

      password_hash: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: {
            msg: "Password is required",
          },
          len: {
            args: [6, 100],
            msg: "Password must be at least 6 characters long",
          },
        },
      },

      role: {
        type: DataTypes.ENUM("customer", "admin", "seller"),
        defaultValue: "customer",
        validate: {
          isIn: {
            args: [["customer", "admin", "seller"]],
            msg: "Role must be either customer, admin, or seller",
          },
        },
      },

      is_active: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
    },
    {
      tableName: "users",
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",  
    }
  );

  return User;
};
