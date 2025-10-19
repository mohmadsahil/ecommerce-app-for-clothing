import EndPoints from "../../config/EndPoints";
import { Api } from "./agents";

export const getProductList = async (filter:any) => {
  return Api.post(EndPoints.GET_ALL_PRODUCTS, { filter });
};


