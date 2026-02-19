import React from 'react';
import { Table, Tag, Select, message, Spin } from 'antd';
import { useOrders, useUpdateOrderStatus } from '../../hooks/admin/useOrders.jsx';

const OrderPage = () => {
  // 1. Backend se orders mangwaein
  const { data: orders = [], isLoading } = useOrders();

  // 2. Mutation hook use karein
  const updateStatusMutation = useUpdateOrderStatus();

  const handleStatusChange = (value, id) => {
    // 3. Database mein update bhejien
    updateStatusMutation.mutate({ id, status: value });
  };

  const columns = [
    {
      title: 'Order ID',
      dataIndex: 'orderId', // Backend mein 'orderId' hai
      key: 'orderId',
    },
    {
      title: 'Customer',
      dataIndex: ['user', 'name'], // Nested data pick karne ka sahi tareeqa
      key: 'customer',
      render: (text, record) => record.user?.name || 'Guest User'
    },
    {
      title: 'Amount',
      dataIndex: 'totalAmount', // 🔥 Yeh fix hai! JSON mein 'totalAmount' hai
      key: 'totalAmount',
      render: (val) => `Rs. ${val?.toLocaleString()}` // Paise comma ke sath dikhayega (e.g. 300,000)
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag color={
          status === 'Delivered' ? 'green' :
            status === 'Shipped' ? 'blue' :
              status === 'Pending' ? 'orange' : 'red'
        }>
          {status?.toUpperCase()}
        </Tag>
      )
    },
    {
      title: 'Update Status',
      key: 'action',
      render: (_, record) => (
        <Select
          value={record.status}
          style={{ width: 150 }}
          onChange={(val) => handleStatusChange(val, record._id)}
          loading={updateStatusMutation.isPending && updateStatusMutation.variables?.id === record._id}
        >
          <Select.Option value="Pending">Pending</Select.Option>
          <Select.Option value="Shipped">Shipped</Select.Option>
          <Select.Option value="Delivered">Delivered</Select.Option>
          <Select.Option value="Cancelled">Cancelled</Select.Option>
        </Select>
      ),
    },
  ];

  if (isLoading) return <div style={{ textAlign: 'center', padding: '50px' }}><Spin size="large" /></div>;

  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ marginBottom: '20px' }}>Order Management (Admin)</h2>
      <Table
        dataSource={orders}
        columns={columns}
        rowKey="_id"
        pagination={{ pageSize: 8 }}
      />
    </div>
  );
};

export default OrderPage;