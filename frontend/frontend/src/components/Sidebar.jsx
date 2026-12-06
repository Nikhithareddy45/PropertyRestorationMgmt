
import { NavLink } from "react-router-dom";

function Sidebar() {

    const menuItems = [
        { path: "/", label: "Dashboard", icon: "▦", end: true },
        { path: "/customers", label: "Customers", icon: "♙" },
        { path: "/properties", label: "Properties", icon: "⌂" },
        { path: "/technicians", label: "Technicians", icon: "⚒" },
        { path: "/repair-requests", label: "Repair Requests", icon: "▤" },
        { path: "/work-orders", label: "Work Orders", icon: "☷" },
        { path: "/reports", label: "Reports & Analytics", icon: "▥" }
    ];

    return (
        <aside className="sidebar">

            <div className="sidebar-heading">
                <span className="sidebar-heading-title">WORKSPACE</span>
            </div>

            <nav className="sidebar-menu">

                {menuItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        end={item.end}
                        className={({ isActive }) =>
                            isActive
                                ? "sidebar-link active"
                                : "sidebar-link"
                        }
                    >
                        <span className="sidebar-icon">
                            {item.icon}
                        </span>

                        <span>{item.label}</span>
                    </NavLink>
                ))}

            </nav>

            <div className="sidebar-footer">
                <div className="sidebar-footer-icon">P</div>

                <div>
                    <strong>Property Restoration Management</strong>
                    <span>Management System</span>
                </div>
            </div>

        </aside>
    );
}

export default Sidebar;
