import {
    FaUsers,
    FaBuilding,
    FaChartBar
} from "react-icons/fa";

import { Link } from "react-router-dom";

function Sidebar() {

    return (

        <div className="sidebar">

            <div className="logo">
                SubroTrack
            </div>

            <ul className="menu">

                <li>

                    <Link to="/dashboard">

                        <FaChartBar />

                        Dashboard

                    </Link>

                </li>

                <li>

                    <Link to="/users">

                        <FaUsers />

                        Users

                    </Link>

                </li>

                <li>

                    <Link to="/clients">

                        <FaBuilding />

                        Clients

                    </Link>

                </li>

            </ul>

        </div>
    );
}

export default Sidebar;