const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("API is running");
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log("Server running on port 3000");
});
