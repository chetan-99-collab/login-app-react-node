const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();

app.use(cors());
app.use(bodyParser.json());

const PORT = 5000;


/* LOGIN API */

app.post("/login", (req, res) => {

  const { username, password } = req.body;

  // Check if fields are empty
  if (!username || !password) {
    return res.status(400).json({
      message: "Username and password are required"
    });
  }

  // Validate credentials
  if (username === "admin" && password === "admin") {
    return res.status(200).json({
      message: "Login successful"
    });
  }

  // Invalid credentials
  return res.status(401).json({
    message: "Invalid username or password"
  });

});


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});