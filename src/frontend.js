import { io } from "socket.io-client";

const socket = io("http://localhost:3000");

socket.on("connect", () => {
  console.log("Connected:", socket.id);
});

socket.on("leaderboard-update", (data) => {
  console.log("Leaderboard updated:", data);
});
process.stdin.resume();