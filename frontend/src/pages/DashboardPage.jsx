import MainLayout from "../layouts/MainLayout";

import "../styles/dashboard.css";

function DashboardPage() {

    return (

        <MainLayout>

            <div className="dashboard-header">

                <div>

                    <h1 className="dashboard-title">
                        Dashboard
                    </h1>

                    <p className="dashboard-subtitle">
                        Welcome to SubroTrack Claims System
                    </p>

                </div>

            </div>

            <div className="stats-grid">

                <div className="stat-card">

                    <h2>25</h2>

                    <p>Total Users</p>

                </div>

                <div className="stat-card">

                    <h2>12</h2>

                    <p>Total Clients</p>

                </div>

                <div className="stat-card">

                    <h2>340</h2>

                    <p>Active Claims</p>

                </div>

                <div className="stat-card">

                    <h2>$12K</h2>

                    <p>Revenue</p>

                </div>

            </div>

        </MainLayout>
    );
}

export default DashboardPage;