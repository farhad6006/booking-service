// API Base URL
const API_URL = 'http://localhost:3000/api';
let adminToken = localStorage.getItem('adminToken');

document.addEventListener('DOMContentLoaded', function() {
  if (adminToken) {
    showDashboard();
  } else {
    showLogin();
  }

  // Login form handler
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', handleLogin);
  }

  // Logout button handler
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', handleLogout);
  }

  // Sort dropdown handler
  const sortBy = document.getElementById('sortBy');
  if (sortBy) {
    sortBy.addEventListener('change', loadBookings);
  }
});

async function handleLogin(e) {
  e.preventDefault();

  const password = document.getElementById('adminPassword').value;
  const errorDiv = document.getElementById('loginError');

  try {
    const response = await fetch(`${API_URL}/admin/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ password })
    });

    const result = await response.json();

    if (response.ok) {
      adminToken = result.token;
      localStorage.setItem('adminToken', adminToken);
      showDashboard();
      loadBookings();
    } else {
      errorDiv.textContent = result.error || 'Invalid password';
      errorDiv.style.display = 'block';
    }
  } catch (error) {
    console.error('Login error:', error);
    errorDiv.textContent = 'An error occurred. Please try again.';
    errorDiv.style.display = 'block';
  }
}

function handleLogout() {
  localStorage.removeItem('adminToken');
  adminToken = null;
  showLogin();
}

function showLogin() {
  document.getElementById('loginSection').style.display = 'block';
  document.getElementById('dashboardSection').style.display = 'none';
}

function showDashboard() {
  document.getElementById('loginSection').style.display = 'none';
  document.getElementById('dashboardSection').style.display = 'block';
  loadBookings();
}

async function loadBookings() {
  try {
    const response = await fetch(`${API_URL}/bookings`, {
      headers: {
        'x-admin-token': adminToken
      }
    });

    if (!response.ok) {
      if (response.status === 401) {
        localStorage.removeItem('adminToken');
        adminToken = null;
        showLogin();
        return;
      }
      throw new Error('Failed to load bookings');
    }

    let bookings = await response.json();

    // Sort bookings
    const sortBy = document.getElementById('sortBy').value;
    bookings = sortBookings(bookings, sortBy);

    displayBookings(bookings);
  } catch (error) {
    console.error('Error loading bookings:', error);
    document.getElementById('bookingsContainer').innerHTML = 
      '<p class="error">Failed to load bookings.</p>';
  }
}

function sortBookings(bookings, sortBy) {
  const sorted = [...bookings];

  switch(sortBy) {
    case 'date':
      sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      break;
    case 'service':
      sorted.sort((a, b) => a.serviceName.localeCompare(b.serviceName));
      break;
    case 'status':
      sorted.sort((a, b) => a.status.localeCompare(b.status));
      break;
  }

  return sorted;
}

function displayBookings(bookings) {
  const container = document.getElementById('bookingsContainer');

  if (bookings.length === 0) {
    container.innerHTML = '<p class="no-bookings">No bookings yet.</p>';
    return;
  }

  container.innerHTML = bookings.map(booking => `
    <div class="booking-card">
      <div class="booking-header">
        <h3>${booking.customerName}</h3>
        <span class="status status-${booking.status.toLowerCase()}">${booking.status}</span>
      </div>
      <div class="booking-details">
        <p><strong>Service:</strong> ${booking.serviceName}</p>
        <p><strong>Email:</strong> ${booking.email}</p>
        <p><strong>Phone:</strong> ${booking.phone}</p>
        <p><strong>Date:</strong> ${new Date(booking.date).toLocaleString()}</p>
        <p><strong>Booked On:</strong> ${new Date(booking.createdAt).toLocaleString()}</p>
        ${booking.notes ? `<p><strong>Notes:</strong> ${booking.notes}</p>` : ''}
      </div>
      <div class="booking-actions">
        <select class="status-select" onchange="updateBookingStatus(${booking.id}, this.value)">
          <option value="Pending" ${booking.status === 'Pending' ? 'selected' : ''}>Pending</option>
          <option value="Approved" ${booking.status === 'Approved' ? 'selected' : ''}>Approved</option>
          <option value="Rejected" ${booking.status === 'Rejected' ? 'selected' : ''}>Rejected</option>
          <option value="Completed" ${booking.status === 'Completed' ? 'selected' : ''}>Completed</option>
        </select>
        <button class="btn btn-danger" onclick="deleteBooking(${booking.id})">Delete</button>
      </div>
    </div>
  `).join('');
}

async function updateBookingStatus(bookingId, newStatus) {
  try {
    const response = await fetch(`${API_URL}/bookings/${bookingId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-token': adminToken
      },
      body: JSON.stringify({ status: newStatus })
    });

    if (response.ok) {
      console.log('Booking status updated');
      loadBookings();
    } else {
      alert('Failed to update booking status');
    }
  } catch (error) {
    console.error('Error updating booking:', error);
    alert('An error occurred while updating the booking');
  }
}

async function deleteBooking(bookingId) {
  if (confirm('Are you sure you want to delete this booking?')) {
    try {
      const response = await fetch(`${API_URL}/bookings/${bookingId}`, {
        method: 'DELETE',
        headers: {
          'x-admin-token': adminToken
        }
      });

      if (response.ok) {
        loadBookings();
      } else {
        alert('Failed to delete booking');
      }
    } catch (error) {
      console.error('Error deleting booking:', error);
      alert('An error occurred while deleting the booking');
    }
  }
}
