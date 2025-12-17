// API Base URL
const API_URL = 'http://localhost:3000/api';

// Fetch and display services
async function loadServices() {
  try {
    const response = await fetch(`${API_URL}/services`);
    const services = await response.json();
    displayServices(services);
  } catch (error) {
    console.error('Error loading services:', error);
    document.getElementById('servicesContainer').innerHTML = 
      '<p class="error">Failed to load services. Please try again later.</p>';
  }
}

function displayServices(services) {
  const container = document.getElementById('servicesContainer');
  
  if (services.length === 0) {
    container.innerHTML = '<p>No services available at the moment.</p>';
    return;
  }

  container.innerHTML = services.map(service => `
    <div class="service-card">
      <h3>${service.name}</h3>
      <p class="description">${service.description}</p>
      <div class="service-details">
        <span class="price">$${service.price}</span>
        <span class="duration">${service.duration}</span>
      </div>
      <button class="btn btn-primary" onclick="bookService('${service.id}', '${service.name}')">
        Book Now
      </button>
    </div>
  `).join('');
}

function bookService(serviceId, serviceName) {
  // Store selected service in session storage
  sessionStorage.setItem('selectedServiceId', serviceId);
  sessionStorage.setItem('selectedServiceName', serviceName);
  // Redirect to booking page
  window.location.href = 'book.html';
}

// Load services when page loads
document.addEventListener('DOMContentLoaded', loadServices);
