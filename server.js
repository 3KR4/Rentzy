require("dotenv").config();

const express = require("express");
const app = express();

const categoryRoutes = require("./routes/categories.js");

console.log("🚀 SERVER STARTING...");
console.log("PORT:", process.env.PORT);
console.log("DB:", process.env.DATABASE_URL ? "OK" : "MISSING");
console.log("JWT:", process.env.JWT_SECRET ? "OK" : "MISSING");

app.use(express.json());

// Routes
app.use("/categories", categoryRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});