// Stock Checker SPA Application
class StockCheckerSPA {
    constructor() {
        this.currentUser = null;
        this.isAuthenticated = false;
        this.isAdmin = false;
        this.stockData = [];
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.handleRouting();
        this.checkAuthStatus();
        this.loadStockData();
        this.createDefaultAdmins(); // Create default admin accounts
        
        // Show default admin info on first visit
        this.showDefaultAdminInfo();
    }

    setupEventListeners() {
        // Navigation
        document.addEventListener('click', (e) => {
            if (e.target.matches('.nav-link') || e.target.closest('.nav-link')) {
                e.preventDefault();
                const link = e.target.matches('.nav-link') ? e.target : e.target.closest('.nav-link');
                const page = link.dataset.page || link.getAttribute('href').substring(1);
                this.navigateTo(page);
            }
        });

        // Admin login form
        const adminForm = document.getElementById('adminForm');
        if (adminForm) {
            adminForm.addEventListener('submit', (e) => this.handleAdminLogin(e));
        }

        // Admin registration form
        const registerForm = document.getElementById('registerForm');
        if (registerForm) {
            registerForm.addEventListener('submit', (e) => this.handleAdminRegistration(e));
        }

        // Reset admin accounts button
        const resetAdminBtn = document.getElementById('reset-admin-btn');
        if (resetAdminBtn) {
            resetAdminBtn.addEventListener('click', () => this.resetAdminAccounts());
        }

        // Logout
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => this.handleLogout());
        }

        // Stock management
        this.setupStockEventListeners();

        // Modal events
        this.setupModalEventListeners();

        // Handle browser back/forward
        window.addEventListener('popstate', () => this.handleRouting());
    }

    setupStockEventListeners() {
        // Add stock button
        const addStockBtn = document.getElementById('add-stock-btn');
        if (addStockBtn) {
            addStockBtn.addEventListener('click', () => this.showAddStockModal());
        }

        const addStockDashboard = document.getElementById('add-stock-dashboard');
        if (addStockDashboard) {
            addStockDashboard.addEventListener('click', () => this.showAddStockModal());
        }

        // Export buttons
        const exportStockBtn = document.getElementById('export-stock-btn');
        if (exportStockBtn) {
            exportStockBtn.addEventListener('click', () => this.exportStockData());
        }

        const exportData = document.getElementById('export-data');
        if (exportData) {
            exportData.addEventListener('click', () => this.exportStockData());
        }
    }

    setupModalEventListeners() {
        // Add stock modal
        const addStockModal = document.getElementById('add-stock-modal');
        const closeModal = document.getElementById('close-modal');
        const cancelAdd = document.getElementById('cancel-add');
        const addStockForm = document.getElementById('add-stock-form');

        if (closeModal) {
            closeModal.addEventListener('click', () => this.hideModal('add-stock-modal'));
        }

        if (cancelAdd) {
            cancelAdd.addEventListener('click', () => this.hideModal('add-stock-modal'));
        }

        if (addStockForm) {
            addStockForm.addEventListener('submit', (e) => this.handleAddStock(e));
        }

        // Edit stock modal
        const editStockModal = document.getElementById('edit-stock-modal');
        const closeEditModal = document.getElementById('close-edit-modal');
        const cancelEdit = document.getElementById('cancel-edit');
        const editStockForm = document.getElementById('edit-stock-form');

        if (closeEditModal) {
            closeEditModal.addEventListener('click', () => this.hideModal('edit-stock-modal'));
        }

        if (cancelEdit) {
            cancelEdit.addEventListener('click', () => this.hideModal('edit-stock-modal'));
        }

        if (editStockForm) {
            editStockForm.addEventListener('submit', (e) => this.handleEditStock(e));
        }

        // Close modal on outside click
        window.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                e.target.style.display = 'none';
            }
        });
    }

    async handleAdminLogin(e) {
        e.preventDefault();
        
        const username = document.getElementById('admin-username').value.trim();
        const password = document.getElementById('admin-password').value;
        const remember = document.getElementById('remember-admin').checked;
        
        // Validate form
        if (!username || !password) {
            this.showNotification('Please enter both username and password.', 'error');
            return;
        }
        
        const loginBtn = document.querySelector('#adminForm .login-btn');
        loginBtn.classList.add('loading');
        loginBtn.disabled = true;
        
        try {
            // Simulate API call
            await this.simulateApiCall(1500);
            
            // Check default admin credentials (demo: admin/admin)
            if (username === 'admin' && password === 'admin') {
                this.currentUser = {
                    name: 'Admin',
                    username: username,
                    role: 'admin'
                };
                
                this.isAuthenticated = true;
                this.isAdmin = true;
                this.saveUserToStorage(remember);
                
                this.showNotification('Admin login successful!', 'success');
                this.navigateTo('dashboard');
                return;
            }
            
            // Check registered admin accounts
            const registeredAdmins = this.getRegisteredAdmins();
            const admin = registeredAdmins.find(admin => 
                admin.username === username && admin.password === password
            );
            
            if (admin) {
                this.currentUser = {
                    name: admin.name,
                    username: admin.username,
                    role: 'admin'
                };
                
                this.isAuthenticated = true;
                this.isAdmin = true;
                this.saveUserToStorage(remember);
                
                this.showNotification('Admin login successful!', 'success');
                this.navigateTo('dashboard');
            } else {
                throw new Error('Invalid credentials');
            }
            
        } catch (error) {
            this.showNotification('Invalid username or password. Try admin/admin or register a new account.', 'error');
        } finally {
            loginBtn.classList.remove('loading');
            loginBtn.disabled = false;
        }
    }

    async handleAdminRegistration(e) {
        e.preventDefault();
        
        const name = document.getElementById('register-name').value.trim();
        const username = document.getElementById('register-username').value.trim();
        const email = document.getElementById('register-email').value.trim();
        const password = document.getElementById('register-password').value;
        const confirmPassword = document.getElementById('register-confirm-password').value;
        const agreeTerms = document.getElementById('agree-terms').checked;
        
        // Validate form
        if (!this.validateRegistrationForm(name, username, email, password, confirmPassword, agreeTerms)) {
            return;
        }
        
        const registerBtn = document.querySelector('#registerForm .login-btn');
        registerBtn.classList.add('loading');
        registerBtn.disabled = true;
        
        try {
            // Simulate API call
            await this.simulateApiCall(2000);
            
            // Check if username already exists
            const existingAdmins = this.getRegisteredAdmins();
            if (existingAdmins.find(admin => admin.username === username)) {
                throw new Error('Username already exists');
            }
            
            if (existingAdmins.find(admin => admin.email === email)) {
                throw new Error('Email already registered');
            }
            
            // Create new admin account
            const newAdmin = {
                id: Date.now(),
                name: name,
                username: username,
                email: email,
                password: password, // In a real app, this should be hashed
                role: 'admin',
                createdAt: new Date().toISOString()
            };
            
            // Save admin to storage
            existingAdmins.push(newAdmin);
            localStorage.setItem('registeredAdmins', JSON.stringify(existingAdmins));
            
            this.showNotification('Admin registration successful! You can now login.', 'success');
            this.navigateTo('admin');
            
            // Reset form
            e.target.reset();
            
        } catch (error) {
            this.showNotification(error.message || 'Registration failed. Please try again.', 'error');
        } finally {
            registerBtn.classList.remove('loading');
            registerBtn.disabled = false;
        }
    }

    validateRegistrationForm(name, username, email, password, confirmPassword, agreeTerms) {
        // Validate name
        if (!name || name.length < 2) {
            this.showNotification('Name must be at least 2 characters long.', 'error');
            return false;
        }
        
        // Validate username
        if (!username || username.length < 3) {
            this.showNotification('Username must be at least 3 characters long.', 'error');
            return false;
        }
        
        if (!/^[a-zA-Z0-9_]+$/.test(username)) {
            this.showNotification('Username can only contain letters, numbers, and underscores.', 'error');
            return false;
        }
        
        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email || !emailRegex.test(email)) {
            this.showNotification('Please enter a valid email address.', 'error');
            return false;
        }
        
        // Validate password
        if (!password || password.length < 6) {
            this.showNotification('Password must be at least 6 characters long.', 'error');
            return false;
        }
        
        // Validate confirm password
        if (password !== confirmPassword) {
            this.showNotification('Passwords do not match.', 'error');
            return false;
        }
        
        // Validate terms agreement
        if (!agreeTerms) {
            this.showNotification('Please agree to the terms and conditions.', 'error');
            return false;
        }
        
        return true;
    }

    getRegisteredAdmins() {
        const savedAdmins = localStorage.getItem('registeredAdmins');
        return savedAdmins ? JSON.parse(savedAdmins) : [];
    }

    // Add a method to create default admin accounts for deployment
    createDefaultAdmins() {
        const existingAdmins = this.getRegisteredAdmins();
        
        // Check if default admin already exists
        const hasDefaultAdmin = existingAdmins.find(admin => admin.username === 'admin');
        
        if (!hasDefaultAdmin) {
            const defaultAdmin = {
                id: Date.now(),
                name: 'Default Admin',
                username: 'admin',
                email: 'admin@stockchecker.com',
                password: 'admin',
                role: 'admin',
                createdAt: new Date().toISOString(),
                isDefault: true
            };
            
            existingAdmins.push(defaultAdmin);
            localStorage.setItem('registeredAdmins', JSON.stringify(existingAdmins));
        }
        
        return existingAdmins;
    }

    // Add a method to reset admin accounts (useful for deployment)
    resetAdminAccounts() {
        localStorage.removeItem('registeredAdmins');
        this.createDefaultAdmins();
        this.showNotification('Admin accounts reset to default. Use admin/admin to login.', 'success');
    }

    handleLogout() {
        this.currentUser = null;
        this.isAuthenticated = false;
        this.isAdmin = false;
        this.clearUserFromStorage();
        this.showNotification('Logged out successfully.', 'success');
        this.navigateTo('home');
    }

    saveUserToStorage(remember) {
        const userData = {
            user: this.currentUser,
            timestamp: Date.now()
        };
        
        if (remember) {
            localStorage.setItem('userData', JSON.stringify(userData));
        } else {
            sessionStorage.setItem('userData', JSON.stringify(userData));
        }
    }

    clearUserFromStorage() {
        localStorage.removeItem('userData');
        sessionStorage.removeItem('userData');
    }

    checkAuthStatus() {
        const userData = localStorage.getItem('userData') || sessionStorage.getItem('userData');
        
        if (userData) {
            try {
                const data = JSON.parse(userData);
                const now = Date.now();
                const oneDay = 24 * 60 * 60 * 1000;
                
                if (now - data.timestamp < oneDay) {
                    this.currentUser = data.user;
                    this.isAuthenticated = true;
                    this.isAdmin = data.user.role === 'admin';
                    this.updateNavigation();
                } else {
                    this.clearUserFromStorage();
                }
            } catch (error) {
                this.clearUserFromStorage();
            }
        }
    }

    updateNavigation() {
        const dashboardLink = document.getElementById('dashboard-link');
        const logoutBtn = document.getElementById('logout-btn');
        const adminLink = document.querySelector('[data-page="admin"]');
        const registerLink = document.querySelector('[data-page="register"]');
        
        if (this.isAuthenticated && this.isAdmin) {
            if (dashboardLink) dashboardLink.style.display = 'inline-block';
            if (logoutBtn) logoutBtn.style.display = 'inline-block';
            if (adminLink) adminLink.style.display = 'none';
            if (registerLink) registerLink.style.display = 'none';
        } else {
            if (dashboardLink) dashboardLink.style.display = 'none';
            if (logoutBtn) logoutBtn.style.display = 'none';
            if (adminLink) adminLink.style.display = 'inline-block';
            if (registerLink) registerLink.style.display = 'inline-block';
        }
    }

    navigateTo(page) {
        const url = `#${page}`;
        if (window.location.hash !== url) {
            window.history.pushState({ page }, '', url);
        }
        
        this.showPage(page);
        this.updateActiveNavLink(page);
    }

    showPage(page) {
        const pages = document.querySelectorAll('.page');
        pages.forEach(p => p.classList.remove('active'));
        
        const targetPage = document.getElementById(`${page}-page`);
        if (targetPage) {
            targetPage.classList.add('active');
            
            if (page === 'stock') {
                this.renderStockTable();
            } else if (page === 'dashboard' && this.isAdmin) {
                this.updateDashboard();
            }
        } else {
            document.getElementById('home-page').classList.add('active');
        }
    }

    updateActiveNavLink(page) {
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => link.classList.remove('active'));
        
        const activeLink = document.querySelector(`[data-page="${page}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
    }

    updateDashboard() {
        if (this.isAdmin) {
            const adminName = document.getElementById('admin-name');
            if (adminName) adminName.textContent = this.currentUser.name;
            
            this.updateDashboardStats();
        }
    }

    updateDashboardStats() {
        const totalItems = document.getElementById('total-items');
        const lowStock = document.getElementById('low-stock');
        const outOfStock = document.getElementById('out-of-stock');
        
        if (totalItems) totalItems.textContent = this.stockData.length;
        
        const lowStockCount = this.stockData.filter(item => item.remaining > 0 && item.remaining <= 5).length;
        const outOfStockCount = this.stockData.filter(item => item.remaining === 0).length;
        
        if (lowStock) lowStock.textContent = lowStockCount;
        if (outOfStock) outOfStock.textContent = outOfStockCount;
    }

    handleRouting() {
        const hash = window.location.hash.substring(1) || 'home';
        this.showPage(hash);
        this.updateActiveNavLink(hash);
    }

    loadStockData() {
        const savedData = localStorage.getItem('stockData');
        if (savedData) {
            try {
                this.stockData = JSON.parse(savedData);
            } catch (error) {
                this.stockData = this.getDefaultStockData();
            }
        } else {
            this.stockData = this.getDefaultStockData();
        }
    }

    getDefaultStockData() {
        return [
            { id: 1, name: 'Laptop', total: 50, sold: 30, remaining: 20 },
            { id: 2, name: 'Mouse', total: 100, sold: 85, remaining: 15 },
            { id: 3, name: 'Keyboard', total: 75, sold: 75, remaining: 0 },
            { id: 4, name: 'Monitor', total: 25, sold: 20, remaining: 5 },
            { id: 5, name: 'Headphones', total: 60, sold: 45, remaining: 15 }
        ];
    }

    saveStockData() {
        localStorage.setItem('stockData', JSON.stringify(this.stockData));
    }

    renderStockTable() {
        const tbody = document.getElementById('stock-tbody');
        const stockActions = document.getElementById('stock-actions');
        const adminOnlyElements = document.querySelectorAll('.admin-only');
        
        if (!tbody) return;
        
        // Show/hide admin actions
        if (this.isAdmin) {
            if (stockActions) stockActions.style.display = 'flex';
            adminOnlyElements.forEach(el => el.style.display = 'table-cell');
        } else {
            if (stockActions) stockActions.style.display = 'none';
            adminOnlyElements.forEach(el => el.style.display = 'none');
        }
        
        tbody.innerHTML = '';
        
        this.stockData.forEach((item, index) => {
            const row = document.createElement('tr');
            const remaining = item.total - item.sold;
            const statusClass = this.getStockStatusClass(remaining);
            
            row.innerHTML = `
                <td>${index + 1}</td>
                <td>${item.name}</td>
                <td>${item.total}</td>
                <td>${item.sold}</td>
                <td class="${statusClass}">${remaining}</td>
                ${this.isAdmin ? `
                    <td class="stock-actions-cell">
                        <button class="action-btn-small edit-btn" onclick="window.app.editStock(${item.id})">Edit</button>
                        <button class="action-btn-small delete-btn" onclick="window.app.deleteStock(${item.id})">Delete</button>
                    </td>
                ` : ''}
            `;
            
            tbody.appendChild(row);
        });
    }

    getStockStatusClass(remaining) {
        if (remaining === 0) return 'stock-out';
        if (remaining <= 5) return 'stock-low';
        return 'stock-ok';
    }

    showAddStockModal() {
        if (!this.isAdmin) {
            this.showNotification('Admin access required.', 'error');
            return;
        }
        
        const modal = document.getElementById('add-stock-modal');
        if (modal) {
            modal.style.display = 'flex';
            document.getElementById('stock-name').focus();
        }
    }

    hideModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.style.display = 'none';
        }
    }

    async handleAddStock(e) {
        e.preventDefault();
        
        const name = document.getElementById('stock-name').value.trim();
        const total = parseInt(document.getElementById('stock-total').value);
        const sold = parseInt(document.getElementById('stock-sold').value);
        
        if (!name || total < 0 || sold < 0 || sold > total) {
            this.showNotification('Please enter valid stock information.', 'error');
            return;
        }
        
        const newStock = {
            id: Date.now(),
            name: name,
            total: total,
            sold: sold,
            remaining: total - sold
        };
        
        this.stockData.push(newStock);
        this.saveStockData();
        this.renderStockTable();
        this.updateDashboardStats();
        
        this.hideModal('add-stock-modal');
        this.showNotification('Stock added successfully!', 'success');
        
        // Reset form
        e.target.reset();
    }

    editStock(id) {
        if (!this.isAdmin) return;
        
        const stock = this.stockData.find(item => item.id === id);
        if (!stock) return;
        
        document.getElementById('edit-stock-id').value = stock.id;
        document.getElementById('edit-stock-name').value = stock.name;
        document.getElementById('edit-stock-total').value = stock.total;
        document.getElementById('edit-stock-sold').value = stock.sold;
        
        const modal = document.getElementById('edit-stock-modal');
        if (modal) {
            modal.style.display = 'flex';
        }
    }

    async handleEditStock(e) {
        e.preventDefault();
        
        const id = parseInt(document.getElementById('edit-stock-id').value);
        const name = document.getElementById('edit-stock-name').value.trim();
        const total = parseInt(document.getElementById('edit-stock-total').value);
        const sold = parseInt(document.getElementById('edit-stock-sold').value);
        
        if (!name || total < 0 || sold < 0 || sold > total) {
            this.showNotification('Please enter valid stock information.', 'error');
            return;
        }
        
        const stockIndex = this.stockData.findIndex(item => item.id === id);
        if (stockIndex === -1) return;
        
        this.stockData[stockIndex] = {
            ...this.stockData[stockIndex],
            name: name,
            total: total,
            sold: sold,
            remaining: total - sold
        };
        
        this.saveStockData();
        this.renderStockTable();
        this.updateDashboardStats();
        
        this.hideModal('edit-stock-modal');
        this.showNotification('Stock updated successfully!', 'success');
    }

    deleteStock(id) {
        if (!this.isAdmin) return;
        
        if (confirm('Are you sure you want to delete this stock item?')) {
            this.stockData = this.stockData.filter(item => item.id !== id);
            this.saveStockData();
            this.renderStockTable();
            this.updateDashboardStats();
            this.showNotification('Stock deleted successfully!', 'success');
        }
    }

    exportStockData() {
        if (!this.isAdmin) {
            this.showNotification('Admin access required.', 'error');
            return;
        }
        
        const csvContent = this.generateCSV();
        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `stock-data-${new Date().toISOString().split('T')[0]}.csv`;
        a.click();
        window.URL.revokeObjectURL(url);
        
        this.showNotification('Stock data exported successfully!', 'success');
    }

    generateCSV() {
        const headers = ['S.No', 'Stock Name', 'Total', 'Sold', 'Remaining'];
        const rows = this.stockData.map((item, index) => [
            index + 1,
            item.name,
            item.total,
            item.sold,
            item.total - item.sold
        ]);
        
        const csvContent = [headers, ...rows]
            .map(row => row.map(cell => `"${cell}"`).join(','))
            .join('\n');
        
        return csvContent;
    }

    async simulateApiCall(delay) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (Math.random() > 0.1) {
                    resolve();
                } else {
                    reject(new Error('API call failed'));
                }
            }, delay);
        });
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${type === 'success' ? '#27ae60' : type === 'error' ? '#e74c3c' : '#667eea'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            z-index: 10000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    showDefaultAdminInfo() {
        const hasShownInfo = localStorage.getItem('hasShownAdminInfo');
        if (!hasShownInfo) {
            this.showNotification('Default admin: admin/admin. Click "Reset Admin Accounts" if login fails.', 'info');
            localStorage.setItem('hasShownAdminInfo', 'true');
        }
    }
}

// Initialize the SPA when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.app = new StockCheckerSPA();
    
    // Add some nice animations
    const loginCard = document.querySelector('.login-card');
    if (loginCard) {
        loginCard.style.opacity = '0';
        loginCard.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            loginCard.style.transition = 'all 0.6s ease';
            loginCard.style.opacity = '1';
            loginCard.style.transform = 'translateY(0)';
        }, 100);
    }
});
