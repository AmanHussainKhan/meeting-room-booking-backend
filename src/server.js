require("dotenv").config();
const app = require("./app");
const { connectDB } = require("./config/database");


const db = require("./models");

const PORT = process.env.PORT || 5000;

const startServer = async () => {

  await connectDB();

  // await db.sequelize.sync({ alter: true }); 

  // await db.sequelize.sync({ force: true });  // Running this will work but prev data will be deleted !!!!


  await db.sequelize.sync();  // MOST SAFE


  console.log("Models synced ✅");

  app.listen(PORT, () => {

    console.log(`Server running on port ${PORT}`);
    
  });

};

startServer();
