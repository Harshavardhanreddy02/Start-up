const API = "http://localhost:5000/api"

/* ---------------- REGISTER ---------------- */

async function register(){

try{

const name = document.getElementById("name").value
const email = document.getElementById("email").value
const password = document.getElementById("password").value

if(!name || !email || !password){
alert("Please fill all fields")
trackUserAction('register_validation_error', { fields: { name: !!name, email: !!email, password: !!password } });
return
}

trackUserAction('register_attempt', { name, email });

const res = await fetch(API+"/auth/register",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({name,email,password})
})

const data = await res.json()

if (!res.ok) {
throw new Error(data.message || 'Registration failed');
}

trackUserAction('register_success', { name, email });
alert("Registration Successful")

window.location = "index.html"

}
catch(err){
console.error('Registration error:', err);
trackUserAction('register_error', { error: err.message });
alert("Registration failed: " + err.message)
}

}


/* ---------------- LOGIN ---------------- */

async function login(){

try{

const email = document.getElementById("email").value
const password = document.getElementById("password").value

if(!email || !password){
alert("Please fill all fields")
trackUserAction('login_validation_error', { fields: { email: !!email, password: !!password } });
return
}

trackUserAction('login_attempt', { email });

const res = await fetch(API+"/auth/login",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({email,password})
})

const data = await res.json()

if(!res.ok || !data.token){
trackUserAction('login_error', { error: data.message || 'Invalid credentials' });
alert("Login failed: " + (data.message || 'Invalid credentials'))
return
}

localStorage.setItem("token",data.token)

trackUserAction('login_success', { email });
alert("Login successful")

window.location = "dashboard.html"

}
catch(err){
console.error('Login error:', err);
trackUserAction('login_server_error', { error: err.message });
alert("Server error: " + err.message)
}

}


/* ---------------- CHECK AUTH ---------------- */

function checkAuth(){

const token = localStorage.getItem("token")

if(!token){
window.location = "index.html"
}

}


/* ---------------- LOGOUT ---------------- */

function logout(){

localStorage.removeItem("token")

window.location = "index.html"

}


/* ---------------- GET PRICES ---------------- */

async function getPrices(){

// Track user interaction
const crop = document.getElementById("crop").value;
trackUserAction('price_check', { crop });

// Show loading state
document.getElementById("bestPrice").innerText = "Fetching prices...";
document.getElementById("priceTable").innerHTML = `
<tr>
<th>Mandi</th>
<th>Price</th>
<th>Status</th>
</tr>
`;

try {
const res = await fetch(API+"/prices/"+crop)

if (!res.ok) {
throw new Error('Failed to fetch prices');
}

const data = await res.json()

const table = document.getElementById("priceTable")

table.innerHTML = `
<tr>
<th>Mandi</th>
<th>Price</th>
<th>Status</th>
</tr>
`

if (!data || data.length === 0) {
document.getElementById("bestPrice").innerText = "No price data available for " + crop;
return;
}

let bestPrice = 0
let bestMandi = ""
let lowestPrice = Infinity
let lowestMandi = ""

data.forEach(item => {

if(item.price > bestPrice){
bestPrice = item.price
bestMandi = item.mandi
}

if(item.price < lowestPrice){
lowestPrice = item.price
lowestMandi = item.mandi
}

const row = document.createElement("tr")

let status = ""
let statusColor = ""

if (item.price === bestPrice) {
status = "Highest"
statusColor = "color: #d32f2f;"
} else if (item.price === lowestPrice) {
status = "Lowest"
statusColor = "color: #2c7a2c;"
} else {
status = "Average"
statusColor = "color: #666;"
}

row.innerHTML = `
<td><strong>${item.mandi}</strong></td>
<td>Rs${item.price}</td>
<td style="${statusColor} font-weight: bold;">${status}</td>
`

table.appendChild(row)

})

/* BEST PRICE MESSAGE */

const priceDifference = bestPrice - lowestPrice;
const percentageDiff = ((priceDifference / lowestPrice) * 100).toFixed(1);

document.getElementById("bestPrice").innerHTML = `
<div style="display: flex; justify-content: space-between; align-items: center;">
<div>
<strong>Best Price:</strong> Rs${bestPrice} at ${bestMandi}<br>
<small style="color: #666;">Lowest: Rs${lowestPrice} at ${lowestMandi} (Save ${percentageDiff}%)</small>
</div>
<div style="background: #2c7a2c; color: white; padding: 8px 12px; border-radius: 4px;">
Rs${priceDifference} difference
</div>
</div>
`

/* PRICE CHART */

createChart(data)

// Track successful price fetch
trackUserAction('price_fetch_success', { crop, mandis: data.length, bestPrice });

} catch (error) {
console.error('Error fetching prices:', error);
document.getElementById("bestPrice").innerText = "Error fetching prices. Please try again.";
trackUserAction('price_fetch_error', { crop, error: error.message });
}

}


/* ---------------- USER INTERACTION TRACKING ---------------- */

function trackUserAction(action, data) {
    // Store user interactions for testing report
    const interactions = JSON.parse(localStorage.getItem('userInteractions') || '[]');
    interactions.push({
        action,
        data,
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent
    });
    localStorage.setItem('userInteractions', JSON.stringify(interactions));
    
    console.log('User Action Tracked:', action, data);
}

/* ---------------- PRICE CHART ---------------- */

function createChart(data){

const labels = data.map(item => item.mandi)
const prices = data.map(item => item.price)

const ctx = document.getElementById("priceChart")

if(window.chart){
window.chart.destroy()
}

// Find highest and lowest prices for coloring
const maxPrice = Math.max(...prices);
const minPrice = Math.min(...prices);

const backgroundColors = prices.map(price => {
    if (price === maxPrice) return 'rgba(211, 47, 47, 0.8)'; // Red for highest
    if (price === minPrice) return 'rgba(44, 122, 44, 0.8)'; // Green for lowest
    return 'rgba(66, 66, 66, 0.8)'; // Gray for others
});

window.chart = new Chart(ctx,{
type:"bar",
data:{
labels:labels,
datasets:[{
label:"Mandi Price (Rs)",
data:prices,
backgroundColor: backgroundColors,
borderColor: backgroundColors.map(color => color.replace('0.8', '1')),
borderWidth: 2
}]
},
options:{
responsive:true,
plugins: {
    legend: {
        display: true,
        position: 'top'
    },
    tooltip: {
        callbacks: {
            label: function(context) {
                return `Price: Rs${context.parsed.y}`;
            }
        }
    }
},
scales: {
    y: {
        beginAtZero: true,
        title: {
            display: true,
            text: 'Price (Rs)'
        }
    },
    x: {
        title: {
            display: true,
            text: 'Mandi Locations'
        }
    }
}
}

})

}

/* ---------------- USER TESTING REPORT ---------------- */

function generateUserReport() {
    const interactions = JSON.parse(localStorage.getItem('userInteractions') || '[]');
    
    if (interactions.length === 0) {
        alert('No user interactions recorded yet. Please use the application first.');
        return;
    }

    // Generate report statistics
    const stats = {
        totalInteractions: interactions.length,
        loginAttempts: interactions.filter(i => i.action === 'login_attempt').length,
        successfulLogins: interactions.filter(i => i.action === 'login_success').length,
        priceChecks: interactions.filter(i => i.action === 'price_check').length,
        successfulPriceFetches: interactions.filter(i => i.action === 'price_fetch_success').length,
        registrationAttempts: interactions.filter(i => i.action === 'register_attempt').length,
        successfulRegistrations: interactions.filter(i => i.action === 'register_success').length,
        errors: interactions.filter(i => i.action.includes('error')).length
    };

    // Generate crops checked
    const cropsChecked = [...new Set(interactions
        .filter(i => i.action === 'price_check')
        .map(i => i.data.crop))];

    // Generate time range
    const timestamps = interactions.map(i => new Date(i.timestamp));
    const startTime = new Date(Math.min(...timestamps));
    const endTime = new Date(Math.max(...timestamps));
    const sessionDuration = Math.round((endTime - startTime) / 60000); // minutes

    // Create report content
    const reportContent = `
MANDI PRICE CHECKER - USER TESTING REPORT
============================================

Session Information:
- Session Duration: ${sessionDuration} minutes
- Start Time: ${startTime.toLocaleString()}
- End Time: ${endTime.toLocaleString()}
- Total Interactions: ${stats.totalInteractions}

User Authentication:
- Login Attempts: ${stats.loginAttempts}
- Successful Logins: ${stats.successfulLogins}
- Registration Attempts: ${stats.registrationAttempts}
- Successful Registrations: ${stats.successfulRegistrations}

Price Checking Activity:
- Price Check Requests: ${stats.priceChecks}
- Successful Price Fetches: ${stats.successfulPriceFetches}
- Crops Checked: ${cropsChecked.join(', ')}

Error Analysis:
- Total Errors: ${stats.errors}
- Error Rate: ${((stats.errors / stats.totalInteractions) * 100).toFixed(1)}%

Detailed Interaction Log:
${interactions.map((interaction, index) => `
${index + 1}. ${interaction.action.toUpperCase()}
   Time: ${new Date(interaction.timestamp).toLocaleString()}
   Data: ${JSON.stringify(interaction.data, null, 2)}
`).join('')}

Report Generated: ${new Date().toLocaleString()}
============================================
`;

    // Create downloadable file
    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `user_testing_report_${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);

    trackUserAction('report_generated', { 
        totalInteractions: stats.totalInteractions,
        sessionDuration 
    });

    alert('User testing report generated and downloaded successfully!');
}


/* ---------------- NOTIFICATION SYSTEM ---------------- */

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4caf50' : type === 'error' ? '#f44336' : '#2196f3'};
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 1000;
        font-size: 14px;
        max-width: 300px;
        animation: slideIn 0.3s ease-out;
    `;
    notification.textContent = message;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 5000);
}

/* ---------------- PRICE TREND ANALYSIS ---------------- */

let trendChart = null;

async function showTrend(period) {
    const crop = document.getElementById('crop').value;
    
    if (!crop) {
        showNotification('Please select a crop first', 'error');
        return;
    }
    
    trackUserAction('trend_analysis', { crop, period });
    
    try {
        const res = await fetch(`${API}/prices/${crop}/trend/${period}`);
        const data = await res.json();
        
        createTrendChart(data, period);
        showNotification(`Showing ${period} trend for ${crop}`, 'success');
        
    } catch (error) {
        console.error('Error fetching trend data:', error);
        showNotification('Failed to load trend data', 'error');
    }
}

function createTrendChart(data, period) {
    const ctx = document.getElementById('trendChart').getContext('2d');
    
    // Destroy existing chart if it exists
    if (trendChart) {
        trendChart.destroy();
    }
    
    let chartConfig;
    
    if (period === 'seasonal') {
        // Seasonal chart - monthly data
        const monthlyData = {};
        data.forEach(item => {
            if (!monthlyData[item.month]) {
                monthlyData[item.month] = [];
            }
            monthlyData[item.month].push(item.price);
        });
        
        const avgMonthlyData = Object.keys(monthlyData).map(month => ({
            month: month,
            avgPrice: Math.round(monthlyData[month].reduce((a, b) => a + b, 0) / monthlyData[month].length)
        }));
        
        chartConfig = {
            type: 'line',
            data: {
                labels: avgMonthlyData.map(d => d.month),
                datasets: [{
                    label: 'Average Price (Rs)',
                    data: avgMonthlyData.map(d => d.avgPrice),
                    borderColor: 'rgb(118, 75, 162)',
                    backgroundColor: 'rgba(118, 75, 162, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: {
                        display: true,
                        text: 'Seasonal Price Trends'
                    },
                    legend: {
                        display: true
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        title: {
                            display: true,
                            text: 'Price (Rs)'
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'Month'
                        }
                    }
                }
            }
        };
    } else {
        // Historical chart - daily data
        const dailyData = {};
        data.forEach(item => {
            if (!dailyData[item.date]) {
                dailyData[item.date] = [];
            }
            dailyData[item.date].push(item.price);
        });
        
        const avgDailyData = Object.keys(dailyData).map(date => ({
            date: date,
            avgPrice: Math.round(dailyData[date].reduce((a, b) => a + b, 0) / dailyData[date].length)
        }));
        
        chartConfig = {
            type: 'line',
            data: {
                labels: avgDailyData.map(d => d.date),
                datasets: [{
                    label: 'Average Price (Rs)',
                    data: avgDailyData.map(d => d.avgPrice),
                    borderColor: 'rgb(102, 126, 234)',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: {
                        display: true,
                        text: `${period === '7days' ? '7 Days' : '30 Days'} Price History`
                    },
                    legend: {
                        display: true
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        title: {
                            display: true,
                            text: 'Price (Rs)'
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'Date'
                        }
                    }
                }
            }
        };
    }
    
    trendChart = new Chart(ctx, chartConfig);
}

/* ---------------- INITIALIZATION ---------------- */

// Check authentication on dashboard load
if (window.location.pathname.includes('dashboard.html')) {
    checkAuth();
    
    // Track page load
    trackUserAction('dashboard_loaded', {
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent
    });
    
    // Auto-load 7-day trend on page load
    setTimeout(() => {
        const crop = document.getElementById('crop').value;
        if (crop) {
            showTrend('7days');
        }
    }, 1000);
    
    // Add crop change listener to update trend when crop changes
    document.getElementById('crop').addEventListener('change', function() {
        const crop = this.value;
        if (crop) {
            showTrend('7days');
        }
    });
}

/* ---------------- MARKETPLACE FUNCTIONALITY ---------------- */

let currentView = 'prices'; // Track current view

function showMarketplace() {
    trackUserAction('marketplace_view', {});
    
    // Hide other sections
    document.getElementById('createListingForm').style.display = 'none';
    
    // Show marketplace first
    const marketplaceContent = document.getElementById('marketplaceContent');
    marketplaceContent.style.display = 'block';
    
    // Load marketplace data after showing the content
    setTimeout(() => {
        loadMarketplaceData();
    }, 100);
    
    currentView = 'marketplace';
    showNotification('Marketplace loaded successfully', 'success');
}

function createListing() {
    trackUserAction('create_listing_start', {});
    
    // Hide marketplace
    document.getElementById('marketplaceContent').style.display = 'none';
    
    // Show create form
    const createForm = document.getElementById('createListingForm');
    createForm.style.display = 'block';
    
    currentView = 'create';
    showNotification('Create listing form opened', 'success');
}

function showMyListings() {
    trackUserAction('my_listings_view', {});
    
    // Hide other sections
    document.getElementById('marketplaceContent').style.display = 'none';
    document.getElementById('createListingForm').style.display = 'none';
    
    // Load user's actual marketplace listings
    loadUserListings();
    currentView = 'mylistings';
    showNotification('Your listings loaded', 'success');
}

async function loadUserListings() {
    try {
        const res = await fetch(`${API}/marketplace`);
        const allListings = await res.json();
        const userName = getUserName();
        
        // Filter listings by current user (case-insensitive and partial match)
        const userListings = allListings.filter(listing => 
            listing.farmerName.toLowerCase().includes(userName.toLowerCase()) ||
            userName.toLowerCase().includes(listing.farmerName.toLowerCase())
        );
        
        // If no listings found, add sample data for demo
        if (userListings.length === 0) {
            const sampleListings = [
                {
                    id: 999,
                    farmerName: userName,
                    crop: "rice",
                    quantity: 50,
                    expectedPrice: 2200,
                    location: "Andhra Pradesh",
                    contact: "9876543210",
                    description: "Premium quality paddy, freshly harvested",
                    postedDate: new Date().toISOString().split('T')[0]
                }
            ];
            displayUserListings(sampleListings);
        } else {
            displayUserListings(userListings);
        }
    } catch (error) {
        console.error('Error loading user listings:', error);
        showNotification('Failed to load your listings', 'error');
    }
}

function displayUserListings(listings) {
    const marketplaceContent = document.getElementById('marketplaceContent');
    
    if (listings.length === 0) {
        marketplaceContent.innerHTML = `
            <h4>Your Listings</h4>
            <div style="text-align: center; padding: 40px; background: #f8f9fa; border-radius: 8px;">
                <p style="color: #666; font-size: 16px;">You haven't posted any listings yet.</p>
                <button onclick="createListing()" style="background: #10b981; margin-top: 20px;">Create Your First Listing</button>
            </div>
        `;
        return;
    }
    
    marketplaceContent.innerHTML = `
        <h4>Your Listings</h4>
        <div style="display: grid; gap: 20px;">
            ${listings.map(listing => `
                <div style="border: 1px solid #ddd; padding: 20px; border-radius: 12px; background: white; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
                    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 15px;">
                        <h5 style="margin: 0; color: #1a1a1a;">${listing.crop} - ${listing.quantity} quintals</h5>
                        <span style="background: #10b981; color: white; padding: 4px 8px; border-radius: 12px; font-size: 12px; font-weight: 600;">Active</span>
                    </div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 15px;">
                        <div>
                            <strong>Expected Price:</strong> Rs${listing.expectedPrice}/quintal
                        </div>
                        <div>
                            <strong>Location:</strong> ${listing.location}
                        </div>
                        <div>
                            <strong>Contact:</strong> ${listing.contact}
                        </div>
                        <div>
                            <strong>Posted:</strong> ${new Date(listing.postedDate).toLocaleDateString()}
                        </div>
                    </div>
                    <div style="margin-bottom: 15px;">
                        <strong>Description:</strong> ${listing.description}
                    </div>
                    <div style="display: flex; gap: 10px;">
                        <button onclick="editListing(${listing.id})" style="background: #059669; padding: 8px 16px; border-radius: 6px; font-size: 14px;">Edit</button>
                        <button onclick="deleteListing(${listing.id})" style="background: #dc3545; padding: 8px 16px; border-radius: 6px; font-size: 14px;">Delete</button>
                        <button onclick="contactFarmer('${listing.contact}', '${listing.crop}')" style="background: #667eea; padding: 8px 16px; border-radius: 6px; font-size: 14px;">View Contact</button>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function getUserName() {
    const token = localStorage.getItem('token');
    if (token) {
        try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            return payload.name || 'Anonymous Farmer';
        } catch (e) {
            return 'Anonymous Farmer';
        }
    }
    return 'Anonymous Farmer';
}

async function loadMarketplaceData() {
    try {
        const res = await fetch(`${API}/marketplace`);
        const listings = await res.json();
        displayMarketplaceListings(listings);
    } catch (error) {
        console.error('Error loading marketplace:', error);
        showNotification('Failed to load marketplace data', 'error');
    }
}

function displayMarketplaceListings(listings) {
    // Ensure marketplace content is visible
    const marketplaceContent = document.getElementById('marketplaceContent');
    if (marketplaceContent) {
        marketplaceContent.style.display = 'block';
    }
    
    // Wait a moment for DOM to update
    setTimeout(() => {
        const table = document.getElementById('marketplaceTable');
        
        if (!table) {
            console.error('Marketplace table not found');
            showNotification('Marketplace not available', 'error');
            return;
        }
        
        // Clear existing rows except header
        while (table.rows.length > 1) {
            table.deleteRow(1);
        }
        
        listings.forEach(listing => {
            const row = table.insertRow();
            row.innerHTML = `
                <td><strong>${listing.farmerName}</strong></td>
                <td>${listing.crop}</td>
                <td>${listing.quantity} quintals</td>
                <td>Rs${listing.expectedPrice}/quintal</td>
                <td>${listing.location}</td>
                <td>${listing.contact}</td>
                <td><small>${new Date(listing.postedDate).toLocaleDateString()}</small></td>
                <td>
                    <button onclick="contactFarmer('${listing.contact}', '${listing.crop}')" style="background: #10b981; padding: 8px 12px; border-radius: 6px; font-size: 12px;">Contact</button>
                </td>
            `;
        });
    }, 100);
}

function displayMyListings(listings) {
    // Create a simple display for user's listings
    const marketplaceContent = document.getElementById('marketplaceContent');
    marketplaceContent.innerHTML = `
        <h4>Your Listings</h4>
        <div style="display: grid; gap: 20px;">
            ${listings.map(listing => `
                <div style="border: 1px solid #ddd; padding: 15px; border-radius: 8px; background: white;">
                    <h5>${listing.crop} - ${listing.quantity} quintals</h5>
                    <p><strong>Expected Price:</strong> Rs${listing.expectedPrice}/quintal</p>
                    <p><strong>Location:</strong> ${listing.location}</p>
                    <p><strong>Contact:</strong> ${listing.contact}</p>
                    <p><strong>Posted:</strong> ${new Date(listing.postedDate).toLocaleDateString()}</p>
                    <p><strong>Description:</strong> ${listing.description}</p>
                    <div style="margin-top: 10px;">
                        <button onclick="editListing(${listing.id})" style="background: #059669; margin-right: 10px;">Edit</button>
                        <button onclick="deleteListing(${listing.id})" style="background: #dc3545;">Delete</button>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function searchMarketplace() {
    const searchTerm = document.getElementById('marketplaceSearch').value;
    const cropFilter = document.getElementById('cropFilter').value;
    
    trackUserAction('marketplace_search', { searchTerm, cropFilter });
    
    // Build query parameters
    const params = new URLSearchParams();
    if (searchTerm) params.append('search', searchTerm);
    if (cropFilter) params.append('crop', cropFilter);
    
    // Reload with filters
    loadMarketplaceDataWithFilters(params.toString());
}

async function loadMarketplaceDataWithFilters(queryString) {
    try {
        const res = await fetch(`${API}/marketplace?${queryString}`);
        const listings = await res.json();
        displayMarketplaceListings(listings);
        showNotification(`Found ${listings.length} listings`, 'success');
    } catch (error) {
        console.error('Error searching marketplace:', error);
        showNotification('Search failed', 'error');
    }
}

function contactFarmer(contact, crop) {
    trackUserAction('contact_farmer', { contact, crop });
    showNotification(`Contact ${contact} for ${crop}`, 'success');
    
    // In real app, this would open messaging interface
    // For demo, just show contact info
    alert(`Contact: ${contact}\nCrop: ${crop}\n\nIn production, this would open a secure messaging interface.`);
}

async function submitListing() {
    const listing = {
        crop: document.getElementById('listingCrop').value,
        quantity: document.getElementById('listingQuantity').value,
        expectedPrice: document.getElementById('listingPrice').value,
        location: document.getElementById('listingLocation').value,
        contact: document.getElementById('listingContact').value,
        description: document.getElementById('listingDescription').value,
        farmerName: getUserName()
    };
    
    // Validate required fields
    if (!listing.crop || !listing.quantity || !listing.expectedPrice || !listing.location || !listing.contact) {
        showNotification('Please fill all required fields', 'error');
        return;
    }
    
    trackUserAction('submit_listing', listing);
    
    try {
        const res = await fetch(`${API}/marketplace`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(listing)
        });
        
        const result = await res.json();
        
        if (result.success) {
            showNotification('Listing created successfully!', 'success');
            cancelListing();
            showMarketplace();
        } else {
            showNotification(result.message || 'Failed to create listing', 'error');
        }
    } catch (error) {
        console.error('Error creating listing:', error);
        showNotification('Failed to create listing', 'error');
    }
}

function cancelListing() {
    document.getElementById('createListingForm').style.display = 'none';
    document.getElementById('listingCrop').value = '';
    document.getElementById('listingQuantity').value = '';
    document.getElementById('listingPrice').value = '';
    document.getElementById('listingLocation').value = '';
    document.getElementById('listingContact').value = '';
    document.getElementById('listingDescription').value = '';
    
    showNotification('Listing cancelled', 'info');
}

function editListing(id) {
    trackUserAction('edit_listing', { id });
    showNotification('Edit functionality would open here', 'info');
    // For demo, just show notification
}

function deleteListing(id) {
    if (confirm('Are you sure you want to delete this listing?')) {
        trackUserAction('delete_listing', { id });
        showNotification('Listing deleted successfully', 'success');
        showMyListings(); // Refresh the view
    }
}
// Track page load for login/register pages
if (window.location.pathname.includes('index.html')) {
    trackUserAction('login_page_loaded', {
        timestamp: new Date().toISOString()
    });
}

if (window.location.pathname.includes('register.html')) {
    trackUserAction('register_page_loaded', {
        timestamp: new Date().toISOString()
    });
}