import express from "express";
import { findAll, registration } from "../controllers/userControllers.js";
import { verifyToken } from "../middleware/authToken.js";

const userRouter = express.Router();
userRouter.post("/register", registration);
userRouter.get("/get-all-users",verifyToken, findAll);

export default userRouter;
