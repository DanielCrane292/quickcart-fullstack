// src/pages/CustomersPage.jsx
import { useCustomers, useDeleteCustomer, useCreateCustomer } from "../hooks/useCustomers";
import { useState } from "react";

const CustomersPage = () => {
    const { data: customers, isLoading, isError, error } = useCustomers();
    const deleteCustomer = useDeleteCustomer();
    const createCustomer = useCreateCustomer();

    const [viewCustomer, setViewCustomer] = useState(null);
    const [confirmDeleteId, setConfirmDeleteId] = useState(null);

    // local state for add new customer
    const [newCustomer, setNewCustomer] = useState({
        name: "",
        email: ""
    });

    if (isLoading) return <p>Loading customers...</p>;
    if (isError) return <p>Error fetching customers: {error?.message}</p>;

    const calculateTotalSpent = (orders) => {
        if (!orders || orders.length === 0) return 0;
        return orders.reduce((sum, o) => sum + (o.totalPrice || 0), 0);
    };

    const getLastOrderDate = (orders) => {
        if (!orders || orders.length === 0) return "-";
        const latest = orders.reduce((latest, o) => {
            const date = new Date(o.orderDate);
            return date > latest ? date : latest;
        }, new Date(0));
        return latest.toLocaleString();
    };

    const confirmDelete = () => {
        if (confirmDeleteId) {
            deleteCustomer.mutate(confirmDeleteId, {
                onSuccess: () => setConfirmDeleteId(null),
            });
        }
    };

    const handleAddCustomer = () => {
        if (!newCustomer.name || !newCustomer.email) {
            alert("Please enter name and email!");
            return;
        }
        createCustomer.mutate(newCustomer, {
            onSuccess: () => {
                setNewCustomer({ name: "", email: "" });
            },
            onError: (err) => {
                const msg =
                    err.response?.data?.message ||
                    JSON.stringify(err.response?.data) ||
                    err.message;
                alert("Failed to add customer: " + msg);
            },
        });
    };

    return (
        <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
            <h2 style={{ color: "#1a73e8" }}>Customers</h2>

            <table
                style={{
                    borderCollapse: "collapse",
                    width: "90%",
                    marginTop: "20px",
                    boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
                }}
            >
                <thead style={{ backgroundColor: "#e6f0ff" }}>
                <tr>
                    <th style={thStyle}>ID</th>
                    <th style={thStyle}>Name</th>
                    <th style={thStyle}>Email</th>
                    <th style={thStyle}>Orders Count</th>
                    <th style={thStyle}>Total Spent</th>
                    <th style={thStyle}>Last Order Date</th>
                    <th style={thStyle}>Actions</th>
                </tr>
                </thead>
                <tbody>
                {customers?.map((c) => (
                    <tr key={c.customerId} style={{ textAlign: "center" }}>
                        <td style={tdStyle}>{c.customerId}</td>
                        <td style={tdStyle}>{c.name}</td>
                        <td style={tdStyle}>{c.email}</td>
                        <td style={tdStyle}>{c.orders?.length || 0}</td>
                        <td style={tdStyle}>${calculateTotalSpent(c.orders).toFixed(2)}</td>
                        <td style={tdStyle}>{getLastOrderDate(c.orders)}</td>
                        <td style={tdStyle}>
                            <button
                                style={{ ...btnStyle, backgroundColor: "#1a73e8" }}
                                onClick={() => setViewCustomer(c)}
                            >
                                View
                            </button>
                            <button
                                style={{ ...btnStyle, backgroundColor: "#d93025", marginLeft: "10px" }}
                                onClick={() => setConfirmDeleteId(c.customerId)}
                                disabled={deleteCustomer.isPending}
                            >
                                {deleteCustomer.isPending ? "Deleting..." : "Delete"}
                            </button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>

            {/* Add New Customer Form */}
            <h3 style={{ marginTop: "30px", color: "#1a73e8" }}>Add New Customer</h3>
            <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
                <input
                    placeholder="Name"
                    value={newCustomer.name}
                    onChange={(e) => setNewCustomer({ ...newCustomer, name: e.target.value })}
                    style={inputStyle}
                />
                <input
                    placeholder="Email"
                    value={newCustomer.email}
                    onChange={(e) => setNewCustomer({ ...newCustomer, email: e.target.value })}
                    style={inputStyle}
                />
                <button
                    onClick={handleAddCustomer}
                    style={{ ...btnStyle, backgroundColor: "#1a73e8" }}
                    disabled={createCustomer.isPending}
                >
                    {createCustomer.isPending ? "Adding..." : "Add Customer"}
                </button>
            </div>

            {/* View Orders Modal */}
            {viewCustomer && (
                <div style={overlayStyle}>
                    <div style={modalStyle}>
                        <h3>Orders for {viewCustomer.name}</h3>
                        {viewCustomer.orders?.length > 0 ? (
                            <ul>
                                {viewCustomer.orders.map((o) => (
                                    <li key={o.id}>
                                        Order #{o.id} - ${o.totalPrice} - {o.status} (
                                        {new Date(o.orderDate).toLocaleString()})
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p>No orders found.</p>
                        )}
                        <button
                            onClick={() => setViewCustomer(null)}
                            style={{ ...btnStyle, backgroundColor: "gray", marginTop: "10px" }}
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}

            {/* Confirm Delete Modal */}
            {confirmDeleteId && (
                <div style={overlayStyle}>
                    <div style={modalStyle}>
                        <p>Are you sure you want to delete this customer?</p>
                        <button
                            onClick={confirmDelete}
                            style={{ ...btnStyle, backgroundColor: "red" }}
                        >
                            Yes
                        </button>
                        <button
                            onClick={() => setConfirmDeleteId(null)}
                            style={{ ...btnStyle, backgroundColor: "gray", marginLeft: "10px" }}
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

const thStyle = {
    padding: "12px",
    borderBottom: "2px solid #ccc",
    fontWeight: "bold",
};

const tdStyle = {
    padding: "12px",
    borderBottom: "1px solid #ddd",
};

const btnStyle = {
    padding: "6px 12px",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
};

const inputStyle = {
    padding: "6px",
    border: "1px solid #ccc",
    borderRadius: "4px",
    width: "200px",
};

const overlayStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
};

const modalStyle = {
    background: "white",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
    minWidth: "300px"
};

export default CustomersPage;
