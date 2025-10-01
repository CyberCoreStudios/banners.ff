// Global Variables
let currentUser = null;
let isAdmin = false;

// Sample poster data with dates
let posterData = {
    brazil: [
        { url: 'https://dl.dir.freefiremobile.com/common/Local/VN/Splash_Upload/251002_OB47VN_FW5_BP_S34_Silver_Lining.png', date: '30/10/2025' },
        { url: '', date: '' }
    ],
    india: [
        { url: 'https://dl.dir.freefiremobile.com/common/Local/VN/Splash_Upload/251002_OB47VN_FW5_BP_S34_Silver_Lining.png', date: '30/10/2025' },
        { url: '', date: '' }
    ],
    indonesia: [
        { url: 'https://dl.dir.freefiremobile.com/common/Local/VN/Splash_Upload/251002_OB47VN_FW5_BP_S34_Silver_Lining.png', date: '30/10/2025' },
        { url: '', date: '' }
    ],
    pakistan: [
        { url: 'https://dl.dir.freefiremobile.com/common/Local/VN/Splash_Upload/251002_OB47VN_FW5_BP_S34_Silver_Lining.png', date: '30/10/2025' },
        { url: '', date: '' }
    ],
    singapore: [
        { url: 'https://dl.dir.freefiremobile.com/common/Local/VN/Splash_Upload/251002_OB47VN_FW5_BP_S34_Silver_Lining.png', date: '30/10/2025' },
        { url: '', date: '' }
    ],
    taiwan: [
        { url: 'https://dl.dir.freefiremobile.com/common/Local/VN/Splash_Upload/251002_OB47VN_FW5_BP_S34_Silver_Lining.png', date: '30/10/2025' }
    ],
    thailand: [
        { url: 'https://dl.dir.freefiremobile.com/common/Local/VN/Splash_Upload/251002_OB47VN_FW5_BP_S34_Silver_Lining.png', date: '30/10/2025' },
        { url: '', date: '' }
    ],
    vietnam: [
        { url: 'https://dl.dir.freefiremobile.com/common/Local/VN/Splash_Upload/251002_OB47VN_FW5_BP_S34_Silver_Lining.png', date: '30/10/2025' },
        { url: '', date: '' }
    ]
};

// DOM Elements
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section');
const adminLoginForm = document.getElementById('admin-login-form');
const loginError = document.getElementById('login-error');
const logoutBtn = document.getElementById('logout-btn');
const addPosterForm = document.getElementById('add-poster-form');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing app...'); // Debug log
    initializeApp();
    loadPosterData();
    setupEventListeners();
    showSection('home');
    
    // Debug: Log all sections
    console.log('Available sections:', Array.from(sections).map(s => s.id));
    
    // Debug: Test navigation
    setTimeout(() => {
        console.log('Testing navigation...');
        const testLinks = document.querySelectorAll('.dropdown-link');
        console.log('Dropdown links found:', testLinks.length);
        testLinks.forEach(link => {
            console.log('Link:', link.href, 'Text:', link.textContent);
        });
    }, 1000);
});

// Initialize application
function initializeApp() {
    // Check if user is already logged in
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        isAdmin = true;
        showAdminSection();
    }
}

// Setup event listeners
function setupEventListeners() {
    console.log('Setting up event listeners...'); // Debug log
    
    // Mobile menu toggle
    if (navToggle) {
        navToggle.addEventListener('click', toggleMobileMenu);
    }

    // Navigation links
    navLinks.forEach(link => {
        console.log('Adding listener to link:', link.href); // Debug log
        link.addEventListener('click', handleNavigation);
    });

    // Dropdown menu for mobile
    const dropdownToggle = document.querySelector('.dropdown-toggle');
    if (dropdownToggle) {
        dropdownToggle.addEventListener('click', toggleDropdown);
    }

    // Admin login form
    if (adminLoginForm) {
        adminLoginForm.addEventListener('submit', handleAdminLogin);
    }

    // Logout button
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }

    // Add poster form
    if (addPosterForm) {
        addPosterForm.addEventListener('submit', handleAddPoster);
    }

    // Contact form
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
            closeMobileMenu();
        }
    });

    // Handle window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            closeMobileMenu();
        }
    });
}

// Mobile menu functions
function toggleMobileMenu() {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
}

function closeMobileMenu() {
    navMenu.classList.remove('active');
    navToggle.classList.remove('active');
}

// Dropdown menu functions
function toggleDropdown(e) {
    e.preventDefault();
    const dropdown = e.target.closest('.dropdown');
    const dropdownMenu = dropdown.querySelector('.dropdown-menu');
    
    // Close other dropdowns
    document.querySelectorAll('.dropdown-menu').forEach(menu => {
        if (menu !== dropdownMenu) {
            menu.style.display = 'none';
        }
    });
    
    // Toggle current dropdown
    if (dropdownMenu.style.display === 'block') {
        dropdownMenu.style.display = 'none';
    } else {
        dropdownMenu.style.display = 'block';
    }
}

// Navigation handling
function handleNavigation(e) {
    e.preventDefault();
    
    let targetId = e.target.getAttribute('href').substring(1);
    
    // Remove trailing slash if present
    if (targetId.endsWith('/')) {
        targetId = targetId.slice(0, -1);
    }
    
    console.log('Navigating to:', targetId); // Debug log
    console.log('Available sections:', Array.from(sections).map(s => s.id)); // Debug log
    
    // Handle special cases
    if (targetId === 'login') {
        showSection('login');
    } else if (targetId === 'nation') {
        // Don't navigate, just show dropdown
        return;
    } else if (['brazil', 'india', 'indonesia', 'pakistan', 'singapore', 'taiwan', 'thailand', 'vietnam'].includes(targetId)) {
        showSection(targetId);
        closeMobileMenu();
    } else if (['home', 'contact', 'admin'].includes(targetId)) {
        showSection(targetId);
        closeMobileMenu();
    } else {
        console.log('Unknown section:', targetId);
        showSection('home'); // Default to home
        closeMobileMenu();
    }
    
    // Update active nav link
    updateActiveNavLink(e.target);
}

// Update active navigation link
function updateActiveNavLink(activeLink) {
    navLinks.forEach(link => {
        link.classList.remove('active');
    });
    activeLink.classList.add('active');
}

// Show specific section
function showSection(sectionId) {
    console.log('Showing section:', sectionId); // Debug log
    
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        // Scroll to top of page instead of section
        window.scrollTo({ top: 0, behavior: 'smooth' });
        console.log('Section shown successfully:', sectionId); // Debug log
    } else {
        console.error('Section not found:', sectionId);
        console.log('Available sections:', Array.from(sections).map(s => s.id)); // Debug log
    }
}

// Admin login handling
function handleAdminLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
        // Login successful
        currentUser = { username, isAdmin: true };
        isAdmin = true;
        
        // Save to localStorage
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        // Show success message
        showMessage('Đăng nhập thành công!', 'success');
        
        // Redirect to admin dashboard
        setTimeout(() => {
            showSection('admin');
            showAdminSection();
        }, 1000);
        
    } else {
        // Login failed
        showMessage('Username or password is incorrect!', 'error');
    }
}

// Show admin section
function showAdminSection() {
    if (isAdmin) {
        // Show admin login link as logout
        const loginLink = document.querySelector('.login-btn');
        if (loginLink) {
            loginLink.innerHTML = '<i class="fas fa-sign-out-alt"></i> Logout';
            loginLink.onclick = handleLogout;
        }
        
        // Show admin section
        showSection('admin');
    }
}

// Logout handling
function handleLogout() {
    currentUser = null;
    isAdmin = false;
    localStorage.removeItem('currentUser');
    
    // Reset login link
    const loginLink = document.querySelector('.login-btn');
    if (loginLink) {
        loginLink.innerHTML = '<i class="fas fa-sign-in-alt"></i> Admin Login';
        loginLink.onclick = null;
    }
    
    showMessage('Logout successfully!', 'success');
    showSection('home');
}

// Add poster handling
function handleAddPoster(e) {
    e.preventDefault();
    
    const url = document.getElementById('poster-url').value;
    const country = document.getElementById('poster-country').value;
    
    if (!url || !country) {
        showMessage('Please fill in all information!', 'error');
        return;
    }
    
    // Add poster to data with current date
    if (!posterData[country]) {
        posterData[country] = [];
    }
    const currentDate = new Date().toISOString().split('T')[0];
    posterData[country].push({ url: url, date: currentDate });
    
    // Save to localStorage
    savePosterData();
    
    // Refresh the specific country grid
    loadPosterGrid(country);
    
    // Clear form
    addPosterForm.reset();
    
    showMessage('Add poster successfully!', 'success');
}

// Contact form handling
function handleContactForm(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(e.target);
    const name = e.target.querySelector('input[type="text"]').value;
    const email = e.target.querySelector('input[type="email"]').value;
    const message = e.target.querySelector('textarea').value;
    
    // Simple validation
    if (!name || !email || !message) {
        showMessage('Please fill in all information!', 'error');
        return;
    }
    
    // Simulate sending message
    showMessage('Message sent successfully! We will reply as soon as possible.', 'success');
    
    // Clear form
    e.target.reset();
}

// Load poster data from localStorage
function loadPosterData() {
    const savedData = localStorage.getItem('posterData');
    if (savedData) {
        const savedPosterData = JSON.parse(savedData);
        // Merge saved data with default data to preserve new countries
        posterData = { ...posterData, ...savedPosterData };
    }
    
    // Load all poster grids
    const countries = ['brazil', 'india', 'indonesia', 'pakistan', 'singapore', 'taiwan', 'thailand', 'vietnam'];
    countries.forEach(country => {
        loadPosterGrid(country);
    });
}

// Save poster data to localStorage
function savePosterData() {
    localStorage.setItem('posterData', JSON.stringify(posterData));
}

// Load poster grid for specific country
function loadPosterGrid(country) {
    const grid = document.getElementById(`${country}-grid`);
    if (!grid) {
        console.error('Grid not found for country:', country);
        return;
    }
    
    console.log('Loading grid for country:', country); // Debug log
    
    // Show loading state
    grid.innerHTML = '<div class="loading-container"><div class="loading"></div><p>Đang tải...</p></div>';
    
    const posters = posterData[country] || [];
    console.log('Posters for', country, ':', posters); // Debug log
    
    // Simulate loading delay for better UX
    setTimeout(() => {
        if (posters.length === 0) {
            grid.innerHTML = `
                <div class="poster-item">
                    <div class="poster-placeholder">
                        <div>
                            <i class="fas fa-image" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                            <p>No image</p>
                        </div>
                    </div>
                </div>
            `;
            return;
        }
        
        grid.innerHTML = posters.map((poster, index) => {
            const posterUrl = typeof poster === 'string' ? poster : poster.url;
            const posterDate = typeof poster === 'string' ? 'N/A' : poster.date;
            const formattedDate = posterDate !== 'N/A' ? new Date(posterDate).toLocaleDateString('vi-VN') : 'N/A';
            
            return `
                <div class="poster-item fade-in-up" onclick="showPosterModal('${posterUrl}', '${formattedDate}')">
                    <img src="${posterUrl}" alt="Poster ${country} ${index + 1}" class="poster-image" 
                         onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
                         onload="this.style.opacity='1';">
                    <div class="poster-placeholder" style="display: none;">
                        <div>
                            <i class="fas fa-image" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                            <p>Không thể tải ảnh</p>
                        </div>
                    </div>
                    <div class="poster-date">${formattedDate}</div>
                    ${isAdmin ? `
                        <div class="poster-actions">
                            <button class="action-btn" onclick="event.stopPropagation(); editPoster('${country}', ${index})" title="Chỉnh sửa">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="action-btn" onclick="event.stopPropagation(); deletePoster('${country}', ${index})" title="Xóa">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    ` : ''}
                </div>
            `;
        }).join('');
    }, 300);
}

// Edit poster function
function editPoster(country, index) {
    const currentPoster = posterData[country][index];
    const currentUrl = typeof currentPoster === 'string' ? currentPoster : currentPoster.url;
    const newUrl = prompt('Enter new image URL:', currentUrl);
    if (newUrl && newUrl.trim() !== '') {
        const currentDate = typeof currentPoster === 'string' ? new Date().toISOString().split('T')[0] : currentPoster.date;
        posterData[country][index] = { url: newUrl.trim(), date: currentDate };
        savePosterData();
        loadPosterGrid(country);
        showMessage('Update poster successfully!', 'success');
    }
}

// Delete poster function
function deletePoster(country, index) {
    if (confirm('Are you sure you want to delete this poster?')) {
        posterData[country].splice(index, 1);
        savePosterData();
        loadPosterGrid(country);
        showMessage('Delete poster successfully!', 'success');
    }
}

// Show message function
function showMessage(message, type = 'info') {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.message');
    existingMessages.forEach(msg => msg.remove());
    
    // Create new message
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}-message`;
    messageDiv.innerHTML = `
        <div class="message-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
            <button class="message-close" onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    // Add to page
    document.body.appendChild(messageDiv);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (messageDiv.parentNode) {
            messageDiv.style.opacity = '0';
            messageDiv.style.transform = 'translateY(-20px)';
            setTimeout(() => {
                if (messageDiv.parentNode) {
                    messageDiv.parentNode.removeChild(messageDiv);
                }
            }, 300);
        }
    }, 5000);
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add loading animation
function showLoading(element) {
    element.innerHTML = '<div class="loading"></div>';
}

// Handle image load errors
function handleImageError(img) {
    img.style.display = 'none';
    const placeholder = img.nextElementSibling;
    if (placeholder) {
        placeholder.style.display = 'flex';
    }
}

// Add intersection observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
        }
    });
}, observerOptions);

// Observe all poster items
document.addEventListener('DOMContentLoaded', () => {
    const posterItems = document.querySelectorAll('.poster-item');
    posterItems.forEach(item => {
        observer.observe(item);
    });
});

// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeMobileMenu();
    }
});

// Add touch support for mobile
let touchStartY = 0;
let touchEndY = 0;

document.addEventListener('touchstart', (e) => {
    touchStartY = e.changedTouches[0].screenY;
});

document.addEventListener('touchend', (e) => {
    touchEndY = e.changedTouches[0].screenY;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartY - touchEndY;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe up
            console.log('Swipe up detected');
        } else {
            // Swipe down
            console.log('Swipe down detected');
        }
    }
}

// Show poster modal
function showPosterModal(imageUrl, date) {
    // Create modal if it doesn't exist
    let modal = document.getElementById('poster-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'poster-modal';
        modal.className = 'poster-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="modal-close">&times;</span>
                <img src="" alt="Poster" class="modal-image">
                <div class="modal-info">
                    <p class="modal-date"></p>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
        
        // Add event listeners
        modal.querySelector('.modal-close').addEventListener('click', closePosterModal);
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closePosterModal();
            }
        });
    }
    
    // Update modal content
    modal.querySelector('.modal-image').src = imageUrl;
    modal.querySelector('.modal-date').textContent = `Ngày: ${date}`;
    
    // Show modal
    modal.style.display = 'flex';
}

// Close poster modal
function closePosterModal() {
    const modal = document.getElementById('poster-modal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// Export functions for global access
window.editPoster = editPoster;
window.deletePoster = deletePoster;
window.handleImageError = handleImageError;
window.showPosterModal = showPosterModal;
window.closePosterModal = closePosterModal;
