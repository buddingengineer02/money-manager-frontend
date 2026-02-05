import axios from "axios";
import API from "./services/api";

const api = axios.create({
  baseURL: "http://localhost:5000",
  /*headers: {
    "Content-Type": "application/json",
  },*/
});
//added
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

export default API;

