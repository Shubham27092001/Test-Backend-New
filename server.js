const http = require("http");
const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const cors = require("cors");

dotenv.config();
connectDB();

const app = express();
app.use(express.json());
// app.use("/", (req, res) => {
//   res.send("Welcome to the Auth API");
// });
const corsOptions = {
  origin: "http://localhost:4200", // Allow requests from this origin
  methods: "GET,POST,PUT,DELETE", // Allowed HTTP methods
  allowedHeaders: "Content-Type,Authorization", // Allowed headers
};
app.use(cors(corsOptions));
app.use("/api/auth", authRoutes);
const PORT = process.env.PORT || 8000;
const server = http.createServer(app);
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
