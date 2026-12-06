
import { useEffect, useState } from "react";

import {
    getProperties,
    addProperty,
    updateProperty,
    deleteProperty
} from "../../services/propertyService";

import { getCustomers } from "../../services/customerService";

function PropertyList() {
    const emptyForm = {
        address: "",
        city: "",
        state: "",
        propertyType: "",
        customerId: ""
    };

    const [properties, setProperties] = useState([]);
    const [customers, setCustomers] = useState([]);
    const [formData, setFormData] = useState(emptyForm);
    const [editingId, setEditingId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchData = async () => {
        try {
            const [propertyResponse, customerResponse] =
                await Promise.all([
                    getProperties(),
                    getCustomers()
                ]);

            setProperties(propertyResponse.data);
            setCustomers(customerResponse.data);
            setError("");
        } catch (err) {
            console.error(err);
            setError("Unable to load properties or customers.");
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        const timer = setTimeout(() => {
            fetchData();
        }, 0);

        return () => clearTimeout(timer);
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData(previous => ({
            ...previous,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const property = {
                ...formData,
                customerId: Number(formData.customerId)
            };

            if (editingId !== null) {
                await updateProperty(editingId, {
                    ...property,
                    propertyId: editingId
                });
            } else {
                await addProperty(property);
            }

            setFormData(emptyForm);
            setEditingId(null);
            await fetchData();
        } catch (err) {
            console.error(err);
            setError("Unable to save property.");
        }
    };

    const handleEdit = (property) => {
        setFormData({
            address: property.address,
            city: property.city,
            state: property.state,
            propertyType: property.propertyType,
            customerId: String(property.customerId)
        });

        setEditingId(property.propertyId);
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this property?")) {
            return;
        }

        try {
            await deleteProperty(id);
            await fetchData();
        } catch (err) {
            console.error(err);
            setError("Unable to delete property. Check whether repair requests are linked to it.");
        }
    };

    const handleCancel = () => {
        setFormData(emptyForm);
        setEditingId(null);
    };

    if (loading) {
        return <p>Loading properties...</p>;
    }

    return (
        <div className="property-page">
            <h1>Property Management</h1>
            <p>Manage customer properties.</p>

            {error && <p className="error-message">{error}</p>}

            <div className="property-form-card">
                <h2>
                    {editingId !== null ? "Edit Property" : "Add Property"}
                </h2>

                <form onSubmit={handleSubmit}>
                    <input
                        name="address"
                        placeholder="Property Address"
                        value={formData.address}
                        onChange={handleChange}
                        required
                    />

                    <input
                        name="city"
                        placeholder="City"
                        value={formData.city}
                        onChange={handleChange}
                        required
                    />

                    <input
                        name="state"
                        placeholder="State"
                        value={formData.state}
                        onChange={handleChange}
                        required
                    />

                    <select
                        name="propertyType"
                        value={formData.propertyType}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Property Type</option>
                        <option value="Residential">Residential</option>
                        <option value="Commercial">Commercial</option>
                        <option value="Industrial">Industrial</option>
                    </select>

                    <select
                        name="customerId"
                        value={formData.customerId}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Customer</option>

                        {customers.map(customer => (
                            <option
                                key={customer.customerId}
                                value={customer.customerId}
                            >
                                {customer.name}
                            </option>
                        ))}
                    </select>

                    <button type="submit" disabled={customers.length === 0}>
                        {editingId !== null ? "Update Property" : "Add Property"}
                    </button>

                    {editingId !== null && (
                        <button type="button" onClick={handleCancel}>
                            Cancel
                        </button>
                    )}
                </form>

                {customers.length === 0 && (
                    <p>Add a customer before creating a property.</p>
                )}
            </div>

            <div className="property-table-card">
                <h2>Property List</h2>

                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Address</th>
                            <th>City</th>
                            <th>State</th>
                            <th>Type</th>
                            <th>Customer</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {properties.length === 0 ? (
                            <tr>
                                <td colSpan="7">No properties found.</td>
                            </tr>
                        ) : (
                            properties.map(property => (
                                <tr key={property.propertyId}>
                                    <td>{property.propertyId}</td>
                                    <td>{property.address}</td>
                                    <td>{property.city}</td>
                                    <td>{property.state}</td>
                                    <td>{property.propertyType}</td>
                                    <td>
                                        {property.customer?.name ??
                                            `Customer #${property.customerId}`}
                                    </td>
                                    <td>
                                        <button
                                            onClick={() => handleEdit(property)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="delete-button"
                                            onClick={() =>
                                                handleDelete(property.propertyId)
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

export default PropertyList;
