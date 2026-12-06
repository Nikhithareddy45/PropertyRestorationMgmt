
import { useCallback, useEffect, useState } from "react";
import api from "../../services/api";

function Reports() {
    const [reportData, setReportData] = useState({
        customers: [],
        properties: [],
        technicians: [],
        repairRequests: [],
        workOrders: []
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch report data from all five APIs
    const loadReports = useCallback(async () => {
        try {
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

            setReportData({
                customers: customers.data,
                properties: properties.data,
                technicians: technicians.data,
                repairRequests: repairRequests.data,
                workOrders: workOrders.data
            });

        } catch (err) {
            console.error(err);
            setError("Unable to load reports.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        setTimeout(()=>{
            loadReports();
        })
    }, [loadReports]);

    if (loading) {
        return <p>Loading reports...</p>;
    }

    if (error) {
        return <p className="error-message">{error}</p>;
    }

    // Calculate summary values
    const totalCustomers = reportData.customers.length;
    const totalProperties = reportData.properties.length;
    const totalTechnicians = reportData.technicians.length;
    const totalRequests = reportData.repairRequests.length;
    const totalWorkOrders = reportData.workOrders.length;

    const pendingRequests = reportData.repairRequests.filter(
        (request) => request.status === "Pending"
    ).length;

    const inProgressRequests = reportData.repairRequests.filter(
        (request) => request.status === "In Progress"
    ).length;

    const completedRequests = reportData.repairRequests.filter(
        (request) => request.status === "Completed"
    ).length;

    const completedWorkOrders = reportData.workOrders.filter(
        (order) => order.status === "Completed"
    ).length;

    const assignedWorkOrders = reportData.workOrders.filter(
        (order) => order.status === "Assigned"
    ).length;

    const inProgressWorkOrders = reportData.workOrders.filter(
        (order) => order.status === "In Progress"
    ).length;

    return (
        <div className="reports-page">

            <h2>Reports & Analytics</h2>
            <p>Overview of property restoration operations.</p>

            {/* Overall Summary */}
            <h3>Overall Summary</h3>

            <div className="reports-grid">

                <div className="report-card">
                    <h4>Total Customers</h4>
                    <h2>{totalCustomers}</h2>
                </div>

                <div className="report-card">
                    <h4>Total Properties</h4>
                    <h2>{totalProperties}</h2>
                </div>

                <div className="report-card">
                    <h4>Total Technicians</h4>
                    <h2>{totalTechnicians}</h2>
                </div>

                <div className="report-card">
                    <h4>Total Repair Requests</h4>
                    <h2>{totalRequests}</h2>
                </div>

                <div className="report-card">
                    <h4>Total Work Orders</h4>
                    <h2>{totalWorkOrders}</h2>
                </div>

            </div>

            {/* Repair Request Report */}
            <div className="report-section">
                <h3>Repair Request Report</h3>

                <div className="reports-grid">

                    <div className="report-card pending">
                        <h4>Pending Requests</h4>
                        <h2>{pendingRequests}</h2>
                    </div>

                    <div className="report-card progress">
                        <h4>In Progress Requests</h4>
                        <h2>{inProgressRequests}</h2>
                    </div>

                    <div className="report-card completed">
                        <h4>Completed Requests</h4>
                        <h2>{completedRequests}</h2>
                    </div>

                </div>
            </div>

            {/* Work Order Report */}
            <div className="report-section">
                <h3>Work Order Report</h3>

                <div className="reports-grid">

                    <div className="report-card">
                        <h4>Assigned Work Orders</h4>
                        <h2>{assignedWorkOrders}</h2>
                    </div>

                    <div className="report-card progress">
                        <h4>In Progress Work Orders</h4>
                        <h2>{inProgressWorkOrders}</h2>
                    </div>

                    <div className="report-card completed">
                        <h4>Completed Work Orders</h4>
                        <h2>{completedWorkOrders}</h2>
                    </div>

                </div>
            </div>

            {/* Detailed Repair Request Table */}
            <div className="report-section">
                <h3>Repair Request Details</h3>

                <div className="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>Request ID</th>
                                <th>Description</th>
                                <th>Damage Type</th>
                                <th>Priority</th>
                                <th>Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            {reportData.repairRequests.length === 0 ? (
                                <tr>
                                    <td colSpan="5">No repair requests found.</td>
                                </tr>
                            ) : (
                                reportData.repairRequests.map((request) => (
                                    <tr key={request.repairRequestId}>
                                        <td>{request.repairRequestId}</td>
                                        <td>{request.description}</td>
                                        <td>{request.damageType}</td>
                                        <td>{request.priority}</td>
                                        <td>{request.status}</td>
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

export default Reports;
