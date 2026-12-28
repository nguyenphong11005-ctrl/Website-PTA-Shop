import axios from "axios";

// web.js: đổi URL chỉ sửa ở đây
const API_DOMAIN = "http://localhost:3001";
const web = axios.create({ baseURL: API_DOMAIN, timeout: 10000 });

export const get = async (path, params) => (await web.get(path, { params })).data;
export const post = async (path, body) => (await web.post(path, body)).data;
export const patch = async (path, body) => (await web.patch(path, body)).data;
export const del = async (path) => (await web.delete(path)).data;