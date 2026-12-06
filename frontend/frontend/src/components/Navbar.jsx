
import { useState } from "react";

function Navbar() {
    const [showProfile, setShowProfile] = useState(false);

    return (
        <nav className="navbar">

            <div className="navbar-left">
                <div className="navbar-logo">
                    <span className="logo-icon">P</span>
                    <span>Property Restoration Management</span>
                </div>

            </div>

            <div className="navbar-right">

                <div className="navbar-status">
                    <span className="status-dot"></span>
                    System Online
                </div>

                <div className="profile-container">

                    <button
                        className="profile-button"
                        onClick={() => setShowProfile(!showProfile)}
                    >
                        <div className="profile-icon">A</div>

                        <div className="profile-details">
                            <span className="profile-name">Admin</span>
                            <span className="profile-role">Administrator</span>
                        </div>

                        <span className="dropdown-arrow">⌄</span>
                    </button>

                    {showProfile && (
                        <div className="profile-dropdown">
                            <div className="dropdown-user">
                                <strong>Admin</strong>
                                <span>Administrator</span>
                            </div>

                            <div className="dropdown-divider"></div>

                            <button
                                onClick={() => setShowProfile(false)}
                            >
                                Close Profile Menu
                            </button>
                        </div>
                    )}

                </div>

            </div>

        </nav>
    );
}

export default Navbar;
