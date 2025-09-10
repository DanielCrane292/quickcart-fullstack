// src/components/Navbar.jsx
import { Link } from "react-router-dom";

const Navbar = () => {
    return (
        <nav style={{ backgroundColor: "#1a73e8", padding: "10px" }}>
            <Link to="/" style={linkStyle}>Home</Link>
            <Link to="/products" style={linkStyle}>Products</Link>
            <Link to="/orders" style={linkStyle}>Orders</Link>
            <Link to="/customers" style={linkStyle}>Customers</Link>
        </nav>
    );
};

const linkStyle = {
    marginRight: "15px",
    color: "white",
    fontWeight: "bold",
    textDecoration: "none",
};

export default Navbar;
