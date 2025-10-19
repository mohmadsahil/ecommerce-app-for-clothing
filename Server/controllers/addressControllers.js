import { customResponse } from "../middleware/customeResponse.js";
import db from "../models/index.js";

const User = db.User;
const UserAddress = db.UserAddress;

export const createAddress = async (req, res) => {
  const user_id = req.user.id;
  try {
    const {
      address_line1,
      address_line2,
      city,
      state,
      country,
      postal_code,
      landmark,
      address_type,
    } = req.body;

    const user = await User?.findByPk(user_id);
    if (!user) {
      return res
        .status(404)
        .send(customResponse(false, 400, false, false, "User not found!"));
    }

    const newAddress = await UserAddress.create({
      user_id,
      address_line1,
      address_line2,
      city,
      state,
      country,
      postal_code,
      landmark,
      address_type,
    });

    res
      .status(201)
      .send(
        customResponse(
          true,
          201,
          newAddress,
          false,
          "Address Created Successfully!"
        )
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

export const getUserAddresses = async (req, res) => {
  try {
    const { userId } = req.params;

    const addresses = await UserAddress.findAll({
      where: { user_id: userId },
      include: [{ model: User, as: "user" }],
    });

    res
      .status(200)
      .send(
        customResponse(true, 200, addresses, false, "Address Got Successfully!")
      );
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getAddressById = async (req, res) => {
  try {
    const { id } = req.params;

    const address = await UserAddress.findByPk(id, {
      include: [{ model: User, as: "user" }],
    });

    if (!address) {
      return res
        .status(404)
        .send(customResponse(false, 400, false, false, "Address Not Found!"));
    }

    res
      .status(200)
      .send(
        customResponse(true, 200, address, false, "Address Got Successfully!")
      );
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateAddress = async (req, res) => {
  try {
    const { id } = req.params;
    const address = await UserAddress.findByPk(id);

    if (!address) {
      return res
        .status(404)
        .send(customResponse(false, 400, false, false, "Address Not Found!"));
    }

    const updatedAddress = await address.update(req.body);

    res
      .status(200)
      .send(
        customResponse(
          true,
          200,
          updatedAddress,
          false,
          "Address Updated Successfully!"
        )
      );
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteAddress = async (req, res) => {
  try {
    const { id } = req.params;

    const address = await UserAddress.findByPk(id);
    if (!address) {
      return res
        .status(404)
        .send(customResponse(false, 400, false, false, "Address Not Found!"));
    }

    await address.destroy();

    res
      .status(200)
      .send(
        customResponse(true, 200, false, false, "Address Deleted Successfully!")
      );
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
