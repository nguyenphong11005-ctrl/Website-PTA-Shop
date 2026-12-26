import { get, post, patch, del } from "../utils/client";
// productApi.js: mẫu để viết orderApi.js, stockApi.js...
export const getProductList = () => get("/products");
export const createProduct = (data) => post("/products", data);
export const editProduct = (id, data) => patch(`/products/${id}`, data);
export const deleteProduct = (id) => del(`/products/${id}`);