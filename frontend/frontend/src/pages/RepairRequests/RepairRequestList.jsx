
import { useEffect, useState } from "react";

import {
    getRepairRequests,
    addRepairRequest,
    updateRepairRequest,
    deleteRepairRequest
} from "../../services/repairRequestService";

import { getProperties } from "../../services/propertyService";

function RepairRequestList() {

    const emptyForm = {
        description: "",
        damageType: "",
        priority: "Medium",
        status: "Pending",
        propertyId: ""
    };

    const [requests, setRequests] = useState([]);
    const [properties, setProperties] = useState([]);
    const [formData, setFormData] = useState(emptyForm);

    const [editingId, setEditingId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch repair requests and properties
    const fetchData = async () => {
        try {
            const [requestResponse, propertyResponse] =
                await Promise.all([
                    getRepairRequests(),
                    getProperties()
                ]);

            setRequests(requestResponse.data);
            setProperties(propertyResponse.data);
            setError("");

        } catch (err) {
            console.error(err);
            setError("Unable to load repair requests.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        setTimeout(()=>{
            fetchData();
        },2000)
    }, []);

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData(previous => ({
            ...previous,
            [name]: value
        }));
    };

    // Add or update repair request
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const request = {
                ...formData,
                propertyId: Number(formData.propertyId)
            };

            if (editingId !== null) {

                await updateRepairRequest(editingId, {
                    ...request,
                    repairRequestId: editingId
                });

            } else {

                await addRepairRequest(request);

            }

            setFormData(emptyForm);
            setEditingId(null);

            await fetchData();

        } catch (err) {
            console.error(err);
            setError("Unable to save repair request.");
        }
    };

    // Edit repair request
    const handleEdit = (request) => {

        setFormData({
            description: request.description,
            damageType: request.damageType,
            priority: request.priority,
            status: request.status,
            propertyId: String(request.propertyId)
        });

        setEditingId(request.repairRequestId);
    };

    // Delete repair request
    const handleDelete = async (id) => {

        if (!window.confirm("Are you sure you want to delete this request?")) {
            return;
        }

        try {
            await deleteRepairRequest(id);
            await fetchData();

        } catch (err) {
            console.error(err);
            setError("Unable to delete repair request.");
        }
    };

    // Cancel editing
    const handleCancel = () => {
        setFormData(emptyForm);
        setEditingId(null);
    };

    if (loading) {
        return <p>Loading repair requests...</p>;
    }

    return (
        <div className="repair-page">

            <h1>Repair Request Management</h1>

            <p>Manage property damage and repair requests.</p>

            {error && (
                <p className="error-message">{error}</p>
            )}

            {/* Repair Request Form */}

            <div className="repair-form-card">

                <h2>
                    {editingId !== null
                        ? "Edit Repair Request"
                        : "Create Repair Request"}
                </h2>

                <form onSubmit={handleSubmit}>

                    <textarea
                        name="description"
                        placeholder="Describe the damage"
                        value={formData.description}
                        onChange={handleChange}
                        required
                    />

                    <select
                        name="damageType"
                        value={formData.damageType}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Damage Type</option>
                        <option value="Water Damage">Water Damage</option>
                        <option value="Fire Damage">Fire Damage</option>
                        <option value="Electrical Damage">Electrical Damage</option>
                        <option value="Roof Damage">Roof Damage</option>
                        <option value="Structural Damage">Structural Damage</option>
                        <option value="Other">Other</option>
                    </select>

                    <select
                        name="priority"
                        value={formData.priority}
                        onChange={handleChange}
                    >
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                    </select>

                    <select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                    >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                    </select>

                    <select
                        name="propertyId"
                        value={formData.propertyId}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Property</option>

                        {properties.map(property => (
                            <option
                                key={property.propertyId}
                                value={property.propertyId}
                            >
                                {property.address} - {property.city}
                            </option>
                        ))}
                    </select>

                    <button
                        type="submit"
                        disabled={properties.length === 0}
                    >
                        {editingId !== null
                            ? "Update Request"
                            : "Create Request"}
                    </button>

                    {editingId !== null && (
                        <button
                            type="button"
                            onClick={handleCancel}
                        >
                            Cancel
                        </button>
                    )}

                </form>

                {properties.length === 0 && (
                    <p>Please add a property before creating a repair request.</p>
                )}

            </div>

            {/* Repair Request Table */}

            <div className="repair-table-card">

                <h2>Repair Requests</h2>

                <table>

                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Description</th>
                            <th>Damage Type</th>
                            <th>Priority</th>
                            <th>Status</th>
                            <th>Property</th>
                            <th>Created Date</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {requests.length === 0 ? (
                            <tr>
                                <td colSpan="8">
                                    No repair requests found.
                                </td>
                            </tr>
                        ) : (

                            requests.map(request => (

                                <tr key={request.repairRequestId}>

                                    <td>{request.repairRequestId}</td>

                                    <td>{request.description}</td>

                                    <td>{request.damageType}</td>

                                    <td>{request.priority}</td>

                                    <td>{request.status}</td>

                                    <td>
                                        {request.property?.address ??
                                            `Property #${request.propertyId}`}
                                    </td>

                                    <td>
                                        {request.createdDate
                                            ? new Date(request.createdDate)
                                                .toLocaleDateString()
                                            : "-"}
                                    </td>

                                    <td>
                                        <button
                                            onClick={() => handleEdit(request)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="delete-button"
                                            onClick={() =>
                                                handleDelete(request.repairRequestId)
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
    );
}

export default RepairRequestList;
