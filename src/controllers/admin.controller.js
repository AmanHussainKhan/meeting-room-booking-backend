// const db = require("../models/index");

// const User = db.User;

const { User } = require("../models");

exports.approveUser = async (req, res) => {
  try {

    const userId = req.params.id;

    if(!userId){
          return res.status(404).json({
        message: "UserID is not found ❌",
      });
    }


    // console.log("User ID from params:", userId);
    const user = await User.findByPk(userId);

    // console.log("useruseruser",user)

    if (!user) {
      return res.status(404).json({
        message: "User not found ❌",
      });
    }

    user.isApproved = true;
    await user.save();

    res.json({
      message: "User approved successfully ✅",
      user,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error ❌",
      error: error.message,
    });
  }
};