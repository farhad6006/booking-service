# APPLICATION FLOW & ARCHITECTURE

## 🎯 User Journey

### Customer Flow
```
Home Page (index.html)
    ↓
View Services
    ↓
Click "Book Now"
    ↓
Booking Form (book.html)
    ↓
Pre-filled Service Name
    ↓
Enter Details
    ↓
Submit
    ↓
Success Message
    ↓
Redirect to Home
```

### Admin Flow
```
Admin Dashboard (admin.html)
    ↓
Login with Password
    ↓
View All Bookings
    ↓
Sort/Filter Bookings
    ↓
Update Status or Delete
    ↓
Logout
```

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────┐
│         FRONTEND (Browser)              │
├─────────────────────────────────────────┤
│  index.html  │  book.html  │ admin.html │
│  (Services)  │  (Form)     │ (Dashboard)│
├─────────────────────────────────────────┤
│  CSS: styles.css (All Styling)          │
│  JS: main.js, booking.js, admin.js      │
└─────────────────────────────────────────┘
           ↕ (HTTP Requests)
        Fetch API
           ↕
┌─────────────────────────────────────────┐
│      BACKEND (Node.js/Express)          │
├─────────────────────────────────────────┤
│  GET    /api/services                   │
│  POST   /api/bookings                   │
│  GET    /api/bookings (admin)           │
│  PATCH  /api/bookings/:id (admin)       │
│  DELETE /api/bookings/:id (admin)       │
│  POST   /api/admin/login                │
└─────────────────────────────────────────┘
           ↕ (Read/Write)
┌─────────────────────────────────────────┐
│    DATA (JSON Files)                    │
├─────────────────────────────────────────┤
│  services.json  │  bookings.json        │
└─────────────────────────────────────────┘
```

---

## 📡 API Endpoints

### GET /api/services
```
Response:
[
  {
    "id": 1,
    "name": "Web Development",
    "description": "Build modern and responsive websites",
    "price": 500,
    "duration": "2-3 weeks"
  },
  ...
]
```

### POST /api/bookings
```
Request Body:
{
  "serviceId": 1,
  "serviceName": "Web Development",
  "customerName": "John Doe",
  "email": "john@example.com",
  "phone": "555-1234567",
  "date": "2025-12-25T10:00:00",
  "notes": "Please call before arrival"
}

Response:
{
  "success": true,
  "message": "Booking created successfully",
  "booking": { ...full booking object }
}
```

### GET /api/bookings (Admin)
```
Headers:
x-admin-token: admin123

Response:
[
  {
    "id": 1,
    "serviceId": 1,
    "serviceName": "Web Development",
    "customerName": "John Doe",
    "email": "john@example.com",
    "phone": "555-1234567",
    "date": "2025-12-25T10:00:00",
    "notes": "Please call before arrival",
    "status": "Pending",
    "createdAt": "2025-12-17T10:30:00.000Z"
  },
  ...
]
```

### PATCH /api/bookings/:id (Admin)
```
Headers:
x-admin-token: admin123

Request Body:
{
  "status": "Approved"
}

Response:
{
  "success": true,
  "message": "Booking updated successfully",
  "booking": { ...updated booking }
}
```

### DELETE /api/bookings/:id (Admin)
```
Headers:
x-admin-token: admin123

Response:
{
  "success": true,
  "message": "Booking deleted successfully"
}
```

### POST /api/admin/login
```
Request Body:
{
  "password": "admin123"
}

Response (Success):
{
  "success": true,
  "token": "admin123",
  "message": "Login successful"
}

Response (Failure):
{
  "success": false,
  "error": "Invalid password"
}
```

---

## 🗂️ File Organization

### Frontend Structure
```
frontend/
├── index.html          (Home page template)
├── book.html           (Booking form template)
├── admin.html          (Admin dashboard template)
├── css/
│   └── styles.css      (650+ lines of CSS)
└── js/
    ├── main.js         (Services listing logic)
    ├── booking.js      (Form handling & submission)
    └── admin.js        (Admin dashboard logic)
```

### Backend Structure
```
backend/
├── server.js           (Main Express app, 200+ lines)
├── data/
│   ├── services.json   (6 sample services)
│   └── bookings.json   (Stores user bookings)
└── routes/             (Folder for future expansion)
```

---

## 🔐 Security Layers

```
User Input (Frontend)
    ↓
Form Validation (HTML5 + JavaScript)
    ↓
Fetch to Backend API
    ↓
Backend Validation (Express middleware)
    ↓
Data Sanitization
    ↓
Database Write (JSON file)
```

Admin Flow:
```
Login Form
    ↓
Password Validation
    ↓
Token Generation
    ↓
Admin Token Check (Header: x-admin-token)
    ↓
Allow Admin Action
```

---

## 📊 Data Models

### Service
```javascript
{
  id: number,
  name: string,
  description: string,
  price: number,
  duration: string
}
```

### Booking
```javascript
{
  id: number,
  serviceId: number,
  serviceName: string,
  customerName: string,
  email: string,
  phone: string,
  date: ISO-8601 datetime,
  notes: string (optional),
  status: "Pending" | "Approved" | "Rejected" | "Completed",
  createdAt: ISO-8601 datetime
}
```

---

## 🎨 UI Components

### Navigation Bar
- Logo
- Links: Home, Admin
- Sticky on scroll
- Responsive mobile menu

### Hero Section
- Title
- Subtitle
- Full-width background

### Service Cards
- Service name
- Description
- Price & Duration
- "Book Now" button
- Hover effects

### Booking Form
- Service dropdown
- Text inputs (name, email, phone)
- DateTime picker
- Textarea for notes
- Submit button
- Success/error messages

### Admin Bookings
- Login form
- Status badges (color-coded)
- Booking cards
- Status dropdown
- Delete button
- Sort options

---

## 🔄 Data Flow Examples

### Booking Creation Flow
```
1. User clicks "Book Now" on Home
2. Service ID stored in sessionStorage
3. User redirected to /book.html
4. JavaScript reads sessionStorage
5. Service dropdown pre-filled
6. User fills form
7. Submit triggers fetch POST
8. Server validates data
9. Server saves to bookings.json
10. Server returns success
11. Frontend shows success message
12. Redirects to home
```

### Admin Update Flow
```
1. Admin selects new status from dropdown
2. JavaScript triggers updateBookingStatus()
3. PATCH request with admin token
4. Server validates token
5. Server updates booking in JSON
6. Server returns updated booking
7. Frontend updates UI
8. Admin sees new status
```

---

## 🚀 Request/Response Cycle

### Example: Create Booking
```
TIME 0ms:  User submits form
TIME 1ms:  Form validation runs
TIME 5ms:  fetch() sends POST request
TIME 50ms: Server receives request
TIME 60ms: Server validates data
TIME 70ms: Server writes to JSON file
TIME 75ms: Server sends response
TIME 100ms: Frontend receives response
TIME 105ms: Success message shown
TIME 3000ms: Redirect triggered
```

---

## 🎯 Component Interaction

```
┌─────────────────────────────────────┐
│    User Interaction (Click)         │
└──────────────┬──────────────────────┘
               ↓
┌─────────────────────────────────────┐
│    Event Listener (JavaScript)      │
└──────────────┬──────────────────────┘
               ↓
┌─────────────────────────────────────┐
│    Form Validation                  │
│    - Required fields                │
│    - Email format                   │
│    - Phone format                   │
└──────────────┬──────────────────────┘
               ↓
┌─────────────────────────────────────┐
│    Build Request Object             │
│    - API URL                        │
│    - HTTP method                    │
│    - Headers                        │
│    - Body (JSON)                    │
└──────────────┬──────────────────────┘
               ↓
┌─────────────────────────────────────┐
│    Fetch API Call                   │
│    - Sends HTTP request             │
│    - Waits for response             │
└──────────────┬──────────────────────┘
               ↓
┌─────────────────────────────────────┐
│    Server Processing                │
│    - Parses request                 │
│    - Validates data                 │
│    - Writes to file                 │
│    - Sends response                 │
└──────────────┬──────────────────────┘
               ↓
┌─────────────────────────────────────┐
│    Response Handling                │
│    - Parse JSON                     │
│    - Check success/error            │
│    - Update DOM                     │
│    - Show messages                  │
└──────────────┬──────────────────────┘
               ↓
┌─────────────────────────────────────┐
│    User Feedback                    │
│    - Success message                │
│    - Or error message               │
│    - Navigation                     │
└─────────────────────────────────────┘
```

---

## 🧪 Testing Scenarios

### Happy Path: Complete Booking
```
User opens home → Views services → Clicks Book → 
Fills form → Submits → Success → Admin views → 
Approves → Complete
```

### Error Path: Invalid Email
```
User fills form → Invalid email → Submit → 
Error message shown → User corrects → Resubmit → Success
```

### Admin Path: Delete Booking
```
Admin login → Views bookings → Clicks delete → 
Confirms dialog → Booking deleted → List updates
```

---

## 💾 Data Persistence

### Current (JSON Files)
```
Start Server
    ↓
Read services.json into memory
    ↓
Read bookings.json into memory
    ↓
Receive request
    ↓
Process request
    ↓
Modify bookings array
    ↓
Write to bookings.json
    ↓
Return response
    ↓
Stop Server
    ↓
All data persisted in files
```

### Key Points
- Services are read-only (loaded from JSON)
- Bookings are read/write
- Files are updated synchronously
- Data survives server restarts
- No database connection needed

---

## 🎓 Learning Outcomes

By studying this code, you'll learn:

1. **Full-Stack Development**
   - Frontend/Backend separation
   - API communication

2. **Frontend Technologies**
   - HTML structure
   - CSS responsive design
   - Vanilla JavaScript

3. **Backend Development**
   - Node.js & Express
   - Route handling
   - Middleware

4. **API Design**
   - RESTful principles
   - HTTP methods
   - Request/response formats

5. **Form Handling**
   - Validation
   - Error messages
   - User feedback

6. **Authentication**
   - Token-based auth
   - Secure endpoints

7. **File I/O**
   - Reading JSON files
   - Writing JSON files
   - Data persistence

---

This architecture demonstrates professional full-stack development practices suitable for real-world applications! 🚀
