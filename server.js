const app = require("./src/app");
require("dotenv").config();

const sequelize = require("./src/config/database");

const PORT = process.env.PORT || 3000;

require("./src/modules/user/model/user.model");
require("./src/modules/meeting/model/meeting.model");

sequelize.sync().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});