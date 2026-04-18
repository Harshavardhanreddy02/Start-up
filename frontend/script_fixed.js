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
