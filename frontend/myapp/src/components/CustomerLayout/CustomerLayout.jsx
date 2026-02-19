import { Outlet, Link, useNavigate } from 'react-router-dom';
import { Badge, Button, message, Space } from 'antd';
import { ShoppingCartOutlined, LogoutOutlined, HomeOutlined } from '@ant-design/icons';
import { useCart } from '../../context/CartContext.jsx'; // Cart count dynamic karne ke liye

const CustomerLayout = () => {
  const navigate = useNavigate();
  const { cart = [] } = useCart() || {}; // Cart context se data le rahe hain

  // 🔥 Logout Logic
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    message.success("Logged out successfully! Phir milte hain ustad.");
    navigate("/login");
  };

  return (
    <div>
      {/* 🚀 Global Professional Navbar */}
      <nav style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        padding: '0 50px', 
        height: '70px',
        background: '#fff', 
        boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
        position: 'sticky',
        top: 0,
        zIndex: 1000
      }}>
        {/* LOGO */}
        <Link to="/" style={{ fontSize: '24px', fontWeight: '900', color: '#1890ff', letterSpacing: '-1px' }}>
          MY <span style={{ color: '#000' }}>STORE</span>
        </Link>

        {/* NAV LINKS & ACTIONS */}
        <Space size="large">
          <Link to="/" style={{ color: '#555', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '5px' }}>
            <HomeOutlined /> Home
          </Link>
          
          <Link to="/cart">
            <Badge count={cart.length} showZero offset={[10, 0]}>
              <ShoppingCartOutlined style={{ fontSize: '22px', color: '#000' }} />
            </Badge>
          </Link>

          {/* 🛑 LOGOUT BUTTON - Simple & Direct */}
          <Button 
            type="primary" 
            danger 
            ghost
            icon={<LogoutOutlined />} 
            onClick={handleLogout}
            style={{ 
              borderRadius: '6px', 
              fontWeight: 600, 
              marginLeft: '10px',
              border: '1px solid #ff4d4f' 
            }}
          >
            Logout
          </Button>
        </Space>
      </nav>

      {/* Yahan Home ya doosre pages render honge */}
      <main style={{ minHeight: '85vh', background: '#f9f9f9' }}>
        <Outlet />
      </main>

      {/* Footer */}
      <footer style={{ 
        textAlign: 'center', 
        padding: '25px', 
        background: '#fff', 
        borderTop: '1px solid #eee',
        color: '#888'
      }}>
        © 2026 My STORE Ecommerce (COD Only)
      </footer>
    </div>
  );
};

export default CustomerLayout;