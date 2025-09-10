import { Link } from "react-router-dom";

const HomePage = () => {
    return (
        <div style={{ fontFamily: "Arial, sans-serif" }}>
            <div
                style={{
                    backgroundColor: "#1a73e8",
                    color: "white",
                    padding: "60px 20px",
                    textAlign: "center",
                }}
            >
                <h1 style={{ fontSize: "3rem", marginBottom: "20px" }}>
                    Welcome to <span style={{ fontWeight: "bold" }}>QuickCart</span>
                </h1>
                <p style={{ fontSize: "1.2rem", marginBottom: "30px" }}>
                    Your simple e-commerce platform demo.
                </p>
                <Link
                    to="/login"
                    style={{
                        padding: "12px 24px",
                        backgroundColor: "white",
                        color: "#1a73e8",
                        borderRadius: "6px",
                        textDecoration: "none",
                        fontWeight: "bold",
                        fontSize: "1rem",
                        boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                    }}
                >
                    Login →
                </Link>
            </div>

            <div
                style={{
                    display: "flex",
                    justifyContent: "center",
                    gap: "20px",
                    marginTop: "40px",
                }}
            >
                <div style={cardStyle}>
                    <h3>🛍 Easy Shopping</h3>
                    <p>Browse and add products in seconds.</p>
                </div>
                <div style={cardStyle}>
                    <h3>💳 Secure Payments</h3>
                    <p>Fast and safe checkout process.</p>
                </div>
                <div style={cardStyle}>
                    <h3>🚚 Quick Delivery</h3>
                    <p>Get your items delivered on time.</p>
                </div>
            </div>
        </div>
    );
};

const cardStyle = {
    flex: "1",
    maxWidth: "250px",
    padding: "20px",
    backgroundColor: "white",
    borderRadius: "8px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    textAlign: "center",
};

export default HomePage;
