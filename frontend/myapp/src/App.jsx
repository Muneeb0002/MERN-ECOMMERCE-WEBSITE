import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";

import MainLayout from './components/mainLayout/MainLayout';
import CustomerLayout from './components/CustomerLayout/CustomerLayout';

// Admin Pages
import Dashboard from './Pages/Admin/Dashboard.jsx';
import ProductPage from './Pages/Admin/ProductPage.jsx';
import OrderPage from './Pages/Admin/OrderPage.jsx';
import CustomerPage from './Pages/Admin/CustomerPage.jsx';
import StockPage from './Pages/Admin/StockPage.jsx';

// Customer Pages
import Home from './Pages/Customer/Home.jsx';
import ProductDetail from './Pages/Customer/ProductDetail.jsx';
import Checkout from './Pages/Customer/Checkout.jsx';

// 🔐 Auth Pages
import Login from './Pages/Auth/Login.jsx';
import Register from './Pages/Auth/SignUp.jsx';

// 🛡️ PROTECTED ROUTE WRAPPER
// Ye component check karega ke token hai ya nahi
const ProtectedRoute = ({ children, role = "user" }) => {
  const token = localStorage.getItem("token");
  const adminToken = localStorage.getItem("adminToken");
  const user = JSON.parse(localStorage.getItem("user"));

  if (role === "admin") {
    // Agar admin route hai aur adminToken nahi hai, toh login par phenko
    if (!adminToken || user?.role !== "admin") {
      return <Navigate to="/login" replace />;
    }
  } else {
    // Agar user route hai aur token nahi hai, toh login par phenko
    if (!token) {
      return <Navigate to="/login" replace />;
    }
  }

  return children;
};

const router = createBrowserRouter([
  // 🔐 1️⃣ AUTH ROUTES
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register", // Login page par tumne link /signup diya tha, usay yahan register ya wahan signup karlo
    element: <Register />,
  },

  // 🛍️ 2️⃣ CUSTOMER ROUTES (Protected)
  {
    path: "/",
    element: (
      <ProtectedRoute role="user">
        <CustomerLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <Home /> },
      { path: "product/:id", element: <ProductDetail /> },
      { path: "checkout", element: <Checkout /> },
    ],
  },

  // 🛠️ 3️⃣ ADMIN ROUTES (Protected)
  {
    path: "/admin",
    element: (
      <ProtectedRoute role="admin">
        <MainLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <Dashboard /> },
      { path: "products", element: <ProductPage /> },
      { path: "orders", element: <OrderPage /> },
      { path: "customers", element: <CustomerPage /> },
      { path: "stock", element: <StockPage /> },
    ],
  },
  
  // ❗ 404 - Agar koi galat URL dale toh login ya home par bhej do
  {
    path: "*",
    element: <Navigate to="/login" replace />,
  },
]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;