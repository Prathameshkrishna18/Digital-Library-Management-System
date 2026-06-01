const express = require("express");

const mongoose = require("mongoose");

const cors = require("cors");

const dotenv = require("dotenv");

dotenv.config();

const app = express();

app.use(cors());

app.use(express.json());

mongoose.connect(
  process.env.MONGO_URI
)
.then(() => {
  console.log("MongoDB Connected");
});

app.use(
  "/api/auth",
  require("./routes/authRoutes")
);

app.use(
  "/api/books",
  require("./routes/bookRoutes")
);

app.get("/", (req, res) => {

  res.send("Library API Running");

});

const PORT =
  process.env.PORT || 5000;

app.listen(PORT, () => {

  console.log(
    `Server Running On ${PORT}`
  );

});