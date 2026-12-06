
import api from "./api";

export const getTechnicians = () => {
    return api.get("/technicians");
};

export const addTechnician = (technician) => {
    return api.post("/technicians", technician);
};

export const updateTechnician = (id, technician) => {
    return api.put(`/technicians/${id}`, technician);
};

export const deleteTechnician = (id) => {
    return api.delete(`/technicians/${id}`);
};
