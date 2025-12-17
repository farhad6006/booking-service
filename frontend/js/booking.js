// API Base URL
const API_URL = 'http://localhost:3000/api';

// Initialize booking form
document.addEventListener('DOMContentLoaded', function() {
  loadServicesDropdown();
  
  // Check if there's a pre-selected service
  const selectedServiceId = sessionStorage.getItem('selectedServiceId');
  const selectedServiceName = sessionStorage.getItem('selectedServiceName');
  
  if (selectedServiceId) {
    document.getElementById('service').value = selectedServiceId;
    sessionStorage.removeItem('selectedServiceId');
    sessionStorage.removeItem('selectedServiceName');
  }

  // Set minimum date to today
  const today = new Date();
  today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  document.getElementById('date').min = today.toISOString().slice(0, 16);

  // Handle form submission
  document.getElementById('bookingForm').addEventListener('submit', submitBooking);
});

async function loadServicesDropdown() {
  try {
    const response = await fetch(`${API_URL}/services`);
    const services = await response.json();
    
    const selectElement = document.getElementById('service');
    
    services.forEach(service => {
      const option = document.createElement('option');
      option.value = service.id;
      option.textContent = `${service.name} - $${service.price}`;
      selectElement.appendChild(option);
    });
  } catch (error) {
    console.error('Error loading services:', error);
    showError('Failed to load services dropdown');
  }
}

async function submitBooking(e) {
  e.preventDefault();

  const errorDiv = document.getElementById('errorMessage');
  const successDiv = document.getElementById('successMessage');

  // Clear previous messages
  errorDiv.style.display = 'none';
  successDiv.style.display = 'none';

  // Get form data
  const serviceId = document.getElementById('service').value;
  const serviceName = Array.from(document.getElementById('service').options).find(
    option => option.value === serviceId
  )?.textContent.split(' - ')[0];

  const bookingData = {
    serviceId: parseInt(serviceId),
    serviceName: serviceName,
    customerName: document.getElementById('customerName').value.trim(),
    email: document.getElementById('email').value.trim(),
    phone: document.getElementById('phone').value.trim(),
    date: document.getElementById('date').value,
    notes: document.getElementById('notes').value.trim()
  };

  // Validate form
  if (!bookingData.customerName) {
    showError('Please enter your full name');
    return;
  }

  if (!bookingData.email) {
    showError('Please enter your email');
    return;
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(bookingData.email)) {
    showError('Please enter a valid email address');
    return;
  }

  if (!bookingData.phone) {
    showError('Please enter your phone number');
    return;
  }

  if (!bookingData.date) {
    showError('Please select a preferred date and time');
    return;
  }

  try {
    const response = await fetch(`${API_URL}/bookings`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(bookingData)
    });

    const result = await response.json();

    if (response.ok) {
      successDiv.textContent = 'Booking submitted successfully! We will contact you soon.';
      successDiv.style.display = 'block';
      
      // Reset form
      document.getElementById('bookingForm').reset();
      
      // Redirect to home after 3 seconds
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 3000);
    } else {
      showError(result.error || 'Failed to submit booking');
    }
  } catch (error) {
    console.error('Error submitting booking:', error);
    showError('An error occurred while submitting your booking. Please try again.');
  }
}

function showError(message) {
  const errorDiv = document.getElementById('errorMessage');
  errorDiv.textContent = message;
  errorDiv.style.display = 'block';
  
  // Scroll to error message
  errorDiv.scrollIntoView({ behavior: 'smooth' });
}
