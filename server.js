const fs = require('fs');
const express = require('express');
const path = require('path');
const app = express();
const port = 3000;
const bookingsFile = path.join(__dirname, 'bookings.json');
// Create bookings.json if it doesn't exist
if (!fs.existsSync(bookingsFile)) {
  fs.writeFileSync(bookingsFile, '[]');
}

// Middleware
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve individual pages explicitly
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.get('/movies', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'movies.html'));
});

app.get('/booking', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'booking.html'));
});

app.get('/confirm', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'confirm.html'));
});

// Handle booking POST request and save to bookings.json
app.post('/confirm-booking', (req, res) => {
  const { movie, tickets, price, total, name, email } = req.body;

const newBooking = {
  name,
  email,
  movie,
  tickets,
  price,
  total,
  timestamp: new Date().toISOString()
};

  fs.readFile(bookingsFile, (err, data) => {
    let bookings = [];
    if (!err && data.length > 0) {
      bookings = JSON.parse(data);  // If there is existing data, parse it as an array
    }

    // Add new booking to the array
    bookings.push(newBooking);
    
   

    // Save updated bookings back to the file
    fs.writeFile(bookingsFile, JSON.stringify(bookings, null, 2), (err) => {
      if (err) {
        console.error('Error saving booking data:', err);
        return res.status(500).json({ message: 'Error saving booking data.' });
      }

      console.log(`Booking Confirmed:
      Movie: ${movie}
      Tickets: ${tickets}
      Price per ticket: ₹${price}
      Total: ₹${total}`);

      // Respond to the user and confirm the booking
      res.json({
        message: 'Booking data received and saved successfully!',
        bookingDetails: { movie, tickets, price, total }
      });
    });
  });
});
  // Read current bookings
  

// Start the server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
