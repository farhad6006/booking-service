# Booking Service Application

A responsive service booking web application built with Node.js/Express backend and vanilla HTML/CSS/JavaScript frontend.

## Features

- **User Interface**
  - View available services in a responsive grid layout
  - Book a service with a comprehensive form
  - Real-time form validation
  - Mobile-responsive design

- **Admin Dashboard**
  - Secure login with password authentication
  - View all booking requests
  - Update booking status (Pending, Approved, Rejected, Completed)
  - Delete bookings
  - Sort bookings by date, service, or status

- **Backend API**
  - RESTful API endpoints
  - Services management
  - Booking CRUD operations
  - Admin authentication

## Project Structure

```
booking-service/
├── backend/
│   ├── server.js                 # Express server
│   ├── routes/                   # API routes
│   ├── data/
│   │   ├── services.json        # Services data
│   │   └── bookings.json        # Bookings data
│   └── middleware/              # Custom middleware
├── frontend/
│   ├── index.html               # Home & services page
│   ├── book.html                # Booking form page
│   ├── admin.html               # Admin dashboard
│   ├── css/
│   │   └── styles.css          # All styling
│   └── js/
│       ├── main.js             # Services listing logic
│       ├── booking.js          # Booking form logic
│       └── admin.js            # Admin dashboard logic
├── package.json                 # Dependencies
└── README.md                    # This file
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Setup Steps

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start the Server**
   ```bash
   npm start
   ```
   
   The server will start on `http://localhost:3000`

3. **Open in Browser**
   - Navigate to `http://localhost:3000`
   - Home page with services will load automatically

## Usage

### For Users

1. **View Services**
   - Go to Home page to see all available services
   - Each service shows name, description, price, and duration

2. **Book a Service**
   - Click "Book Now" on any service
   - Fill in the booking form with your details:
     - Full Name (required)
     - Email (required, with validation)
     - Phone Number (required)
     - Preferred Date & Time (required)
     - Additional Notes (optional)
   - Submit the form
   - You'll see a success message and redirect to home

### For Admin

1. **Access Admin Dashboard**
   - Go to `http://localhost:3000/admin.html`
   - Login with password: `admin123`

2. **View Bookings**
   - All booking requests are displayed as cards
   - Each booking shows customer info, service, date, and status

3. **Manage Bookings**
   - **Update Status**: Use the status dropdown to change booking status
     - Pending (default)
     - Approved
     - Rejected
     - Completed
   - **Delete**: Click the Delete button to remove a booking
   - **Sort**: Use the sort dropdown to organize by Date, Service, or Status

## API Endpoints

### Services
- `GET /api/services` - Get all available services

### Bookings
- `POST /api/bookings` - Create a new booking
  - Body: `{ serviceId, serviceName, customerName, email, phone, date, notes }`
- `GET /api/bookings` - Get all bookings (admin only, requires token)
- `PATCH /api/bookings/:id` - Update booking status (admin only)
  - Body: `{ status }`
- `DELETE /api/bookings/:id` - Delete a booking (admin only)

### Admin Auth
- `POST /api/admin/login` - Admin login
  - Body: `{ password }`
  - Returns: `{ success, token, message }`

## Database

Currently uses JSON file storage for MVP:
- `backend/data/services.json` - Services data
- `backend/data/bookings.json` - Bookings data

### Future Enhancements
Consider migrating to:
- MongoDB with Mongoose
- PostgreSQL with Sequelize
- SQLite for lightweight setup

## Responsive Design

The application is fully responsive:
- **Mobile** (< 480px): Single column layouts, optimized for small screens
- **Tablet** (480px - 768px): Two-column layouts where appropriate
- **Desktop** (> 768px): Full grid layouts with multiple columns

## Security Notes

- Admin password is hardcoded as `admin123` (change before production)
- Use environment variables for sensitive data in production
- Implement proper authentication (JWT, OAuth) for production
- Add HTTPS/TLS encryption
- Implement rate limiting
- Add input sanitization and validation

## Future Enhancements (Phase 2 & 3)

- User authentication system
- Email notifications
- Payment integration
- Booking confirmations
- Email reminders
- Service categories
- Star ratings and reviews
- Service availability calendar
- Admin analytics/reporting

## Technologies Used

**Frontend:**
- HTML5
- CSS3 (Flexbox, Grid, Media Queries)
- Vanilla JavaScript (ES6+)
- Fetch API

**Backend:**
- Node.js
- Express.js
- CORS middleware
- JSON file storage

## License

ISC

## Support

For issues or questions, please create an issue in the repository.
