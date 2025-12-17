const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

// Data file paths
const servicesFile = path.join(__dirname, 'data/services.json');
const bookingsFile = path.join(__dirname, 'data/bookings.json');

// Helper functions to read/write JSON files
function readServices() {
  const data = fs.readFileSync(servicesFile, 'utf8');
  return JSON.parse(data);
}

function readBookings() {
  const data = fs.readFileSync(bookingsFile, 'utf8');
  return JSON.parse(data);
}

function writeBookings(bookings) {
  fs.writeFileSync(bookingsFile, JSON.stringify(bookings, null, 2));
}

// Admin authentication (simple token-based)
const ADMIN_PASSWORD = 'admin123';

function verifyAdmin(req, res, next) {
  const token = req.headers['x-admin-token'];
  if (token === ADMIN_PASSWORD) {
    next();
  } else {
    res.status(401).json({ error: 'Unauthorized' });
  }
}

// Routes

// GET all services
app.get('/api/services', (req, res) => {
  try {
    const services = readServices();
    res.json(services);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch services' });
  }
});

// POST a new booking
app.post('/api/bookings', (req, res) => {
  try {
    const { serviceId, serviceName, customerName, email, phone, date, notes } = req.body;

    // Validation
    if (!serviceId || !serviceName || !customerName || !email || !phone || !date) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Invalid email format' });
    }

    const bookings = readBookings();
    const newBooking = {
      id: bookings.length > 0 ? Math.max(...bookings.map(b => b.id)) + 1 : 1,
      serviceId,
      serviceName,
      customerName,
      email,
      phone,
      date,
      notes: notes || '',
      status: 'Pending',
      createdAt: new Date().toISOString()
    };

    bookings.push(newBooking);
    writeBookings(bookings);

    res.status(201).json({ 
      success: true, 
      message: 'Booking created successfully',
      booking: newBooking
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to create booking' });
  }
});

// GET all bookings (admin only)
app.get('/api/bookings', verifyAdmin, (req, res) => {
  try {
    const bookings = readBookings();
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch bookings' });
  }
});

// Admin login endpoint
app.post('/api/admin/login', (req, res) => {
  const { password } = req.body;
  
  if (password === ADMIN_PASSWORD) {
    res.json({ 
      success: true, 
      token: ADMIN_PASSWORD,
      message: 'Login successful'
    });
  } else {
    res.status(401).json({ 
      success: false, 
      error: 'Invalid password' 
    });
  }
});

// DELETE a booking (admin only)
app.delete('/api/bookings/:id', verifyAdmin, (req, res) => {
  try {
    const bookingId = parseInt(req.params.id);
    let bookings = readBookings();
    
    bookings = bookings.filter(b => b.id !== bookingId);
    writeBookings(bookings);
    
    res.json({ success: true, message: 'Booking deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete booking' });
  }
});

// UPDATE booking status (admin only)
app.patch('/api/bookings/:id', verifyAdmin, (req, res) => {
  try {
    const bookingId = parseInt(req.params.id);
    const { status } = req.body;
    
    let bookings = readBookings();
    const booking = bookings.find(b => b.id === bookingId);
    
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }
    
    booking.status = status;
    writeBookings(bookings);
    
    res.json({ success: true, message: 'Booking updated successfully', booking });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update booking' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log('Admin password: admin123');
});
