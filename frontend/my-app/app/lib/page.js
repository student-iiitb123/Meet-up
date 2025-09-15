// lib/socket.js
import { io } from "socket.io-client";

let socket;

if (typeof window !== "undefined") {
  socket = io("http://localhost:5000"); // 👈 change if your signaling server is elsewhere
}

export default socket;
