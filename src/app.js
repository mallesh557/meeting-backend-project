const express = require("express");

const app = express();
const userRoutes = require("./modules/user/routes/user.routes");
const meetingRoutes = require("./modules/meeting/routes/meeting.routes");
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend running");

});

app.use("/api", userRoutes);
app.use("/api", meetingRoutes);
app.use("/api/meetings", meetingRoutes);

module.exports = app;