const express = require("express");
const router = express.Router();
const { readData, writeData } = require("../utils/jsonStore");

// GET all bookings
router.get("/", (req, res) => {
  const bookings = readData("bookings.json");
  res.json(bookings);
});

// POST a new booking
router.post("/", (req, res) => {
  const { roomId, clubName, date, startTime, endTime, purpose } = req.body;

  if (!roomId || !clubName || !date || !startTime || !endTime || !purpose) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const bookings = readData("bookings.json");

  const newBooking = {
    id: Date.now().toString(),
    roomId,
    clubName,
    date,
    startTime,
    endTime,
    purpose
  };

  bookings.push(newBooking);
  writeData("bookings.json", bookings);

  res.status(201).json(newBooking);
});

// DELETE a booking
router.delete("/:id", (req, res) => {
  const bookings = readData("bookings.json");

  const updatedBookings = bookings.filter(
    booking => booking.id !== req.params.id
  );

  if (updatedBookings.length === bookings.length) {
    return res.status(404).json({ error: "Booking not found" });
  }

  writeData("bookings.json", updatedBookings);

  res.status(200).json({ message: "Booking canceled" });
});

module.exports = router;