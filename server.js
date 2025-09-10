const express = require("express");
const errorHandler = require("./middleware/errorHandler");
const { connectToMongoDB } = require("./dbConnection");  // ✅ Fixed here
const dotenv = require("dotenv").config();
const app = express();
const port = process.env.PORT || 5000;

app.use(express.json());

connectToMongoDB("mongodb://localhost:27017/mycontacts-db").then(() =>
  console.log("MongoDB connected")
).catch((err) => {
  console.error("MongoDB connection failed:", err);
});

app.use("/api/contacts", require("./routes/contactRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
