import axios from "axios";
import type { Product } from "../types/product";

export const getProducts = async (): Promise<Product[]> => {
  const res = await axios.get("https://dummyjson.com/products?limit=194");
  return res.data.products;
};