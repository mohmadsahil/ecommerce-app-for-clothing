import express from "express";
import { getBestDealsProducts, getTopRatedProducts } from "../controllers/commonControllers.js";

const commonRouter = express.Router();
commonRouter.get("/top-rated-products",getTopRatedProducts);
commonRouter.get("/best-deals",getBestDealsProducts);

export default commonRouter;
    