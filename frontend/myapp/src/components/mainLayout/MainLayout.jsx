import { Outlet } from 'react-router-dom';
import Header from './Header.jsx'; 
import logo from '../../images/logo.png';
import { Input, Button, Avatar, Space, Badge } from 'antd'; 
import { SearchOutlined, BellOutlined, UserOutlined } from '@ant-design/icons';

const MainLayout = () => {
    return (
        <div style={{ display: 'flex', background: '#f0f2f5', minHeight: '100vh', overflow: 'hidden' }}>
            
            {/* Left Side: Sidebar (Header Component) */}
            <Header />

            {/* Right Side: Main Content Area */}
            <div style={{ 
                flex: 1, 
                padding: '20px', 
                height: '100vh', 
                overflowY: 'auto',
                display: 'flex',
                flexDirection: 'column'
            }}>
                
                {/* 🚀 Top Navigation Bar (Sticky Logic) */}
                <div style={{
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: "center", 
                    background: '#fff', 
                    padding: '12px 25px', 
                    borderRadius: '15px', 
                    marginBottom: '25px', 
                    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                    position: 'sticky',
                    top: 0,
                    zIndex: 1000
                }}>
                    {/* Left Section: Logo & Breadcrumb Feel */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                        <img src={logo} alt="Logo" style={{ width: "35px", height: '35px', objectFit: 'contain' }} />
                        <div>
                           <h2 style={{ margin: 0, fontSize: '18px', fontWeight: '700', color: '#141414', lineHeight: 1.2 }}>
                                Admin Panel
                            </h2>
                            <span style={{ fontSize: '12px', color: '#8c8c8c' }}>Welcome back, Muneeb!</span>
                        </div>
                    </div>

                    {/* Middle: Search Bar (Enhanced) */}
                    <div style={{ display: 'flex', gap: '8px', flex: 0.6, justifyContent: 'center' }}>
                        <Input 
                            placeholder="Quick search..." 
                            prefix={<SearchOutlined style={{ color: '#bfbfbf' }} />} 
                            style={{ width: '100%', maxWidth: '400px', borderRadius: '10px', background: '#f5f5f5', border: 'none' }}
                        />
                    </div>

                    {/* Right: Notifications & Profile */}
                    <Space size="large">
                        <Badge count={5} dot>
                            <BellOutlined style={{ fontSize: '20px', color: '#595959', cursor: 'pointer' }} />
                        </Badge>
                        <Space style={{ cursor: 'pointer', background: '#f9f9f9', padding: '4px 12px', borderRadius: '20px' }}>
                            <Avatar size="small" icon={<UserOutlined />} style={{ backgroundColor: '#1890ff' }} />
                            <span style={{ fontWeight: '500', fontSize: '14px' }}>Admin</span>
                        </Space>
                    </Space>
                </div>

                {/* 📄 Page Content Area (Outlet) */}
                <div style={{ 
                    flex: 1,
                    animation: 'fadeIn 0.5s ease-in-out' // Halka sa transition effect
                }}>
                    <Outlet />
                </div>

                {/* Footer (Optional) */}
                <div style={{ textAlign: 'center', padding: '20px 0', color: '#bfbfbf', fontSize: '12px' }}>
                    ©2026 Crafted with Developers Hub Corporation
                </div>
            </div>

            {/* In-line CSS for smooth transition */}
            <style>
                {`
                    @keyframes fadeIn {
                        from { opacity: 0; transform: translateY(10px); }
                        to { opacity: 1; transform: translateY(0); }
                    }
                    /* Scrollbar Styling */
                    div::-webkit-scrollbar { width: 6px; }
                    div::-webkit-scrollbar-thumb { background: #e8e8e8; border-radius: 10px; }
                `}
            </style>
        </div>
    );
};

export default MainLayout;