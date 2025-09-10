// src/App.jsx
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import OrdersPage from "./pages/OrdersPage";
import CustomersPage from "./pages/CustomersPage";
import LoginPage from "./pages/LoginPage";

function Layout() {
    return (
        <div style={{ padding: "20px" }}>
            <Navbar />
            <Outlet />
        </div>
    );
}

function App() {
    const router = createBrowserRouter([
        {
            path: "/",
            element: <Layout />,
            children: [
                { index: true, element: <HomePage /> },
                { path: "products", element: <ProductsPage /> },
                { path: "orders", element: <OrdersPage /> },
                { path: "customers", element: <CustomersPage /> },

            ],
        },
        {
            path: "/login",
            element: <LoginPage />,
        },
    ]);

    return <RouterProvider router={router} />;
}

export default App;
