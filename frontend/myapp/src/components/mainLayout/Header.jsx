import React, { useState } from 'react';
import {
  ProductFilled,
  UserOutlined,
  HomeFilled,
  MenuUnfoldOutlined,
  MenuFoldOutlined,
  DatabaseOutlined,
  ShoppingCartOutlined,
  LogoutOutlined // Logout icon import kiya
} from '@ant-design/icons';
import { Button, Menu, Modal, message } from 'antd'; // Modal aur message bhi mangwa liye
import { useNavigate, useLocation } from 'react-router-dom';
import '../../App.css';

const Header = () => {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Menu Items
  const items = [
    { key: '/admin', icon: <HomeFilled />, label: 'Dashboard' },
    { key: '/admin/products', icon: <ProductFilled />, label: 'Products' },
    { key: '/admin/orders', icon: <ShoppingCartOutlined />, label: 'Orders' },
    { key: '/admin/customers', icon: <UserOutlined />, label: 'Customers' },
    { key: '/admin/stock', icon: <DatabaseOutlined />, label: 'Stock' },
    { type: 'divider' }, // Ek line aa jayegi separation ke liye
    { 
      key: 'logout', 
      icon: <LogoutOutlined />, 
      label: 'Logout', 
      danger: true // Red color ho jayega
    },
  ];

  const toggleCollapsed = () => {
    setCollapsed(!collapsed);
  };

  // --- Click Handler ---
  const handleMenuClick = (e) => {
    if (e.key === 'logout') {
      // Logout Confirmation
      Modal.confirm({
        title: 'Logout',
        content: 'Are You Sure?',
        okText: 'Yes',
        cancelText: 'No',
        onOk: () => {
          localStorage.removeItem("token"); // Token saaf
          message.success("Logged out successfully! Phir milenge.");
          navigate("/login"); // Login par bhej do
        }
      });
    } else {
      navigate(e.key);
    }
  };

  return (
    <div style={{ width: collapsed ? 120 : 250, transition: 'all 0.3s' }}>
      <Button 
        type="primary" 
        onClick={toggleCollapsed} 
        style={{ borderRadius: 10, width: 50, marginBottom: 20, marginTop: 20, marginLeft: 30 }}
      >
        {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
      </Button>

      <Menu
        selectedKeys={[location.pathname]}
        mode="inline"
        theme="dark"
        inlineCollapsed={collapsed}
        items={items}
        onClick={handleMenuClick}
        style={{ 
          marginLeft: 20, 
          paddingTop: 20, 
          height: '85vh', 
          borderRadius: 20,
          borderRight: 0 
        }}
      />
    </div>
  );
};

export default Header;