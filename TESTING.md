# SETUP & TESTING GUIDE

## Prerequisites
- **Node.js 14+** installed (download from https://nodejs.org/)
- **npm** (comes with Node.js)
- A modern web browser (Chrome, Firefox, Safari, Edge)

## Installation

### Option 1: Automatic Setup (Windows)
1. Open the project folder in File Explorer
2. Double-click `setup.bat`
3. Wait for the installation to complete
4. Run `npm start` to start the server

### Option 2: Automatic Setup (macOS/Linux)
1. Open terminal in the project folder
2. Run: `bash setup.sh`
3. Run: `npm start` to start the server

### Option 3: Manual Setup
1. Open terminal/PowerShell in the project folder
2. Run: `npm install`
3. Run: `npm start`

## Starting the Application

After installation, start the server with:
```bash
npm start
```

You should see:
```
Server running at http://localhost:3000
Admin password: admin123
```

## Testing the Application

### 1. **Testing Services Page (Home)**

**URL:** `http://localhost:3000/`

**What to Test:**
- [ ] Page loads with services grid
- [ ] All 6 services display (Web Development, Mobile App, UI/UX, Cloud, Database, API)
- [ ] Each service shows: name, description, price, duration
- [ ] "Book Now" buttons are visible
- [ ] Responsive layout (test mobile view with F12)
- [ ] Navigation bar is sticky

**Steps:**
1. Open http://localhost:3000 in your browser
2. Verify services are displayed
3. Resize browser to test responsiveness

---

### 2. **Testing Booking Form**

**URL:** `http://localhost:3000/book.html`

**Test Case 1: Book from Home Page**
1. Go to Home page
2. Click "Book Now" on any service
3. Verify the service is auto-selected in dropdown
4. Fill in form:
   - Full Name: `John Doe`
   - Email: `john@example.com`
   - Phone: `555-1234567`
   - Date: Select future date/time
   - Notes: `Please call before arrival`
5. Click "Submit Booking"
6. Should see success message
7. Should redirect to home after 3 seconds

**Test Case 2: Form Validation**

Try to submit with invalid data:
- [ ] Missing name → Error: "Please enter your full name"
- [ ] Missing email → Error: "Please enter your email"
- [ ] Invalid email (e.g., "notanemail") → Error: "Please enter a valid email address"
- [ ] Missing phone → Error: "Please enter your phone number"
- [ ] Missing date → Error: "Please select a preferred date and time"
- [ ] Past date → Should be prevented by HTML5 validation

**Test Case 3: Valid Submission**
1. Fill all fields with valid data
2. Submit form
3. Verify success message appears
4. Verify form clears
5. Verify redirect to home after 3 seconds

---

### 3. **Testing Admin Dashboard**

**URL:** `http://localhost:3000/admin.html`

**Test Case 1: Admin Login**
1. Go to http://localhost:3000/admin.html
2. You should see login form
3. Try wrong password: `wrongpass`
   - Should see: "Invalid password"
4. Enter correct password: `admin123`
   - Should see dashboard with bookings
   - Should stay on page (don't redirect)

**Test Case 2: View Bookings**
1. Login with `admin123`
2. Dashboard should display:
   - [ ] Booking cards in a grid
   - [ ] Each card shows: customer name, service, email, phone, date, notes, status
   - [ ] Status badge (color-coded)
   - [ ] "Status" dropdown with options
   - [ ] Delete button

**Test Case 3: Sort Bookings**
1. Create multiple bookings first:
   - Book "Web Development" for John (time: 2025-12-20 10:00)
   - Book "Mobile App" for Jane (time: 2025-12-21 14:00)
   - Book "UI/UX Design" for Mike (time: 2025-12-19 09:00)

2. Test sorting:
   - [ ] "Date (Newest)" - Most recent first
   - [ ] "Service" - Alphabetically by service name
   - [ ] "Status" - Grouped by status

**Test Case 4: Update Booking Status**
1. Click on status dropdown for a booking
2. Try each status:
   - [ ] "Pending" (default)
   - [ ] "Approved" (green)
   - [ ] "Rejected" (red)
   - [ ] "Completed" (blue)
3. Verify status badge color changes
4. Reload page and verify change persists

**Test Case 5: Delete Booking**
1. Click Delete button on a booking
2. Confirm dialog should appear
3. Click OK to confirm
4. Booking should be removed from dashboard
5. Reload page and verify it's gone

**Test Case 6: Logout**
1. Click "Logout" button
2. Should return to login form
3. Previous session data should clear

---

### 4. **Testing Responsive Design**

**Desktop (1200px+)**
- [ ] Services in 3+ columns
- [ ] Booking form is max-width 600px centered
- [ ] Admin bookings in grid
- [ ] All spacing and fonts look good

**Tablet (768px - 1024px)**
- [ ] Services in 2 columns
- [ ] Form fields in 2 columns
- [ ] Bookings in fewer columns
- [ ] Touch-friendly button sizes

**Mobile (< 480px)**
- [ ] Services in 1 column
- [ ] Form fields stack vertically
- [ ] All bookings in 1 column
- [ ] Buttons are full-width
- [ ] Text is readable (not too small)
- [ ] No horizontal scrolling
- [ ] Navigation is accessible

**How to Test:**
1. Open DevTools (F12)
2. Click device toolbar icon
3. Select different devices
4. Verify layout adapts

---

### 5. **Testing Form Persistence**

**Booking Form Pre-population:**
1. Go to Home page
2. Click "Book Now" on "Web Development"
3. Go to booking page
4. Verify "Web Development" is selected in dropdown
5. Can modify other fields and submit

---

### 6. **Data Persistence**

**Test JSON File Storage:**
1. Make 2 bookings (name them differently)
2. Stop the server (Ctrl+C in terminal)
3. Check `backend/data/bookings.json`
4. Should contain both bookings with all fields
5. Restart server: `npm start`
6. Login to admin
7. Both bookings should still be there

---

## Expected File Structure

```
booking-service/
├── backend/
│   ├── server.js                        ✓ Main server file
│   ├── data/
│   │   ├── services.json               ✓ 6 sample services
│   │   └── bookings.json               ✓ Empty array initially
│   └── [routes/]                       ✓ Folder for future organization
├── frontend/
│   ├── index.html                      ✓ Home & services listing
│   ├── book.html                       ✓ Booking form page
│   ├── admin.html                      ✓ Admin dashboard
│   ├── css/
│   │   └── styles.css                  ✓ Responsive styles
│   └── js/
│       ├── main.js                     ✓ Services listing logic
│       ├── booking.js                  ✓ Booking form logic
│       └── admin.js                    ✓ Admin dashboard logic
├── package.json                         ✓ Dependencies
├── README.md                            ✓ Main documentation
├── TESTING.md                           ✓ This file
├── setup.bat                            ✓ Windows setup script
├── setup.sh                             ✓ macOS/Linux setup script
└── .gitignore                           ✓ Git ignore file
```

---

## Troubleshooting

### Server won't start
**Error:** `Cannot find module 'express'`
- **Solution:** Run `npm install` again

### Port 3000 already in use
**Error:** `Error: listen EADDRINUSE: address already in use :::3000`
- **Solution:** 
  - Stop other Node processes
  - Or change PORT in `backend/server.js`

### Services not loading
**Error:** Page shows "Failed to load services"
- **Solution:**
  - Check that server is running
  - Check browser console (F12) for errors
  - Verify `backend/data/services.json` exists

### Admin login not working
**Issue:** Password always shows "Invalid password"
- **Check:** Are you using exactly `admin123`?
- **Solution:** Password is case-sensitive

### Bookings not saving
**Issue:** Bookings disappear after refresh
- **Check:** Verify `backend/data/bookings.json` is being written
- **Check:** Ensure folder has write permissions
- **Solution:** Check console for errors

### Form validation not working
**Issue:** Can submit form with empty fields
- **Solution:** Check browser console for JavaScript errors
- **Check:** Verify `booking.js` is loaded

---

## Quick Command Reference

```bash
# Install dependencies
npm install

# Start the server
npm start

# View server logs
# (Shown in terminal while npm start is running)

# Stop the server
# Ctrl + C in terminal

# View services data
# Open: backend/data/services.json

# View bookings data
# Open: backend/data/bookings.json
```

---

## API Testing with curl/Postman

### Get All Services
```bash
curl http://localhost:3000/api/services
```

### Create Booking
```bash
curl -X POST http://localhost:3000/api/bookings \
  -H "Content-Type: application/json" \
  -d '{
    "serviceId": 1,
    "serviceName": "Web Development",
    "customerName": "John Doe",
    "email": "john@example.com",
    "phone": "555-1234567",
    "date": "2025-12-25T10:00:00",
    "notes": "Test booking"
  }'
```

### Get Bookings (Admin)
```bash
curl http://localhost:3000/api/bookings \
  -H "x-admin-token: admin123"
```

### Update Booking Status (Admin)
```bash
curl -X PATCH http://localhost:3000/api/bookings/1 \
  -H "Content-Type: application/json" \
  -H "x-admin-token: admin123" \
  -d '{"status": "Approved"}'
```

### Delete Booking (Admin)
```bash
curl -X DELETE http://localhost:3000/api/bookings/1 \
  -H "x-admin-token: admin123"
```

---

## Performance & Security Notes

### Current Limitations (MVP)
- JSON file storage (not suitable for production)
- No user accounts
- No email notifications
- No database
- Simple token-based admin auth

### For Production
- Migrate to MongoDB/PostgreSQL
- Implement JWT authentication
- Add rate limiting
- Use HTTPS/TLS
- Add input sanitization
- Implement proper error handling
- Add logging
- Database backups
- API documentation

---

## Success Criteria

✅ All tests above pass
✅ Application responds quickly
✅ Responsive design works on all screen sizes
✅ Data persists after server restart
✅ No JavaScript errors in console
✅ Admin authentication works
✅ Bookings can be created, updated, and deleted
✅ Form validation prevents invalid submissions

Enjoy testing your booking service application! 🎉
