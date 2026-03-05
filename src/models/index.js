const { sequelize } = require("../config/database");
const User = require("./user.model");
const MeetingRoom =  require("./MeetingRoom");
const RoomBooking = require("./RoomBooking");

const db = {};

db.sequelize = sequelize;
db.User = User(sequelize);
db.MeetingRoom = MeetingRoom(sequelize);
db.RoomBooking = RoomBooking(sequelize);

/* =========================
   Associations
========================= */

// User → Bookings
db.User.hasMany(db.RoomBooking, {
  foreignKey: "userId",
  as: "bookings",
});

db.RoomBooking.belongsTo(db.User, {
  foreignKey: "userId",
  as: "user",
});

// MeetingRoom → Bookings
db.MeetingRoom.hasMany(db.RoomBooking, {
  foreignKey: "roomId",
  as: "bookings",
});

db.RoomBooking.belongsTo(db.MeetingRoom, {
  foreignKey: "roomId",
  as: "room",
});

module.exports = db;