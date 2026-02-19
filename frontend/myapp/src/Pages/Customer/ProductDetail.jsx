import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Row, Col, Button, InputNumber, message, Typography, Divider, Space, Tag, Breadcrumb } from "antd";
import { ShoppingCartOutlined, ThunderboltOutlined, SafetyCertificateOutlined, TruckOutlined, LeftOutlined } from "@ant-design/icons";
import useProductById from "../../hooks/useProductById";
import { useCart } from "../../context/CartContext";

const { Title, Text, Paragraph } = Typography;

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);
  const { data: product, isLoading } = useProductById(id);

  if (isLoading) return <div style={{ textAlign: 'center', padding: '100px', fontSize: '18px' }}>Ustad, loading ho rahi hai...</div>;

  const handleAdd = () => {
    addToCart({ 
      product: product._id, 
      title: product.title, 
      price: product.price, 
      quantity: qty 
    });
    message.success("Zabardast! Cart mein add ho gaya.");
  };

  return (
    <div style={{ background: "#fbfbfb", minHeight: "100vh", padding: "20px 0" }}>
      <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "0 20px" }}>
        
        {/* 🔗 Simple Breadcrumb */}
        <Button 
          type="text" 
          icon={<LeftOutlined />} 
          onClick={() => navigate(-1)} 
          style={{ marginBottom: '20px', padding: 0 }}
        >
          Back to Shop
        </Button>

        <div style={{ background: "#fff", padding: "30px", borderRadius: "12px", boxShadow: "0 4px 20px rgba(0,0,0,0.03)" }}>
          <Row gutter={[40, 40]}>
            
            {/* 🖼️ Compact Image Section */}
            <Col xs={24} md={10}>
              <div style={{ 
                background: "#fdfdfd", 
                borderRadius: "8px", 
                padding: "20px", 
                textAlign: "center",
                border: "1px solid #f0f0f0"
              }}>
                <img 
                  src={product.image} 
                  alt={product.title} 
                  style={{ width: "100%", maxHeight: "350px", objectFit: "contain" }} 
                />
              </div>
            </Col>

            {/* 📝 Clean Info Section */}
            <Col xs={24} md={14}>
              <Space direction="vertical" size="small" style={{ width: "100%" }}>
                <Tag color="default" style={{ borderRadius: '4px', border: 'none', background: '#f0f0f0' }}>
                  Premium Collection
                </Tag>
                
                <Title level={2} style={{ margin: "10px 0 5px", fontWeight: 700 }}>
                  {product.title}
                </Title>
                
                <div style={{ marginBottom: '15px' }}>
                  <Text style={{ fontSize: '24px', fontWeight: 600, color: '#1a1a1a' }}>
                    Rs. {product.price.toLocaleString()}
                  </Text>
                  {product.stock < 5 && (
                    <Tag color="error" style={{ marginLeft: '12px', border: 'none' }}>
                      Only {product.stock} left!
                    </Tag>
                  )}
                </div>

                <Paragraph type="secondary" style={{ fontSize: '14px', lineHeight: '1.6' }}>
                  {product.description || "Elegant design meets durability. This product is crafted for those who value quality and style. Perfect for daily use and built to last."}
                </Paragraph>

                <Divider style={{ margin: '15px 0' }} />

                <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
                  <Text strong>Quantity:</Text>
                  <InputNumber 
                    min={1} 
                    max={product.stock}
                    value={qty} 
                    onChange={setQty} 
                    style={{ width: '70px', borderRadius: '4px' }} 
                  />
                </div>

                <Row gutter={12}>
                  <Col span={12}>
                    <Button 
                      type="primary" 
                      icon={<ShoppingCartOutlined />} 
                      size="large" 
                      block 
                      onClick={handleAdd}
                      style={{ 
                        height: '45px', 
                        borderRadius: '6px', 
                        fontWeight: 600, 
                        background: '#000', 
                        borderColor: '#000' 
                      }}
                    >
                      Add to Cart
                    </Button>
                  </Col>
                  <Col span={12}>
                    <Button 
                      icon={<ThunderboltOutlined />} 
                      size="large" 
                      block 
                      onClick={() => { handleAdd(); navigate("/checkout"); }}
                      style={{ height: '45px', borderRadius: '6px', fontWeight: 600 }}
                    >
                      Quick Buy
                    </Button>
                  </Col>
                </Row>

                {/* 🔒 Safe Checkout Note */}
                <div style={{ marginTop: '25px', padding: '12px', border: '1px dashed #d9d9d9', borderRadius: '8px', textAlign: 'center' }}>
                  <Space split={<Divider type="vertical" />}>
                    <Text style={{ fontSize: '12px' }}><SafetyCertificateOutlined /> Secure</Text>
                    <Text style={{ fontSize: '12px' }}><TruckOutlined /> Standard Shipping</Text>
                  </Space>
                </div>
              </Space>
            </Col>
          </Row>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;