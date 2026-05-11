import { useEffect, useState } from "react";

import api from "../services/api";

import MainLayout from "../layouts/MainLayout";

import "../styles/dashboard.css";

function UsersPage() {

    const [users, setUsers] = useState([]);

    const [showModal, setShowModal] = useState(false);

    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        role: ""
    });

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {

        try {

            const response = await api.get("/users");

            setUsers(response.data);

        } catch (error) {

            console.error(error);
        }
    };

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const openAddModal = () => {

        setEditingId(null);

        setFormData({
            name: "",
            email: "",
            role: ""
        });

        setShowModal(true);
    };

    const editUser = (user) => {

        setEditingId(user.id);

        setFormData({
            name: user.name,
            email: user.email,
            role: user.role
        });

        setShowModal(true);
    };

    const saveUser = async () => {

        try {

            if (editingId) {

                await api.put(
                    `/users/${editingId}`,
                    formData
                );

            } else {

                await api.post(
                    "/users",
                    formData
                );
            }

            fetchUsers();

            setShowModal(false);

        } catch (error) {

            console.error(error);
        }
    };

    return (

        <MainLayout>

            <div className="page-top">

                <div className="page-heading">

                    <h1 className="page-title">
                        Users
                    </h1>

                    <p className="page-subtitle">
                        Manage all system users
                    </p>

                </div>

                <button
                    className="add-btn"
                    onClick={openAddModal}
                >
                    + Add User
                </button>

            </div>

            <div className="modern-table-container">

                <table className="modern-table">

                    <thead>

                        <tr>

                            <th>Name</th>

                            <th>Email</th>

                            <th>Role</th>

                            <th>Actions</th>

                        </tr>

                    </thead>

                    <tbody>

                        {users.map((user) => (

                            <tr key={user.id}>

                                <td>

                                    <div className="client-info">

                                        <div className="client-avatar">

                                            {user.name.charAt(0)}

                                        </div>

                                        {user.name}

                                    </div>

                                </td>

                                <td>{user.email}</td>

                                <td>

                                    <span className="role-badge">

                                        {user.role}

                                    </span>

                                </td>

                                <td>

                                    <button
                                        className="edit-btn"
                                        onClick={() => editUser(user)}
                                    >
                                        Edit
                                    </button>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

            {showModal && (

                <div className="modal-overlay">

                    <div className="modal-box">

                        <h2>

                            {editingId
                                ? "Edit User"
                                : "Add User"}

                        </h2>

                        <input
                            type="text"
                            name="name"
                            placeholder="User Name"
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
                            type="text"
                            name="role"
                            placeholder="Role"
                            value={formData.role}
                            onChange={handleChange}
                        />

                        <div className="modal-actions">

                            <button
                                className="cancel-btn"
                                onClick={() => setShowModal(false)}
                            >
                                Cancel
                            </button>

                            <button
                                className="save-btn"
                                onClick={saveUser}
                            >
                                Save User
                            </button>

                        </div>

                    </div>

                </div>
            )}

        </MainLayout>
    );
}

export default UsersPage;