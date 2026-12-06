
import { useEffect, useState } from "react";

import DashboardCard from "../components/DashboardCard";
import { getDashboardData } from "../services/dashboardService";

function Dashboard() {

    const [dashboardData, setDashboardData] = useState({
        customers: [],
        properties: [],
        technicians: [],
        repairRequests: [],
        workOrders: []
    });

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {

        const fetchDashboardData = async () => {

            try {
                const data = await getDashboardData();

                setDashboardData(data);

            } catch (error) {
                console.error("Dashboard API error:", error);

                setError("Unable to load dashboard data.");

            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();

    }, []);

    if (loading) {
        return <h2>Loading dashboard...</h2>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    const cards = [
        {
            id: 1,
            title: "Total Customers",
            count: dashboardData.customers.length,
            description: "Registered customers"
        },
        {
            id: 2,
            title: "Total Properties",
            count: dashboardData.properties.length,
            description: "Registered properties"
        },
        {
            id: 3,
            title: "Total Technicians",
            count: dashboardData.technicians.length,
            description: "Registered technicians"
        },
        {
            id: 4,
            title: "Repair Requests",
            count: dashboardData.repairRequests.length,
            description: "Total repair requests"
        },
        {
            id: 5,
            title: "Pending Requests",
            count: dashboardData.repairRequests.filter(
                request => request.status === "Pending"
            ).length,
            description: "Awaiting action"
        },
        {
            id: 6,
            title: "Completed Work Orders",
            count: dashboardData.workOrders.filter(
                order => order.status === "Completed"
            ).length,
            description: "Successfully completed"
        }
    ];

    return (
        <div className="dashboard">

            <h1>Dashboard</h1>

            <p>Overview of Property Restoration Management</p>

            <div className="dashboard-grid">

                {cards.map((item) => (
                    <DashboardCard
                        key={item.id}
                        title={item.title}
                        count={item.count}
                        description={item.description}
                    />
                ))}

            </div>

        </div>
    );
}

export default Dashboard;
