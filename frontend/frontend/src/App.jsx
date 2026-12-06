
import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import Dashboard from "./pages/Dashboard";
import CustomerList from "./pages/Customers/CustomerList";
import PropertyList from "./pages/Properties/PropertyList";
import TechnicianList from "./pages/Technicians/TechnicianList";
import RepairRequestList from "./pages/RepairRequests/RepairRequestList";
import WorkOrderList from "./pages/WorkOrders/WorkOrderList";
import Reports from "./pages/Reports/Reports";

function App() {
    return (
        <MainLayout>
            <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/customers" element={<CustomerList />} />
                <Route path="/technicians" element={<TechnicianList />} />
                <Route path="/repair-requests" element={<RepairRequestList />}/>
                <Route path="/properties" element={<PropertyList />} />
                <Route path="/reports" element={<Reports />} />
                <Route path="/work-orders" element={<WorkOrderList />} />
            </Routes>
        </MainLayout>
    );
}

export default App;
