
import { useEffect, useState } from "react";

import {
    getTechnicians,
    addTechnician,
    updateTechnician,
    deleteTechnician
} from "../../services/technicianService";

function TechnicianList() {
    const emptyForm = {
        name: "",
        email: "",
        phone: "",
        specialization: "",
        experienceYears: "",
        isAvailable: true
    };

    const [technicians, setTechnicians] = useState([]);
    const [formData, setFormData] = useState(emptyForm);
    const [editingId, setEditingId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchTechnicians = async () => {
        try {
            const response = await getTechnicians();
            setTechnicians(response.data);
            setError("");
        } catch (err) {
            console.error(err);
            setError("Unable to load technicians.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            fetchTechnicians();
        }, 0);

        return () => clearTimeout(timer);
    }, []);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData(previous => ({
            ...previous,
            [name]: type === "checkbox" ? checked : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const technician = {
                ...formData,
                experienceYears: Number(formData.experienceYears)
            };

            if (editingId !== null) {
                await updateTechnician(editingId, {
                    ...technician,
                    technicianId: editingId
                });
            } else {
                await addTechnician(technician);
            }

            setFormData(emptyForm);
            setEditingId(null);
            await fetchTechnicians();
        } catch (err) {
            console.error(err);
            setError("Unable to save technician.");
        }
    };

    const handleEdit = (technician) => {
        setFormData({
            name: technician.name,
            email: technician.email,
            phone: technician.phone,
            specialization: technician.specialization,
            experienceYears: String(technician.experienceYears),
            isAvailable: technician.isAvailable
        });

        setEditingId(technician.technicianId);
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this technician?")) {
            return;
        }

        try {
            await deleteTechnician(id);
            await fetchTechnicians();
        } catch (err) {
            console.error(err);
            setError("Unable to delete technician. Check whether work orders are linked to this technician.");
        }
    };

    const handleCancel = () => {
        setFormData(emptyForm);
        setEditingId(null);
    };

    if (loading) {
        return <p>Loading technicians...</p>;
    }

    return (
        <div className="technician-page">
            <h1>Technician Management</h1>
            <p>Manage your restoration technicians.</p>

            {error && <p className="error-message">{error}</p>}

            <div className="technician-form-card">
                <h2>
                    {editingId !== null ? "Edit Technician" : "Add Technician"}
                </h2>

                <form onSubmit={handleSubmit}>
                    <input
                        name="name"
                        placeholder="Technician Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                    <input
                        name="phone"
                        placeholder="Phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                    />

                    <select
                        name="specialization"
                        value={formData.specialization}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Specialization</option>
                        <option value="Plumbing">Plumbing</option>
                        <option value="Electrical">Electrical</option>
                        <option value="Painting">Painting</option>
                        <option value="Roofing">Roofing</option>
                        <option value="Carpentry">Carpentry</option>
                        <option value="General Repairs">General Repairs</option>
                    </select>

                    <input
                        type="number"
                        name="experienceYears"
                        placeholder="Experience in years"
                        min="0"
                        value={formData.experienceYears}
                        onChange={handleChange}
                        required
                    />

                    <label className="availability-label">
                        <input
                            type="checkbox"
                            name="isAvailable"
                            checked={formData.isAvailable}
                            onChange={handleChange}
                        />
                        Available for work
                    </label>

                    <button type="submit">
                        {editingId !== null ? "Update Technician" : "Add Technician"}
                    </button>

                    {editingId !== null && (
                        <button type="button" onClick={handleCancel}>
                            Cancel
                        </button>
                    )}
                </form>
            </div>

            <div className="technician-table-card">
                <h2>Technician List</h2>

                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Specialization</th>
                            <th>Experience</th>
                            <th>Availability</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {technicians.length === 0 ? (
                            <tr>
                                <td colSpan="8">No technicians found.</td>
                            </tr>
                        ) : (
                            technicians.map(technician => (
                                <tr key={technician.technicianId}>
                                    <td>{technician.technicianId}</td>
                                    <td>{technician.name}</td>
                                    <td>{technician.email}</td>
                                    <td>{technician.phone}</td>
                                    <td>{technician.specialization}</td>
                                    <td>{technician.experienceYears} years</td>
                                    <td>
                                        {technician.isAvailable
                                            ? "Available"
                                            : "Unavailable"}
                                    </td>
                                    <td>
                                        <button
                                            onClick={() => handleEdit(technician)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="delete-button"
                                            onClick={() =>
                                                handleDelete(technician.technicianId)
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

export default TechnicianList;
