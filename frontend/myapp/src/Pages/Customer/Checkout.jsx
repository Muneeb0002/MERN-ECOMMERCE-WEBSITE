import React from 'react';
import { Form, Input, Button, Card, Row, Col, Typography, Divider, message, Space, Badge } from 'antd';
import { ShoppingOutlined, UserOutlined, PhoneOutlined, EnvironmentOutlined, CheckCircleFilled,ShoppingCartOutlined } from '@ant-design/icons';
import { useCart } from '../../context/CartContext';

const { Title, Text } = Typography;

const Checkout = () => {
  const { cart, setCart } = useCart();
  const [form] = Form.useForm();

  const totalAmount = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const onFinish = async (values) => {
    if (cart.length === 0) return message.error("cart is Empty!!");

    const token = localStorage.getItem("token");
    const orderData = {
      items: cart.map(item => ({ product: item.product, quantity: item.quantity })),
      shippingAddress: values,
    };

    try {
      const response = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(orderData)
      });

      const data = await response.json();

      if (response.ok) {
        message.success({
          content: 'Order Placed Successfully! 🚀',
          icon: <CheckCircleFilled style={{ color: '#52c41a' }} />,
          style: { marginTop: '10vh' }
        });

        form.resetFields();
        setCart([]);
      } else {
        message.error(data.message || "Order fail ho gaya!");
      }
    } catch (error) {
      message.error("Server connection lost!");
    }
  };

  return (
    <div style={{ background: '#f8f9fa', minHeight: '100vh', padding: '50px 0' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 20px' }}>
        
        <header style={{ textAlign: 'center', marginBottom: '40px' }}>
          <Title level={3} style={{ fontWeight: 800, letterSpacing: '-0.5px', margin: 0 }}>
            Secure Checkout
          </Title>
          <Text type="secondary">Complete your purchase by providing your delivery details</Text>
        </header>

        <Row gutter={[24, 24]}>
          {/* 📝 SHIPPING DETAILS (Left Side) */}
          <Col xs={24} md={14}>
            <Card 
              title={<span style={{ fontWeight: 700 }}><UserOutlined /> Delivery Information</span>}
              bordered={false} 
              style={{ borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}
            >
              <Form form={form} layout="vertical" onFinish={onFinish} requiredMark={false}>
                <Form.Item name="fullName" label="Full Name" rules={[{ required: true, message: 'Required' }]}>
                  <Input placeholder="Enter your full name" style={{ borderRadius: '6px' }} />
                </Form.Item>

                <Row gutter={16}>
                  <Col span={12}>
                    <Form.Item name="phone" label="Phone" rules={[{ required: true }]}>
                      <Input prefix={<PhoneOutlined style={{ color: '#d9d9d9' }} />} placeholder="03xx-xxxxxxx" style={{ borderRadius: '6px' }} />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item name="city" label="City" rules={[{ required: true }]}>
                      <Input prefix={<EnvironmentOutlined style={{ color: '#d9d9d9' }} />} placeholder="City Name" style={{ borderRadius: '6px' }} />
                    </Form.Item>
                  </Col>
                </Row>

                <Form.Item name="address" label="Street Address" rules={[{ required: true }]}>
                  <Input.TextArea rows={2} placeholder="Apartment, suite, unit, building, floor, etc." style={{ borderRadius: '6px' }} />
                </Form.Item>

                <div style={{ background: '#fffbe6', padding: '12px', borderRadius: '8px', border: '1px solid #ffe58f', marginBottom: '20px' }}>
                  <Text size="small" style={{ color: '#856404' }}>
                    <strong>Note:</strong> Currently we only support Cash on Delivery (COD).
                  </Text>
                </div>

                <Button type="primary" block size="large" htmlType="submit" 
                  style={{ height: '48px', borderRadius: '8px', fontWeight: 700, fontSize: '16px', background: '#000', borderColor: '#000' }}>
                  Complete Order
                </Button>
              </Form>
            </Card>
          </Col>

          {/* 📦 ORDER SUMMARY (Right Side) */}
          <Col xs={24} md={10}>
            <Card 
              title={<span style={{ fontWeight: 700 }}><ShoppingCartOutlined /> Summary</span>}
              bordered={false} 
              style={{ borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)', background: '#ffffff' }}
            >
              <div style={{ maxHeight: '300px', overflowY: 'auto', paddingRight: '10px' }}>
                {cart.map(item => (
                  <div key={item.product} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', alignItems: 'center' }}>
                    <Space size="middle">
                      <Badge count={item.quantity} color="#f5222d" size="small">
                        <div style={{ width: '45px', height: '45px', background: '#f0f0f0', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <ShoppingOutlined style={{ fontSize: '20px', color: '#8c8c8c' }} />
                        </div>
                      </Badge>
                      <Text strong style={{ fontSize: '13px' }}>{item.title}</Text>
                    </Space>
                    <Text strong style={{ fontSize: '13px' }}>Rs. {item.price * item.quantity}</Text>
                  </div>
                ))}
              </div>

              <Divider style={{ margin: '15px 0' }} />

              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <Text type="secondary">Subtotal</Text>
                <Text strong>Rs. {totalAmount}</Text>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                <Text type="secondary">Shipping</Text>
                <Text style={{ color: '#52c41a' }}>Calculated at next step</Text>
              </div>

              <Divider style={{ margin: '15px 0' }} />

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text strong style={{ fontSize: '18px' }}>Total</Text>
                <Title level={4} style={{ margin: 0, color: '#000' }}>Rs. {totalAmount}</Title>
              </div>
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default Checkout;