const db = require("../models");

const getAllMeetingRooms = async (req, res) => {
  try {
    const rooms = await db.MeetingRoom.findAll({
      where: { isActive: true },
      order: [["createdAt", "DESC"]],
    });

    return res.status(200).json({
      message: "Meeting rooms fetched successfully ✅",
      count: rooms.length,
      data: rooms,
    });

  } catch (error) {
    console.error("Get Rooms Error:", error);
    return res.status(500).json({
      message: "Failed to fetch meeting rooms ❌",
      error: error.message,
    });
  }
};

module.exports = {
  getAllMeetingRooms,
};