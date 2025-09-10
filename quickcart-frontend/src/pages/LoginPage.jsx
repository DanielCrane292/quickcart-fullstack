import { useState } from "react";
import client from "../api/client";

const LoginPage = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await client.post("/auth/login", {
                username,
                password,
            });
            const { token } = res.data;
            localStorage.setItem("token", token); // save token
            setError("");
            alert("Login successful!");
            window.location.href = "/products"; // redirect
        } catch {
            setError("Invalid username or password");
        }
    };

    return (
        <div style={{ fontFamily: "Arial, sans-serif", minHeight: "100vh" }}>
            {/* Header */}
            <div
                style={{
                    backgroundColor: "#1a73e8",
                    color: "white",
                    padding: "60px 20px",
                    textAlign: "center",
                }}
            >
                <h1 style={{ fontSize: "2.5rem", marginBottom: "10px" }}>
                    Welcome Back
                </h1>
                <p style={{ fontSize: "1.2rem" }}>
                    Please login to continue using QuickCart
                </p>
            </div>

            {/* Login Card */}
            <div
                style={{
                    display: "flex",
                    justifyContent: "center",
                    marginTop: "-40px",
                }}
            >
                <div
                    style={{
                        backgroundColor: "white",
                        padding: "40px",
                        borderRadius: "8px",
                        boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
                        width: "100%",
                        maxWidth: "400px",
                    }}
                >
                    <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Login</h2>
                    {error && (
                        <p
                            style={{
                                color: "red",
                                fontSize: "0.9rem",
                                marginBottom: "15px",
                                textAlign: "center",
                            }}
                        >
                            {error}
                        </p>
                    )}
                    <form onSubmit={handleSubmit}>
                        <div style={{ marginBottom: "15px" }}>
                            <label
                                style={{
                                    display: "block",
                                    marginBottom: "6px",
                                    fontWeight: "bold",
                                }}
                            >
                                Username
                            </label>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                style={{
                                    width: "100%",
                                    padding: "10px",
                                    border: "1px solid #ccc",
                                    borderRadius: "6px",
                                }}
                                required
                            />
                        </div>
                        <div style={{ marginBottom: "20px" }}>
                            <label
                                style={{
                                    display: "block",
                                    marginBottom: "6px",
                                    fontWeight: "bold",
                                }}
                            >
                                Password
                            </label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                style={{
                                    width: "100%",
                                    padding: "10px",
                                    border: "1px solid #ccc",
                                    borderRadius: "6px",
                                }}
                                required
                            />
                        </div>
                        <button
                            type="submit"
                            style={{
                                width: "100%",
                                padding: "12px",
                                backgroundColor: "#1a73e8",
                                color: "white",
                                border: "none",
                                borderRadius: "6px",
                                fontWeight: "bold",
                                cursor: "pointer",
                                fontSize: "1rem",
                            }}
                        >
                            Login
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
