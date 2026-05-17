const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const apiRoutes = require("./routes/api");
const delay = require("./middleware/delay");
const path = require("path");

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
app.use(delay);
app.use("/img", express.static(path.join(__dirname, "../public/img")));
app.use("/api", apiRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`✅ Server MySQL chạy tại http://localhost:${PORT}`),
);
