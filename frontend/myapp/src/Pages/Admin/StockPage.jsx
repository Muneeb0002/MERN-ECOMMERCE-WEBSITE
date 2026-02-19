import React from 'react';
import { Table, Progress, Tag, Space, Typography, Spin } from 'antd';
import { useProducts } from '../../hooks/useProducts.jsx';

const { Text } = Typography;

const StockPage = () => {
  const { data: products = [], isLoading } = useProducts();

  const columns = [
    { 
      title: 'Item Name', 
      dataIndex: 'title', 
      key: 'title',
      render: (text, record) => (
        <Space direction="vertical" size={0}>
          <Text strong>{text}</Text>
          <Text type="secondary" style={{ fontSize: '12px' }}>ID: {record._id}</Text>
        </Space>
      )
    },
    { 
        title: 'Inventory Level', 
        dataIndex: 'stock', 
        key: 'stock',
        width: 300,
        render: (stock) => {
          // Logic: Agar stock 100 se zyada hai toh percent 100 dikhao
          const percent = Math.min((stock / 100) * 100, 100);
          return (
            <div style={{ width: 200 }}>
              <Progress 
                percent={percent} 
                steps={10} 
                size="small" 
                strokeColor={stock === 0 ? 'red' : stock < 10 ? '#faad14' : '#52c41a'} 
                format={() => `${stock} units`}
              />
            </div>
          )
        }
    },
    { 
      title: 'Status', 
      dataIndex: 'stock', 
      key: 'status',
      render: (stock) => {
        let color = 'green';
        let text = 'In Stock';
        
        if (stock === 0) {
          color = 'red';
          text = 'Out of Stock';
        } else if (stock < 10) {
          color = 'orange';
          text = 'Low Stock';
        }

        return <Tag color={color} style={{ borderRadius: '10px', padding: '0 10px' }}>{text.toUpperCase()}</Tag>
      }
    },
    {
      title: 'Category',
      dataIndex: 'category',
      key: 'category',
    }
  ];

  if (isLoading) return <div style={{ textAlign: 'center', padding: '50px' }}><Spin size="large" /></div>;

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ marginBottom: '20px' }}>
        <h2>Stock Inventory Control</h2>
        <Space>
          <Tag color="red">Out of Stock: {products.filter(p => p.stock === 0).length}</Tag>
          <Tag color="orange">Low Stock: {products.filter(p => p.stock > 0 && p.stock < 10).length}</Tag>
          <Tag color="green">Healthy: {products.filter(p => p.stock >= 10).length}</Tag>
        </Space>
      </div>

      <Table 
        dataSource={products} 
        columns={columns} 
        rowKey="_id" 
        pagination={{ pageSize: 10 }}
        bordered
      />
    </div>
  );
};

export default StockPage;