import axios from "axios";
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

export const userInstance = axios.create({
  baseURL: apiBaseUrl,
});
