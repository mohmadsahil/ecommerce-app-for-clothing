import { Op, where } from "sequelize";
import { customResponse } from "../middleware/customeResponse.js";
import db from "../models/index.js";
import { comparePassword } from "../helper/bcrypt.js";
import jwt from "jsonwebtoken";

const Users = db.User;

export const login = async (req, res) => {
  try {
    const { phone, email, password_hash } = req.body;

    if ((!email || !phone) && !password_hash) {
      return res
        .status(400)
        .customResponse(
          false,
          400,
          false,
          false,
          "Email or Phone and Password are required"
        );
    }

    let whereClause = {};
    if (email) whereClause.email = email;
    if (phone) whereClause.phone = phone;

    const getUser = await Users.findOne({
      where: whereClause,
    });

    if (!getUser) {
      return res
        .status(400)
        .send(customResponse(false, 400, false, false, "User not found!"));
    }

    const isPasswwordMatch = await comparePassword(
      password_hash,
      getUser.password_hash
    );

    if (!isPasswwordMatch) {
      return res
        .status(400)
        .send(customResponse(false, 400, false, false, "Invalid Credentials!"));
    }

    const token = jwt.sign(
      { id: getUser.id, email: getUser.email, phone: getUser.phone },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );
    return res
      .status(200)
      .send(
        customResponse(
          true,
          200,
          { id: getUser.id, email: getUser.email, phone: getUser.phone, token },
          false,
          "Login Successfully!"
        )
      );
  } catch (error) {
    return res
      .status(500)
      .send(customResponse(false, 500, false, false, error.message));
  }
};
