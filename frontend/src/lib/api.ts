import axios from "axios";

export const api = axios.create({
  baseURL: process.env.PREFLOG_API_URL ?? "http://localhost:3000",
  timeout: 8_000,
  maxRedirects: 0,
  validateStatus: (status) => (status >= 200 && status < 300) || status >= 400,
});
