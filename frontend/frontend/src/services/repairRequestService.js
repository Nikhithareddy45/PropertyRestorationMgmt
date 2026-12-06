
import api from "./api";

export const getRepairRequests = () => {
    return api.get("/repairrequests");
};

export const addRepairRequest = (request) => {
    return api.post("/repairrequests", request);
};

export const updateRepairRequest = (id, request) => {
    return api.put(`/repairrequests/${id}`, request);
};

export const deleteRepairRequest = (id) => {
    return api.delete(`/repairrequests/${id}`);
};
