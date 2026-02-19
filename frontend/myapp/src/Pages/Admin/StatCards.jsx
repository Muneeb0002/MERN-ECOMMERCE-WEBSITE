import { Row, Col, Card } from 'antd';
import { ShoppingCartOutlined, ShoppingOutlined, UserOutlined } from '@ant-design/icons';

const StatCards = ({ stats }) => (
  <Row gutter={[16, 16]}>
    <Col xs={24} sm={8}>
      <Card>
        <h3>{stats.totalOrders}</h3>
        <p>TOTAL ORDERS</p>
      </Card>
    </Col>

    <Col xs={24} sm={8}>
      <Card>
        <h3>Rs. {stats.totalRevenue}</h3>
        <p>TOTAL REVENUE</p>
      </Card>
    </Col>

    <Col xs={24} sm={8}>
      <Card>
        <h3>{stats.totalUsers}</h3>
        <p>ACTIVE USERS</p>
      </Card>
    </Col>
  </Row>
);

export default StatCards;