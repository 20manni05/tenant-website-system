/**
 * Authentication Controller Module
 * Handles login, logout, and user session management
 */

const AuthController = {
    currentUser: null,

    /**
     * Initialize authentication
     */
    init() {
        // Check for saved session
        const savedUser = localStorage.getItem(Store.KEYS.CURRENT_USER);
        if (savedUser) {
            this.currentUser = JSON.parse(savedUser);
            this.startSession();
        }

        // Bind login form
        document.getElementById('login-form')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin();
        });
    },

    /**
     * Handle form login
     */
    handleLogin() {
        const email = document.getElementById('login-email').value;
        const role = document.getElementById('login-role').value;
        
        if (email && role) {
            this.login(email, role);
        }
    },

    /**
     * Demo login for quick access
     */
    demoLogin(role) {
        const demoUsers = {
            'landlord': { 
                id: 'u-1', 
                name: 'Alex Thompson', 
                email: 'alex@rentflow.com', 
                role: 'landlord', 
                avatar: 'https://i.pravatar.cc/150?img=11' 
            },
            'tenant': { 
                id: 'u-2', 
                name: 'John Smith', 
                email: 'john@email.com', 
                role: 'tenant', 
                avatar: 'https://i.pravatar.cc/150?img=12', 
                tenantId: 't-1' 
            }
        };

        const user = demoUsers[role];
        if (user) {
            this.currentUser = user;
            this.saveSession();
            this.startSession();
        }
    },

    /**
     * Perform login
     */
    login(email, role) {
        // In a real app, validate credentials with backend
        // For demo, we accept any email with selected role
        this.demoLogin(role);
    },

    /**
     * Logout user
     */
    logout() {
        this.currentUser = null;
        localStorage.removeItem(Store.KEYS.CURRENT_USER);
        UIController.showAuth();
    },

    /**
     * Save session to localStorage
     */
    saveSession() {
        localStorage.setItem(Store.KEYS.CURRENT_USER, JSON.stringify(this.currentUser));
    },

    /**
     * Start user session
     */
    startSession() {
        UIController.updateUserInfo(this.currentUser);
        UIController.updateNavigation(this.currentUser.role);
        UIController.showApp();
        NotificationController.check();
        Router.navigate('dashboard');
    },

    /**
     * Get current user
     */
    getCurrentUser() {
        return this.currentUser;
    },

    /**
     * Check if user is landlord
     */
    isLandlord() {
        return this.currentUser?.role === 'landlord';
    },

    /**
     * Check if user is tenant
     */
    isTenant() {
        return this.currentUser?.role === 'tenant';
    }
};