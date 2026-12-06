
import api from "./api";

export const getDashboardData = async () => {
    const [
        customers,
        properties,
        technicians,
        repairRequests,
        workOrders
    ] = await Promise.all([
        api.get("/customers"),
        api.get("/properties"),
        api.get("/technicians"),
        api.get("/repairrequests"),
        api.get("/workorders")
    ]);

    return {
        customers: customers.data,
        properties: properties.data,
        technicians: technicians.data,
        repairRequests: repairRequests.data,
        workOrders: workOrders.data
    };
};
