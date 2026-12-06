
import { useEffect, useState } from "react";

import {
    getCustomers,
    addCustomer,
    updateCustomer,
    deleteCustomer
} from "../../services/customerService";

function CustomerList() {

    const [customers, setCustomers] = useState([]);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: ""
    });

    const [editingId, setEditingId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Get customers from backend
    const fetchCustomers = async () => {
        try {
            const response = await getCustomers();
            setCustomers(response.data);
            setError("");
        } catch (err) {
            console.error(err);
            setError("Unable to load customers.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            fetchCustomers();
        }, 0);

        return () => clearTimeout(timer);
    }, []);

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    // Add or update customer
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (editingId !== null) {
                await updateCustomer(editingId, {
                    ...formData,
                    customerId: editingId
                });
            } else {
                await addCustomer(formData);
            }

            setFormData({
                name: "",
                email: "",
                phone: ""
            });

            setEditingId(null);
            setError("");

            await fetchCustomers();

        } catch (err) {
            console.error(err);
            setError("Unable to save customer.");
        }
    };

    // Load customer details into form
    const handleEdit = (customer) => {
        setFormData({
            name: customer.name,
            email: customer.email,
            phone: customer.phone
        });

        setEditingId(customer.customerId);
    };

    // Delete customer
    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this customer?")) {
            return;
        }

        try {
            await deleteCustomer(id);
            await fetchCustomers();
            setError("");
        } catch (err) {
            console.error(err);
            setError("Unable to delete customer.");
        }
    };

    const handleCancel = () => {
        setFormData({
            name: "",
            email: "",
            phone: ""
        });

        setEditingId(null);
    };

    if (loading) {
        return <p>Loading customers...</p>;
    }

    return (
        <div className="customer-page">

            <h1>Customer Management</h1>
            <p>Manage your registered customers.</p>

            {error && <p className="error-message">{error}</p>}

            <div className="customer-form-card">

                <h2>
                    {editingId !== null ? "Edit Customer" : "Add Customer"}
                </h2>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        name="name"
                        placeholder="Customer Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="phone"
                        placeholder="Phone Number"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit">
                        {editingId !== null ? "Update Customer" : "Add Customer"}
                    </button>

                    {editingId !== null && (
                        <button
                            type="button"
                            onClick={handleCancel}
                            className="cancel-button"
                        >
                            Cancel
                        </button>
                    )}

                </form>
            </div>

            <div className="customer-table-card">

                <h2>Customer List</h2>

                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {customers.length === 0 ? (
                            <tr>
                                <td colSpan="5">No customers found.</td>
                            </tr>
                        ) : (
                            customers.map((customer) => (
                                <tr key={customer.customerId}>
                                    <td>{customer.customerId}</td>
                                    <td>{customer.name}</td>
                                    <td>{customer.email}</td>
                                    <td>{customer.phone}</td>

                                    <td>
                                        <button
                                            onClick={() => handleEdit(customer)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="delete-button"
                                            onClick={() =>
                                                handleDelete(customer.customerId)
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

export default CustomerList;
