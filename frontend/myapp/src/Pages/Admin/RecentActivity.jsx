import { Card, List } from 'antd';

const RecentActivity = ({ orders }) => (
  <Card title="RECENT ACTIVITY">
    <List
      dataSource={orders}
      renderItem={(item) => (
        <List.Item>
          Order {item.orderId} - {item.user?.name} - Rs. {item.totalAmount} ({item.status})
        </List.Item>
      )}
    />
  </Card>
);

export default RecentActivity;