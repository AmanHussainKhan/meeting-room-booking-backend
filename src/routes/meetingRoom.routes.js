const express = require("express");
const router = express.Router();

const {
  getAllMeetingRooms,
} = require("../controllers/meetingRoom.controller");


// http://localhost:5777/api/meeting-room/room-list
router.get("/room-list", getAllMeetingRooms);




module.exports = router;