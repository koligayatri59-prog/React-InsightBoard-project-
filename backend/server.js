const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let users = [
  { id: 1, name: "Alex" },
  { id: 2, name: "Sophia" },
  { id: 3, name: "David" }
];

// Stats API
app.get("/api/stats", (req, res) => {
  res.json({
    users: 12450,
    revenue: 480000,
    orders: 2850,
    growth: 18
  });
});

// Users API
app.get("/api/users", (req, res) => {
  res.json(users);
});

// Add user
app.post("/api/users", (req, res) => {
  const user = { id: Date.now(), ...req.body };
  users.push(user);
  res.json(user);
});

// Delete user
app.delete("/api/users/:id", (req, res) => {
  users = users.filter(u => u.id != req.params.id);
  res.json({ success: true });
});

app.listen(5000, () => {
  console.log("Backend running on http://localhost:3000");
});