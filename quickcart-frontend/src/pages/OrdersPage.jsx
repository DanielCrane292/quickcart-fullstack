// src/pages/OrdersPage.jsx
import { useState } from "react";
import {
    useOrders,
    useCreateOrder,
    useDeleteOrder,
    useUpdateOrder,
} from "../hooks/useOrders";
import { useProducts } from "../hooks/useProducts";
import { useCustomers } from "../hooks/useCustomers";

const OrdersPage = () => {
    const { data: orders, isLoading, isError, error } = useOrders();
    const { data: products } = useProducts();
    const { data: customers } = useCustomers();
    const createOrder = useCreateOrder();
    const deleteOrder = useDeleteOrder();
    const updateOrder = useUpdateOrder();

    const [newOrder, setNewOrder] = useState({
        customerId: "",
        productId: "",
        quantity: 1,
    });
    const [viewOrder, setViewOrder] = useState(null);
    const [confirmDeleteId, setConfirmDeleteId] = useState(null);

    if (isLoading) return <p>Loading orders...</p>;
    if (isError) return <p>Error fetching orders: {error?.message}</p>;

    const handlePlaceOrder = () => {
        const payload = {
            customerId: newOrder.customerId ? Number(newOrder.customerId) : null,
            productId: newOrder.productId ? Number(newOrder.productId) : null,
            quantity: Number(newOrder.quantity),
        };

        if (!payload.customerId || !payload.productId) {
            alert("Please select customer and product first!");
            return;
        }

        createOrder.mutate(payload, {
            onSuccess: () => {
                alert("Order placed successfully!");
                setNewOrder({ customerId: "", productId: "", quantity: 1 });
            },
            onError: (err) => {
                const msg =
                    err.response?.data?.message ||
                    JSON.stringify(err.response?.data) ||
                    err.message;
                alert("Failed to place order: " + msg);
            },
        });
    };

    const confirmDelete = () => {
        if (confirmDeleteId) {
            deleteOrder.mutate(confirmDeleteId, {
                onSuccess: () => {
                    alert("Order deleted successfully!");
                    setConfirmDeleteId(null);
                },
                onError: (err) => {
                    const msg =
                        err.response?.data?.message ||
                        JSON.stringify(err.response?.data) ||
                        err.message;
                    alert("Failed to delete order: " + msg);
                },
            });
        }
    };

    const handleUpdateStatus = (id, status) => {
        updateOrder.mutate(
            { id, status },
            {
                onSuccess: () => {
                    console.log(`Order #${id} updated to ${status}`);
                },
                onError: (err) => {
                    const msg =
                        err.response?.data?.message ||
                        JSON.stringify(err.response?.data) ||
                        err.message;
                    alert("Failed to update order: " + msg);
                },
            }
        );
    };

    return (
        <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
            <h2 style={{ color: "#1a73e8" }}>Orders</h2>

            <table
                style={{
                    borderCollapse: "collapse",
                    width: "95%",
                    marginTop: "20px",
                    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
                }}
            >
                <thead style={{ backgroundColor: "#e6f0ff" }}>
                <tr>
                    <th style={thStyle}>Order ID</th>
                    <th style={thStyle}>Customer</th>
                    <th style={thStyle}>Date</th>
                    <th style={thStyle}>Items</th>
                    <th style={thStyle}>Total Price</th>
                    <th style={thStyle}>Status</th>
                    <th style={thStyle}>Actions</th>
                </tr>
                </thead>
                <tbody>
                {orders?.map((order) => (
                    <tr key={order.id} style={{ textAlign: "center" }}>
                        <td style={tdStyle}>{order.id}</td>
                        <td style={tdStyle}>{order.customer?.name}</td>
                        <td style={tdStyle}>
                            {new Date(order.orderDate).toLocaleString()}
                        </td>
                        <td style={tdStyle}>
                            {order.items?.map((item, idx) => (
                                <div key={idx}>
                                    {item.product?.name} x {item.quantity}
                                </div>
                            ))}
                        </td>
                        <td style={tdStyle}>${order.totalPrice?.toFixed(2)}</td>
                        <td style={tdStyle}>
                            <select
                                value={order.status}
                                onChange={(e) =>
                                    handleUpdateStatus(order.id, e.target.value)
                                }
                                style={inputStyle}
                                disabled={updateOrder.isPending}
                            >
                                <option value="Pending">Pending</option>
                                <option value="Shipped">Shipped</option>
                                <option value="Delivered">Delivered</option>
                                <option value="Cancelled">Cancelled</option>
                            </select>
                        </td>
                        <td style={tdStyle}>
                            <button
                                style={{ ...btnStyle, backgroundColor: "#1a73e8" }}
                                onClick={() => setViewOrder(order)}
                            >
                                View
                            </button>
                            <button
                                style={{
                                    ...btnStyle,
                                    backgroundColor: "#d93025",
                                    marginLeft: "10px",
                                }}
                                onClick={() => setConfirmDeleteId(order.id)}
                                disabled={deleteOrder.isPending}
                            >
                                {deleteOrder.isPending
                                    ? "Deleting..."
                                    : "Delete"}
                            </button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>

            <h3 style={{ marginTop: "30px", color: "#1a73e8" }}>Place New Order</h3>
            <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
                <select
                    value={newOrder.customerId}
                    onChange={(e) =>
                        setNewOrder({ ...newOrder, customerId: e.target.value })
                    }
                    style={inputStyle}
                >
                    <option value="">Select Customer</option>
                    {customers?.map((c) => (
                        <option key={c.customerId} value={c.customerId}>
                            {c.name}
                        </option>
                    ))}
                </select>

                <select
                    value={newOrder.productId}
                    onChange={(e) =>
                        setNewOrder({ ...newOrder, productId: e.target.value })
                    }
                    style={inputStyle}
                >
                    <option value="">Select Product</option>
                    {products?.map((p) => (
                        <option key={p.id} value={p.id}>
                            {p.name} (${p.price})
                        </option>
                    ))}
                </select>

                <input
                    placeholder="Quantity"
                    type="number"
                    value={newOrder.quantity}
                    onChange={(e) =>
                        setNewOrder({ ...newOrder, quantity: +e.target.value })
                    }
                    style={inputStyle}
                />

                <button
                    onClick={handlePlaceOrder}
                    style={{ ...btnStyle, backgroundColor: "#1a73e8" }}
                    disabled={createOrder.isPending}
                >
                    {createOrder.isPending ? "Placing..." : "Place Order"}
                </button>
            </div>

            {viewOrder && (
                <div style={overlayStyle}>
                    <div style={modalStyle}>
                        <h3>Order #{viewOrder.id}</h3>
                        <p>
                            <strong>Customer:</strong> {viewOrder.customer?.name}
                        </p>
                        <p>
                            <strong>Date:</strong>{" "}
                            {new Date(viewOrder.orderDate).toLocaleString()}
                        </p>
                        <p>
                            <strong>Items:</strong>
                        </p>
                        <ul>
                            {viewOrder.items?.map((item, idx) => (
                                <li key={idx}>
                                    {item.product?.name} x {item.quantity}
                                </li>
                            ))}
                        </ul>
                        <p>
                            <strong>Total:</strong> ${viewOrder.totalPrice?.toFixed(2)}
                        </p>
                        <p>
                            <strong>Status:</strong> {viewOrder.status}
                        </p>
                        <button
                            onClick={() => setViewOrder(null)}
                            style={{ ...btnStyle, backgroundColor: "gray" }}
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}

            {confirmDeleteId && (
                <div style={overlayStyle}>
                    <div style={modalStyle}>
                        <p>Are you sure you want to delete this order?</p>
                        <button
                            onClick={confirmDelete}
                            style={{ ...btnStyle, backgroundColor: "red" }}
                        >
                            Yes
                        </button>
                        <button
                            onClick={() => setConfirmDeleteId(null)}
                            style={{
                                ...btnStyle,
                                backgroundColor: "gray",
                                marginLeft: "10px",
                            }}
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
    alignItems: "center",
};
const modalStyle = {
    background: "white",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
    minWidth: "300px",
};

export default OrdersPage;
