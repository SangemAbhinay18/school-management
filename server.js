const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

require("./db");

const schoolRoutes = require("./routes/schools");

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.use("/", schoolRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});