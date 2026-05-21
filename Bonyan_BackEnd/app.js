//dotenv
require("dotenv").config();
//require express
const express = require("express");
const app = express();
//middleware json
app.use(express.json());
//simple logger
if (process.env.NODE_ENV === "dev") {
  app.use((req, res, next) => {
    console.log(`${req.method} ${req.originalUrl}`);
    next();
  });
}
// route test
app.get("/test", (req, res) => {
  res.status(200).json({ msg: "test route" });
});
//connection db
const connectDB = require("./config/db");
connectDB();
//port
const PORT = process.env.PORT || 3000;
//run server
app.listen(PORT, () => {
  console.log(`server Running IN PORT ${PORT}`);
});
