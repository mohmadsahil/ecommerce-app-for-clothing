import { Op, where } from "sequelize";
import db from "../models/index.js";
import { customResponse } from "./customeResponse.js";
import jwt from "jsonwebtoken";

const Users = db.User;

export const verifyToken = async (req, res, next) => {
  let token =
    req.body?.token ||
    req.query?.token ||
    req.headers?.["token"] ||
    req.headers?.["x-access-token"]

  if (!token) {
    return res
      .status(403)
      .send(
        customResponse(
          false,
          403,
          false,
          false,
          "Token is required for Authentication"
        )
      );
  }

  try {
    const decode = jwt.verify(token, process.env.JWT_SECRET);
    const userId = decode?.id;

    const user = await Users.findOne({ where: { id: userId } });

    if (!user) {
      return res
        .status(401)
        .send(
          customResponse(
            false,
            401,
            false,
            false,
            "Unable to find the user, kindly contact admin"
          )
        );
    }

    req.user = user;
    next();
  } catch (error) {
    console.error(error);
    return res
      .status(401)
      .send(
        customResponse(false, 401, false, false, "Invalid or expired token")
      );
  }
};

