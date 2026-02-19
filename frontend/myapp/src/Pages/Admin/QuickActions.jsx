import React from 'react';
import { Card, Button, Space, Typography } from 'antd';
import { PlusOutlined, UserAddOutlined, FilePdfOutlined, SettingOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const { Title } = Typography;

const QuickActions = () => {
  const navigate = useNavigate();

  return (
    <Card 
      title={<Title level={5} style={{ margin: 0 }}>Operational Shortcuts</Title>}
      style={{ borderRadius: '15px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}
    >
      <Space wrap size="middle">
        <Button 
          type="primary" 
          icon={<PlusOutlined />} 
          onClick={() => navigate('/admin/products')}
          size="large"
          style={{ borderRadius: '8px' }}
        >
          Add New Product
        </Button>
        
        <Button 
          icon={<UserAddOutlined />} 
          onClick={() => navigate('/admin/customers')}
          size="large"
          style={{ borderRadius: '8px' }}
        >
          View Customers
        </Button>

        <Button 
          icon={<FilePdfOutlined />} 
          size="large"
          style={{ borderRadius: '8px' }}
          onClick={() => window.print()}
        >
          Export Report
        </Button>

        <Button 
          icon={<SettingOutlined />} 
          size="large"
          style={{ borderRadius: '8px' }}
        >
          Store Settings
        </Button>
      </Space>
    </Card>
  );
};

export default QuickActions;