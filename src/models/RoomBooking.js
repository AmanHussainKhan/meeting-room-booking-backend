const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const RoomBooking = sequelize.define(
    "RoomBooking",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      roomId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "meeting_rooms",
          key: "id",
        },
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "users",
          key: "id",
        },
      },

      startTime: {
        type: DataTypes.DATE,
        allowNull: false,
      },

      endTime: {
        type: DataTypes.DATE,
        allowNull: false,
      },

      status: {
        type: DataTypes.ENUM("PENDING", "APPROVED", "REJECTED", "CANCELLED","PENDING_ADMIN"),
        defaultValue: "PENDING",
      },

      purpose: {
        type: DataTypes.STRING,
        allowNull: true,
      },
    },
    {
      tableName: "room_bookings",
      timestamps: true,
    },
  );

  return RoomBooking;
};
