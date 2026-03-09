import axios from "axios"

const API = axios.create({
  baseURL: "http://localhost:3000"
})

export const getProperties = () => API.get("/properties")

export const updateProperty = (id,data) =>
  API.patch(`/properties/${id}`,data)