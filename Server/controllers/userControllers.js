import { Op, where } from "sequelize";
import { customResponse } from "../middleware/customeResponse.js";
import db from "../models/index.js";
import { hashPassword } from "../helper/bcrypt.js";

const Users = db.User;

export const registration = async (req, res) => {
  const requiredFields = ["full_name", "email", "phone", "password_hash"];
  try {
    const existUser = await Users.findOne({
      where: {
        [Op.or]: [{ email: req.body.email }, { phone: req.body.phone }],
      },
    });

    if (existUser) {
      return res
        .status(400)
        .send(
          customResponse(
            false,
            400,
            false,
            false,
            "User already exists with same email or mobile details"
          )
        );
    }

    for (const field of requiredFields) {
      if (!req.body[field]) {
        return res
          .status(400)
          .send(
            customResponse(false, 400, false, false, `${field} is required`)
          );
      }
    }

    const encryptPassword = await hashPassword(req.body.password_hash);

    const newUser = await Users.create({
      full_name: req.body.full_name,
      email: req.body.email,
      phone: req.body.phone,
      password_hash: encryptPassword,
      role: req.body.role || "customer",
      is_active: req.body.is_active ?? true,
    });

    return res
      .status(201)
      .send(
        customResponse(true, 201, newUser, false, "User Created Successfully")
      );
  } catch (error) {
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
          false,
          error.message || "Some error occurred while creating the User."
        )
      );
  }
};

export const findAll = async (req, res) => {
  try {
    const users = await Users.findAll({ where: { is_active: true } });
    return res
      .status(200)
      .send(
        customResponse(true, 200, users, false, "Users retrieved successfully")
      );
  } catch (error) {
    return res
      .status(500)
      .send(customResponse(false, 500, false, false, error.message));
  }
};

export const findOne = async (req, res) => {
  try {
    const user = await Users.findByPk(req.params.id);
    if (!user) {
      return res
        .status(404)
        .send(customResponse(false, 404, false, false, "User not found"));
    }
    return res
      .status(200)
      .send(
        customResponse(true, 200, user, false, "User retrieved successfully")
      );
  } catch (error) {
    return res
      .status(500)
      .send(customResponse(false, 500, false, false, error.message));
  }
};

export const updateUser = async (req, res) => {
  try {
    const [updated] = await Users.update(req.body, {
      where: { id: req.params.id },
    });

    if (updated === 0) {
      return res
        .status(404)
        .send(customResponse(false, 404, false, false, "User not found"));
    }

    const updatedUser = await Users.findByPk(req.params.id);
    return res
      .status(200)
      .send(
        customResponse(
          true,
          200,
          updatedUser,
          false,
          "User updated successfully"
        )
      );
  } catch (error) {
    return res
      .status(500)
      .send(customResponse(false, 500, false, false, error.message));
  }
};

export const deleteUser = async (req, res) => {
  try {
    const getUser = await Users.findByPk(req.params.id);

    if (!getUser) {
      return res
        .status(400)
        .send(customResponse(false, 400, false, false, "User not found!"));
    }

    await Users.update(
      {
        is_active: false,
      },
      { where: { id: req.params.id } }
    );

    return res
      .status(200)
      .send(
        customResponse(true, 200, false, false, "User deleted successfully")
      );
  } catch (error) {
    return res
      .status(400)
      .send(customResponse(false, 400, false, false, error.message));
  }
};
