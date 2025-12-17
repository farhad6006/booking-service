# QUICK START GUIDE

## 🚀 Get Started in 3 Steps

### Step 1: Install Node.js
If you don't have Node.js installed:
1. Download from https://nodejs.org/ (LTS version recommended)
2. Run the installer and follow instructions
3. Restart your computer

### Step 2: Install Dependencies
Open terminal in the `booking-service` folder and run:
```bash
npm install
```

### Step 3: Start the Server
```bash
npm start
```

You should see:
```
Server running at http://localhost:3000
Admin password: admin123
```

## 📱 Access the Application

Open your browser and go to:

- **Home Page (Services):** http://localhost:3000/
- **Booking Form:** http://localhost:3000/book.html
- **Admin Dashboard:** http://localhost:3000/admin.html

---

## 📋 Features Overview

### 👥 For Users
1. **Browse Services** - See 6 different professional services
2. **Book a Service** - Fill a form with your details
3. **Get Confirmation** - Receive success message after booking

### 🔐 For Admin
1. **Login** - Use password: `admin123`
2. **View Bookings** - See all customer booking requests
3. **Manage Bookings** - Approve, reject, or mark as completed
4. **Sort & Filter** - Organize by date, service, or status

---

## 📂 What's Included

### Frontend (3 pages)
- **index.html** - Home with service listings
- **book.html** - Booking form page
- **admin.html** - Admin dashboard with login

### Backend (Node.js/Express)
- **server.js** - Main application server
- **API endpoints** - For services and bookings

### Styling
- **styles.css** - Fully responsive design for all screen sizes

### Data
- **services.json** - 6 sample services
- **bookings.json** - Stores customer bookings

---

## ✅ Quick Test

### Try the complete booking flow:
1. Go to http://localhost:3000
2. Click "Book Now" on any service
3. Fill in the form:
   - Name: John Doe
   - Email: john@example.com
   - Phone: 555-1234567
   - Date: Pick a future date/time
4. Click "Submit Booking"
5. You should see a success message

### Try the admin panel:
1. Go to http://localhost:3000/admin.html
2. Login with password: `admin123`
3. You should see the booking you just created
4. Try changing its status with the dropdown
5. Try deleting it with the Delete button

---

## 🛠️ Available Commands

```bash
# Start the server
npm start

# Stop the server
# Press: Ctrl + C

# Install dependencies (if not done yet)
npm install
```

---

## 📞 Sample Services

The application comes with 6 pre-loaded services:

1. **Web Development** - $500, 2-3 weeks
2. **Mobile App Development** - $800, 4-6 weeks
3. **UI/UX Design** - $400, 1-2 weeks
4. **Cloud Deployment** - $300, 1 week
5. **Database Design** - $350, 1-2 weeks
6. **API Development** - $450, 2 weeks

---

## 🔑 Admin Credentials

- **Username:** admin (no username needed)
- **Password:** `admin123`

⚠️ **Important:** Change this password before deploying to production!

---

## 🎨 Responsive Design

The app works perfectly on:
- 📱 Mobile phones (small screens)
- 📱 Tablets (medium screens)
- 💻 Desktops (large screens)

Test on different devices or use your browser's device emulation (F12 → device toggle).

---

## 📁 Project Structure

```
booking-service/
├── frontend/
│   ├── index.html          # Home page
│   ├── book.html           # Booking form
│   ├── admin.html          # Admin panel
│   ├── css/
│   │   └── styles.css      # All styling
│   └── js/
│       ├── main.js         # Home page logic
│       ├── booking.js      # Form logic
│       └── admin.js        # Admin logic
├── backend/
│   ├── server.js           # Express server
│   └── data/
│       ├── services.json   # Service data
│       └── bookings.json   # Booking data
├── package.json            # Dependencies
├── README.md               # Full documentation
├── TESTING.md              # Complete testing guide
└── setup.bat / setup.sh    # Automated setup scripts
```

---

## 🐛 Troubleshooting

### "npm: command not found"
- Node.js is not installed
- Download from https://nodejs.org/ and install

### "Port 3000 already in use"
- Another application is using port 3000
- Stop that application or change the port in `backend/server.js`

### Services not loading
- Make sure server is running (`npm start`)
- Check browser console (F12) for errors
- Verify the server shows "Server running at http://localhost:3000"

### Can't login to admin
- Password is case-sensitive
- Make sure you're using exactly: `admin123`

---

## 📚 Learn More

- **Full Documentation:** See `README.md`
- **Testing Guide:** See `TESTING.md`
- **Requirements:** See `details-analysis.md`

---

## 🎓 Key Technologies

- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Backend:** Node.js, Express.js
- **Data:** JSON files (easy to upgrade to MongoDB/PostgreSQL)
- **API:** RESTful API design

---

## 🚀 Next Steps

**Now that you have the basic application:**

1. Test all features using the TESTING.md guide
2. Customize the services in `backend/data/services.json`
3. Update colors/styling in `frontend/css/styles.css`
4. Add your own business logic as needed

**Future enhancements:**
- Add email notifications
- Implement user accounts
- Add payment processing
- Connect to a real database
- Add service categories
- Add booking calendar

---

## 📧 Support

If something isn't working:
1. Check `TESTING.md` for troubleshooting
2. Make sure Node.js is installed: `node --version`
3. Check the browser console for errors (F12)
4. Check the terminal for server errors

Enjoy! 🎉
