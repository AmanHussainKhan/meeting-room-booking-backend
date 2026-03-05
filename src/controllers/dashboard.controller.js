const { User } = require("../models");

exports.getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.count();

    const totalEmployees = await User.count({
      where: { role: "EMPLOYEE" },
    });

    const totalManagers = await User.count({
      where: { role: "MANAGER" },
    });

    const totalAdmins = await User.count({
      where: { role: "ADMIN" },
    });

    const totalUnapproved = await User.count({
      where: { isApproved: false },
    });

    res.status(200).json({
      message: "Dashboard stats fetched successfully ✅",
      data: {
        totalUsers,
        totalEmployees,
        totalManagers,
        totalAdmins,
        totalUnapproved,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error ❌",
      error: error.message,
    });
  }
};