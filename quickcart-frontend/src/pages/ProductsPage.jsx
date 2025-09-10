// src/pages/ProductsPage.jsx
import { useProducts, useCreateProduct, useUpdateProduct, useDeleteProduct } from "../hooks/useProducts";
import { useState } from "react";

const ProductsPage = () => {
    const { data: products, isLoading, isError, error } = useProducts();
    const createProduct = useCreateProduct();
    const updateProduct = useUpdateProduct();
    const deleteProduct = useDeleteProduct();

    const [newProduct, setNewProduct] = useState({ name: "", price: "", stockQty: "" });
    const [confirmDeleteId, setConfirmDeleteId] = useState(null);
    const [editingProduct, setEditingProduct] = useState(null);

    if (isLoading) return <p>Loading products...</p>;
    if (isError) return <p>Error fetching products: {error?.message}</p>;

    const handleAddProduct = () => {
        if (!newProduct.name.trim()) {
            alert("Product name cannot be empty");
            return;
        }
        createProduct.mutate(newProduct, {
            onSuccess: () => {
                setNewProduct({ name: "", price: 0, stockQty: 0 });
            },
        });
    };

    const handleEdit = (product) => {
        setEditingProduct({ ...product });
    };

    const handleSaveEdit = () => {
        updateProduct.mutate(editingProduct, {
            onSuccess: () => setEditingProduct(null),
        });
    };

    const handleDelete = (id) => {
        console.log("Delete button clicked, id =", id);
        setConfirmDeleteId(id);
    };

    const confirmDelete = () => {
        console.log("YES clicked, deleting id =", confirmDeleteId);
        if (confirmDeleteId != null) {
            deleteProduct.mutate(confirmDeleteId, {
                onSuccess: () => {
                    console.log("Delete success for id:", confirmDeleteId);
                    setConfirmDeleteId(null);
                },
                onError: (err) => {
                    console.error("Delete failed:", err);
                }
            });
        }
    };

    const cancelDelete = () => {
        console.log("Cancel delete");
        setConfirmDeleteId(null);
    };

    return (
        <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
            <h2 style={{ color: "#1a73e8" }}>Products</h2>

            <table style={{ borderCollapse: "collapse", width: "80%", marginTop: "20px", boxShadow: "0 4px 8px rgba(0,0,0,0.1)" }}>
                <thead style={{ backgroundColor: "#e6f0ff" }}>
                <tr>
                    <th style={thStyle}>Name</th>
                    <th style={thStyle}>Price</th>
                    <th style={thStyle}>Stock</th>
                    <th style={thStyle}>Actions</th>
                </tr>
                </thead>
                <tbody>
                {products?.map((p) => (
                    <tr key={p.id} style={{ textAlign: "center" }}>
                        <td style={tdStyle}>{p.name}</td>
                        <td style={tdStyle}>${p.price}</td>
                        <td style={tdStyle}>{p.stockQty}</td>
                        <td style={tdStyle}>
                            <button
                                onClick={() => handleEdit(p)}
                                style={{ ...btnStyle, backgroundColor: "#1a73e8" }}
                            >
                                Edit
                            </button>
                            <button
                                onClick={() => handleDelete(p.id)}
                                style={{ ...btnStyle, backgroundColor: "#d93025", marginLeft: "10px" }}
                                disabled={deleteProduct.isPending}
                            >
                                {deleteProduct.isPending ? "Deleting..." : "Delete"}
                            </button>
                        </td>
                    </tr>
                ))}

                <tr style={{ backgroundColor: "#f9f9f9", textAlign: "center" }}>
                    <td style={tdStyle}>
                        <input
                            placeholder="Name"
                            value={newProduct.name}
                            onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                            style={inputStyle}
                        />
                    </td>
                    <td style={tdStyle}>
                        <input
                            placeholder="Price"
                            type="number"
                            value={newProduct.price}
                            onChange={(e) => setNewProduct({ ...newProduct, price: +e.target.value })}
                            style={inputStyle}
                        />
                    </td>
                    <td style={tdStyle}>
                        <input
                            placeholder="Stock"
                            type="number"
                            value={newProduct.stockQty}
                            onChange={(e) => setNewProduct({ ...newProduct, stockQty: +e.target.value })}
                            style={inputStyle}
                        />
                    </td>
                    <td style={tdStyle}>
                        <button
                            onClick={handleAddProduct}
                            style={{ ...btnStyle, backgroundColor: "#1a73e8" }}
                            disabled={createProduct.isPending}
                        >
                            {createProduct.isPending ? "Adding..." : "Add"}
                        </button>
                    </td>
                </tr>
                </tbody>
            </table>

            {confirmDeleteId && (
                <div style={overlayStyle}>
                    <div style={modalStyle}>
                        <p>Are you sure you want to delete this product?</p>
                        <button onClick={confirmDelete} style={{ ...btnStyle, backgroundColor: "red" }}>Yes</button>
                        <button onClick={cancelDelete} style={{ ...btnStyle, backgroundColor: "gray", marginLeft: "10px" }}>Cancel</button>
                    </div>
                </div>
            )}

            {editingProduct && (
                <div style={overlayStyle}>
                    <div style={modalStyle}>
                        <h3>Edit Product</h3>
                        <input
                            value={editingProduct.name}
                            onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                            style={{ ...inputStyle, marginBottom: "10px" }}
                        />
                        <input
                            type="number"
                            value={editingProduct.price}
                            onChange={(e) => setEditingProduct({ ...editingProduct, price: +e.target.value })}
                            style={{ ...inputStyle, marginBottom: "10px" }}
                        />
                        <input
                            type="number"
                            value={editingProduct.stockQty}
                            onChange={(e) => setEditingProduct({ ...editingProduct, stockQty: +e.target.value })}
                            style={{ ...inputStyle, marginBottom: "10px" }}
                        />
                        <div style={{ marginTop: "10px" }}>
                            <button onClick={handleSaveEdit} style={{ ...btnStyle, backgroundColor: "green" }}>Save</button>
                            <button onClick={() => setEditingProduct(null)} style={{ ...btnStyle, backgroundColor: "gray", marginLeft: "10px" }}>Cancel</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

const thStyle = { padding: "12px", borderBottom: "2px solid #ccc", fontWeight: "bold" };
const tdStyle = { padding: "12px", borderBottom: "1px solid #ddd" };
const btnStyle = { padding: "6px 12px", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" };
const inputStyle = { padding: "6px", border: "1px solid #ccc", borderRadius: "4px", width: "90%" };
const overlayStyle = { position: "fixed", top: 0, left: 0, width: "100%", height: "100%", backgroundColor: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", alignItems: "center" };
const modalStyle = { background: "white", padding: "20px", borderRadius: "8px", boxShadow: "0 4px 8px rgba(0,0,0,0.2)", minWidth: "300px" };

export default ProductsPage;
