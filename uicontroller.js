/**
 * UI Controller Module
 * Handles sidebar, dark mode, and general UI interactions
 */

const UIController = {
    sidebarOpen: false,

    /**
     * Toggle mobile sidebar
     */
    toggleSidebar() {
        const sidebar = document.getElementById('sidebar');
        const overlay = document.getElementById('sidebar-overlay');
        
        this.sidebarOpen = !this.sidebarOpen;
        
        if (this.sidebarOpen) {
            sidebar.classList.remove('-translate-x-full');
            overlay.classList.remove('hidden');
        } else {
            sidebar.classList.add('-translate-x-full');
            overlay.classList.add('hidden');
        }
    },

    /**
     * Toggle dark mode
     */
    toggleDarkMode() {
        const isDark = Store.toggleTheme();
        
        // Update icon
        const moonIcon = document.querySelector('.fa-moon');
        const sunIcon = document.querySelector('.fa-sun');
        
        if (isDark) {
            moonIcon?.classList.add('hidden');
            sunIcon?.classList.remove('hidden');
        } else {
            moonIcon?.classList.remove('hidden');
            sunIcon?.classList.add('hidden');
        }
    },

    /**
     * Update navigation based on user role
     */
    updateNavigation(role) {
        const navLandlord = [
            { id: 'dashboard', icon: 'fa-chart-line', label: 'Dashboard' },
            { id: 'properties', icon: 'fa-building', label: 'Properties' },
            { id: 'tenants', icon: 'fa-users', label: 'Tenants' },
            { id: 'payments', icon: 'fa-money-bill-wave', label: 'Payments' },
            { id: 'maintenance', icon: 'fa-wrench', label: 'Maintenance' },
            { id: 'documents', icon: 'fa-file-alt', label: 'Documents' }
        ];
        
        const navTenant = [
            { id: 'dashboard', icon: 'fa-chart-line', label: 'Dashboard' },
            { id: 'my-rentals', icon: 'fa-home', label: 'My Rental' },
            { id: 'payments', icon: 'fa-money-bill-wave', label: 'Payments' },
            { id: 'maintenance', icon: 'fa-wrench', label: 'Maintenance' },
            { id: 'documents', icon: 'fa-file-alt', label: 'Documents' }
        ];

        const nav = role === 'landlord' ? navLandlord : navTenant;
        
        const navHtml = nav.map(item => `
            <a href="#" onclick="Router.navigate('${item.id}')" 
               id="nav-${item.id}" 
               class="flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors group">
                <i class="fa-solid ${item.icon} w-5 text-center group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors"></i>
                ${item.label}
            </a>
        `).join('');
        
        document.getElementById('nav-links').innerHTML = navHtml;
    },

    /**
     * Update user info in sidebar
     */
    updateUserInfo(user) {
        document.getElementById('user-name').textContent = user.name;
        document.getElementById('user-role').textContent = user.role;
        document.getElementById('user-avatar').src = user.avatar;
    },

    /**
     * Show authentication view
     */
    showAuth() {
        document.getElementById('auth-view').classList.remove('hidden');
        document.getElementById('app-view').classList.add('hidden');
    },

    /**
     * Show main application view
     */
    showApp() {
        document.getElementById('auth-view').classList.add('hidden');
        document.getElementById('app-view').classList.remove('hidden');
    },

    /**
     * Set active navigation item
     */
    setActiveNav(viewId) {
        document.querySelectorAll('#nav-links a').forEach(a => {
            a.classList.remove('bg-primary-50', 'text-primary-600', 'dark:bg-primary-900/30', 'dark:text-primary-400');
        });
        
        const activeNav = document.getElementById(`nav-${viewId}`);
        if (activeNav) {
            activeNav.classList.add('bg-primary-50', 'text-primary-600', 'dark:bg-primary-900/30', 'dark:text-primary-400');
        }
    },

    /**
     * Update page title
     */
    setPageTitle(title) {
        document.getElementById('page-title').textContent = title;
    }
};