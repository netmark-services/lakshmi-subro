import { useEffect, useState } from "react";

import api from "../services/api";

import MainLayout from "../layouts/MainLayout";

import "../styles/dashboard.css";

function ClientsPage() {

    const [clients, setClients] = useState([]);

    const [showModal, setShowModal] = useState(false);

    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        name: "",
        email: ""
    });

    useEffect(() => {
        fetchClients();
    }, []);

    const fetchClients = async () => {

        try {

            const response =
                await api.get("/clients");

            setClients(
                Array.isArray(response.data)
                    ? response.data
                    : []
            );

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

    const editClient = (client) => {

        setFormData({
            name: client.name,
            email: client.email
        });

        setEditingId(client.id);

        setShowModal(true);
    };

    const saveClient = async () => {

        try {

            if (editingId) {

                await api.put(
                    `/clients/${editingId}`,
                    formData
                );

            } else {

                await api.post(
                    "/clients",
                    formData
                );
            }

            setFormData({
                name: "",
                email: ""
            });

            setEditingId(null);

            setShowModal(false);

            fetchClients();

        } catch (error) {

            console.error(error);
        }
    };

    return (

        <MainLayout>

            <div className="page-top">

                <div>

                    <h1 className="page-title">
                        Clients
                    </h1>

                    <p className="page-subtitle">
                        Manage all insurance clients
                    </p>

                </div>

                <button
                    className="add-btn"
                    onClick={() => {

                        setFormData({
                            name: "",
                            email: ""
                        });

                        setEditingId(null);

                        setShowModal(true);
                    }}
                >
                    + Add Client
                </button>

            </div>

            <div className="modern-table-container">

                <table className="modern-table">

                    <thead>

                        <tr>

                            <th>ID</th>

                            <th>Client Name</th>

                            <th>Email</th>

                            <th>Actions</th>

                        </tr>

                    </thead>

                    <tbody>

                        {clients.map((client) => (

                            <tr key={client.id}>

                                <td>
                                    #{client.id}
                                </td>

                                <td>

                                    <div className="client-info">

                                        <div className="client-avatar">

                                            {client.name.charAt(0)}

                                        </div>

                                        <span>
                                            {client.name}
                                        </span>

                                    </div>

                                </td>

                                <td>
                                    {client.email}
                                </td>

                                <td>

                                    <button
                                        className="edit-btn"
                                        onClick={() =>
                                            editClient(client)
                                        }
                                    >
                                        Edit
                                    </button>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

            {
                showModal && (

                    <div className="modal-overlay">

                        <div className="modal-box">

                            <h2>

                                {
                                    editingId
                                        ? "Edit Client"
                                        : "Add Client"
                                }

                            </h2>

                            <input
                                type="text"
                                name="name"
                                placeholder="Client Name"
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

                            <div className="modal-actions">

                                <button
                                    className="cancel-btn"
                                    onClick={() => {

                                        setShowModal(false);

                                        setEditingId(null);
                                    }}
                                >
                                    Cancel
                                </button>

                                <button
                                    className="save-btn"
                                    onClick={saveClient}
                                >

                                    {
                                        editingId
                                            ? "Update Client"
                                            : "Save Client"
                                    }

                                </button>

                            </div>

                        </div>

                    </div>

                )
            }

        </MainLayout>
    );
}

export default ClientsPage;