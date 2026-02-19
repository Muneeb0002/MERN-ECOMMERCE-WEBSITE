import React, { useState } from 'react';
import { Table, Avatar, Tag, Input, Space, Spin } from 'antd';
import { UserOutlined, SearchOutlined } from '@ant-design/icons';
import { useUsers } from '../../hooks/useUsers.jsx';
import dayjs from 'dayjs'; // Date format karne ke liye

const { Search } = Input;

const CustomerPage = () => {
  const { data: users = [], isLoading } = useUsers();
  const [searchText, setSearchText] = useState('');

  // Search logic (Client side filter for quick search)
  const filteredUsers = users.filter(user => 
    user.email.toLowerCase().includes(searchText.toLowerCase()) ||
    user.name.toLowerCase().includes(searchText.toLowerCase())
  );

  const columns = [
    { 
      title: 'User', 
      dataIndex: 'name', 
      key: 'name', 
      render: (text, record) => (
        <Space>
          <Avatar style={{ backgroundColor: record.role === 'admin' ? '#f56a00' : '#87d068' }} icon={<UserOutlined />} />
          <span style={{ fontWeight: 'bold' }}>{text}</span>
        </Space>
      ) 
    },
    { title: 'Email', dataIndex: 'email', key: 'email' },
    { 
      title: 'Role', 
      dataIndex: 'role', 
      key: 'role',
      render: (role) => (
        <Tag color={role === 'admin' ? 'volcano' : 'blue'}>
          {role.toUpperCase()}
        </Tag>
      )
    },
    { 
      title: 'Joined Date', 
      dataIndex: 'createdAt', 
      key: 'createdAt',
      render: (date) => dayjs(date).format('DD MMM YYYY') // e.g. 18 Feb 2026
    },
  ];

  if (isLoading) return <div style={{ textAlign: 'center', padding: '50px' }}><Spin size="large" /></div>;

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2>Registered Customers ({users.length})</h2>
        <Search 
          placeholder="Search by email or name..." 
          allowClear
          enterButton={<SearchOutlined />}
          size="large"
          onSearch={(value) => setSearchText(value)}
          onChange={(e) => setSearchText(e.target.value)}
          style={{ width: 400 }}
        />
      </div>

      <Table 
        dataSource={filteredUsers} 
        columns={columns} 
        rowKey="_id" // MongoDB ki ID use karein
        pagination={{ pageSize: 8 }}
        bordered
      />
    </div>
  );
};

export default CustomerPage;