
import { useEffect, useState, useCallback } from "react";

import {
    getWorkOrders,
    addWorkOrder,
    updateWorkOrder,
    deleteWorkOrder
} from "../../services/workOrderService";

import { getRepairRequests } from "../../services/repairRequestService";
import { getTechnicians } from "../../services/technicianService";

const emptyForm = {
    repairRequestId: "",
    technicianId: "",
    status: "Assigned",
    notes: "",
    completionDate: ""
};

function WorkOrderList() {

    // 1. State variables
    const [workOrders, setWorkOrders] = useState([]);
    const [repairRequests, setRepairRequests] = useState([]);
    const [technicians, setTechnicians] = useState([]);

    const [formData, setFormData] = useState(emptyForm);
    const [editingId, setEditingId] = useState(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // 2. Fetch all required data
    const fetchData = useCallback(async () => {
        const [
            workOrderResponse,
            requestResponse,
            technicianResponse
        ] = await Promise.all([
            getWorkOrders(),
            getRepairRequests(),
            getTechnicians()
        ]);

        return {
            workOrders: workOrderResponse.data,
            repairRequests: requestResponse.data,
            technicians: technicianResponse.data
        };
    }, []);

    const applyData = useCallback(({ workOrders, repairRequests, technicians }) => {
        setWorkOrders(workOrders);
        setRepairRequests(repairRequests);
        setTechnicians(technicians);
    }, []);

    // Reload data after a work order is changed
    const loadData = useCallback(async () => {
        try {
            const data = await fetchData();
            applyData(data);
        } catch (err) {
            console.error(err);
            setError("Unable to load work order data.");
        } finally {
            setLoading(false);
        }
    }, [applyData, fetchData]);

    // 3. Load data when the component first renders
    useEffect(() => {
        let cancelled = false;

        fetchData()
            .then((data) => {
                if (!cancelled) applyData(data);
            })
            .catch((err) => {
                if (!cancelled) {
                    console.error(err);
                    setError("Unable to load work order data.");
                }
            })
            .finally(() => {
                if (!cancelled) setLoading(false);
            });

        return () => {
            cancelled = true;
        };
    }, [applyData, fetchData]);

    // 4. Handle form input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));
    };

    // 5. Add or update work order
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setError("");

            const payload = {
                repairRequestId: Number(formData.repairRequestId),
                technicianId: Number(formData.technicianId),
                status: formData.status,
                notes: formData.notes,
                completionDate: formData.completionDate
                    ? `${formData.completionDate}T00:00:00`
                    : null
            };

            if (editingId !== null) {

                await updateWorkOrder(editingId, {
                    workOrderId: editingId,
                    ...payload
                });

                alert("Work order updated successfully!");

            } else {

                await addWorkOrder(payload);

                alert("Work order created successfully!");
            }

            setFormData(emptyForm);
            setEditingId(null);

            // Refresh the work order list
            setLoading(true);
            await loadData();

        } catch (err) {
            console.error(err);

            setError(
                err.response?.data?.message ||
                "Unable to save work order. Please check your details."
            );
        }
    };

    // 6. Edit work order
    const handleEdit = (workOrder) => {

        setEditingId(workOrder.workOrderId);

        setFormData({
            repairRequestId: String(workOrder.repairRequestId),
            technicianId: String(workOrder.technicianId),
            status: workOrder.status,
            notes: workOrder.notes || "",
            completionDate: workOrder.completionDate
                ? workOrder.completionDate.substring(0, 10)
                : ""
        });
    };

    // 7. Delete work order
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this work order?"
        );

        if (!confirmDelete) return;

        try {
            setError("");

            await deleteWorkOrder(id);

            alert("Work order deleted successfully!");

            setLoading(true);
            await loadData();

        } catch (err) {
            console.error(err);
            setError("Unable to delete work order.");
        }
    };

    // 8. Cancel editing
    const handleCancel = () => {
        setFormData(emptyForm);
        setEditingId(null);
        setError("");
    };

    // 9. Loading screen
    if (loading) {
        return <p>Loading work orders...</p>;
    }

    // 10. UI
    return (
        <div className="workorder-page">

            <h2>Work Order Management</h2>

            {error && (
                <p className="error-message">{error}</p>
            )}

            {/* Work Order Form */}
            <div className="workorder-form-card">

                <h3>
                    {editingId !== null
                        ? "Update Work Order"
                        : "Create Work Order"}
                </h3>

                <form onSubmit={handleSubmit}>

                    {/* Repair Request */}
                    <div className="form-group">
                        <label>Repair Request</label>

                        <select
                            name="repairRequestId"
                            value={formData.repairRequestId}
                            onChange={handleChange}
                            required
                        >
                            <option value="">
                                Select Repair Request
                            </option>

                            {repairRequests.map((request) => (
                                <option
                                    key={request.repairRequestId}
                                    value={request.repairRequestId}
                                >
                                    Request #{request.repairRequestId} -{" "}
                                    {request.description}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Technician */}
                    <div className="form-group">
                        <label>Technician</label>

                        <select
                            name="technicianId"
                            value={formData.technicianId}
                            onChange={handleChange}
                            required
                        >
                            <option value="">
                                Select Technician
                            </option>

                            {technicians
                                .filter((technician) => technician.isAvailable)
                                .map((technician) => (
                                    <option
                                        key={technician.technicianId}
                                        value={technician.technicianId}
                                    >
                                        {technician.name}
                                    </option>
                                ))}
                        </select>
                    </div>

                    {/* Status */}
                    <div className="form-group">
                        <label>Status</label>

                        <select
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                        >
                            <option value="Assigned">Assigned</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                        </select>
                    </div>

                    {/* Completion Date */}
                    <div className="form-group">
                        <label>Completion Date</label>

                        <input
                            type="date"
                            name="completionDate"
                            value={formData.completionDate}
                            onChange={handleChange}
                        />
                    </div>

                    {/* Notes */}
                    <div className="form-group">
                        <label>Notes</label>

                        <textarea
                            name="notes"
                            value={formData.notes}
                            onChange={handleChange}
                            placeholder="Enter work order notes"
                        />
                    </div>

                    <button type="submit">
                        {editingId !== null
                            ? "Update Work Order"
                            : "Create Work Order"}
                    </button>

                    {editingId !== null && (
                        <button
                            type="button"
                            onClick={handleCancel}
                            className="cancel-btn"
                        >
                            Cancel
                        </button>
                    )}

                </form>
            </div>

            {/* Work Order Table */}
            <div className="workorder-table-card">

                <h3>Work Order List</h3>

                <div className="table-wrapper">

                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Repair Request</th>
                                <th>Technician</th>
                                <th>Status</th>
                                <th>Assigned Date</th>
                                <th>Completion Date</th>
                                <th>Notes</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>

                            {workOrders.length === 0 ? (

                                <tr>
                                    <td colSpan="8">
                                        No work orders found.
                                    </td>
                                </tr>

                            ) : (

                                workOrders.map((workOrder) => (

                                    <tr key={workOrder.workOrderId}>

                                        <td>{workOrder.workOrderId}</td>

                                        <td>
                                            Request #{workOrder.repairRequestId}
                                            {workOrder.repairRequest?.description
                                                ? ` - ${workOrder.repairRequest.description}`
                                                : ""}
                                        </td>

                                        <td>
                                            {workOrder.technician?.name ||
                                                `Technician #${workOrder.technicianId}`}
                                        </td>

                                        <td>{workOrder.status}</td>

                                        <td>
                                            {workOrder.assignedDate
                                                ? new Date(
                                                    workOrder.assignedDate
                                                ).toLocaleDateString()
                                                : "-"}
                                        </td>

                                        <td>
                                            {workOrder.completionDate
                                                ? new Date(
                                                    workOrder.completionDate
                                                ).toLocaleDateString()
                                                : "-"}
                                        </td>

                                        <td>{workOrder.notes}</td>

                                        <td>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleEdit(workOrder)
                                                }
                                            >
                                                Edit
                                            </button>

                                            <button
                                                type="button"
                                                className="delete-btn"
                                                onClick={() =>
                                                    handleDelete(
                                                        workOrder.workOrderId
                                                    )
                                                }
                                            >
                                                Delete
                                            </button>
                                        </td>

                                    </tr>

                                ))

                            )}

                        </tbody>
                    </table>

                </div>
            </div>

        </div>
    );
}

export default WorkOrderList;
