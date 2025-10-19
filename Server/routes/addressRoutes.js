import express from "express";
import { verifyToken } from "../middleware/authToken.js";
import { createAddress, deleteAddress, getAddressById, getUserAddresses, updateAddress } from "../controllers/addressControllers.js";

const addressRouter = express.Router();
addressRouter.post("/add-address", verifyToken,createAddress);
addressRouter.get("/all-address/:userId", verifyToken,getUserAddresses);
addressRouter.get("/address/:id", verifyToken,getAddressById);
addressRouter.put("/updated-address/:id", verifyToken,updateAddress);
addressRouter.delete("/delete-address", verifyToken,deleteAddress);

export default addressRouter;   
