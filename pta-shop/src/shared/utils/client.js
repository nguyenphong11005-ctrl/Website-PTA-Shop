import axios from "axios";

// client.js: đổi URL chỉ sửa ở đây
const API_DOMAIN = "http://localhost:3001";
const client = axios.create({ baseURL: API_DOMAIN, timeout: 10000 });

export const get = async (path, params) => (await client.get(path, { params })).data;
export const post = async (path, body) => (await client.post(path, body)).data;
export const patch = async (path, body) => (await client.patch(path, body)).data;
export const del = async (path) => (await client.delete(path)).data;