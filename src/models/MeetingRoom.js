const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const MeetingRoom = sequelize.define(
    "MeetingRoom",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },

      name: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },

      capacity: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },

      location: {
        type: DataTypes.STRING,
        allowNull: true,
      },

      isActive: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
    },
    {
      tableName: "meeting_rooms",
      timestamps: true,
    }
  );

  return MeetingRoom;
};