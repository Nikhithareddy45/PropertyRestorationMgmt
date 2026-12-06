import api from "./api";

export const getWorkOrders = () => api.get("/workorders");

export const addWorkOrder = (workOrder) =>
    api.post("/workorders", workOrder);

export const updateWorkOrder = (id, workOrder) =>
    api.put(`/workorders/${id}`, workOrder);

export const deleteWorkOrder = (id) =>
    api.delete(`/workorders/${id}`);