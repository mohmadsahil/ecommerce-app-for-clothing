import { useQuery } from "react-query";
import { getProductList } from "../store/service/productServices";

export const useGetAllProducts = (filter:any) => {
  return useQuery({
    queryKey: ["productsList", filter],
    queryFn: () => getProductList(filter),
    keepPreviousData: true,
  });
};
