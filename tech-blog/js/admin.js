// ===== ADMIN LOGIN FUNCTIONALITY =====
const loginForm = document.getElementById('loginForm');
const adminLogin = document.getElementById('adminLogin');
const adminDashboard = document.getElementById('adminDashboard');
const togglePassword = document.getElementById('togglePassword');
const passwordInput = document.getElementById('password');
const logoutBtn = document.getElementById('logoutBtn');
const adminUsername = document.getElementById('adminUsername');

// Demo credentials
const DEMO_USERNAME = 'admin';
const DEMO_PASSWORD = 'admin123';

// Check if user is already logged in
window.addEventListener('DOMContentLoaded', () => {
    const isLoggedIn = localStorage.getItem('adminLoggedIn');
    const savedUsername = localStorage.getItem('adminUsername');

    if (isLoggedIn === 'true' && savedUsername) {
        showDashboard(savedUsername);
    }
});

// Toggle password visibility
togglePassword.addEventListener('click', () => {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);

    const icon = togglePassword.querySelector('i');
    if (type === 'password') {
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    } else {
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    }
});

// Handle login form submission
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const rememberMe = document.getElementById('rememberMe').checked;

    // Validate credentials
    if (username === DEMO_USERNAME && password === DEMO_PASSWORD) {
        // Success - show dashboard
        if (rememberMe) {
            localStorage.setItem('adminLoggedIn', 'true');
            localStorage.setItem('adminUsername', username);
        } else {
            sessionStorage.setItem('adminLoggedIn', 'true');
            sessionStorage.setItem('adminUsername', username);
        }

        showDashboard(username);
        showNotification('Login successful!', 'success');
    } else {
        // Error - show message
        showNotification('Invalid username or password', 'error');

        // Shake animation
        loginForm.classList.add('shake');
        setTimeout(() => {
            loginForm.classList.remove('shake');
        }, 500);
    }
});

// Show dashboard
function showDashboard(username) {
    adminLogin.style.display = 'none';
    adminDashboard.style.display = 'block';
    adminUsername.textContent = username;
}

// Handle logout
logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('adminLoggedIn');
    localStorage.removeItem('adminUsername');
    sessionStorage.removeItem('adminLoggedIn');
    sessionStorage.removeItem('adminUsername');

    adminDashboard.style.display = 'none';
    adminLogin.style.display = 'flex';

    // Reset form
    loginForm.reset();

    showNotification('Logged out successfully', 'success');
});

// ===== DASHBOARD TABS =====
const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const tabId = button.getAttribute('data-tab');

        // Remove active class from all tabs and contents
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));

        // Add active class to clicked tab and corresponding content
        button.classList.add('active');
        document.getElementById(tabId).classList.add('active');
    });
});

// ===== EDIT MODAL FUNCTIONALITY =====
const editModal = document.getElementById('editModal');
const editForm = document.getElementById('editForm');
const closeModalBtn = document.getElementById('closeModal');
const cancelEditBtn = document.getElementById('cancelEdit');
let currentEditRow = null;

// Open modal function
function openEditModal(row) {
    currentEditRow = row;

    // Get data from the row
    const title = row.cells[0].textContent;
    const technology = row.cells[1].querySelector('.tech-badge').textContent;
    const date = row.cells[2].textContent;
    const status = row.cells[3].querySelector('.status').textContent;

    // Populate form
    document.getElementById('editTitle').value = title;
    document.getElementById('editTechnology').value = technology;
    document.getElementById('editDate').value = date;
    document.getElementById('editStatus').value = status;

    // Show modal
    editModal.classList.add('active');
}

// Close modal function
function closeEditModal() {
    editModal.classList.remove('active');
    editForm.reset();
    currentEditRow = null;
}

// Close modal on button click
closeModalBtn.addEventListener('click', closeEditModal);
cancelEditBtn.addEventListener('click', closeEditModal);

// Close modal on background click
editModal.addEventListener('click', (e) => {
    if (e.target === editModal) {
        closeEditModal();
    }
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && editModal.classList.contains('active')) {
        closeEditModal();
    }
});

// Handle form submission
editForm.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!currentEditRow) return;

    // Get form values
    const title = document.getElementById('editTitle').value;
    const technology = document.getElementById('editTechnology').value;
    const date = document.getElementById('editDate').value;
    const status = document.getElementById('editStatus').value;

    // Update the row
    currentEditRow.cells[0].textContent = title;

    // Update technology badge
    const techBadge = currentEditRow.cells[1].querySelector('.tech-badge');
    techBadge.textContent = technology;
    techBadge.className = 'tech-badge';

    // Add appropriate class based on technology
    const techClass = technology.toLowerCase().replace(/\./g, '');
    if (techClass.includes('javascript') || techClass.includes('js')) {
        techBadge.classList.add('js');
    } else if (techClass.includes('react')) {
        techBadge.classList.add('react');
    } else if (techClass.includes('node')) {
        techBadge.classList.add('node');
    } else if (techClass.includes('mongo')) {
        techBadge.classList.add('mongo');
    }

    currentEditRow.cells[2].textContent = date;

    // Update status
    const statusBadge = currentEditRow.cells[3].querySelector('.status');
    statusBadge.textContent = status;
    statusBadge.className = 'status';
    statusBadge.classList.add(status.toLowerCase());

    // Close modal and show success message
    closeEditModal();
    showNotification('Blog post updated successfully!', 'success');
});

// ===== ACTION BUTTONS =====
const editButtons = document.querySelectorAll('.action-btn.edit');
const deleteButtons = document.querySelectorAll('.action-btn.delete');

editButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const row = e.target.closest('tr');
        openEditModal(row);
    });
});

deleteButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        if (confirm('Are you sure you want to delete this item?')) {
            const row = e.target.closest('tr');
            row.remove();
            showNotification('Post deleted successfully', 'success');
        }
    });
});

// ===== ADD POST MODAL FUNCTIONALITY =====
const addModal = document.getElementById('addModal');
const addForm = document.getElementById('addForm');
const closeAddModalBtn = document.getElementById('closeAddModal');
const cancelAddBtn = document.getElementById('cancelAdd');

// Open add modal function
function openAddModal() {
    // Set today's date as default
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('addDate').value = today;

    // Show modal
    addModal.classList.add('active');
}

// Close add modal function
function closeAddModal() {
    addModal.classList.remove('active');
    addForm.reset();
}

// Close modal on button click
closeAddModalBtn.addEventListener('click', closeAddModal);
cancelAddBtn.addEventListener('click', closeAddModal);

// Close modal on background click
addModal.addEventListener('click', (e) => {
    if (e.target === addModal) {
        closeAddModal();
    }
});

// Close modal on Escape key (already handled globally, but this ensures it works for add modal too)
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && addModal.classList.contains('active')) {
        closeAddModal();
    }
});

// Handle add form submission
addForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Get form values
    const title = document.getElementById('addTitle').value;
    const technology = document.getElementById('addTechnology').value;
    const dateInput = document.getElementById('addDate').value;
    const status = document.getElementById('addStatus').value;

    // Format date to "MMM DD, YYYY" format
    const date = new Date(dateInput);
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const formattedDate = `${months[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;

    // Get the table body
    const tableBody = document.querySelector('.content-table tbody');

    // Create new row
    const newRow = document.createElement('tr');

    // Determine technology class
    const techClass = technology.toLowerCase().replace(/\./g, '');
    let techBadgeClass = 'tech-badge';
    if (techClass.includes('javascript') || techClass.includes('js')) {
        techBadgeClass += ' js';
    } else if (techClass.includes('react')) {
        techBadgeClass += ' react';
    } else if (techClass.includes('node')) {
        techBadgeClass += ' node';
    } else if (techClass.includes('mongo')) {
        techBadgeClass += ' mongo';
    } else if (techClass.includes('html')) {
        techBadgeClass += ' html';
    } else if (techClass.includes('css')) {
        techBadgeClass += ' css';
    } else if (techClass.includes('python')) {
        techBadgeClass += ' python';
    } else if (techClass.includes('java')) {
        techBadgeClass += ' java';
    }

    // Populate row
    newRow.innerHTML = `
        <td>${title}</td>
        <td><span class="${techBadgeClass}">${technology}</span></td>
        <td>${formattedDate}</td>
        <td><span class="status ${status.toLowerCase()}">${status}</span></td>
        <td class="actions">
            <button class="action-btn edit"><i class="fas fa-edit"></i></button>
            <button class="action-btn delete"><i class="fas fa-trash"></i></button>
        </td>
    `;

    // Add click handlers to new buttons
    const editBtn = newRow.querySelector('.action-btn.edit');
    const deleteBtn = newRow.querySelector('.action-btn.delete');

    editBtn.addEventListener('click', () => {
        openEditModal(newRow);
    });

    deleteBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to delete this item?')) {
            newRow.remove();
            showNotification('Post deleted successfully', 'success');
        }
    });

    // Add row click handler
    newRow.addEventListener('click', (e) => {
        if (!e.target.closest('.action-btn')) {
            newRow.style.background = 'rgba(212, 137, 123, 0.1)';
            setTimeout(() => {
                newRow.style.background = '';
            }, 200);
        }
    });

    // Insert new row at the top of the table
    tableBody.insertBefore(newRow, tableBody.firstChild);

    // Close modal and show success message
    closeAddModal();
    showNotification('Blog post added successfully!', 'success');

    // Animate the new row
    newRow.style.animation = 'slideInLeft 0.3s ease';
});

// ===== ADD POST BUTTON (SPECIFIC) =====
const addPostBtn = document.getElementById('addPostBtn');

if (addPostBtn) {
    addPostBtn.addEventListener('click', () => {
        openAddModal();
    });
}

// ===== OTHER ADD BUTTONS =====
const addButtons = document.querySelectorAll('.add-btn:not(#addPostBtn)');

addButtons.forEach(button => {
    button.addEventListener('click', () => {
        showNotification('This feature is coming soon', 'info');
    });
});

// ===== NOTIFICATION SYSTEM =====
function showNotification(message, type = 'info') {
    // Remove existing notification if any
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;

    // Icon based on type
    let icon;
    switch(type) {
        case 'success':
            icon = 'fa-check-circle';
            break;
        case 'error':
            icon = 'fa-exclamation-circle';
            break;
        case 'info':
            icon = 'fa-info-circle';
            break;
        default:
            icon = 'fa-bell';
    }

    notification.innerHTML = `
        <i class="fas ${icon}"></i>
        <span>${message}</span>
    `;

    // Add to body
    document.body.appendChild(notification);

    // Trigger animation
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Add notification styles dynamically
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    .notification {
        position: fixed;
        top: 90px;
        right: -400px;
        background: rgba(255, 255, 255, 0.98);
        backdrop-filter: blur(10px);
        padding: 1rem 1.5rem;
        border-radius: 12px;
        display: flex;
        align-items: center;
        gap: 1rem;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        transition: right 0.3s ease;
        border-left: 4px solid;
        min-width: 300px;
    }

    .notification.show {
        right: 2rem;
    }

    .notification.success {
        border-color: #10b981;
    }

    .notification.success i {
        color: #10b981;
    }

    .notification.error {
        border-color: #ef4444;
    }

    .notification.error i {
        color: #ef4444;
    }

    .notification.info {
        border-color: #3b82f6;
    }

    .notification.info i {
        color: #3b82f6;
    }

    .notification i {
        font-size: 1.5rem;
    }

    .notification span {
        color: #2C1F1C;
        font-weight: 500;
    }

    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-10px); }
        20%, 40%, 60%, 80% { transform: translateX(10px); }
    }

    .shake {
        animation: shake 0.5s;
    }

    @media (max-width: 768px) {
        .notification {
            right: -100%;
            left: 1rem;
            right: 1rem;
            min-width: auto;
        }

        .notification.show {
            right: 1rem;
        }
    }
`;
document.head.appendChild(notificationStyles);

// ===== STATS ANIMATION =====
function animateStats() {
    const statBoxes = document.querySelectorAll('.stat-box');

    statBoxes.forEach((box, index) => {
        box.style.animationDelay = `${index * 0.1}s`;
    });
}

// Run animation when dashboard is shown
const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
        if (mutation.target === adminDashboard &&
            adminDashboard.style.display === 'block') {
            animateStats();
        }
    });
});

observer.observe(adminDashboard, {
    attributes: true,
    attributeFilter: ['style']
});

// ===== KEYBOARD SHORTCUTS =====
// Note: Escape key for modal closing is handled in the edit modal section above
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K for search (future feature)
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        showNotification('Search feature coming soon', 'info');
    }
});

// ===== TABLE INTERACTIONS =====
const tableRows = document.querySelectorAll('.content-table tbody tr');

tableRows.forEach(row => {
    row.addEventListener('click', (e) => {
        // Don't trigger if clicking on action buttons
        if (!e.target.closest('.action-btn')) {
            row.style.background = 'rgba(212, 137, 123, 0.1)';
            setTimeout(() => {
                row.style.background = '';
            }, 200);
        }
    });
});

// ===== SETTINGS FORM HANDLER =====
const settingsForm = document.querySelector('#settings form');

if (settingsForm) {
    settingsForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showNotification('Settings saved successfully!', 'success');
    });

    // Reset button handler
    const resetBtn = settingsForm.querySelector('.cancel-btn');
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            if (confirm('Are you sure you want to reset all settings to default values?')) {
                settingsForm.reset();
                showNotification('Settings reset to default', 'info');
            }
        });
    }
}

// ===== WELCOME MESSAGE =====
console.log('%c🔐 Admin Panel Loaded', 'color: #6366f1; font-size: 20px; font-weight: bold;');
console.log('%cDemo Credentials: admin / admin123', 'color: #8b5cf6; font-size: 14px;');
