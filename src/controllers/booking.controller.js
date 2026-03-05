const db = require("../models");
const { Op } = require("sequelize");

const createBooking = async (req, res) => {
  try {
    const { roomId, startTime, endTime, purpose } = req.body;

    req.user = {
      id: 3,
      role: "EMPLOYEE",
    };

    const user = req.user; // from auth middleware

    if (!roomId || !startTime || !endTime) {
      return res.status(400).json({
        message: "roomId, startTime and endTime are required",
      });
    }

    if (new Date(startTime) >= new Date(endTime)) {
      return res.status(400).json({
        message: "End time must be greater than start time",
      });
    }

    // Check overlapping bookings
    
    const overlappingBooking = await db.RoomBooking.findOne({
      where: {
        roomId,
        status: {
          [Op.in]: ["PENDING", "APPROVED"],
        },
        [Op.or]: [
          {
            startTime: {
              [Op.between]: [startTime, endTime],
            },
          },
          {
            endTime: {
              [Op.between]: [startTime, endTime],
            },
          },
          {
            startTime: {
              [Op.lte]: startTime,
            },
            endTime: {
              [Op.gte]: endTime,
            },
          },
        ],
      },
    });

    if (overlappingBooking) {
      return res.status(409).json({
        message: "Room already booked for this time slot",
      });
    }

    // Role based approval
    let bookingStatus;

    if (user.role === "EMPLOYEE") {
      bookingStatus = "PENDING"; // Needs manager approval first
    } else if (user.role === "MANAGER") {
      bookingStatus = "PENDING_ADMIN"; // Only admin approval needed
    } else if (user.role === "ADMIN") {
      bookingStatus = "APPROVED"; // Instant approval
    }

    const booking = await db.RoomBooking.create({
      roomId,
      userId: user.id,
      startTime,
      endTime,
      purpose,
      status: bookingStatus,
    });

    return res.status(201).json({
      message: "Booking created successfully",
      data: booking,
    });
  } catch (error) {
    console.error("Booking Error:", error);

    return res.status(500).json({
      message: "Failed to create booking",
      error: error.message,
    });
  }
};

const getMyBookings = async (req, res) => {
  try {
    // TEMP (for testing if auth middleware not ready)
    if (!req.user) {
      req.user = {
        id: 3,
        role: "EMPLOYEE",
      };
    }

    const userId = req.user.id;

    const bookings = await db.RoomBooking.findAll({
      where: { userId },
      include: [
        {
          model: db.MeetingRoom,
          as: "room",
          attributes: ["id", "name", "location", "capacity"],
        },
      ],
      order: [["createdAt", "DESC"]],
    });

    return res.status(200).json({
      message: "Bookings fetched successfully",
      count: bookings.length,
      data: bookings,
    });
  } catch (error) {
    console.error("Get My Bookings Error:", error);

    return res.status(500).json({
      message: "Failed to fetch bookings",
      error: error.message,
    });
  }
};

const cancelBooking = async (req, res) => {
  try {
    const bookingId = req.params.id;
    const userId = (req.user = {
      id: 3,
      role: "EMPLOYEE",
    }.id);
    const role = (req.user = {
      id: 3,
      role: "EMPLOYEE",
    }.role);

    const booking = await db.RoomBooking.findByPk(bookingId);

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found",
      });
    }

    // only owner or admin can cancel
    if (booking.userId !== userId && role !== "ADMIN") {
      return res.status(403).json({
        message: "You are not allowed to cancel this booking",
      });
    }

    await booking.destroy();

    res.status(200).json({
      message: "Booking cancelled successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to cancel booking",
      error: error.message,
    });
  }
};

const approveBooking = async (req, res) => {
  try {
    const bookingId = req.params.id;
    const { action } = req.body;
    // const user = req.user; // From auth middleware
    const user =   req.user = {
      id: 3,
    //   role: "EMPLOYEE",
    //   role: "MANAGER",
      role: "ADMIN",
    };

    if (!["APPROVE", "REJECT"].includes(action)) {
      return res.status(400).json({ message: "Invalid action" });
    }

    const booking = await db.RoomBooking.findByPk(bookingId, {
      include: [{ model: db.MeetingRoom, as: "room" }]
    });

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    // Employee cannot approve
    if (user.role === "EMPLOYEE") {
      return res.status(403).json({ message: "You cannot approve bookings" });
    }

    // Manager approval
    if (user.role === "MANAGER") {
      if (booking.status !== "PENDING") {
        return res.status(400).json({ message: "Booking is not waiting for manager approval" });
      }

      if (action === "APPROVE") {
        booking.status = "PENDING_ADMIN"; // Forward to admin
      } else if (action === "REJECT") {
        booking.status = "CANCELLED";
      }
    }

    // Admin approval
    if (user.role === "ADMIN") {
      if (!["PENDING", "PENDING_ADMIN"].includes(booking.status)) {
        return res.status(400).json({ message: "Booking is not waiting for admin approval" });
      }

      if (action === "APPROVE") {
        booking.status = "APPROVED";
      } else if (action === "REJECT") {
        booking.status = "CANCELLED";
      }
    }

    await booking.save();

    res.status(200).json({
      message: `Booking ${action === "APPROVE" ? "approved" : "rejected"} successfully`,
      data: booking
    });

  } catch (error) {
    console.error("Approve Booking Error:", error);
    res.status(500).json({
      message: "Failed to approve/reject booking",
      error: error.message
    });
  }
};

module.exports = {
  createBooking,
  getMyBookings,
  cancelBooking,
  approveBooking,
};
