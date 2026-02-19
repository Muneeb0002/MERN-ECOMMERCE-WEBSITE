import React, { useState } from "react";
import { 
  Table, Button, Space, Modal, Form, Input, InputNumber, 
  message, Select, Upload, Tag, Tooltip, Popconfirm, Image 
,Col,Row} from "antd";
import { 
  PlusOutlined, EditOutlined, DeleteOutlined, 
  UploadOutlined, SearchOutlined 
} from "@ant-design/icons";
import { 
  useProducts, useAddProduct, useDeleteProduct, useUpdateProduct 
} from "../../hooks/useProducts.jsx";

const { Option } = Select;

const ProductPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [form] = Form.useForm();

  const { data: products = [], isLoading } = useProducts();
  const addProductMutation = useAddProduct();
  const updateProductMutation = useUpdateProduct();
  const deleteProductMutation = useDeleteProduct();

  // --- Functions ---
  const showModal = (product = null) => {
    setEditingProduct(product);
    if (product) {
      form.setFieldsValue({ ...product });
    } else {
      form.resetFields();
    }
    setIsModalOpen(true);
  };

  const onFinish = (values) => {
    const formData = new FormData();
    Object.keys(values).forEach(key => {
      if (key !== 'image') formData.append(key, values[key]);
    });

    let fileToUpload = values.image?.file?.originFileObj || values.image?.file || values.image;
    if (fileToUpload) formData.append("image", fileToUpload);

    if (editingProduct) {
      updateProductMutation.mutate({ id: editingProduct._id, formData }, {
        onSuccess: () => {
          message.success("Product updated!");
          setIsModalOpen(false);
        },
        onError: (err) => message.error("Update failed"),
      });
    } else {
      if (!fileToUpload) return message.error("Image is required!");
      addProductMutation.mutate(formData, {
        onSuccess: () => {
          message.success("Product added 🔥");
          setIsModalOpen(false);
          form.resetFields();
        },
      });
    }
  };

  // --- Table Search Logic ---
  const filteredProducts = products.filter(p => 
    p.title.toLowerCase().includes(searchText.toLowerCase())
  );

  const columns = [
    { 
      title: "Product", 
      dataIndex: "image", 
      width: 80,
      render: (url) => <Image src={url} width={50} style={{borderRadius: '8px', objectFit: 'cover'}} /> 
    },
    { 
      title: "Title", 
      dataIndex: "title",
      render: (text) => <span style={{fontWeight: '600'}}>{text}</span>
    },
    { 
      title: "Category", 
      dataIndex: "category",
      render: (cat) => <Tag color="blue">{cat}</Tag>
    },
    { 
      title: "Price", 
      dataIndex: "price", 
      sorter: (a, b) => a.price - b.price,
      render: (p) => <span style={{color: '#52c41a', fontWeight: 'bold'}}>Rs. {p.toLocaleString()}</span> 
    },
    { 
      title: "Stock Status", 
      dataIndex: "stock",
      sorter: (a, b) => a.stock - b.stock,
      render: (stock) => {
        let color = stock > 10 ? 'green' : stock > 0 ? 'orange' : 'red';
        return <Tag color={color}>{stock > 0 ? `${stock} in stock` : 'Out of Stock'}</Tag>
      }
    },
    {
      title: "Actions",
      width: 120,
      render: (_, record) => (
        <Space>
          <Tooltip title="Edit">
            <Button type="text" icon={<EditOutlined />} onClick={() => showModal(record)} />
          </Tooltip>
          <Popconfirm
            title="Delete product?"
            description="Are you sure you want to delete this?"
            onConfirm={() => deleteProductMutation.mutate(record._id)}
            okText="Yes"
            cancelText="No"
          >
            <Button type="text" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ background: '#fff', padding: '24px', borderRadius: '15px' }}>
      {/* Header Section */}
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 24, alignItems: 'center' }}>
        <div>
           <h2 style={{ margin: 0 }}>Product Inventory</h2>
           <p style={{ color: '#8c8c8c', margin: 0 }}>Manage your store products and stock</p>
        </div>
        <Button type="primary" size="large" icon={<PlusOutlined />} onClick={() => showModal()} style={{borderRadius: '8px'}}>
          New Product
        </Button>
      </div>

      {/* Search Bar */}
      <Input
        placeholder="Search by product name..."
        prefix={<SearchOutlined />}
        style={{ marginBottom: 20, width: 300, borderRadius: '8px' }}
        onChange={e => setSearchText(e.target.value)}
      />

      <Table 
        dataSource={filteredProducts} 
        columns={columns} 
        rowKey="_id" 
        loading={isLoading}
        pagination={{ pageSize: 6 }}
      />

      <Modal 
        open={isModalOpen} 
        onCancel={() => setIsModalOpen(false)} 
        onOk={() => form.submit()}
        title={editingProduct ? "Update Product Details" : "Create New Product"}
        okText={editingProduct ? "Update" : "Create"}
        width={600}
      >
        <Form form={form} layout="vertical" onFinish={onFinish} style={{marginTop: 20}}>
          <Row gutter={16}>
            <Col span={24}>
              <Form.Item name="title" label="Product Title" rules={[{ required: true }]}><Input placeholder="e.g. Wireless Mouse" /></Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item name="description" label="Description" rules={[{ required: true }]}><Input.TextArea rows={3} /></Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="price" label="Price (Rs.)" rules={[{ required: true }]}><InputNumber style={{width:'100%'}} min={1}/></Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="stock" label="Stock Quantity" rules={[{ required: true }]}><InputNumber style={{width:'100%'}} min={0}/></Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item name="category" label="Category" rules={[{ required: true }]}>
                <Select placeholder="Select Category">
                  <Option value="Electronics">Electronics</Option>
                  <Option value="Fashion">Fashion</Option>
                  <Option value="Books">Books</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item name="image" label="Product Image" rules={[{ required: !editingProduct }]}>
                <Upload maxCount={1} beforeUpload={() => false} listType="picture-card">
                  <div>
                    <PlusOutlined />
                    <div style={{ marginTop: 8 }}>Upload</div>
                  </div>
                </Upload>
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>
    </div>
  );
};

export default ProductPage;