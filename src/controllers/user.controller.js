const db = require("../models");
const bcrypt = require("bcrypt");
const User = db.User;
const jwt = require("jsonwebtoken");

// Create User
exports.createUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    console.log("req.body",req.body)

    // Basic validation

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "All fields are required ❌",
      });
    }

    // Check if email already exists
    const existingUser = await User.findOne({ where: { email } });

    if (existingUser) {
      return res.status(400).json({
        message: "Email already registered ❌",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

        // Generate empId here
    const lastUser = await User.findOne({ order: [["id", "DESC"]] });
    const lastId = lastUser ? lastUser.id + 1 : 1;
    const empId = "EMP" + String(lastId).padStart(4, "0"); // EMP0001, EMP0002

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      empId, 
      managerId: null,
    });

    // Remove password from response
    const userResponse = {
      id: user.id,
      name: user.name,
      empId: user.empId,
      email: user.email,
      role: user.role,
    };

    res.status(201).json({
      message: "User created successfully ✅",
      data: userResponse,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error creating user ❌",
      error: error.message,
    });
  }
};

// Login User
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password required ❌",
      });
    }

    const user = await User.findOne({ where: { email } });

    if (!user) {
      return res.status(400).json({
        message: "Invalid credentials ❌",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid credentials ❌",
      });
    }

    if (!user.isApproved && user.role === "EMPLOYEE") {
  return res.status(403).json({
    message: "Your account is not approved yet ❌",
  });
}

    const token = jwt.sign(
      { id: user.id, email: user.email,role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    res.status(200).json({
      message: "Login successful ✅",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role:user.role
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Login failed ❌",
      error: error.message,
    });
  }
};

// Get Profile (Protected)
exports.getProfile = async (req, res) => {
  try {
    res.status(200).json({
      message: "Protected route accessed ✅",
      user: req.user,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching profile ❌",
      error: error.message,
    });
  }
};

// Approve Employee

exports.approveEmployee = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findByPk(id);

    if (!user) {
      return res.status(404).json({
        message: "User not found ❌",
      });
    }

    // if (user.role !== "EMPLOYEE") {
    //   return res.status(400).json({
    //     message: "Only employees can be rejected ❌",
    //   });
    // }

    user.isApproved = true;
    await user.save();

    res.status(200).json({
      message: "Employee successfully approved !!!",
    });

  } catch (error) {
    res.status(500).json({
      message: "Approval failed ❌",
      error: error.message,
    });
  }
};


exports.assignManager = async (req, res) => {
  try {
    const { employeeId, managerId } = req.body;

    if (!employeeId || !managerId) {
      return res.status(400).json({
        message: "employeeId and managerId are required",
      });
    }

    const employee = await db.User.findByPk(employeeId);
    const manager = await db.User.findByPk(managerId);

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found",
      });
    }

    if (!manager) {
      return res.status(404).json({
        message: "Manager not found",
      });
    }

    if (manager.role !== "MANAGER") {
      return res.status(400).json({
        message: "Provided user is not a manager",
      });
    }

    await employee.update({
      managerId: manager.id,
    });

    return res.status(200).json({
      message: "Manager assigned successfully",
      data: employee,
    });

  } catch (error) {
    console.error("Assign Manager Error:", error);

    return res.status(500).json({
      message: "Failed to assign manager",
      error: error.message,
    });
  }
};