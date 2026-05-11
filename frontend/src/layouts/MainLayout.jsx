import Sidebar from "../components/Sidebar";

import { useNavigate } from "react-router-dom";

function MainLayout({ children }) {

    const navigate = useNavigate();

    const handleLogout = () => {

        localStorage.removeItem(
            "isLoggedIn"
        );

        localStorage.removeItem(
            "user"
        );

        navigate("/");
    };

    return (

        <div className="app-layout">

            <Sidebar />

            <div className="main-content">

                <div className="topbar">

                    <button
                        className="logout-btn"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>

                </div>

                {children}

            </div>

        </div>
    );
}

export default MainLayout;