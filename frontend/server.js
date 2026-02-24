const express = require("express");
const axios = require("axios");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("views"));

app.post("/submit", async (req, res) => {
  const { name, address, age } = req.body;

  try {
    await axios.post("http://backend:8000/submit", {
      name,
      address,
      age: parseInt(age)
    });

    res.send("Information submitted successfully");
  } catch (error) {
    res.send("Error submitting data");
  }
});

app.listen(3000, () => {
  console.log("Frontend running on port 3000");
});