import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/emails",
});

export const sendBulkEmail = (data) => API.post("/send", data);
export const fetchEmailHistory = () => API.get("/history");