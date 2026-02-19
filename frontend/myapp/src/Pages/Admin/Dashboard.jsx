import React from 'react';
import { Row, Col, Spin } from 'antd'; 
import StatCards from '../Admin/StatCards.jsx';
import OrderGraph from '../Admin/OrderGraph.jsx';
import RecentActivity from '../Admin/RecentActivity.jsx';
import QuickActions from '../Admin/QuickActions.jsx';
import { useDashboard } from "../../hooks/admin/useDashboard";

const Dashboard = () => {
  const { data, isLoading } = useDashboard();

  if (isLoading) return <div style={{ textAlign: 'center', padding: '100px' }}><Spin size="large" /></div>;

  return (
    <div style={{ padding: "0px 10px" }}>
      {/* 1. Stat Cards (Responsive automatically if using Row/Col inside) */}
      <StatCards stats={data} />

      {/* 2. Graph & Activity Section */}
      <Row gutter={[24, 24]} style={{ marginTop: "24px" }}>
        {/* xs={24} matlab mobile par full width, lg={16} matlab laptop par 2/3 width */}
        <Col xs={24} sm={24} md={24} lg={16}>
          <OrderGraph monthlyOrders={data?.monthlyOrders || []} />
        </Col>

        {/* Recent Activity: Mobile par graph ke niche aa jayegi */}
        <Col xs={24} sm={24} md={24} lg={8}>
          <RecentActivity orders={data?.recentOrders || []} />
        </Col>
      </Row>

      {/* 3. Quick Actions Section */}
      <Row gutter={[24, 24]} style={{ marginTop: "-150px" }}> 
        <Col xs={24} sm={24} md={12} lg={16}>
          <p style={{ marginBottom: "8px", fontWeight: "600", color: "#8c8c8c" }}>Quick Actions</p>
          <QuickActions />
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;