
import api from "./api";

export const getProperties = () => {
    return api.get("/properties");
};

export const addProperty = (property) => {
    return api.post("/properties", property);
};

export const updateProperty = (id, property) => {
    return api.put(`/properties/${id}`, property);
};

export const deleteProperty = (id) => {
    return api.delete(`/properties/${id}`);
};
