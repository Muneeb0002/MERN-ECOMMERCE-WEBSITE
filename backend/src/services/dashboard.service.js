import User from "../models/User.model.js";
import Order from "../models/Order.model.js";

export const getDashboardStats = async () => {
  // Total Users
  const totalUsers = await User.countDocuments();

  // Total Orders
  const totalOrders = await Order.countDocuments();

  // Total Revenue
  const revenueResult = await Order.aggregate([
    {
      $group: {
        _id: null,
        totalRevenue: { $sum: "$totalAmount" },
      },
    },
  ]);

  const totalRevenue =
    revenueResult.length > 0 ? revenueResult[0].totalRevenue : 0;

  // Monthly Orders (Last 12 Months)
  const monthlyOrders = await Order.aggregate([
    {
      $group: {
        _id: { $month: "$createdAt" },
        totalOrders: { $sum: 1 },
      },
    },
    { $sort: { "_id": 1 } },
  ]);

  // Recent Orders
  const recentOrders = await Order.find()
    .populate("user", "name email")
    .sort({ createdAt: -1 })
    .limit(5);

  return {
    totalUsers,
    totalOrders,
    totalRevenue,
    monthlyOrders,
    recentOrders,
  };
};

export default getDashboardStats;