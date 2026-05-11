import { useState } from "react";

import {
    useNavigate,
    Link
} from "react-router-dom";

import api from "../services/api";

import "../styles/dashboard.css";

function LoginPage() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleLogin = async () => {

        try {

            const response = await api.post(
                "/login",
                formData
            );

            localStorage.setItem(
                "isLoggedIn",
                "true"
            );

            localStorage.setItem(
                "user",
                JSON.stringify(response.data.user)
            );

            navigate("/dashboard");

        } catch (error) {

            alert("Invalid Credentials");

            console.error(error);
        }
    };

    return (

        <div className="login-page">

            <div className="login-card">

                <h1>SubroTrack</h1>

                <p className="login-subtitle">
                    Claims Management System
                </p>

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                />

                <button onClick={handleLogin}>
                    Login
                </button>

                <p
                    style={{
                        color: "white",
                        textAlign: "center"
                    }}
                >

                    Don't have account?

                    <Link
                        to="/signup"
                        style={{
                            color: "#2563eb",
                            marginLeft: "5px"
                        }}
                    >
                        Signup
                    </Link>

                </p>

            </div>

        </div>
    );
}

export default LoginPage;