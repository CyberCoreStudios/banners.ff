// Global Variables
let currentUser = null;
let isAdmin = false;

// Admin credentials (in production, this should be server-side)
const ADMIN_CREDENTIALS = {
    username: 'BANNERSFFADMIN',
    password: 'FF17BN01AD25'
};

// Poster data structure - will be loaded from Firebase
let posterData = {
    brazil: [],
    india: [],
    indonesia: [],
    pakistan: [],
    singapore: [],
    taiwan: [],
    thailand: [],
    vietnam: []
};

// DOM Elements
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing app...');
    initializeApp();
    loadPosterDataFromFirebase();
    setupEventListeners();
});

// Initialize application
function initializeApp() {
    // Check if user is already logged in
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        isAdmin = true;
    }
}

// Setup event listeners
function setupEventListeners() {
    console.log('Setting up event listeners...');
    
    // Mobile menu toggle
    if (navToggle) {
        navToggle.addEventListener('click', toggleMobileMenu);
    }

    // Dropdown menu for mobile
    const dropdownToggle = document.querySelector('.dropdown-toggle');
    if (dropdownToggle) {
        dropdownToggle.addEventListener('click', toggleDropdown);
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

// Load poster data from Firebase
async function loadPosterDataFromFirebase() {
    try {
        if (!window.firebase) {
            console.log('Firebase not loaded, using localStorage fallback');
            loadPosterDataFromLocalStorage();
            return;
        }

        const { db, collection, getDocs } = window.firebase;
        const querySnapshot = await getDocs(collection(db, 'posters'));
        
        // Reset poster data
        posterData = {
            brazil: [],
            india: [],
            indonesia: [],
            pakistan: [],
            singapore: [],
            taiwan: [],
            thailand: [],
            vietnam: []
        };

        querySnapshot.forEach((doc) => {
            const data = doc.data();
            if (posterData[data.country]) {
                posterData[data.country].push({
                    id: doc.id,
                    url: data.url,
                    date: data.date
                });
            }
        });

        console.log('Loaded poster data from Firebase:', posterData);
        
        // Load current page's grid if on a country page
        const currentPage = getCurrentPageCountry();
        if (currentPage) {
            loadPosterGrid(currentPage);
        }
    } catch (error) {
        console.error('Error loading data from Firebase:', error);
        console.log('Falling back to localStorage');
        loadPosterDataFromLocalStorage();
    }
}

// Fallback to localStorage
function loadPosterDataFromLocalStorage() {
    const savedData = localStorage.getItem('posterData');
    if (savedData) {
        try {
            posterData = JSON.parse(savedData);
            console.log('Loaded poster data from localStorage:', posterData);
        } catch (error) {
            console.error('Error parsing saved poster data:', error);
        }
    }
    
    // Load current page's grid if on a country page
    const currentPage = getCurrentPageCountry();
    if (currentPage) {
        loadPosterGrid(currentPage);
    }
}

// Get current page country from URL
function getCurrentPageCountry() {
    const path = window.location.pathname;
    const filename = path.split('/').pop();
    const country = filename.replace('.html', '');
    
    const validCountries = ['brazil', 'india', 'indonesia', 'pakistan', 'singapore', 'taiwan', 'thailand', 'vietnam'];
    return validCountries.includes(country) ? country : null;
}

// Save poster data to Firebase
async function savePosterDataToFirebase() {
    try {
        if (!window.firebase) {
            console.log('Firebase not available, saving to localStorage');
            savePosterDataToLocalStorage();
            return;
        }

        // Note: This is a simplified approach. In a real app, you'd want to sync individual changes
        // rather than overwriting all data. This is just for demonstration.
        console.log('Data is automatically synced with Firebase in real-time');
    } catch (error) {
        console.error('Error saving to Firebase:', error);
        savePosterDataToLocalStorage();
    }
}

// Fallback to localStorage
function savePosterDataToLocalStorage() {
    localStorage.setItem('posterData', JSON.stringify(posterData));
}

// Load poster grid for specific country
function loadPosterGrid(country) {
    const grid = document.getElementById(`${country}-grid`);
    if (!grid) {
        console.error('Grid not found for country:', country);
        return;
    }
    
    console.log('Loading grid for country:', country);
    
    // Show loading state
    grid.innerHTML = '<div class="loading-container"><div class="loading"></div><p>Đang tải...</p></div>';
    
    const posters = posterData[country] || [];
    // Sắp xếp posters để hiển thị grid mới nhất ở trên
    posters.sort((a, b) => {
        const dateA = new Date(a.date || '2000-01-01');
        const dateB = new Date(b.date || '2000-01-01');
        return dateB - dateA; // Sắp xếp giảm dần theo ngày
    });
    console.log('Posters for', country, ':', posters);
    
    // Simulate loading delay for better UX
    setTimeout(() => {
        if (posters.length === 0) {
            grid.innerHTML = `
                <div class="poster-item">
                    <div class="poster-placeholder updating">
                        <div>
                            <i class="fas fa-sync-alt fa-spin" style="font-size: 3rem; margin-bottom: 1rem; color: #667eea;"></i>
                            <p>Updating...</p>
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
            
            // Check if URL is valid image (more comprehensive check)
            const isValidImage = posterUrl && (
                posterUrl.includes('.jpg') || 
                posterUrl.includes('.jpeg') || 
                posterUrl.includes('.png') || 
                posterUrl.includes('.gif') || 
                posterUrl.includes('.webp') ||
                posterUrl.includes('.bmp') ||
                posterUrl.includes('.svg') ||
                posterUrl.includes('unsplash.com') ||
                posterUrl.includes('images.unsplash.com') ||
                posterUrl.includes('imgur.com') ||
                posterUrl.includes('i.imgur.com') ||
                posterUrl.includes('drive.google.com/uc') ||
                posterUrl.includes('cloudinary.com') ||
                posterUrl.includes('amazonaws.com') ||
                posterUrl.includes('github.com') ||
                posterUrl.includes('raw.githubusercontent.com')
            );
            
            if (!isValidImage) {
                return `
                    <div class="poster-item fade-in-up" onclick="showPosterModal('${posterUrl}', '${formattedDate}', '${country}', ${index})">
                        <div class="poster-placeholder updating">
                            <div>
                                <i class="fas fa-sync-alt fa-spin" style="font-size: 3rem; margin-bottom: 1rem; color: #667eea;"></i>
                                <p>Updating...</p>
                                <small>Link: ${posterUrl.length > 50 ? posterUrl.substring(0, 50) + '...' : posterUrl}</small>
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
            }
            
            return `
                <div class="poster-item fade-in-up" onclick="showPosterModal('${posterUrl}', '${formattedDate}', '${country}', ${index})">
                    <img src="${posterUrl}" alt="Poster ${country} ${index + 1}" class="poster-image" 
                         onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
                         onload="this.style.opacity='1';">
                    <div class="poster-placeholder updating" style="display: none;">
                        <div>
                            <i class="fas fa-sync-alt fa-spin" style="font-size: 3rem; margin-bottom: 1rem; color: #667eea;"></i>
                            <p>Updating...</p>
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
async function editPoster(country, index) {
    const currentPoster = posterData[country][index];
    const currentUrl = typeof currentPoster === 'string' ? currentPoster : currentPoster.url;
    const newUrl = prompt('Nhập URL ảnh mới:', currentUrl);
    if (newUrl && newUrl.trim() !== '') {
        try {
            if (window.firebase && currentPoster.id) {
                // Update in Firebase
                const { db, doc, updateDoc } = window.firebase;
                await updateDoc(doc(db, 'posters', currentPoster.id), {
                    url: newUrl.trim()
                });
                
                // Update local data
                posterData[country][index].url = newUrl.trim();
                console.log('Poster updated in Firebase');
            } else {
                // Fallback to localStorage
                const currentDate = typeof currentPoster === 'string' ? new Date().toISOString().split('T')[0] : currentPoster.date;
                posterData[country][index] = { url: newUrl.trim(), date: currentDate };
                savePosterDataToLocalStorage();
            }
            
            loadPosterGrid(country);
            showMessage('Cập nhật poster thành công!', 'success');
        } catch (error) {
            console.error('Error updating poster:', error);
            showMessage('Lỗi khi cập nhật poster!', 'error');
        }
    }
}

// Delete poster function
async function deletePoster(country, index) {
    if (confirm('Bạn có chắc chắn muốn xóa poster này?')) {
        try {
            const currentPoster = posterData[country][index];
            
            if (window.firebase && currentPoster.id) {
                // Delete from Firebase
                const { db, doc, deleteDoc } = window.firebase;
                await deleteDoc(doc(db, 'posters', currentPoster.id));
                console.log('Poster deleted from Firebase');
            }
            
            // Remove from local data
            posterData[country].splice(index, 1);
            savePosterDataToLocalStorage();
            
            loadPosterGrid(country);
            showMessage('Xóa poster thành công!', 'success');
        } catch (error) {
            console.error('Error deleting poster:', error);
            showMessage('Lỗi khi xóa poster!', 'error');
        }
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

// Show poster modal with link button
function showPosterModal(imageUrl, date, country, index) {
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
                    <div class="modal-actions">
                        <button class="btn btn-primary" id="copy-link-btn">
                            <i class="fas fa-link"></i> Copy Link Banner
                        </button>
                        <button class="btn btn-secondary" id="open-link-btn">
                            <i class="fas fa-external-link-alt"></i> Mở Link
                        </button>
                    </div>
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
    
    // Store current poster info for buttons
    modal.dataset.imageUrl = imageUrl;
    modal.dataset.country = country;
    modal.dataset.index = index;
    
    // Add button event listeners
    const copyBtn = modal.querySelector('#copy-link-btn');
    const openBtn = modal.querySelector('#open-link-btn');
    
    copyBtn.onclick = function() {
        copyToClipboard(imageUrl);
    };
    
    openBtn.onclick = function() {
        window.open(imageUrl, '_blank');
    };
    
    // Show modal
    modal.style.display = 'flex';
}

// Copy to clipboard function
function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
        // Use modern clipboard API
        navigator.clipboard.writeText(text).then(function() {
            showMessage('Đã copy link vào clipboard!', 'success');
        }).catch(function(err) {
            console.error('Could not copy text: ', err);
            fallbackCopyTextToClipboard(text);
        });
    } else {
        // Fallback for older browsers
        fallbackCopyTextToClipboard(text);
    }
}

// Fallback copy function
function fallbackCopyTextToClipboard(text) {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    
    // Avoid scrolling to bottom
    textArea.style.top = "0";
    textArea.style.left = "0";
    textArea.style.position = "fixed";
    
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
        const successful = document.execCommand('copy');
        if (successful) {
            showMessage('Đã copy link vào clipboard!', 'success');
        } else {
            showMessage('Không thể copy link!', 'error');
        }
    } catch (err) {
        console.error('Fallback: Oops, unable to copy', err);
        showMessage('Không thể copy link!', 'error');
    }
    
    document.body.removeChild(textArea);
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
window.showPosterModal = showPosterModal;
window.closePosterModal = closePosterModal;
window.loadPosterGrid = loadPosterGrid;
window.showMessage = showMessage;
window.copyToClipboard = copyToClipboard;
