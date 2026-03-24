import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8000/api/v1",
});

export const getCurrent = () => API.get("/environment/current");
export const getAnomalies = () => API.get("/anomalies");