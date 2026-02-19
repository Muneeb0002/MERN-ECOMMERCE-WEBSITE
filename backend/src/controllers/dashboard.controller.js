import getDashboardStats  from "../services/dashboard.service.js";

export const dashboardOverview = async (req, res) => {
  try {
    const stats = await getDashboardStats();

    res.status(200).json({
      message: "Dashboard data fetched successfully",
      stats,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export default dashboardOverview; 