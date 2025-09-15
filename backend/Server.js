require('dotenv').config();
console.log(process.env);

const express = require("express");
const mongoose = require("mongoose");
const User = require("./Schemas/userSchema");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

const app = express(); 
const server = http.createServer(app); 
const io = new Server(server, {
  cors: {
    origin: "*", // ya specific frontend URL
    methods: ["GET", "POST"]
  }
});

const port = 5000;

// middlewares
app.use(cors());
app.use(express.json());  
app.set("port", port);

// signup route
app.post('/signup', async (req, res) => {
  try {
    const { email, password } = req.body;
    const exist = await User.findOne({ email });

    if (exist) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = new User({ email, password });
    await user.save();

    res.status(201).json({ message: "Signup successful", user: { email } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

//  login route
app.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    res.json({ success: true, message: "Login successful", user: { email } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

//  socket.io handling
// -------------------- SOCKET.IO HANDLERS --------------------
io.on("connection", (socket) => {
  console.log("🔌 New user connected:", socket.id);

  // join room
  socket.on("join", (roomId) => {
    socket.join(roomId);
    console.log(`${socket.id} joined room ${roomId}`);
  });

  // ---------------- OFFER ----------------
  socket.on("offer", (data) => {
    // Wrap offer in object
    socket.to(data.roomId).emit("offer", { offer: data.offer });
    console.log(`Offer sent from ${socket.id} to room ${data.roomId}`, data.offer);
  });

  // ---------------- ANSWER ----------------
  socket.on("answer", (data) => {
    socket.to(data.roomId).emit("answer", { answer: data.answer });
    console.log(`Answer sent from ${socket.id} to room ${data.roomId}`, data.answer);
  });

  // ---------------- ICE CANDIDATE ----------------
  socket.on("candidate", (data) => {
    socket.to(data.roomId).emit("candidate", { candidate: data.candidate });
    console.log(`Candidate sent from ${socket.id} to room ${data.roomId}`, data.candidate);
  });

  // disconnect
  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});


//  start server
async function startServer() {
  try {
    await mongoose.connect(process.env.MONGO_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(" Connected to MongoDB");

    server.listen(app.get("port"), () => {
      console.log(` Server running on port ${port}`);
    });
  } catch (error) {
    console.error(" MongoDB connection error:", error);
  }
}

startServer();
