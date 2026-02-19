import React, { useState } from 'react';
import { Row, Col, Card, Input, Select, Tag, Typography, Empty, message } from 'antd';
import { SearchOutlined, FireOutlined, AppstoreOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useProducts } from '../../hooks/useProducts.jsx';
import banner from '../../../src/images/bannernew.jpg';

const { Option } = Select;
const { Title, Text } = Typography;

const Home = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("All");
  const { data: products = [], isLoading } = useProducts();

  const filteredProducts = products.filter(p => 
    (category === "All" || p.category === category) &&
    (p.title.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  if (isLoading) return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '100px' }}>
      <FireOutlined spin style={{ fontSize: 40, color: '#1890ff' }} />
    </div>
  );

  return (
    <div style={{ background: '#f9f9f9', paddingBottom: '50px' }}>
      
      {/* 🏎 HERO BANNER */}
      <div style={{ 
        height: '300px', 
        backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${banner})`,
        backgroundSize: 'cover', backgroundPosition: 'center',
        display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff'
      }}>
        <Title style={{ color: '#fff', fontSize: '36px' }}>Premium Collection 2026</Title>
      </div>

      <div style={{ padding: '0 5%', maxWidth: '1200px', margin: '0 auto' }}>
        {/* 🔍 SEARCH & FILTER BAR */}
        <div style={{ 
          marginTop: '-30px', display: 'flex', gap: '10px', marginBottom: '40px',
          background: '#fff', padding: '15px', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
        }}>
          <Input 
            prefix={<SearchOutlined />} 
            placeholder="Search items..." 
            size="large" 
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ flex: 1, borderRadius: '8px' }}
          />
          <Select defaultValue="All" size="large" onChange={(val) => setCategory(val)} style={{ width: '180px' }}>
            <Option value="All">All Categories</Option>
            <Option value="Electronics">Electronics</Option>
            <Option value="Fashion">Fashion</Option>
          </Select>
        </div>

        {/* 📦 PRODUCT GRID */}
        <Title level={4} style={{ marginBottom: '20px' }}>New Arrivals</Title>
        {filteredProducts.length > 0 ? (
          <Row gutter={[16, 20]}>
            {filteredProducts.map(product => (
              <Col key={product._id} xs={12} sm={8} md={6} lg={4}>
                <Card
                  hoverable
                  style={{ borderRadius: '12px', overflow: 'hidden' }}
                  cover={<img alt={product.title} src={product.image} style={{ height: '160px', objectFit: 'contain', padding: '10px' }} />}
                  onClick={() => navigate(`/product/${product._id}`)}
                >
                  <Text strong>{product.title}</Text>
                  <div style={{ marginTop: '8px' }}><Text strong style={{ color: '#1890ff' }}>Rs. {product.price}</Text></div>
                </Card>
              </Col>
            ))}
          </Row>
        ) : <Empty /> }
      </div>
    </div>
  );
};

export default Home;