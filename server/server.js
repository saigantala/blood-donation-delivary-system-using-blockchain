const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

app.use(cors());
app.use(express.json());

// In a real scenario use MONGO_URI from .env
mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/blood-delivery")
  .then(() => console.log("MongoDB Connected"))
  .catch(console.error);

// Basic route
app.get("/api/health", (req, res) => res.json({ status: "OK" }));

// Mock APIs
const Delivery = require("./models/Delivery");

app.post("/api/delivery", async (req, res) => {
    try {
        const { requestId, latitude, longitude, status } = req.body;
        let delivery = await Delivery.findOne({ requestId });
        if (delivery) {
            delivery.latitude = latitude;
            delivery.longitude = longitude;
            delivery.status = status;
            delivery.updatedAt = Date.now();
            await delivery.save();
        } else {
            delivery = new Delivery({ requestId, latitude, longitude, status });
            await delivery.save();
        }
        res.json({ success: true, delivery });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get("/api/delivery/:requestId", async (req, res) => {
    try {
        const delivery = await Delivery.findOne({ requestId: req.params.requestId });
        res.json(delivery);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

io.on("connection", (socket) => {
   console.log("Client connected:", socket.id);
   
   socket.on("sendLocation", (data) => {
      // Forward location to all other clients tracking this delivery
      io.emit("receiveLocation", data);
   });

   socket.on("disconnect", () => console.log("Client disconnected:", socket.id));
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
