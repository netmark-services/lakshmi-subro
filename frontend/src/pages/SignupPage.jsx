import { useState } from "react";

import {
    useNavigate,
    Link
} from "react-router-dom";

import api from "../services/api";

import "../styles/dashboard.css";

function SignupPage() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSignup = async () => {

        try {

            await api.post(
                "/register",
                formData
            );

            alert("Signup Success");

            navigate("/");

        } catch (error) {

            console.error(error);

            alert("Signup Failed");
        }
    };

    return (

        <div className="login-page">

            <div className="login-card">

                <h1>Create Account</h1>

                <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={formData.name}
                    onChange={handleChange}
                />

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

                <button onClick={handleSignup}>
                    Signup
                </button>

                <p
                    style={{
                        color: "white",
                        textAlign: "center",
                        marginTop: "15px"
                    }}
                >

                    Already have account?

                    <Link
                        to="/"
                        style={{
                            color: "#2563eb",
                            marginLeft: "5px"
                        }}
                    >
                        Login
                    </Link>

                </p>

            </div>

        </div>
    );
}

export default SignupPage;