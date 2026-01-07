// auth.js - WUNDERKIND Authentication System (ORIGINAL WORKING VERSION WITH 4 FIXES)
console.log("🔐 WUNDERKIND Auth System Loading...");

// API Configuration
const API_URL = 'http://localhost:5001/api';

// Helper function for fetch with timeout
async function fetchWithTimeout(url, options, timeout = 15000) {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), timeout);
    
    try {
        const response = await fetch(url, {
            ...options,
            signal: controller.signal
        });
        clearTimeout(id);
        return response;
    } catch (error) {
        clearTimeout(id);
        throw error;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    console.log("✅ Auth System Ready!");
    setupRegistration();
    setupLogin();
    checkAuthStatus();
    setupPasswordToggle();
});

// ========== REGISTRATION SYSTEM ==========
function setupRegistration() {
    const registerForm = document.getElementById('registerForm');
    if (!registerForm) {
        console.log("❌ Registration form not found!");
        return;
    }

    const passwordField = document.getElementById('registerPassword');
    const confirmPasswordField = document.getElementById('registerConfirmPassword');
    const passwordMatchError = document.getElementById('passwordMatchError');
    const registerButton = document.getElementById('registerButton');
    const registerSpinner = document.getElementById('registerSpinner');

    // Real-time password validation
    confirmPasswordField?.addEventListener('input', validatePasswords);
    passwordField?.addEventListener('input', validatePasswords);

    function validatePasswords() {
        if (!passwordField || !confirmPasswordField || !passwordMatchError) return true;

        const password = passwordField.value;
        const confirmPassword = confirmPasswordField.value;

        if (confirmPassword === '') {
            passwordMatchError.textContent = '';
            passwordMatchError.style.display = 'none';
            return true;
        }

        if (password !== confirmPassword) {
            passwordMatchError.textContent = 'Passwords do not match!';
            passwordMatchError.style.display = 'block';
            return false;
        } else {
            passwordMatchError.textContent = '✓ Passwords match!';
            passwordMatchError.style.color = '#28a745';
            passwordMatchError.style.display = 'block';
            return true;
        }
    }

    registerForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        console.log('📝 Registration form submitted');

        // Simple direct password check
        const password = passwordField.value;
        const confirmPassword = confirmPasswordField.value;
        
        if (password !== confirmPassword) {
            showGlobalNotification('Passwords do not match!', 'error');
            return;
        }

        const userData = {
            name: document.getElementById('registerName')?.value.trim() || '',
            email: document.getElementById('registerEmail')?.value.trim() || '',
            password: document.getElementById('registerPassword')?.value || ''
        };

        if (!userData.name || !userData.email || !userData.password) {
            showGlobalNotification('Please fill in all required fields.', 'error');
            return;
        }

        if (userData.password.length < 6) {
            showGlobalNotification('Password must be at least 6 characters.', 'error');
            return;
        }

        registerButton.disabled = true;
        if (registerSpinner) registerSpinner.style.display = 'inline-block';

        try {
            console.log('📤 Sending registration request...');
            
            const response = await fetchWithTimeout(`${API_URL}/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(userData)
            }, 10000);

            const data = await response.json();
            console.log('📥 Registration response:', data);

            if (data.success) {
                showGlobalNotification(`✅ ${data.message || 'Account created successfully!'}`, 'success');

                // AUTO-LOGIN AFTER REGISTRATION
                console.log('Attempting auto-login...');
                try {
                    const loginResponse = await fetchWithTimeout(`${API_URL}/login`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ 
                            email: userData.email, 
                            password: userData.password 
                        })
                    }, 10000);

                    const loginData = await loginResponse.json();
                    
                    if (loginData.success) {
                        localStorage.setItem('wunderkindUser', JSON.stringify(loginData.user));
                        updateUIAfterLogin(loginData.user);
                        showGlobalNotification('✅ Auto-login successful!', 'success');
                        
                        // Reset form
                        registerForm.reset();
                    }
                } catch (loginError) {
                    console.log('Auto-login failed:', loginError);
                    showGlobalNotification('✅ Account created. Please log in.', 'info');
                }
            } else {
                showGlobalNotification(`❌ ${data.message || 'Registration failed'}`, 'error');
            }
        } catch (error) {
            console.error('Registration error:', error);
            if (error.name === 'AbortError') {
                showGlobalNotification('⚠️ Request timeout. Please try again.', 'error');
            } else {
                showGlobalNotification('⚠️ Server error. Please try again.', 'error');
            }
        } finally {
            registerButton.disabled = false;
            if (registerSpinner) registerSpinner.style.display = 'none';
        }
    });
}

// ========== LOGIN SYSTEM ==========
function setupLogin() {
    const loginForm = document.getElementById('loginForm');
    if (!loginForm) return;

    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        console.log('🔑 Login form submitted');

        const email = document.getElementById('login-email').value.trim();
        const password = document.getElementById('login-password').value;

        if (!email || !password) {
            showGlobalNotification('Please fill in email and password', 'error');
            return;
        }

        try {
            console.log('📤 Sending login request...');
            
            const response = await fetchWithTimeout(`${API_URL}/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            }, 10000);

            const data = await response.json();
            console.log('📥 Login response:', data);

            if (data.success) {
                localStorage.setItem('wunderkindUser', JSON.stringify(data.user));
                updateUIAfterLogin(data.user);
                showGlobalNotification(`✅ ${data.message || 'Login successful!'}`, 'success');
                
                // Close login modal
                const modal = document.getElementById('login');
                if (modal) modal.style.display = 'none';
                document.body.style.overflow = 'auto';
                
            } else {
                showGlobalNotification(`❌ ${data.message || 'Invalid email or password'}`, 'error');
            }
        } catch (error) {
            console.error('Login error:', error);
            if (error.name === 'AbortError') {
                showGlobalNotification('⚠️ Request timeout. Please try again.', 'error');
            } else {
                showGlobalNotification('⚠️ Server error. Please try again.', 'error');
            }
        }
    });
}

// ========== COURSE APPLICATION SYSTEM ==========
// ⚠️ THIS IS THE ORIGINAL WORKING VERSION - DON'T CHANGE IT
document.addEventListener('DOMContentLoaded', function() {
    const consultationForm = document.getElementById('consultationForm');
    if (!consultationForm) return;

    // SINGLE EVENT LISTENER - This was working perfectly
    consultationForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        console.log('📝 Course application form submitted');

        // Get form data
        const formData = {
            name: document.getElementById('applyName').value.trim(),
            email: document.getElementById('applyEmail').value.trim(),
            phone: document.getElementById('applyPhone').value.trim(),
            course: document.getElementById('applyCourse').value,
            message: document.getElementById('applyMessage').value.trim()
        };

        // Validation
        if (!formData.name || !formData.phone || !formData.email || !formData.course) {
            showGlobalNotification('❌ Please fill all required fields', 'error');
            return;
        }

        // Show loading state
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<div class="spinner"></div> Submitting...';

        try {
            const response = await fetch(`${API_URL}/apply-course`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            const data = await response.json();
            console.log('📥 Application response:', data);

            if (data.success) {
                // ✅ FIX 3: Green success message with proper text
                showGlobalNotification('✅ Your application has been received successfully! Our advisor will contact you within 24 hours to schedule your placement test.', 'success');
                
                // Reset form but keep course selection
                const selectedCourse = document.getElementById('applyCourse').value;
                consultationForm.reset();
                document.getElementById('applyCourse').value = selectedCourse;
                
                // Auto-fill from user data if logged in
                const user = JSON.parse(localStorage.getItem('wunderkindUser'));
                if (user) {
                    document.getElementById('applyName').value = user.name || '';
                    document.getElementById('applyEmail').value = user.email || '';
                }
            } else {
                showGlobalNotification(`❌ ${data.message || 'Application failed'}`, 'error');
            }
        } catch (error) {
            console.error('Course application error:', error);
            showGlobalNotification('⚠️ Network error. Please try again.', 'error');
        } finally {
            // Restore button state
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }
    });
});

// ========== AUTH STATUS CHECK ==========
function checkAuthStatus() {
    const user = JSON.parse(localStorage.getItem('wunderkindUser'));
    if (user) {
        updateUIAfterLogin(user);
    } else {
        updateUIAfterLogout();
    }
}

// ========== UI UPDATES ==========
function updateUIAfterLogin(user) {
    console.log("Updating UI for logged in user:", user.name);
    
    // Hide login button
    const loginBtn = document.getElementById('openLoginModal');
    if (loginBtn) loginBtn.style.display = 'none';

    // ✅ FIX 4: Hide account creation section
    const accountSection = document.getElementById('account');
    if (accountSection) {
        accountSection.style.display = 'none';
    }

    // Update profile placeholder
    const placeholder = document.querySelector('.profile-placeholder');
    if (placeholder && !document.querySelector('.profile-container')) {
        placeholder.innerHTML = `
            <div class="profile-container">
                <button class="profile-btn">
                    <i class="fas fa-user-circle"></i>
                    <span>${user.name} (${user.level || 'A1'})</span>
                    <i class="fas fa-chevron-down"></i>
                </button>
                <div class="profile-dropdown" style="display: none;">
                    <div class="profile-info">
                        <p><strong>Email:</strong> ${user.email}</p>
                        <p><strong>Level:</strong> ${user.level || 'A1'}</p>
                        <p><strong>Role:</strong> ${user.role || 'student'}</p>
                    </div>
                    <hr>
                    <button id="logoutBtn" class="logout-btn">Log Out</button>
                </div>
            </div>
        `;
        
        // ✅ FIX 1: Setup profile dropdown (working version)
        setupProfileDropdown();
        
        // Auto-fill course application form
        setTimeout(() => {
            const applyName = document.getElementById('applyName');
            const applyEmail = document.getElementById('applyEmail');
            
            if (applyName && !applyName.value) applyName.value = user.name || '';
            if (applyEmail && !applyEmail.value) applyEmail.value = user.email || '';
        }, 500);
    }
}

function updateUIAfterLogout() {
    console.log("Updating UI for logged out user");
    
    // Show login button
    const loginBtn = document.getElementById('openLoginModal');
    if (loginBtn) loginBtn.style.display = 'block';

    // ✅ FIX 4: Show account creation section
    const accountSection = document.getElementById('account');
    if (accountSection) {
        accountSection.style.display = 'block';
    }

    // Remove profile
    const profileContainer = document.querySelector('.profile-container');
    if (profileContainer) {
        profileContainer.parentElement.innerHTML = '';
    }
}

// ========== PROFILE DROPDOWN ==========
// ✅ FIX 1: SIMPLE WORKING VERSION
function setupProfileDropdown() {
    const profileBtn = document.querySelector('.profile-btn');
    const dropdown = document.querySelector('.profile-dropdown');

    if (!profileBtn || !dropdown) return;

    // Toggle dropdown
    profileBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', function(e) {
        if (!dropdown.contains(e.target) && !profileBtn.contains(e.target)) {
            dropdown.style.display = 'none';
        }
    });

    // Logout button
    const logoutBtn = dropdown.querySelector('#logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            localStorage.removeItem('wunderkindUser');
            updateUIAfterLogout();
            showGlobalNotification('✅ Logged out successfully!', 'info');
            dropdown.style.display = 'none';
        });
    }
}

// ========== PASSWORD TOGGLE ==========
function setupPasswordToggle() {
    document.querySelectorAll('input[type="password"]').forEach(field => {
        const toggle = document.createElement('i');
        toggle.className = 'fas fa-eye password-toggle';
        toggle.style.cssText = `
            position: absolute;
            right: 15px;
            top: 50%;
            transform: translateY(-50%);
            cursor: pointer;
            color: #666;
            font-size: 1.2rem;
        `;

        field.parentNode.style.position = 'relative';
        field.parentNode.appendChild(toggle);

        toggle.addEventListener('click', () => {
            if (field.type === 'password') {
                field.type = 'text';
                toggle.classList.replace('fa-eye', 'fa-eye-slash');
            } else {
                field.type = 'password';
                toggle.classList.replace('fa-eye-slash', 'fa-eye');
            }
        });
    });
}

// ========== GLOBAL NOTIFICATION ==========
function showGlobalNotification(message, type = 'info') {
    // Remove any existing notifications
    document.querySelectorAll('.global-notification').forEach(n => n.remove());
    
    const notification = document.createElement('div');
    notification.className = `global-notification ${type}`;
    
    // Add icon
    const icon = type === 'error' ? '❌' : 
                 type === 'success' ? '✅' : 'ℹ️';
    
    notification.textContent = `${icon} ${message}`;

    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 30px;
        border-radius: 8px;
        color: white;
        font-weight: 600;
        z-index: 9999;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        animation: slideIn 0.4s ease;
        min-width: 300px;
        text-align: center;
        font-family: 'Open Sans', sans-serif;
    `;

    if (type === 'success') {
        notification.style.background = 'linear-gradient(135deg, #28a745, #20c997)';
        notification.style.borderLeft = '4px solid #1e7e34';
    } else if (type === 'error') {
        notification.style.background = 'linear-gradient(135deg, #dc3545, #c82333)';
        notification.style.borderLeft = '4px solid #a71d2a';
    } else {
        notification.style.background = 'linear-gradient(135deg, #007bff, #17a2b8)';
        notification.style.borderLeft = '4px solid #0056b3';
    }

    document.body.appendChild(notification);

    // Remove after 4 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.4s ease';
        setTimeout(() => notification.remove(), 400);
    }, 4000);

    // Add animations
    if (!document.getElementById('notification-anim')) {
        const style = document.createElement('style');
        style.id = 'notification-anim';
        style.textContent = `
            @keyframes slideIn { 
                from { transform: translateX(100%); opacity: 0; } 
                to { transform: translateX(0); opacity: 1; } 
            }
            @keyframes slideOut { 
                from { transform: translateX(0); opacity: 1; } 
                to { transform: translateX(100%); opacity: 0; } 
            }
            .spinner {
                display: inline-block;
                width: 20px;
                height: 20px;
                border: 2px solid rgba(255,255,255,0.3);
                border-radius: 50%;
                border-top-color: white;
                animation: spin 1s linear infinite;
                margin-right: 10px;
                vertical-align: middle;
            }
            @keyframes spin {
                to { transform: rotate(360deg); }
            }
        `;
        document.head.appendChild(style);
    }
}

// Error handler
window.addEventListener('unhandledrejection', function(event) {
    console.error('Unhandled promise rejection:', event.reason);
    showGlobalNotification('⚠️ An unexpected error occurred.', 'error');
});

// Initial check
window.addEventListener('load', checkAuthStatus);
