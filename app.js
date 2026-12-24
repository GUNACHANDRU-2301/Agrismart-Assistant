// app.js - Main JavaScript file for AgriSmart Application

const API_BASE_URL = 'http://localhost:5000';

// Fetch crop data from Python Flask API (non-blocking if backend is offline)
async function fetchBackendCrops() {
    try {
        const response = await fetch(`${API_BASE_URL}/get-data`);
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        const data = await response.json();
        console.log('Data fetched successfully:', data);
        return data;
    } catch (error) {
        console.warn('Backend API unavailable, running in local mode:', error.message);
        return null;
    }
}

document.addEventListener('DOMContentLoaded', function() {
    fetchBackendCrops();
    // Check user authentication
    checkAuth();
    
    // Initialize UI components
    initNavigation();
    initChatAssistant();
    initDiseaseDetection();
    initMarketPrices();
    initWeatherData();
    initLanguageSelector();
    initOfflineMode();
    setupLogout();
    
    // Initialize chart for market prices
    initPriceChart();
});

// Authentication Functions
function checkAuth() {
    const username = localStorage.getItem('agrismart_username');
    if (!username) {
        window.location.href = 'login.html';
    } else {
        // Update welcome message
        document.querySelector('.user-profile span').textContent = `Welcome, ${username}`;
    }
}

function setupLogout() {
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            localStorage.removeItem('agrismart_username');
            localStorage.removeItem('agrismart_token');
            window.location.href = 'login.html';
        });
    }
}

// Navigation Functions
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-links li a');
    const sections = document.querySelectorAll('main section');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get the target section ID
            const targetId = this.getAttribute('href').substring(1);
            
            // Hide all sections
            sections.forEach(section => {
                section.classList.add('hidden');
            });
            
            // Show target section
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.classList.remove('hidden');
            }
            
            // Update active navigation link
            document.querySelectorAll('.nav-links li').forEach(item => {
                item.classList.remove('active');
            });
            this.parentElement.classList.add('active');
        });
    });
}

// Chat Assistant Functions
function initChatAssistant() {
    const chatInput = document.querySelector('.chat-input input');
    const sendBtn = document.querySelector('.send-btn');
    const voiceBtn = document.querySelector('.voice-btn');
    const cameraBtn = document.querySelector('.chat-input .camera-btn');
    const chatMessages = document.querySelector('.chat-messages');
    
    // Send message
    function sendMessage() {
        if (chatInput.value.trim() === '') return;
        
        // Add user message to chat
        const userMessage = createUserMessage(chatInput.value);
        chatMessages.appendChild(userMessage);
        
        // Get response from AI (simulated)
        setTimeout(() => {
            getAIResponse(chatInput.value);
        }, 1000);
        
        // Clear input
        chatInput.value = '';
        
        // Scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    // Event listeners
    sendBtn.addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
    
    // Voice input
    voiceBtn.addEventListener('click', function() {
        if ('webkitSpeechRecognition' in window) {
            const recognition = new webkitSpeechRecognition();
            recognition.lang = document.getElementById('language').value;
            recognition.continuous = false;
            
            recognition.onstart = function() {
                voiceBtn.innerHTML = '<i class="fas fa-stop"></i>';
                chatInput.placeholder = 'Listening...';
            };
            
            recognition.onresult = function(event) {
                const transcript = event.results[0][0].transcript;
                chatInput.value = transcript;
            };
            
            recognition.onend = function() {
                voiceBtn.innerHTML = '<i class="fas fa-microphone"></i>';
                chatInput.placeholder = 'Ask anything...';
            };
            
            recognition.start();
        } else {
            alert('Speech recognition is not supported in your browser.');
        }
    });
    
    // Camera input for disease detection
    cameraBtn.addEventListener('click', function() {
        // Redirect to disease detection
        document.querySelector('a[href="#disease-detection"]').click();
    });
}

function createUserMessage(text) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message user';
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    
    const paragraph = document.createElement('p');
    paragraph.textContent = text;
    
    const userImg = document.createElement('img');
    userImg.src = '/api/placeholder/30/30';
    userImg.alt = 'User';
    
    contentDiv.appendChild(paragraph);
    messageDiv.appendChild(contentDiv);
    messageDiv.appendChild(userImg);
    
    return messageDiv;
}

function createAssistantMessage(text) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message assistant';
    
    const assistantImg = document.createElement('img');
    assistantImg.src = '/api/placeholder/30/30';
    assistantImg.alt = 'Assistant';
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    
    const paragraph = document.createElement('p');
    paragraph.textContent = text;
    
    contentDiv.appendChild(paragraph);
    messageDiv.appendChild(assistantImg);
    messageDiv.appendChild(contentDiv);
    
    return messageDiv;
}

initChatAssistant()

document.getElementById("send-btn").addEventListener("click", async function() {
    let userMessage = document.getElementById("chat-input").value;
    
    let response = await fetch("http://localhost:5001/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage })
    });

    let data = await response.json();
    document.getElementById("chat-output").innerHTML += `<p><b>Bot:</b> ${data.reply}</p>`;
});


function getAIResponse(userInput) {
    const chatMessages = document.querySelector('.chat-messages');
    let response = '';
    
    // Simple rule-based responses (in a real app, this would be an API call)
    userInput = userInput.toLowerCase();
    
    if (userInput.includes('yellow') && (userInput.includes('spot') || userInput.includes('leaf'))) {
        response = "Based on your description, this could be leaf rust, powdery mildew, or yellow spot disease. Please upload a photo in the Disease Detection section for accurate diagnosis.";
    } else if (userInput.includes('water') || userInput.includes('irrigation')) {
        response = "For optimal irrigation, maintain soil moisture between 40-60%. Your current soil moisture is 28% which is low. I recommend starting irrigation now.";
    } else if (userInput.includes('price') || userInput.includes('market')) {
        response = "Current market prices: Wheat ₹2100/quintal, Rice ₹2400/quintal, Corn ₹1850/quintal. Wheat prices are trending upward by 5% this week.";
    } else if (userInput.includes('weather') || userInput.includes('rain')) {
        response = "Weather forecast shows light rain expected on Thursday (40% chance). The next 5 days will have temperatures between 22-28°C.";
    } else if (userInput.includes('fertilizer') || userInput.includes('nutrient')) {
        response = "Based on your soil analysis, your soil is low in nitrogen. I recommend applying NPK fertilizer with higher nitrogen content at 100kg/hectare.";
    } else {
        response = "I'm here to help with crop management, disease detection, market prices, weather, and soil health. Could you please provide more details about your inquiry?";
    }
    
    const assistantMessage = createAssistantMessage(response);
    chatMessages.appendChild(assistantMessage);
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
}
// Disease Detection Functions
function initDiseaseDetection() {
    const uploadBtn = document.querySelector('.upload-btn');
    const fileInput = document.getElementById('image-upload');
    const uploadArea = document.querySelector('.upload-area');
    const cameraBtn = document.querySelector('.disease-detection-section .camera-btn');
    const resultContainer = document.querySelector('.result-container');
    const newScanBtn = document.querySelector('.new-scan-btn');
    
    // Upload button click
    uploadBtn.addEventListener('click', function() {
        fileInput.click();
    });
    
    // File selected
    fileInput.addEventListener('change', function() {
        if (this.files && this.files[0]) {
            handleImageUpload(this.files[0]);
        }
    });
    
    // Drag and drop
    uploadArea.addEventListener('dragover', function(e) {
        e.preventDefault();
        uploadArea.classList.add('drag-over');
    });
    
    uploadArea.addEventListener('dragleave', function() {
        uploadArea.classList.remove('drag-over');
    });
    
    uploadArea.addEventListener('drop', function(e) {
        e.preventDefault();
        uploadArea.classList.remove('drag-over');
        
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleImageUpload(e.dataTransfer.files[0]);
        }
    });
    
    // Camera capture
    cameraBtn.addEventListener('click', function() {
        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
            // Create camera UI
            const cameraUI = document.createElement('div');
            cameraUI.className = 'camera-ui';
            cameraUI.innerHTML = `
                <video id="camera-preview" autoplay></video>
                <div class="camera-controls">
                    <button id="capture-btn"><i class="fas fa-camera"></i></button>
                    <button id="close-camera-btn"><i class="fas fa-times"></i></button>
                </div>
            `;
            
            document.querySelector('.disease-detection-section').appendChild(cameraUI);
            
            // Get camera stream
            navigator.mediaDevices.getUserMedia({ video: true })
                .then(function(stream) {
                    document.getElementById('camera-preview').srcObject = stream;
                    
                    // Capture button
                    document.getElementById('capture-btn').addEventListener('click', function() {
                        const canvas = document.createElement('canvas');
                        const video = document.getElementById('camera-preview');
                        canvas.width = video.videoWidth;
                        canvas.height = video.videoHeight;
                        canvas.getContext('2d').drawImage(video, 0, 0);
                        
                        // Convert to file
                        canvas.toBlob(function(blob) {
                            // Stop camera
                            stream.getTracks().forEach(track => track.stop());
                            cameraUI.remove();
                            
                            // Process image
                            handleImageUpload(blob);
                        }, 'image/jpeg');
                    });
                    
                    // Close camera
                    document.getElementById('close-camera-btn').addEventListener('click', function() {
                        stream.getTracks().forEach(track => track.stop());
                        cameraUI.remove();
                    });
                })
                .catch(function(error) {
                    alert('Error accessing camera: ' + error.message);
                    cameraUI.remove();
                });
        } else {
            alert('Your browser does not support camera access.');
        }
    });
    
    // New scan button
    newScanBtn.addEventListener('click', function() {
        resultContainer.classList.add('hidden');
        document.querySelector('.upload-container').classList.remove('hidden');
    });
}

function handleImageUpload(file) {
    // In a real application, you would send this to an API for analysis
    // Here we'll just simulate a response
    
    // Show loading indicator
    document.querySelector('.upload-container').classList.add('hidden');
    const resultContainer = document.querySelector('.result-container');
    resultContainer.classList.remove('hidden');
    
    // Display uploaded image
    const reader = new FileReader();
    reader.onload = function(e) {
        document.querySelector('.result-image img').src = e.target.result;
    };
    reader.readAsDataURL(file);
    
    // In a real app, you would analyze the image here and get real results
    // For now, we'll just use the pre-defined result in the HTML
}

// Market Prices Functions
function initMarketPrices() {
    // This would typically fetch data from an API
    // For now, we'll use static data
    fetchMarketPrices();
}

function fetchMarketPrices() {
    // Simulate API call with static data
    const pricesContainer = document.getElementById('prices-container');
    if (pricesContainer) {
        const marketData = {
            wheat: {
                current: 2100,
                change: 5.2,
                trend: 'up'
            },
            rice: {
                current: 2400,
                change: -2.1,
                trend: 'down'
            },
            corn: {
                current: 1850,
                change: 1.3,
                trend: 'up'
            },
            soybean: {
                current: 3600,
                change: 0.5,
                trend: 'stable'
            }
        };
        
        // Generate HTML for prices
        let pricesHTML = '<div class="price-list">';
        for (const [crop, data] of Object.entries(marketData)) {
            const trendIcon = data.trend === 'up' ? 'arrow-up' : data.trend === 'down' ? 'arrow-down' : 'equals';
            const trendClass = data.trend === 'up' ? 'up' : data.trend === 'down' ? 'down' : 'stable';
            
            pricesHTML += `
                <div class="price-item">
                    <div class="crop-name">${crop.charAt(0).toUpperCase() + crop.slice(1)}</div>
                    <div class="price-value">₹${data.current}/quintal</div>
                    <div class="price-change ${trendClass}">
                        <i class="fas fa-${trendIcon}"></i>
                        ${Math.abs(data.change)}%
                    </div>
                </div>
            `;
        }
        pricesHTML += '</div>';
        
        pricesContainer.innerHTML = pricesHTML;
    }
}

// Initialize market price chart
function initPriceChart() {
    const ctx = document.getElementById('priceChart');
    if (!ctx) return;
    
    // Load Chart.js from CDN if not already loaded
    if (typeof Chart === 'undefined') {
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/Chart.js/3.9.1/chart.min.js';
        script.onload = createChart;
        document.head.appendChild(script);
    } else {
        createChart();
    }
    
    function createChart() {
        // Sample data for the chart
        const data = {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [
                {
                    label: 'Wheat',
                    data: [1950, 2000, 2050, 2000, 2100, 2150],
                    borderColor: '#ffc107',
                    backgroundColor: 'rgba(255, 193, 7, 0.1)',
                    tension: 0.4
                },
                {
                    label: 'Rice',
                    data: [2500, 2450, 2400, 2450, 2400, 2380],
                    borderColor: '#4caf50',
                    backgroundColor: 'rgba(76, 175, 80, 0.1)',
                    tension: 0.4
                },
                {
                    label: 'Corn',
                    data: [1800, 1820, 1840, 1860, 1830, 1850],
                    borderColor: '#2196f3',
                    backgroundColor: 'rgba(33, 150, 243, 0.1)',
                    tension: 0.4
                }
            ]
        };
        
        // Chart configuration
        const config = {
            type: 'line',
            data: data,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: false,
                        title: {
                            display: true,
                            text: 'Price (₹ per quintal)'
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'Month'
                        }
                    }
                },
                plugins: {
                    legend: {
                        position: 'top'
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return context.dataset.label + ': ₹' + context.raw + '/quintal';
                            }
                        }
                    }
                }
            }
        };
        
        // Create chart
        new Chart(ctx, config);
    }
}

// Weather Data Functions
// Get user's location with browser geolocation
function getUserLocation() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(showWeatherData, handleLocationError);
    } else {
      alert("Geolocation is not supported by this browser.");
    }
  }
  
  // Fetch weather data using coordinates
  function showWeatherData(position) {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;
    
    // API call to weather service
    fetch(`https://api.weatherapi.com/v1/forecast.json?key=YOUR_API_KEY&q=${lat},${lon}&days=5&aqi=no&alerts=yes`)
      .then(response => response.json())
      .then(data => {
        updateWeatherDashboard(data);
      })
      .catch(error => {
        console.error("Error fetching weather data:", error);
      });

      // Weather API Integration for AgriSmart

// Define configuration
const config = {
    weatherApiKey: "YOUR_API_KEY_HERE", // Replace with actual API key
    defaultLocation: { lat: 20.5937, lon: 78.9629 }, // Default to central India coordinates
    updateInterval: 30 * 60 * 1000, // Update every 30 minutes
    units: "metric" // Use metric units (Celsius, mm, etc.)
  };
  
  // Weather data cache
  let weatherCache = {
    current: null,
    forecast: null,
    lastUpdated: null,
    location: null
  };
  
  // Main function to initialize weather features
  function initWeather() {
    // Set up event listeners
    document.getElementById('refresh-weather').addEventListener('click', updateWeatherData);
    
    // Try to get user location
    getUserLocation();
    
    // Set up periodic updates
    setInterval(updateWeatherData, config.updateInterval);
  }
  
  // Get user's geolocation
  function getUserLocation() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const userCoords = {
            lat: position.coords.latitude,
            lon: position.coords.longitude
          };
          weatherCache.location = userCoords;
          fetchWeatherData(userCoords);
          reverseGeocode(userCoords);
        },
        (error) => {
          console.warn(`Geolocation error: ${error.message}`);
          // Fall back to default or previously saved location
          fetchWeatherData(getSavedLocation() || config.defaultLocation);
        },
        { timeout: 10000 }
      );
    } else {
      // No geolocation support
      fetchWeatherData(getSavedLocation() || config.defaultLocation);
    }
  }
  
  // Get saved location from localStorage
  function getSavedLocation() {
    const savedLocation = localStorage.getItem('agrismart_location');
    return savedLocation ? JSON.parse(savedLocation) : null;
  }
  
  // Save location to localStorage
  function saveLocation(location) {
    localStorage.setItem('agrismart_location', JSON.stringify(location));
  }
  
  // Get location name from coordinates (reverse geocoding)
  function reverseGeocode(coords) {
    fetch(`https://api.openweathermap.org/geo/1.0/reverse?lat=${coords.lat}&lon=${coords.lon}&limit=1&appid=${config.weatherApiKey}`)
      .then(response => response.json())
      .then(data => {
        if (data && data.length > 0) {
          const locationName = data[0].name + ', ' + data[0].state;
          document.getElementById('location-name').textContent = locationName;
        }
      })
      .catch(error => console.error('Reverse geocoding error:', error));
  }
  
  // Fetch weather data from API
  function fetchWeatherData(location) {
    const spinner = document.getElementById('weather-loading');
    spinner.classList.remove('hidden');
    
    // Construct API URL for OpenWeatherMap
    const url = `https://api.openweathermap.org/data/2.5/onecall?lat=${location.lat}&lon=${location.lon}&units=${config.units}&exclude=minutely,hourly&appid=${config.weatherApiKey}`;
    
    fetch(url)
      .then(response => {
        if (!response.ok) {
          throw new Error(`Weather API error: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        // Save weather data to cache
        weatherCache.current = data.current;
        weatherCache.forecast = data.daily;
        weatherCache.lastUpdated = new Date();
        weatherCache.location = location;
        
        // Save location for future use
        saveLocation(location);
        
        // Update UI
        updateWeatherUI(data);
        
        // Generate recommendations
        generateWeatherRecommendations(data);
        
        spinner.classList.add('hidden');
      })
      .catch(error => {
        console.error('Weather data fetch error:', error);
        spinner.classList.add('hidden');
        document.getElementById('weather-error').classList.remove('hidden');
      });
  }
  
  // Force update weather data
  function updateWeatherData() {
    if (weatherCache.location) {
      fetchWeatherData(weatherCache.location);
    } else {
      getUserLocation();
    }
  }
  
  // Update weather UI elements
  function updateWeatherUI(weatherData) {
    // Update current weather
    const current = weatherData.current;
    const today = weatherData.daily[0];
    
    // Update main temperature display
    document.querySelector('.stat-card:nth-child(1) h3').textContent = `${Math.round(current.temp)}°C`;
    
    // Update humidity
    document.querySelector('.stat-card:nth-child(2) h3').textContent = `${current.humidity}%`;
    
    // Update rain chance
    document.querySelector('.stat-card:nth-child(3) h3').textContent = `${today.pop * 100}%`;
    
    // Calculate sunshine hours (approx based on day length)
    const sunriseTime = new Date(today.sunrise * 1000);
    const sunsetTime = new Date(today.sunset * 1000);
    const sunshineHours = Math.round((sunsetTime - sunriseTime) / (1000 * 60 * 60));
    document.querySelector('.stat-card:nth-child(4) h3').textContent = `${sunshineHours} hrs`;
    
    // Update weather icon based on condition
    updateWeatherIcon(current.weather[0].icon);
    
    // Update 5-day forecast
    updateForecast(weatherData.daily);
    
    // Update last updated time
    const lastUpdatedElement = document.getElementById('last-updated');
    if (lastUpdatedElement) {
      lastUpdatedElement.textContent = `Last updated: ${new Date().toLocaleTimeString()}`;
    }
    
    // Show weather container
    document.getElementById('weather-container').classList.remove('hidden');
  }
  
  // Update weather icon
  function updateWeatherIcon(iconCode) {
    // Map OpenWeatherMap icon codes to Font Awesome icons
    const iconMap = {
      '01d': 'fa-sun',
      '01n': 'fa-moon',
      '02d': 'fa-cloud-sun',
      '02n': 'fa-cloud-moon',
      '03d': 'fa-cloud',
      '03n': 'fa-cloud',
      '04d': 'fa-cloud',
      '04n': 'fa-cloud',
      '09d': 'fa-cloud-showers-heavy',
      '09n': 'fa-cloud-showers-heavy',
      '10d': 'fa-cloud-rain',
      '10n': 'fa-cloud-rain',
      '11d': 'fa-bolt',
      '11n': 'fa-bolt',
      '13d': 'fa-snowflake',
      '13n': 'fa-snowflake',
      '50d': 'fa-smog',
      '50n': 'fa-smog'
    };
    
    const iconClass = iconMap[iconCode] || 'fa-cloud';
    document.getElementById('weather-icon').className = `fas ${iconClass}`;
  }
  
  // Update 5-day forecast
  function updateForecast(forecastData) {
    const forecastContainer = document.querySelector('.forecast-items');
    
    // Skip first entry (today) and show next 5 days
    for (let i = 0; i < 5; i++) {
      const forecast = forecastData[i];
      const dayElement = document.querySelector(`.forecast-day:nth-child(${i+1})`);
      
      if (dayElement) {
        // Get day name
        const date = new Date(forecast.dt * 1000);
        const dayName = i === 0 ? 'Today' : date.toLocaleDateString('en-US', { weekday: 'short' });
        
        // Update day name
        dayElement.querySelector('h4').textContent = dayName;
        
        // Update temperature
        dayElement.querySelector('p').textContent = `${Math.round(forecast.temp.day)}°C`;
        
        // Update icon
        const iconElement = dayElement.querySelector('i');
        updateForecastIcon(iconElement, forecast.weather[0].icon);
      }
    }
  }
  
  // Update forecast icon
  function updateForecastIcon(element, iconCode) {
    // Similar to updateWeatherIcon but updates a specific element
    const iconMap = {
      '01d': 'fa-sun',
      '01n': 'fa-moon',
      '02d': 'fa-cloud-sun',
      '02n': 'fa-cloud-moon',
      '03d': 'fa-cloud',
      '03n': 'fa-cloud',
      '04d': 'fa-cloud',
      '04n': 'fa-cloud',
      '09d': 'fa-cloud-showers-heavy',
      '09n': 'fa-cloud-showers-heavy',
      '10d': 'fa-cloud-rain',
      '10n': 'fa-cloud-rain',
      '11d': 'fa-bolt',
      '11n': 'fa-bolt',
      '13d': 'fa-snowflake',
      '13n': 'fa-snowflake',
      '50d': 'fa-smog',
      '50n': 'fa-smog'
    };
    
    element.className = `fas ${iconMap[iconCode] || 'fa-cloud'}`;
  }
  
  // Generate weather-based agricultural recommendations
  function generateWeatherRecommendations(weatherData) {
    const recommendations = [];
    const current = weatherData.current;
    const forecast = weatherData.daily;
    
    // Check for extreme temperatures
    if (current.temp > 35) {
      recommendations.push({
        type: 'warning',
        icon: 'fa-temperature-high',
        title: 'Heat Stress Alert',
        text: 'High temperatures detected. Consider additional irrigation for sensitive crops.'
      });
    }
    
    // Check for frost risk
    if (forecast[0].temp.min < 5 || forecast[1].temp.min < 5) {
      recommendations.push({
        type: 'danger',
        icon: 'fa-snowflake',
        title: 'Frost Risk',
        text: 'Temperatures may drop close to freezing. Protect sensitive crops.'
      });
    }
    
    // Check for rainfall
    let rainExpected = false;
    for (let i = 0; i < 3; i++) {
      if (forecast[i].pop > 0.4) {
        rainExpected = true;
        break;
      }
    }
    
    if (rainExpected) {
      recommendations.push({
        type: 'info',
        icon: 'fa-cloud-rain',
        title: 'Rain Expected',
        text: 'Rain expected within 3 days. Consider postponing irrigation and chemical applications.'
      });
    }
    
    // Check for ideal spraying conditions
    const idealSprayDay = forecast.findIndex(day => 
      day.wind_speed < 10 && day.pop < 0.2 && day.temp.day > 10 && day.temp.day < 30
    );
    
    if (idealSprayDay !== -1 && idealSprayDay < 5) {
      const sprayDate = new Date(forecast[idealSprayDay].dt * 1000);
      const dayName = sprayDate.toLocaleDateString('en-US', { weekday: 'long' });
      
      recommendations.push({
        type: 'success',
        icon: 'fa-spray-can',
        title: 'Ideal Spraying Conditions',
        text: `${dayName} looks optimal for pesticide/fertilizer application.`
      });
    }
    
    // Update recommendations in UI
    displayWeatherRecommendations(recommendations);
  }
  
  // Display weather recommendations
  function displayWeatherRecommendations(recommendations) {
    const container = document.getElementById('weather-recommendations');
    
    if (!container) {
      console.warn('Weather recommendations container not found');
      return;
    }
    
    // Clear existing recommendations
    container.innerHTML = '';
    
    if (recommendations.length === 0) {
      container.innerHTML = '<p class="no-recommendations">No weather alerts at this time.</p>';
      return;
    }
    
    // Add recommendations
    recommendations.forEach(rec => {
      const recElement = document.createElement('div');
      recElement.className = `recommendation ${rec.type}`;
      
      recElement.innerHTML = `
        <i class="fas ${rec.icon}"></i>
        <div class="recommendation-content">
          <h4>${rec.title}</h4>
          <p>${rec.text}</p>
        </div>
      `;
      
      container.appendChild(recElement);
    });
  }
  
  // Calculate Growing Degree Days (GDD)
  function calculateGDD(minTemp, maxTemp, baseTemp = 10) {
    const avgTemp = (minTemp + maxTemp) / 2;
    return Math.max(0, avgTemp - baseTemp);
  }
  
  // Calculate accumulated GDD for a crop
  function getAccumulatedGDD(weatherData, cropBaseTemp, startDate) {
    let totalGDD = 0;
    const startTime = startDate.getTime() / 1000;
    
    // Filter only dates after planting
    const relevantDays = weatherData.daily.filter(day => day.dt >= startTime);
    
    relevantDays.forEach(day => {
      totalGDD += calculateGDD(day.temp.min, day.temp.max, cropBaseTemp);
    });
    
    return totalGDD;
  }
  
  // Initialize weather features when DOM is loaded
  document.addEventListener('DOMContentLoaded', initWeather);
  }
  function generateWeatherRecommendations(weatherData, cropData) {
    const recommendations = [];
    
    // Check for rain forecast
    if (weatherData.forecast.forecastday[0].day.daily_chance_of_rain > 70) {
      recommendations.push("High chance of rain today. Consider postponing irrigation.");
    }
    
    // Check for heat stress conditions
    if (weatherData.forecast.forecastday[0].day.maxtemp_c > 35) {
      recommendations.push("Heat stress alert: Consider additional irrigation for sensitive crops.");
    }
    
    // Check for frost risk
    if (weatherData.forecast.forecastday[0].day.mintemp_c < 2) {
      recommendations.push("Frost risk tonight. Consider protective measures for frost-sensitive crops.");
    }
    
    return recommendations;
  }
    
    // In a real app, this would fetch from a weather API
    // For now, we'll use static data
    
    // Additional weather data can be populated here if needed


// Language Selector
function initLanguageSelector() {
    const languageSelector = document.getElementById('language');
    
    languageSelector.addEventListener('change', function() {
        const selectedLanguage = this.value;
        
        // In a real application, this would translate the UI
        // Here we'll just simulate language change
        
        if (selectedLanguage !== 'en') {
            alert(`Changing language to ${selectedLanguage}. In a production app, all UI text would be translated.`);
            
            // This would normally update all text elements with translations
            // For demonstration purposes, we'll keep it in English
        }
    });
}

// Offline Mode Functions
function initOfflineMode() {
    const offlineToggle = document.getElementById('offline-toggle');
    
    // Check if there's a saved preference
    const offlineMode = localStorage.getItem('agrismart_offline_mode') === 'true';
    offlineToggle.checked = offlineMode;
    
    if (offlineMode) {
        document.body.classList.add('offline-mode');
    }
    
    offlineToggle.addEventListener('change', function() {
        const isOffline = this.checked;
        
        // Save preference
        localStorage.setItem('agrismart_offline_mode', isOffline);
        
        if (isOffline) {
            // Enable offline mode
            document.body.classList.add('offline-mode');
            alert('Offline mode enabled. App will use cached data when no internet connection is available.');
            
            // In a real app, you would prefetch and cache essential data here
            cacheEssentialData();
        } else {
            // Disable offline mode
            document.body.classList.remove('offline-mode');
            alert('Offline mode disabled. App will always use the latest data from the server.');
        }
    });
}

function cacheEssentialData() {
    // In a real PWA, this would use the Cache API or IndexedDB to store data
    // For demonstration purposes, we'll just simulate caching
    
    console.log('Caching essential data for offline use...');
    
    // In a real application, you would:
    // 1. Cache API responses
    // 2. Store user data in IndexedDB
    // 3. Cache static assets using Service Worker
}

// Service Worker Registration (for PWA capabilities)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('service-worker.js')
            .then(function(registration) {
                console.log('ServiceWorker registration successful with scope: ', registration.scope);
            })
            .catch(function(error) {
                console.log('ServiceWorker registration failed: ', error);
            });
    });
}

document.addEventListener('DOMContentLoaded', function() {
    // Tab Switching Functionality
    initializeTabs();
    
    // Initialize each feature's functionality
    initializeProgressTracker();
    initializePlantingPlanner();
    initializeYieldEstimator();
    initializeCropRotation();
});

// ===== TAB SWITCHING FUNCTIONALITY =====
function initializeTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button and corresponding content
            button.classList.add('active');
            const tabId = button.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });
}

// ===== PROGRESS TRACKER FUNCTIONALITY =====
function initializeProgressTracker() {
    const cropTypeSelect = document.getElementById('crop-type');
    const cropVarietySelect = document.getElementById('crop-variety');
    const fieldSelect = document.getElementById('field-selection');
    const plantingDateInput = document.getElementById('planting-date');
    const trackCropBtn = document.getElementById('track-crop-btn');
    const activityMarkCompleteButtons = document.querySelectorAll('.activity-actions .action-btn:first-child');
    const activityRemindButtons = document.querySelectorAll('.activity-actions .action-btn:last-child');
    const addToCalendarBtn = document.getElementById('add-to-calendar');
    
    // Crop variety options based on crop type
    const cropVarieties = {
        wheat: ['HD-2967', 'PBW-550', 'WH-542', 'DBW-17'],
        rice: ['Basmati-370', 'IR-36', 'PR-126', 'MTU-7029'],
        corn: ['Pioneer-3377', 'Dekalb-9144', 'Ganga-11', 'Parkash'],
        potato: ['Kufri Jyoti', 'Kufri Pukhraj', 'Kufri Sindhuri', 'Kufri Chipsona'],
        cotton: ['LH-2108', 'H-1098', 'RS-2013', 'PAU-626'],
        sugarcane: ['CO-0238', 'CO-118', 'CO-62175', 'CoPant-3220'],
        soybean: ['JS-335', 'JS-9305', 'MACS-1188', 'NRC-86']
    };
    
    // Handle crop type change
    cropTypeSelect.addEventListener('change', function() {
        const selectedCrop = this.value;
        cropVarietySelect.innerHTML = '<option value="">-- Select Variety --</option>';
        
        if (selectedCrop && cropVarieties[selectedCrop]) {
            cropVarieties[selectedCrop].forEach(variety => {
                const option = document.createElement('option');
                option.value = variety.toLowerCase().replace(/\s+/g, '-');
                option.textContent = variety;
                cropVarietySelect.appendChild(option);
            });
        }
    });
    
    // Handle field selection "Add New Field" option
    fieldSelect.addEventListener('change', function() {
        if (this.value === 'field4') {
            const newFieldName = prompt('Enter new field name:');
            const newFieldSize = prompt('Enter field size (in acres):');
            
            if (newFieldName && newFieldSize) {
                const option = document.createElement('option');
                option.value = 'new-field-' + Date.now();
                option.textContent = `${newFieldName} (${newFieldSize} acres)`;
                
                // Insert before the "Add New Field" option
                this.insertBefore(option, this.lastElementChild);
                this.value = option.value;
            } else {
                // Reset to first option if user cancels
                this.selectedIndex = 0;
            }
        }
    });
    
    // Track Crop button functionality
    trackCropBtn.addEventListener('click', function() {
        const cropType = cropTypeSelect.value;
        const cropVariety = cropVarietySelect.options[cropVarietySelect.selectedIndex].text;
        const field = fieldSelect.options[fieldSelect.selectedIndex].text;
        const plantingDate = plantingDateInput.value;
        
        if (!cropType || !cropVariety || !field || !plantingDate) {
            alert('Please fill all the fields');
            return;
        }
        
        // Update the crop information display
        document.getElementById('selected-crop').textContent = cropTypeSelect.options[cropTypeSelect.selectedIndex].text;
        document.getElementById('crop-variety-display').textContent = cropVariety;
        document.getElementById('field-display').textContent = field;
        
        // Format and display planting date
        const plantDate = new Date(plantingDate);
        document.getElementById('planted-date').textContent = plantDate.toLocaleDateString('en-US', {month: 'short', day: 'numeric', year: 'numeric'});
        
        // Calculate and display harvest date (simplified example - in reality would depend on crop type)
        const harvestDate = new Date(plantDate);
        const growthPeriods = {
            wheat: 120, // 4 months
            rice: 100,  // 3-4 months
            corn: 90,   // 3 months
            potato: 100, // 3-4 months
            cotton: 160, // 5-6 months
            sugarcane: 300, // 10-12 months
            soybean: 100  // 3-4 months
        };
        
        harvestDate.setDate(harvestDate.getDate() + (growthPeriods[cropType] || 120));
        document.getElementById('harvest-date').textContent = harvestDate.toLocaleDateString('en-US', {month: 'short', day: 'numeric', year: 'numeric'});
        
        // Calculate current growth stage and progress based on days elapsed
        const today = new Date();
        const daysSincePlanting = Math.floor((today - plantDate) / (1000 * 60 * 60 * 24));
        const totalGrowthDays = growthPeriods[cropType] || 120;
        const progressPercentage = Math.min(Math.round((daysSincePlanting / totalGrowthDays) * 100), 100);
        
        // Update growth stage
        let currentStage = 'Germination';
        if (progressPercentage > 80) currentStage = 'Ripening';
        else if (progressPercentage > 60) currentStage = 'Flowering';
        else if (progressPercentage > 40) currentStage = 'Heading';
        else if (progressPercentage > 20) currentStage = 'Tillering';
        
        document.getElementById('growth-stage').textContent = currentStage;
        
        // Update progress bar
        document.getElementById('crop-progress').style.width = progressPercentage + '%';
        document.getElementById('progress-percentage').textContent = progressPercentage + '%';
        
        // Update milestones
        const milestones = document.querySelectorAll('.milestone');
        milestones.forEach((milestone, index) => {
            milestone.classList.remove('completed', 'active');
            const milestonePercentage = (index / (milestones.length - 1)) * 100;
            
            if (progressPercentage >= milestonePercentage + 20) {
                milestone.classList.add('completed');
            } else if (progressPercentage >= milestonePercentage) {
                milestone.classList.add('active');
            }
        });
        
        // Show the results section
        document.querySelector('.crop-progress-results').style.display = 'block';
    });
    
    // Activity Mark Complete buttons
    activityMarkCompleteButtons.forEach(button => {
        button.addEventListener('click', function() {
            const activityItem = this.closest('.activity');
            const icon = activityItem.querySelector('i');
            
            icon.className = 'fas fa-check-circle completed';
            this.closest('.activity-actions').style.display = 'none';
            activityItem.classList.add('completed-activity');
        });
    });
    
    // Activity Remind Me buttons
    activityRemindButtons.forEach(button => {
        button.addEventListener('click', function() {
            const activityName = this.closest('.activity').querySelector('h5').textContent;
            const days = prompt(`Set a reminder for "${activityName}" in how many days?`, "3");
            
            if (days !== null) {
                alert(`Reminder set for "${activityName}" in ${days} days.`);
            }
        });
    });
    
    // Add to Calendar button
    addToCalendarBtn.addEventListener('click', function() {
        const activities = Array.from(document.querySelectorAll('#crop-activities .activity')).map(activity => {
            return activity.querySelector('h5').textContent;
        });
        
        alert(`The following activities will be added to your calendar:\n${activities.join('\n')}`);
    });
}

// ===== PLANTING PLANNER FUNCTIONALITY =====
function initializePlantingPlanner() {
    const seasonSelect = document.getElementById('season-select');
    const soilTypeSelect = document.getElementById('soil-type');
    const irrigationSelect = document.getElementById('irrigation-availability');
    const generatePlanBtn = document.getElementById('generate-plan-btn');
    
    // Planting planner data (simplified example)
    const seasonalCrops = {
        kharif: ['Rice', 'Maize', 'Soybean', 'Cotton', 'Groundnut', 'Sugarcane'],
        rabi: ['Wheat', 'Barley', 'Mustard', 'Gram', 'Peas', 'Potato'],
        zaid: ['Watermelon', 'Muskmelon', 'Cucumber', 'Vegetables', 'Fodder crops']
    };
    
    // Generate plan button functionality
    generatePlanBtn.addEventListener('click', function() {
        const season = seasonSelect.value;
        const soilType = soilTypeSelect.value;
        const irrigation = irrigationSelect.value;
        
        if (!season || !soilType || !irrigation) {
            alert('Please select all parameters');
            return;
        }
        
        // Simulate generating a planting plan based on selections
        const plannerResults = document.querySelector('.planner-results');
        plannerResults.style.display = 'block';
        
        // Update calendar months based on selected season
        const calendarHeader = document.querySelector('.calendar-header');
        if (season === 'kharif') {
            calendarHeader.innerHTML = '<div class="month">Jun</div><div class="month">Jul</div><div class="month">Aug</div><div class="month">Sep</div><div class="month">Oct</div><div class="month">Nov</div>';
        } else if (season === 'rabi') {
            calendarHeader.innerHTML = '<div class="month">Oct</div><div class="month">Nov</div><div class="month">Dec</div><div class="month">Jan</div><div class="month">Feb</div><div class="month">Mar</div>';
        } else { // zaid
            calendarHeader.innerHTML = '<div class="month">Mar</div><div class="month">Apr</div><div class="month">May</div><div class="month">Jun</div><div class="month">Jul</div><div class="month">Aug</div>';
        }
        
        // Update crop timeline based on season
        const cropTimeline = document.querySelector('.crop-timeline');
        cropTimeline.innerHTML = '';
        
        // Get random selection of 3 crops for this season
        const seasonCrops = seasonalCrops[season] || [];
        const selectedCrops = [...seasonCrops].sort(() => 0.5 - Math.random()).slice(0, 3);
        
        // Create crop rows for each selected crop
        selectedCrops.forEach(crop => {
            const cropRow = document.createElement('div');
            cropRow.className = 'crop-row';
            
            // Randomize planting periods (simplified for demonstration)
            const prepCol = Math.floor(Math.random() * 2) + 2;
            const growCol = prepCol + 1;
            const growLength = Math.floor(Math.random() * 3) + 2;
            
            cropRow.innerHTML = `
                <div class="crop-name">${crop}</div>
                <div class="crop-schedule">
                    <div class="planting-period" style="grid-column: ${prepCol} / ${growCol};">Prepare</div>
                    <div class="planting-period primary" style="grid-column: ${growCol} / ${growCol + growLength};">Growing Season</div>
                </div>
            `;
            
            cropTimeline.appendChild(cropRow);
        });
        
        // Update companion planting suggestions based on selected crops
        const companionCards = document.querySelector('.companion-cards');
        companionCards.innerHTML = '';
        
        // Set of companion planting pairs
        const companionPairs = {
            'Rice': 'Azolla',
            'Cotton': 'Marigold',
            'Maize': 'Beans',
            'Wheat': 'Chickpea',
            'Potato': 'Marigold',
            'Soybean': 'Sunflower'
        };
        
        const companionBenefits = {
            'Azolla': 'Natural nitrogen fixation, reduced fertilizer needs',
            'Marigold': 'Natural pest repellent, especially for nematodes',
            'Beans': 'Nitrogen fixation, efficient space utilization',
            'Chickpea': 'Improves soil fertility, reduces water requirement',
            'Sunflower': 'Attracts pollinators, provides shade'
        };
        
        // Add companion cards for the selected crops
        selectedCrops.forEach(crop => {
            if (companionPairs[crop]) {
                const companion = companionPairs[crop];
                const benefit = companionBenefits[companion] || 'Complementary growing patterns';
                
                const card = document.createElement('div');
                card.className = 'companion-card';
                card.innerHTML = `
                    <div class="companion-crops">
                        <div class="crop-icon"><i class="fas fa-seedling"></i> ${crop}</div>
                        <div class="companion-symbol">+</div>
                        <div class="crop-icon"><i class="fas fa-seedling"></i> ${companion}</div>
                    </div>
                    <div class="companion-benefits">
                        <p>Benefits: ${benefit}</p>
                    </div>
                `;
                
                companionCards.appendChild(card);
            }
        });
    });
}

// ===== YIELD ESTIMATOR FUNCTIONALITY =====
function initializeYieldEstimator() {
    const yieldCropSelect = document.getElementById('yield-crop');
    const yieldVarietySelect = document.getElementById('yield-variety');
    const yieldAreaInput = document.getElementById('yield-area');
    const yieldSoilSelect = document.getElementById('yield-soil-health');
    const yieldIrrigationSelect = document.getElementById('yield-irrigation');
    const yieldFertilizerSelect = document.getElementById('yield-fertilizer');
    const calculateYieldBtn = document.getElementById('calculate-yield-btn');
    
    // Crop variety options based on crop type
    const yieldVarieties = {
        rice: ['Basmati-370', 'IR-36', 'PR-126', 'MTU-7029'],
        wheat: ['HD-2967', 'PBW-550', 'WH-542', 'DBW-17'],
        maize: ['Pioneer-3377', 'Dekalb-9144', 'Ganga-11', 'Parkash'],
        potato: ['Kufri Jyoti', 'Kufri Pukhraj', 'Kufri Sindhuri', 'Kufri Chipsona'],
        sugarcane: ['CO-0238', 'CO-118', 'CO-62175', 'CoPant-3220']
    };
    
    // Base yield per acre by crop (tons/acre)
    const baseYields = {
        rice: 3.2,
        wheat: 2.8,
        maize: 3.5,
        potato: 8.0,
        sugarcane: 35.0
    };
    
    // Handle crop type change
    yieldCropSelect.addEventListener('change', function() {
        const selectedCrop = this.value;
        yieldVarietySelect.innerHTML = '<option value="">-- Select Variety --</option>';
        
        if (selectedCrop && yieldVarieties[selectedCrop]) {
            yieldVarieties[selectedCrop].forEach(variety => {
                const option = document.createElement('option');
                option.value = variety.toLowerCase().replace(/\s+/g, '-');
                option.textContent = variety;
                yieldVarietySelect.appendChild(option);
            });
        }
    });
    
    // Calculate Yield button functionality
    calculateYieldBtn.addEventListener('click', function() {
        const crop = yieldCropSelect.value;
        const variety = yieldVarietySelect.value;
        const area = parseFloat(yieldAreaInput.value);
        const soilHealth = yieldSoilSelect.value;
        const irrigation = yieldIrrigationSelect.value;
        const fertilizer = yieldFertilizerSelect.value;
        
        if (!crop || !variety || isNaN(area) || area <= 0) {
            alert('Please fill all required fields with valid values');
            return;
        }
        
        // Calculate estimated yield based on selected parameters
        let baseYield = baseYields[crop] || 3.0;
        
        // Apply modifiers based on inputs
        const soilModifiers = { excellent: 1.2, good: 1.0, average: 0.85, poor: 0.7 };
        const irrigationModifiers = { drip: 1.15, sprinkler: 1.1, flood: 1.0, rainfed: 0.8 };
        const fertilizerModifiers = { high: 1.2, recommended: 1.0, organic: 0.9, low: 0.75 };
        
        // Apply modifiers to base yield
        let estimatedYield = baseYield;
        estimatedYield *= soilModifiers[soilHealth] || 1.0;
        estimatedYield *= irrigationModifiers[irrigation] || 1.0;
        estimatedYield *= fertilizerModifiers[fertilizer] || 1.0;
        
        // Add slight randomization for realism (+/- 10%)
        estimatedYield *= (0.95 + Math.random() * 0.2);
        
        // Round to 1 decimal place
        estimatedYield = Math.round(estimatedYield * 10) / 10;
        const totalYield = Math.round(estimatedYield * area * 10) / 10;
        
        // Update yield display
        const yieldValues = document.querySelectorAll('.yield-value');
        yieldValues[0].textContent = estimatedYield.toFixed(1);
        yieldValues[1].textContent = totalYield.toFixed(1);
        
        // Comparison with regional average
        const regionalAverage = baseYield * 0.95; // Simplified example
        const percentDifference = Math.round((estimatedYield / regionalAverage - 1) * 100);
        
        const yieldComparison = document.querySelector('.yield-comparison p');
        if (percentDifference >= 0) {
            yieldComparison.innerHTML = `<i class="fas fa-arrow-up"></i> ${percentDifference}% above regional average`;
        } else {
            yieldComparison.innerHTML = `<i class="fas fa-arrow-down"></i> ${Math.abs(percentDifference)}% below regional average`;
        }
        
        // Update factor bars
        updateFactorBar('Soil Quality', soilHealth);
        updateFactorBar('Irrigation', irrigation);
        updateFactorBar('Fertilizer', fertilizer);
        updateFactorBar('Seed Quality', variety ? 85 + Math.random() * 15 : 75);
        
        // Show the yield results
        document.querySelector('.yield-results').style.display = 'block';
        
        // Generate optimization tips based on selections
        generateOptimizationTips(crop, soilHealth, irrigation, fertilizer);
    });
    
    // Helper function to update factor bars
    function updateFactorBar(factorName, factor) {
        const factorBars = document.querySelectorAll('.factor-bar');
        let targetBar;
        
        // Find the bar for this factor
        for (let bar of factorBars) {
            if (bar.querySelector('.factor-label').textContent === factorName) {
                targetBar = bar;
                break;
            }
        }
        
        if (!targetBar) return;
        
        // Calculate percentage based on factor
        let percentage = 70; // Default
        
        if (typeof factor === 'number') {
            percentage = factor;
        } else if (factor === 'excellent' || factor === 'drip' || factor === 'high') {
            percentage = 90;
        } else if (factor === 'good' || factor === 'sprinkler' || factor === 'recommended') {
            percentage = 75;
        } else if (factor === 'average' || factor === 'flood' || factor === 'organic') {
            percentage = 60;
        } else if (factor === 'poor' || factor === 'rainfed' || factor === 'low') {
            percentage = 45;
        }
        
        // Add slight randomization
        percentage += Math.round(Math.random() * 10 - 5);
        percentage = Math.max(10, Math.min(95, percentage));
        
        // Update the progress bar and value
        targetBar.querySelector('.progress').style.width = percentage + '%';
        targetBar.querySelector('.factor-value').textContent = percentage + '%';
    }
    
    // Generate optimization tips based on selections
    function generateOptimizationTips(crop, soilHealth, irrigation, fertilizer) {
        const tipsList = document.querySelector('.tips-list');
        tipsList.innerHTML = '';
        
        // Irrigation improvement tip
        if (irrigation === 'flood' || irrigation === 'rainfed') {
            const bestOption = irrigation === 'rainfed' ? 'any irrigation system' : 'drip irrigation';
            const percentage = irrigation === 'rainfed' ? '30%' : '15%';
            
            const tip = document.createElement('li');
            tip.innerHTML = `<i class="fas fa-lightbulb"></i> Consider shifting to ${bestOption} to increase yield by up to ${percentage}`;
            tipsList.appendChild(tip);
        }
        
        // Soil health tip
        if (soilHealth === 'poor' || soilHealth === 'average') {
            const suggestions = {
                rice: 'zinc deficiency',
                wheat: 'nitrogen and phosphorus balance',
                maize: 'potassium levels',
                potato: 'organic matter content',
                sugarcane: 'calcium levels'
            };
            
            const suggestion = suggestions[crop] || 'nutrient balance';
            
            const tip = document.createElement('li');
            tip.innerHTML = `<i class="fas fa-lightbulb"></i> Soil test indicates potential ${suggestion} issues. Addressing this could improve yields`;
            tipsList.appendChild(tip);
        }
        
        // Season timing tip
        const tip = document.createElement('li');
        tip.innerHTML = `<i class="fas fa-lightbulb"></i> Regional weather patterns suggest ${Math.random() > 0.5 ? 'early' : 'timely'} planting would be beneficial this season`;
        tipsList.appendChild(tip);
        
        // Fertilizer tip if using high or low
        if (fertilizer === 'high' || fertilizer === 'low') {
            const tipText = fertilizer === 'high' 
                ? 'Consider soil testing to optimize fertilizer application and reduce costs' 
                : 'Increasing to recommended fertilizer levels could improve yields substantially';
            
            const tip = document.createElement('li');
            tip.innerHTML = `<i class="fas fa-lightbulb"></i> ${tipText}`;
            tipsList.appendChild(tip);
        }
    }
}

// ===== CROP ROTATION FUNCTIONALITY =====
function initializeCropRotation() {
    const fieldSelector = document.getElementById('field-selector');
    const yearButtons = document.querySelectorAll('.year-btn');
    const seasonTabs = document.querySelectorAll('.season-tab');
    const rotationCropSelects = document.querySelectorAll('.rotation-crop-select');
    const saveRotationBtn = document.getElementById('save-rotation-btn');
    const exportRotationBtn = document.getElementById('export-rotation-btn');
    
    // Year buttons functionality
    yearButtons.forEach(button => {
        button.addEventListener('click', function() {
            yearButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            const years = parseInt(this.textContent);
            updateRotationCycles(years);
        });
    });
    
    // Season tabs functionality
    seasonTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Only toggle tabs within the same cycle header
            const cycleHeader = this.closest('.cycle-header');
            const tabsInSameCycle = cycleHeader.querySelectorAll('.season-tab');
            
            tabsInSameCycle.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Update crop options based on selected season
            updateCropOptionsForSeason(this, this.textContent.toLowerCase());
        });
    });
    
    // Crop selection change handlers
    rotationCropSelects.forEach(select => {
        select.addEventListener('change', function() {
            updateCropBenefits(this);
        });
    });
    
    // Save Rotation Plan button
    saveRotationBtn.addEventListener('click', function() {
        const fieldName = fieldSelector.options[fieldSelector.selectedIndex].text;
        const activeYearBtn = document.querySelector('.year-btn.active');
        const years = activeYearBtn ? activeYearBtn.textContent : '2 Years';
        
        const rotationCrops = Array.from(document.querySelectorAll('.rotation-crop-select')).map(select => {
            return select.options[select.selectedIndex].text;
        });
        
        alert(`Rotation plan for ${fieldName} saved for ${years}:\n${rotationCrops.join(' → ')}`);
    });
    
    // Export as PDF button
    exportRotationBtn.addEventListener('click', function() {
        alert('Rotation plan will be exported as PDF file');
    });
    
    // Function to update number of rotation cycles based on selected year count
    function updateRotationCycles(years) {
        const rotationCycles = document.querySelector('.rotation-cycles');
        const currentCycles = document.querySelectorAll('.rotation-cycle');
        const currentArrows = document.querySelectorAll('.rotation-arrow');
        
        // Target number of cycles: years * 2 (for Kharif and Rabi)
        const targetCycles = years * 2;
        const currentCount = currentCycles.length;
        
        if (targetCycles > currentCount) {
            // Need to add more cycles
            for (let i = currentCount; i < targetCycles; i++) {
                // Add arrow first if needed
                if (i > 0 && document.querySelectorAll('.rotation-arrow').length < i) {
                    const arrow = document.createElement('div');
                    arrow.className = 'rotation-arrow';
                    arrow.innerHTML = '<i class="fas fa-long-arrow-alt-right"></i>';
                    rotationCycles.appendChild(arrow);
                }
                
                // Create new cycle
                const yearNumber = Math.floor(i / 2) + 1;
                const season = i % 2 === 0 ? 'Kharif' : 'Rabi';
                
                const newCycle = document.createElement('div');
                newCycle.className = 'rotation-cycle';
                newCycle.innerHTML = `
                    <div class="cycle-header">
                        <h5>Year ${yearNumber}</h5>
                        <div class="season-tabs">
                            <span class="season-tab ${season === 'Kharif' ? 'active' : ''}">Kharif</span>
                            <span class="season-tab ${season === 'Rabi' ? 'active' : ''}">Rabi</span>
                            <span class="season-tab">Zaid</span>
                        </div>
                    </div>
                    <div class="crop-selector">
                        <select class="rotation-crop-select">
                            ${season === 'Kharif' 
                                ? '<option value="rice">Rice</option><option value="maize">Maize</option><option value="soybean">Soybean</option><option value="cotton">Cotton</option>'
                                : '<option value="wheat">Wheat</option><option value="mustard">Mustard</option><option value="potato">Potato</option><option value="gram">Gram</option>'
                            }
                            <option value="other">Other...</option>
                        </select>
                        <div class="crop-benefits">
                            <span class="benefit"><i class="fas fa-plus-circle"></i> ${season === 'Kharif' ? 'Good nitrogen fixer' : 'Compatible after rice'}</span>
                            <span class="benefit"><i class="fas fa-plus-circle"></i> High market value</span>
                        </div>
                    </div>
                `;
                
                rotationCycles.appendChild(newCycle);
                
                // Add event listeners to new elements
                const newSeasonTabs = newCycle.querySelectorAll('.season-tab');
                newSeasonTabs.forEach(tab => {
                    tab.addEventListener('click', function() {
                        const tabsInSameCycle = this.closest('.cycle-header').querySelectorAll('.season-tab');
                        tabsInSameCycle.forEach(t => t.classList.remove('active'));
                        this.classList.add('active');
                        updateCropOptionsForSeason(this, this.textContent.toLowerCase());
                    });
                });
                
                const newCropSelect = newCycle.querySelector('.rotation-crop-select');
                newCropSelect.addEventListener('change', function() {
                    updateCropBenefits(this);
                });
            }
        } else if (targetCycles < currentCount) {
            // Remove excess cycles and arrows
            const cyclesToRemove = currentCount - targetCycles;
            for (let i = 0; i < cyclesToRemove; i++) {
                rotationCycles.removeChild(rotationCycles.lastElementChild); // Remove cycle
                if (document.querySelectorAll('.rotation-arrow').length > targetCycles - 1) {
                    rotationCycles.removeChild(rotationCycles.lastElementChild); // Remove arrow
                }
            }
        }
    }
    
    // Update crop options based on selected season
    // Update crop options based on selected season
function updateCropOptionsForSeason(tabElement, season) {
    const rotationCycle = tabElement.closest('.rotation-cycle');
    const cropSelect = rotationCycle.querySelector('.rotation-crop-select');
    
    // Clear existing options
    cropSelect.innerHTML = '';
    
    // Add options based on season
    if (season === 'kharif') {
        addOption(cropSelect, 'rice', 'Rice');
        addOption(cropSelect, 'maize', 'Maize');
        addOption(cropSelect, 'soybean', 'Soybean');
        addOption(cropSelect, 'cotton', 'Cotton');
        addOption(cropSelect, 'groundnut', 'Groundnut');
    } else if (season === 'rabi') {
        addOption(cropSelect, 'wheat', 'Wheat');
        addOption(cropSelect, 'mustard', 'Mustard');
        addOption(cropSelect, 'potato', 'Potato');
        addOption(cropSelect, 'gram', 'Gram');
        addOption(cropSelect, 'peas', 'Peas');
    } else if (season === 'zaid') {
        addOption(cropSelect, 'watermelon', 'Watermelon');
        addOption(cropSelect, 'muskmelon', 'Muskmelon');
        addOption(cropSelect, 'cucumber', 'Cucumber');
        addOption(cropSelect, 'vegetables', 'Vegetables');
        addOption(cropSelect, 'fodder', 'Fodder Crops');
    }
    
    // Always add "Other" option
    addOption(cropSelect, 'other', 'Other...');
    
    // Update benefits based on first crop option
    updateCropBenefits(cropSelect);
}

// Helper function to add options to select
function addOption(selectElement, value, text) {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = text;
    selectElement.appendChild(option);
}

// Update crop benefits based on selected crop
function updateCropBenefits(selectElement) {
    const selectedCrop = selectElement.value;
    const benefitsContainer = selectElement.closest('.crop-selector').querySelector('.crop-benefits');
    
    // Clear existing benefits
    benefitsContainer.innerHTML = '';
    
    // Define benefits for each crop
    const cropBenefits = {
        rice: ['Can withstand waterlogging', 'High market demand'],
        wheat: ['Compatible after rice', 'Low water requirement in winter'],
        maize: ['Fast growing', 'Multipurpose usage'],
        soybean: ['Good nitrogen fixer', 'Improves soil health'],
        cotton: ['Deep root system', 'High market value'],
        mustard: ['Short duration crop', 'Natural pest repellent'],
        potato: ['High value crop', 'Good rotation with cereals'],
        gram: ['Improves soil nitrogen', 'Drought tolerant'],
        groundnut: ['Improves soil structure', 'Good oil content'],
        peas: ['Cold resistant', 'Nitrogen fixing'],
        watermelon: ['Short duration', 'High market price in summer'],
        muskmelon: ['Profitable summer crop', 'Good after rabi cereals'],
        cucumber: ['Short growing period', 'High water productivity'],
        vegetables: ['High value', 'Good for soil health'],
        fodder: ['Rapid growth', 'Multiple cuttings possible'],
        other: ['Custom selection', 'Tailored to your needs']
    };
    
    // Add benefits for selected crop
    const benefits = cropBenefits[selectedCrop] || ['Select crop to see benefits', 'Custom benefits possible'];
    benefits.forEach(benefit => {
        const benefitSpan = document.createElement('span');
        benefitSpan.className = 'benefit';
        benefitSpan.innerHTML = `<i class="fas fa-plus-circle"></i> ${benefit}`;
        benefitsContainer.appendChild(benefitSpan);
    });
    
    // Check compatibility with previous crop if not the first crop
    const allCycles = document.querySelectorAll('.rotation-cycle');
    const currentCycleIndex = Array.from(allCycles).indexOf(selectElement.closest('.rotation-cycle'));
    
    if (currentCycleIndex > 0) {
        const previousSelect = allCycles[currentCycleIndex - 1].querySelector('.rotation-crop-select');
        const previousCrop = previousSelect.value;
        
        // Define compatibility matrix (simplified example)
        const compatibility = {
            rice: { wheat: 'good', mustard: 'good', potato: 'average', gram: 'good' },
            wheat: { rice: 'good', maize: 'good', soybean: 'average', cotton: 'poor' },
            maize: { wheat: 'good', potato: 'good', mustard: 'average' },
            soybean: { wheat: 'excellent', potato: 'good', mustard: 'good' },
            cotton: { gram: 'good', wheat: 'average', mustard: 'poor' }
        };
        
        // Check if there's a compatibility rating
        if (compatibility[previousCrop] && compatibility[previousCrop][selectedCrop]) {
            const compatRating = compatibility[previousCrop][selectedCrop];
            const compatSpan = document.createElement('span');
            compatSpan.className = `benefit compat-${compatRating}`;
            compatSpan.innerHTML = `<i class="fas fa-sync-alt"></i> ${compatRating.charAt(0).toUpperCase() + compatRating.slice(1)} after ${previousSelect.options[previousSelect.selectedIndex].text}`;
            benefitsContainer.appendChild(compatSpan);
        }
    }
}

// Initialize the interface for first use
fieldSelector.addEventListener('change', function() {
    // Show the rotation configuration when a field is selected
    document.querySelector('.rotation-configuration').style.display = 'block';
    
    // Default to 2-year rotation plan
    const twoYearBtn = document.querySelector('.year-btn[data-years="2"]');
    if (twoYearBtn) {
        twoYearBtn.click(); // Trigger the click event to initialize
    } else {
        updateRotationCycles(2); // Fallback if button not found
    }
});

// Handle "Other..." crop selection
document.addEventListener('change', function(e) {
    if (e.target.classList.contains('rotation-crop-select') && e.target.value === 'other') {
        const customCrop = prompt('Enter custom crop name:');
        if (customCrop) {
            const option = document.createElement('option');
            option.value = 'custom-' + Date.now();
            option.textContent = customCrop;
            e.target.insertBefore(option, e.target.lastElementChild);
            e.target.value = option.value;
            
            // Update benefits for custom crop
            updateCropBenefits(e.target);
        } else {
            // Reset to first option if user cancels
            e.target.selectedIndex = 0;
        }
    }
});
}
document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const locationSelector = document.querySelector('.location-selector select');
    const viewButtons = document.querySelectorAll('.view-btn');
    const weatherViews = document.querySelectorAll('.weather-view');
    const forecastToggleBtns = document.querySelectorAll('.toggle-btn');
    const forecastDisplays = document.querySelectorAll('.forecast-display');
    const modeToggle = document.getElementById('mode-toggle');
    const notificationToggle = document.getElementById('notification-toggle');
    
    // Initialize location selection
    if (locationSelector) {
        locationSelector.addEventListener('change', function() {
            updateWeatherData(this.value);
        });
    }
    
    // Initialize view tabs
    viewButtons.forEach(button => {
        button.addEventListener('click', function() {
            const view = this.getAttribute('data-view');
            
            // Update active button
            viewButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Show selected view
            weatherViews.forEach(weatherView => {
                weatherView.classList.remove('active');
                if (weatherView.getAttribute('id') === view) {
                    weatherView.classList.add('active', 'fade-in');
                }
            });
        });
    });
    
    // Initialize forecast toggles
    forecastToggleBtns.forEach(button => {
        button.addEventListener('click', function() {
            const forecastType = this.getAttribute('data-forecast');
            
            // Update active button
            forecastToggleBtns.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Show selected forecast
            forecastDisplays.forEach(display => {
                display.classList.add('hidden');
                if (display.getAttribute('id') === forecastType) {
                    display.classList.remove('hidden');
                }
            });
        });
    });
    
    // Initialize historical data period selector
    const periodSelector = document.querySelector('.period-selector select');
    if (periodSelector) {
        periodSelector.addEventListener('change', function() {
            updateHistoricalChart(this.value);
        });
    }
    
    // Initialize parameter selector for analytics
    const parameterSelector = document.querySelector('.parameter-selector select');
    if (parameterSelector) {
        parameterSelector.addEventListener('change', function() {
            updateAnalyticsCharts(this.value);
        });
    }
    
    // Initialize alert dismissal
    const dismissButtons = document.querySelectorAll('.dismiss-btn');
    dismissButtons.forEach(button => {
        button.addEventListener('click', function() {
            const alertCard = this.closest('.alert-card');
            alertCard.style.opacity = '0';
            setTimeout(() => {
                alertCard.style.display = 'none';
            }, 300);
        });
    });
    
    // Initialize notification preferences toggles
    const toggleSwitches = document.querySelectorAll('.toggle input');
    toggleSwitches.forEach(toggle => {
        toggle.addEventListener('change', function() {
            updateNotificationPreference(this.getAttribute('data-preference'), this.checked);
        });
    });
    
    // Initialize operation planner
    const dateSelector = document.querySelector('.planner-header select');
    if (dateSelector) {
        dateSelector.addEventListener('change', function() {
            updateOperationPlanner(this.value);
        });
    }
    
    // Dark mode toggle
    if (modeToggle) {
        modeToggle.addEventListener('change', function() {
            document.body.classList.toggle('dark-mode', this.checked);
            localStorage.setItem('darkMode', this.checked);
        });
        
        // Check for saved dark mode preference
        const savedDarkMode = localStorage.getItem('darkMode') === 'true';
        modeToggle.checked = savedDarkMode;
        document.body.classList.toggle('dark-mode', savedDarkMode);
    }
    
    // Notification toggle
    if (notificationToggle) {
        notificationToggle.addEventListener('change', function() {
            if (this.checked) {
                requestNotificationPermission();
            }
        });
    }
    
    // Charts initialization
    initializeCharts();
    
    // Fetch and display initial weather data
    fetchWeatherData();
});

// Function to fetch weather data from API
function fetchWeatherData() {
    // Mock data for demonstration
    const mockData = {
        location: 'Farm Region A',
        current: {
            temp: 24,
            condition: 'Partly Cloudy',
            humidity: 65,
            windSpeed: 12,
            precipitation: 0,
            pressure: 1012
        },
        forecast: {
            daily: [
                { day: 'Today', temp: 24, condition: 'Partly Cloudy', precipitation: 10, humidity: 65 },
                { day: 'Mon', temp: 26, condition: 'Sunny', precipitation: 0, humidity: 60 },
                { day: 'Tue', temp: 27, condition: 'Sunny', precipitation: 0, humidity: 58 },
                { day: 'Wed', temp: 25, condition: 'Partly Cloudy', precipitation: 20, humidity: 62 },
                { day: 'Thu', temp: 23, condition: 'Rain', precipitation: 40, humidity: 70 },
                { day: 'Fri', temp: 22, condition: 'Rain', precipitation: 60, humidity: 75 },
                { day: 'Sat', temp: 24, condition: 'Partly Cloudy', precipitation: 30, humidity: 68 }
            ],
            hourly: [
                // Hourly forecast data
            ]
        },
        cropImpact: [
            {
                crop: 'Wheat',
                impact: 'positive',
                rating: 'Favorable',
                alert: 'None',
                opportunity: 'Ideal conditions for growth stage',
                recommendation: 'Consider nitrogen application within the next 3 days'
            },
            {
                crop: 'Corn',
                impact: 'neutral',
                rating: 'Watch',
                alert: 'Moisture levels approaching critical threshold',
                opportunity: 'None',
                recommendation: 'Monitor soil moisture closely'
            }
        ],
        alerts: [
            {
                title: 'Heavy Rain Warning',
                description: 'Heavy rainfall expected on Thursday and Friday',
                priority: 'medium',
                time: '4 hours ago',
                icon: 'cloud-rain'
            },
            {
                title: 'Wind Advisory',
                description: 'Strong winds expected Tuesday afternoon',
                priority: 'low',
                time: '2 hours ago',
                icon: 'wind'
            }
        ]
    };
    
    // Update UI with the weather data
    updateWeatherDisplay(mockData);
}

// Function to update the UI with weather data
function updateWeatherDisplay(data) {
    // Update current weather section
    document.querySelector('.weather-details h3').textContent = `${data.current.temp}°C`;
    document.querySelector('.weather-desc').textContent = data.current.condition;
    document.querySelector('.location-time').textContent = `${data.location} • ${getCurrentTime()}`;
    
    // Update current conditions
    const conditionElements = document.querySelectorAll('.condition');
    const conditionValues = [
        `${data.current.humidity}%`,
        `${data.current.windSpeed} km/h`,
        `${data.current.precipitation}%`,
        `${data.current.pressure} hPa`
    ];
    
    conditionElements.forEach((element, index) => {
        const valueElement = element.querySelector('.condition-value');
        if (valueElement && conditionValues[index]) {
            valueElement.textContent = conditionValues[index];
        }
    });
    
    // Update daily forecast
    const dailyForecastContainer = document.querySelector('.forecast-scroll');
    if (dailyForecastContainer) {
        dailyForecastContainer.innerHTML = '';
        data.forecast.daily.forEach(day => {
            const dayElement = document.createElement('div');
            dayElement.className = 'day-forecast';
            dayElement.innerHTML = `
                <h4>${day.day}</h4>
                <div class="day-icon"><i class="wi ${getWeatherIcon(day.condition)}"></i></div>
                <div class="day-temp">${day.temp}°C</div>
                <div class="day-desc">${day.condition}</div>
                <div class="day-detail">
                    <span>${day.precipitation}%</span>
                    <span>${day.humidity}%</span>
                </div>
            `;
            dailyForecastContainer.appendChild(dayElement);
        });
    }
    
    // Update crop impact cards
    const impactContainer = document.querySelector('.impact-cards');
    if (impactContainer) {
        impactContainer.innerHTML = '';
        data.cropImpact.forEach(impact => {
            const impactElement = document.createElement('div');
            impactElement.className = 'impact-card';
            impactElement.innerHTML = `
                <div class="impact-header">
                    <img src="images/crops/${impact.crop.toLowerCase()}.jpg" alt="${impact.crop}">
                    <h4>${impact.crop}</h4>
                </div>
                <div class="impact-details">
                    <div class="impact-rating ${impact.impact}">
                        <i class="fas ${getImpactIcon(impact.impact)}"></i>
                        ${impact.rating}
                    </div>
                    ${impact.alert ? `
                    <div class="impact-alert">
                        <i class="fas fa-exclamation-triangle"></i>
                        <div>${impact.alert}</div>
                    </div>
                    ` : ''}
                    ${impact.opportunity ? `
                    <div class="impact-opportunity">
                        <i class="fas fa-seedling"></i>
                        <div>${impact.opportunity}</div>
                    </div>
                    ` : ''}
                    ${impact.recommendation ? `
                    <div class="impact-recommendation">
                        <i class="fas fa-lightbulb"></i>
                        <div>${impact.recommendation}</div>
                    </div>
                    ` : ''}
                </div>
            `;
            impactContainer.appendChild(impactElement);
        });
    }
    
    // Update alerts
    const alertsContainer = document.querySelector('.active-alerts');
    if (alertsContainer) {
        alertsContainer.innerHTML = '';
        data.alerts.forEach(alert => {
            const alertElement = document.createElement('div');
            alertElement.className = `alert-card ${alert.priority}`;
            alertElement.innerHTML = `
                <div class="alert-icon">
                    <i class="fas fa-${alert.icon}"></i>
                </div>
                <div class="alert-content">
                    <div class="alert-header">
                        <h4>${alert.title}</h4>
                        <span class="alert-priority">${alert.priority}</span>
                    </div>
                    <p>${alert.description}</p>
                    <div class="alert-actions">
                        <span class="alert-time">${alert.time}</span>
                        <div class="action-buttons">
                            <button class="action-btn details-btn">
                                <i class="fas fa-info-circle"></i> Details
                            </button>
                            <button class="action-btn dismiss-btn">
                                <i class="fas fa-times"></i> Dismiss
                            </button>
                        </div>
                    </div>
                </div>
            `;
            alertsContainer.appendChild(alertElement);
        });
    }
}

// Function to update weather data based on location
function updateWeatherData(location) {
    // In a real application, this would make an API call
    console.log(`Fetching weather data for ${location}`);
    // For demo, we'll simply refresh with mock data
    fetchWeatherData();
}

// Function to update historical charts
function updateHistoricalChart(period) {
    console.log(`Updating historical chart for period: ${period}`);
    // This would update the chart with real data
    // For demo purposes, we'll just log it
}

// Function to update analytics charts
function updateAnalyticsCharts(parameter) {
    console.log(`Updating analytics charts for parameter: ${parameter}`);
    // This would update analytics charts with real data
}

// Function to update notification preferences
function updateNotificationPreference(preference, enabled) {
    console.log(`Setting ${preference} to ${enabled}`);
    // This would update user preferences in backend
}

// Function to request notification permission
function requestNotificationPermission() {
    if ('Notification' in window) {
        Notification.requestPermission().then(permission => {
            if (permission === 'granted') {
                console.log('Notification permission granted');
            }
        });
    }
}

// Function to update operation planner
function updateOperationPlanner(date) {
    console.log(`Updating operation planner for date: ${date}`);
    // This would update the planner with relevant dates
}

// Initialize charts (using a placeholder function for demo)
function initializeCharts() {
    const chartContainers = document.querySelectorAll('.analytics-chart, .historical-chart, .hourly-chart');
    
    chartContainers.forEach(container => {
        // In a real application, this would use a charting library like Chart.js
        container.innerHTML = '<div class="chart-placeholder">Chart visualization would appear here</div>';
        container.style.backgroundColor = '#f5f5f5';
        container.style.display = 'flex';
        container.style.alignItems = 'center';
        container.style.justifyContent = 'center';
    });
    
    console.log('Charts initialized');
}

// Helper function to get weather icon class
function getWeatherIcon(condition) {
    const iconMap = {
        'Sunny': 'wi-day-sunny',
        'Clear': 'wi-night-clear',
        'Partly Cloudy': 'wi-day-cloudy',
        'Cloudy': 'wi-cloudy',
        'Rain': 'wi-rain',
        'Showers': 'wi-showers',
        'Thunderstorm': 'wi-thunderstorm',
        'Snow': 'wi-snow',
        'Fog': 'wi-fog'
    };
    
    return iconMap[condition] || 'wi-day-sunny';
}

// Helper function to get impact icon
function getImpactIcon(impact) {
    const iconMap = {
        'positive': 'fa-check-circle',
        'neutral': 'fa-exclamation-circle',
        'negative': 'fa-times-circle'
    };
    
    return iconMap[impact] || 'fa-info-circle';
}

// Helper function to get current time
function getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// Soil Health Management JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // ===============================================
    // Tab Switching Functionality
    // ===============================================
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all tabs
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to selected tab
            button.classList.add('active');
            const tabId = button.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });
    
    // ===============================================
    // Form Handling - Soil Test
    // ===============================================
    const soilTestForm = document.querySelector('.manual-entry-form');
    const analyzeButton = document.getElementById('analyze-soil-btn');
    
    if (soilTestForm && analyzeButton) {
        analyzeButton.addEventListener('click', function() {
            // Get form values
            const phValue = parseFloat(document.getElementById('soil-ph').value);
            const organicMatter = parseFloat(document.getElementById('organic-matter').value);
            const nitrogen = parseFloat(document.getElementById('nitrogen').value);
            const phosphorus = parseFloat(document.getElementById('phosphorus').value);
            const potassium = parseFloat(document.getElementById('potassium').value);
            const sulfur = parseFloat(document.getElementById('sulfur').value);
            const zinc = parseFloat(document.getElementById('zinc').value);
            const boron = parseFloat(document.getElementById('boron').value);
            const fieldName = document.getElementById('field-select').options[
                document.getElementById('field-select').selectedIndex
            ].text.split('(')[0].trim();
            
            // Calculate soil health score (simplified algorithm)
            const healthScore = calculateSoilHealthScore(
                phValue, organicMatter, nitrogen, phosphorus, potassium, zinc
            );
            
            // Update results section
            updateSoilHealthResults(fieldName, healthScore, {
                ph: phValue,
                nitrogen: nitrogen,
                phosphorus: phosphorus,
                potassium: potassium,
                zinc: zinc
            });
            
            // Show results section
            document.querySelector('.test-results').style.display = 'block';
            
            // Scroll to results
            document.querySelector('.test-results').scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    function calculateSoilHealthScore(ph, organicMatter, nitrogen, phosphorus, potassium, zinc) {
        // This is a simplified algorithm - would be more complex in real application
        let score = 0;
        
        // pH scoring (optimal range 6.0-7.0)
        if (ph >= 6.0 && ph <= 7.0) score += 20;
        else if (ph >= 5.5 && ph < 6.0 || ph > 7.0 && ph <= 7.5) score += 15;
        else score += 10;
        
        // Organic matter (higher is better, up to a point)
        if (organicMatter >= 4) score += 20;
        else if (organicMatter >= 2) score += 15 + (organicMatter - 2) * 2.5;
        else score += organicMatter * 7.5;
        
        // Nitrogen (optimal range 200-300 kg/ha)
        if (nitrogen >= 200 && nitrogen <= 300) score += 20;
        else if (nitrogen > 300) score += 18;
        else score += (nitrogen / 200) * 18;
        
        // Phosphorus (optimal range 40-60 kg/ha)
        if (phosphorus >= 40 && phosphorus <= 60) score += 15;
        else if (phosphorus > 60) score += 13;
        else score += (phosphorus / 40) * 13;
        
        // Potassium (optimal range 180-240 kg/ha)
        if (potassium >= 180 && potassium <= 240) score += 15;
        else if (potassium > 240) score += 13;
        else score += (potassium / 180) * 13;
        
        // Zinc (optimal range > 2.0 ppm)
        if (zinc >= 2.0) score += 10;
        else score += (zinc / 2.0) * 10;
        
        return Math.round(score);
    }
    
    function updateSoilHealthResults(fieldName, healthScore, nutrients) {
        // Update field name in results header
        const resultsHeader = document.querySelector('.results-header h4');
        if (resultsHeader) {
            resultsHeader.textContent = `Test Results for ${fieldName}`;
        }
        
        // Update health score gauge
        const gaugeText = document.querySelector('.gauge-text');
        if (gaugeText) {
            gaugeText.textContent = healthScore;
        }
        
        // Update gauge visualization
        const gaugeValue = document.querySelector('.gauge-value');
        if (gaugeValue) {
            // Calculate the angle based on health score (0-100)
            const angle = (healthScore / 100) * 180;
            const radians = (angle * Math.PI) / 180;
            const x = 60 + 50 * Math.sin(radians);
            const y = 60 - 50 * Math.cos(radians);
            const largeArc = healthScore > 50 ? 1 : 0;
            
            gaugeValue.setAttribute('d', `M60,60 L60,10 A50,50 0 ${largeArc},1 ${x},${y} Z`);
        }
        
        // Update health summary text
        const summaryText = document.querySelector('.health-summary p');
        if (summaryText) {
            let condition = 'poor';
            let summary = 'with low fertility. Multiple nutrient deficiencies detected.';
            
            if (healthScore >= 80) {
                condition = 'excellent';
                summary = 'with high fertility. All nutrients at optimal levels.';
            } else if (healthScore >= 70) {
                condition = 'very good';
                summary = 'with good fertility. Minor improvements needed.';
            } else if (healthScore >= 60) {
                condition = 'good';
                summary = 'with moderate fertility. Some micronutrient deficiencies detected.';
            } else if (healthScore >= 50) {
                condition = 'fair';
                summary = 'with adequate fertility. Several nutrients below optimal levels.';
            }
            
            summaryText.innerHTML = `Your soil is in <strong>${condition} condition</strong> ${summary}`;
        }
        
        // Update nutrient level indicators
        updateNutrientLevelIndicator('pH', nutrients.ph, 0, 14, 6.0, 7.0);
        updateNutrientLevelIndicator('Nitrogen', nutrients.nitrogen, 0, 400, 200, 300);
        updateNutrientLevelIndicator('Phosphorus', nutrients.phosphorus, 0, 80, 40, 60);
        updateNutrientLevelIndicator('Potassium', nutrients.potassium, 0, 300, 180, 240);
        updateNutrientLevelIndicator('Zinc', nutrients.zinc, 0, 4, 2, 3);
    }
    
    function updateNutrientLevelIndicator(nutrientName, value, min, max, optimalMin, optimalMax) {
        const nutrientBars = document.querySelectorAll('.nutrient-bar');
        
        nutrientBars.forEach(bar => {
            const barName = bar.querySelector('.nutrient-name').textContent;
            if (barName === nutrientName) {
                const indicator = bar.querySelector('.level-indicator');
                const valueSpan = bar.querySelector('.nutrient-value');
                
                if (indicator && valueSpan) {
                    // Calculate percentage position
                    const percentage = ((value - min) / (max - min)) * 100;
                    indicator.style.left = `${percentage}%`;
                    
                    // Update value text
                    let unit = '';
                    if (nutrientName === 'pH') unit = '';
                    else if (nutrientName === 'Zinc') unit = ' ppm';
                    else unit = ' kg/ha';
                    
                    valueSpan.textContent = `${value}${unit}`;
                    
                    // Add warning class if outside optimal range
                    if (value < optimalMin || value > optimalMax) {
                        indicator.classList.add('warning');
                    } else {
                        indicator.classList.remove('warning');
                    }
                }
            }
        });
    }
    
    // ===============================================
    // Charts Initialization for Analytics Tab
    // ===============================================
    function initializeCharts() {
        if (typeof Chart === 'undefined') {
            // If Chart.js is not loaded, load it dynamically
            const script = document.createElement('script');
            script.src = 'https://cdnjs.cloudflare.com/ajax/libs/Chart.js/3.9.1/chart.min.js';
            script.onload = createCharts;
            document.head.appendChild(script);
        } else {
            createCharts();
        }
    }
    
    function createCharts() {
        // Sample data - in a real app, this would come from an API or database
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
        
        // Nutrient Trends Chart
        const nutrientCtx = document.getElementById('nutrientChart');
        if (nutrientCtx) {
            new Chart(nutrientCtx, {
                type: 'line',
                data: {
                    labels: months,
                    datasets: [
                        {
                            label: 'Nitrogen',
                            data: [260, 275, 290, 285, 280, 280],
                            borderColor: 'rgba(75, 192, 192, 1)',
                            backgroundColor: 'rgba(75, 192, 192, 0.2)',
                            tension: 0.4
                        },
                        {
                            label: 'Phosphorus',
                            data: [52, 50, 48, 45, 43, 45],
                            borderColor: 'rgba(255, 159, 64, 1)',
                            backgroundColor: 'rgba(255, 159, 64, 0.2)',
                            tension: 0.4
                        },
                        {
                            label: 'Potassium',
                            data: [190, 200, 210, 215, 210, 210],
                            borderColor: 'rgba(153, 102, 255, 1)',
                            backgroundColor: 'rgba(153, 102, 255, 0.2)',
                            tension: 0.4
                        }
                    ]
                },
                options: {
                    responsive: true,
                    plugins: {
                        title: {
                            display: true,
                            text: 'Key Nutrient Trends'
                        }
                    },
                    scales: {
                        y: {
                            title: {
                                display: true,
                                text: 'Value (kg/ha)'
                            }
                        }
                    }
                }
            });
        }
        
        // pH Balance History Chart
        const phCtx = document.getElementById('phChart');
        if (phCtx) {
            new Chart(phCtx, {
                type: 'line',
                data: {
                    labels: months,
                    datasets: [{
                        label: 'pH Level',
                        data: [6.4, 6.5, 6.5, 6.6, 6.5, 6.5],
                        borderColor: 'rgba(54, 162, 235, 1)',
                        backgroundColor: 'rgba(54, 162, 235, 0.2)',
                        fill: true,
                        tension: 0.4
                    }]
                },
                options: {
                    responsive: true,
                    plugins: {
                        title: {
                            display: true,
                            text: 'pH Level History'
                        }
                    },
                    scales: {
                        y: {
                            min: 5,
                            max: 8,
                            title: {
                                display: true,
                                text: 'pH Value'
                            }
                        }
                    }
                }
            });
        }
        
        // Regional Comparison Chart
        const comparisonCtx = document.getElementById('comparisonChart');
        if (comparisonCtx) {
            new Chart(comparisonCtx, {
                type: 'bar',
                data: {
                    labels: ['Organic Matter', 'Nitrogen', 'Phosphorus', 'Potassium', 'pH'],
                    datasets: [
                        {
                            label: 'Your Farm',
                            data: [3.2, 280, 45, 210, 6.5],
                            backgroundColor: 'rgba(75, 192, 192, 0.7)'
                        },
                        {
                            label: 'Regional Average',
                            data: [2.8, 250, 50, 200, 6.3],
                            backgroundColor: 'rgba(153, 102, 255, 0.7)'
                        }
                    ]
                },
                options: {
                    responsive: true,
                    plugins: {
                        title: {
                            display: true,
                            text: 'Comparison with Regional Average'
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            title: {
                                display: true,
                                text: 'Value'
                            }
                        }
                    }
                }
            });
        }
        
        // Soil Health Score Trend Chart
        const scoreCtx = document.getElementById('scoreChart');
        if (scoreCtx) {
            new Chart(scoreCtx, {
                type: 'line',
                data: {
                    labels: ['Last Season', '2 Months Ago', 'Last Month', 'Current'],
                    datasets: [{
                        label: 'Soil Health Score',
                        data: [68, 72, 75, 76],
                        borderColor: 'rgba(255, 99, 132, 1)',
                        backgroundColor: 'rgba(255, 99, 132, 0.2)',
                        fill: true,
                        tension: 0.4
                    }]
                },
                options: {
                    responsive: true,
                    plugins: {
                        title: {
                            display: true,
                            text: 'Soil Health Score Trend'
                        }
                    },
                    scales: {
                        y: {
                            min: 50,
                            max: 100,
                            title: {
                                display: true,
                                text: 'Score'
                            }
                        }
                    }
                }
            });
        }
    }
    
    // Initialize charts when analytics tab is clicked
    const analyticsTab = document.querySelector('[data-tab="soil-analytics"]');
    if (analyticsTab) {
        analyticsTab.addEventListener('click', function() {
            // Delay chart initialization to ensure container is visible
            setTimeout(initializeCharts, 100);
        });
    }
    
    // ===============================================
    // Recommendation Tab Functionality
    // ===============================================
    const recFieldSelect = document.getElementById('rec-field');
    const plannedCropSelect = document.getElementById('planned-crop');
    
    // Update recommendations based on field and crop selection
    function updateRecommendations() {
        if (recFieldSelect && plannedCropSelect) {
            const selectedField = recFieldSelect.options[recFieldSelect.selectedIndex].text;
            const selectedCrop = plannedCropSelect.options[plannedCropSelect.selectedIndex].text;
            
            // Update recommendation header with selected crop
            const fertRecHeader = document.querySelector('.recommendation-cards .rec-content p');
            if (fertRecHeader) {
                fertRecHeader.textContent = `Based on your soil test and planned crop (${selectedCrop}):`;
            }
            
            // In a real app, you would fetch specific recommendations based on field and crop
            // This is simplified for demonstration
        }
    }
    
    // Add event listeners to recommendation filters
    if (recFieldSelect && plannedCropSelect) {
        recFieldSelect.addEventListener('change', updateRecommendations);
        plannedCropSelect.addEventListener('change', updateRecommendations);
    }
    
    // ===============================================
    // Library Tab Functionality
    // ===============================================
    const topicButtons = document.querySelectorAll('.topic-btn');
    const resourceCards = document.querySelectorAll('.resource-card');
    const librarySearch = document.querySelector('.library-search input');
    
    // Filter library resources by topic
    if (topicButtons && resourceCards) {
        topicButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Remove active class from all topic buttons
                topicButtons.forEach(btn => btn.classList.remove('active'));
                
                // Add active class to clicked button
                button.classList.add('active');
                
                const topic = button.textContent.toLowerCase();
                
                // Show/hide resources based on topic
                resourceCards.forEach(card => {
                    if (topic === 'all') {
                        card.style.display = 'flex';
                    } else {
                        // In a real app, you would have data attributes or categories
                        // This is simplified for demonstration
                        const cardContent = card.textContent.toLowerCase();
                        if (cardContent.includes(topic)) {
                            card.style.display = 'flex';
                        } else {
                            card.style.display = 'none';
                        }
                    }
                });
            });
        });
    }
    
    // Search functionality for library resources
    if (librarySearch && resourceCards) {
        librarySearch.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase().trim();
            
            resourceCards.forEach(card => {
                const cardContent = card.textContent.toLowerCase();
                if (searchTerm === '' || cardContent.includes(searchTerm)) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }
    
    // Community post interactions
    const postActions = document.querySelectorAll('.post-action');
    if (postActions) {
        postActions.forEach(action => {
            action.addEventListener('click', function() {
                const icon = this.querySelector('i');
                if (icon.classList.contains('fa-thumbs-up')) {
                    // Toggle like
                    if (icon.classList.contains('liked')) {
                        icon.classList.remove('liked');
                        const count = parseInt(this.textContent.trim().split(' ')[1]) - 1;
                        this.innerHTML = `<i class="fas fa-thumbs-up"></i> ${count}`;
                    } else {
                        icon.classList.add('liked');
                        const count = parseInt(this.textContent.trim().split(' ')[1]) + 1;
                        this.innerHTML = `<i class="fas fa-thumbs-up liked"></i> ${count}`;
                    }
                } else if (icon.classList.contains('fa-comment')) {
                    // Open comment section (simplified)
                    alert('Comment feature would open here');
                } else if (icon.classList.contains('fa-share')) {
                    // Share post (simplified)
                    alert('Share options would appear here');
                }
            });
        });
    }
    
    // ===============================================
    // Miscellaneous Interactive Elements
    // ===============================================
    
    // Test options click handlers
    const testOptionButtons = document.querySelectorAll('.test-option button');
    if (testOptionButtons) {
        testOptionButtons.forEach(button => {
            button.addEventListener('click', function() {
                const option = this.parentElement.querySelector('h4').textContent;
                
                if (option === 'Upload Test Report') {
                    // Trigger file upload
                    const fileInput = document.createElement('input');
                    fileInput.type = 'file';
                    fileInput.accept = '.pdf,.jpg,.png,.csv';
                    fileInput.click();
                    
                    fileInput.addEventListener('change', function() {
                        if (this.files && this.files[0]) {
                            alert(`File uploaded: ${this.files[0].name}`);
                            // In a real app, you would handle the file upload
                        }
                    });
                } else if (option === 'Manual Entry') {
                    // Show manual entry form
                    document.querySelector('.manual-entry-form').style.display = 'block';
                    document.querySelector('.manual-entry-form').scrollIntoView({ behavior: 'smooth' });
                } else if (option === 'Soil Scanner') {
                    // Show device connection dialog
                    alert('Scanning for nearby AgriSmart soil scanners...');
                }
            });
        });
    }
    
    // Results action buttons
    const resultActionButtons = document.querySelectorAll('.results-actions button');
    if (resultActionButtons) {
        resultActionButtons.forEach(button => {
            button.addEventListener('click', function() {
                const action = this.querySelector('i').className;
                
                if (action.includes('fa-history')) {
                    alert('Soil test history would be shown here');
                } else if (action.includes('fa-file-export')) {
                    alert('Export options would appear here');
                } else if (action.includes('fa-print')) {
                    window.print();
                }
            });
        });
    }
    
    // Recommendation action buttons
    const recActionButtons = document.querySelectorAll('.rec-options button');
    if (recActionButtons) {
        recActionButtons.forEach(button => {
            button.addEventListener('click', function() {
                const action = this.querySelector('i').className;
                const parentCard = this.closest('.rec-card');
                const recTitle = parentCard ? parentCard.querySelector('h4').textContent : '';
                
                alert(`Action "${this.textContent.trim()}" for "${recTitle}" would be performed here`);
            });
        });
    }
    
    // Timeline events
    const timelineItems = document.querySelectorAll('.timeline-item');
    if (timelineItems) {
        timelineItems.forEach(item => {
            item.addEventListener('click', function() {
                // Toggle active class on timeline items
                timelineItems.forEach(i => i.classList.remove('active'));
                this.classList.add('active');
            });
        });
    }
    
    // Plan action buttons
    const planActionButtons = document.querySelectorAll('.plan-actions button');
    if (planActionButtons) {
        planActionButtons.forEach(button => {
            button.addEventListener('click', function() {
                const action = this.textContent.trim();
                
                if (action === 'Save to Calendar') {
                    alert('Calendar integration would open here');
                } else if (action === 'Export Plan') {
                    alert('Export options would appear here');
                }
            });
        });
    }
    
    // Expert cards
    const expertCards = document.querySelectorAll('.expert-card');
    if (expertCards) {
        expertCards.forEach(card => {
            const chatButton = card.querySelector('button');
            if (chatButton) {
                chatButton.addEventListener('click', function() {
                    const expertName = card.querySelector('h5').textContent;
                    alert(`Chat with ${expertName} would open here`);
                });
            }
        });
    }
});

// Add this code to your existing app.js file

document.addEventListener('DOMContentLoaded', function() {
    // Initialize settings from localStorage
    initializeSettings();
    
    // Set up event listeners for sidebar navigation
    setupNavigation();
    
    // Set up logout button
    setupLogout();
});

function initializeSettings() {
    // Check if settings exist in localStorage
    const userSettings = JSON.parse(localStorage.getItem('agrismart_settings'));
    
    // If settings exist, apply them
    if (userSettings) {
        // Apply dark mode if enabled
        if (userSettings.darkMode) {
            document.body.classList.add('dark-mode');
        }
        
        // Set language
        const languageSelect = document.getElementById('language');
        if (languageSelect) {
            languageSelect.value = userSettings.language;
        }
        
        // Set user name in welcome text
        const username = localStorage.getItem('agrismart_username');
        const welcomeText = document.getElementById('welcome-text');
        if (welcomeText && username) {
            welcomeText.textContent = `Welcome, ${username}`;
        }
    }
}

function setupNavigation() {
    // Get all navigation links
    const navLinks = document.querySelectorAll('.nav-links li a');
    
    // Add click event listeners to each link
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href').split('#')[1];
            
            // If the target is "settings", navigate to settings.html
            if (targetId === 'settings') {
                window.location.href = 'settings.html';
                e.preventDefault();
            } else {
                // For other links, handle the existing navigation
                const targetSection = document.getElementById(targetId);
                
                if (targetSection) {
                    e.preventDefault();
                    
                    // Hide all sections
                    const allSections = document.querySelectorAll('main section');
                    allSections.forEach(section => section.classList.add('hidden'));
                    
                    // Show target section
                    targetSection.classList.remove('hidden');
                    
                    // Update active link
                    navLinks.forEach(navLink => navLink.parentElement.classList.remove('active'));
                    this.parentElement.classList.add('active');
                }
            }
        });
    });
}

function setupLogout() {
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            if (confirm('Are you sure you want to log out?')) {
                localStorage.removeItem('agrismart_username');
                window.location.href = 'login.html';
            }
        });
    }
}

document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.createElement('button');
    menuToggle.className = 'menu-toggle';
    menuToggle.innerHTML = '☰';
    document.body.appendChild(menuToggle);
    
    menuToggle.addEventListener('click', function() {
      const sidebar = document.querySelector('.settings-sidebar');
      sidebar.classList.toggle('open');
    });
  });

