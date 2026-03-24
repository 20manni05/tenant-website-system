/**
 * Router Module
 * Handles view navigation and rendering
 */

const Router = {
    currentView: 'dashboard',

    /**
     * Navigate to a view
     */
    navigate(view) {
        this.currentView = view;
        
        // Update UI
        UIController.setActiveNav(view);
        UIController.setPageTitle(this.getPageTitle(view));
        
        // Render view content
        const contentArea = document.getElementById('content-area');
        contentArea.innerHTML = '';
        
        switch(view) {
            case 'dashboard':
                this.renderDashboard(contentArea);
                break;
            case 'properties':
                PropertyController.render(contentArea);
                break;
            case 'tenants':
                TenantController.render(contentArea);
                break;
            case 'payments':
                PaymentController.render(contentArea);
                break;
            case 'maintenance':
                MaintenanceController.render(contentArea);
                break;
            case 'documents':
                DocumentController.render(contentArea);
                break;
            case 'my-rentals':
                this.renderMyRentals(contentArea);
                break;
            default:
                this.renderDashboard(contentArea);
        }

        // Close mobile sidebar
        if (window.innerWidth < 1024) {
            UIController.toggleSidebar();
        }
    },

    /**
     * Get page title for view
     */
    getPageTitle(view) {
        const titles = {
            'dashboard': 'Dashboard',
            'properties': 'Properties',
            'tenants': 'Tenants',
            'payments': 'Payments',
            'maintenance': 'Maintenance',
            'documents': 'Documents',
            'my-rentals': 'My Rental'
        };
        return titles[view] || 'Dashboard';
    },

    /**
     * Render Dashboard view
     */
    renderDashboard(container) {
        const isLandlord = AuthController.isLandlord();
        const properties = Store.get('PROPERTIES');
        const tenants = Store.get('TENANTS');
        const payments = Store.get('PAYMENTS');
        const maintenance = Store.get('MAINTENANCE');

        const stats = this.calculateStats(properties, tenants, payments, maintenance);
        const chartData = this.prepareChartData(payments);

        container.innerHTML = `
            <div class="space-y-6 fade-in">
                ${this.renderStatsCards(stats)}
                ${this.renderChartsSection(chartData)}
                ${this.renderRecentActivity(payments, tenants)}
            </div>
        `;

        // Initialize chart after DOM update
        setTimeout(() => this.initChart(chartData), 100);
    },

    /**
     * Calculate dashboard statistics
     */
    calculateStats(properties, tenants, payments, maintenance) {
        return {
            totalProperties: properties.length,
            occupied: properties.filter(p => p.status === 'occupied').length,
            vacant: properties.filter(p => p.status === 'vacant').length,
            totalTenants: tenants.length,
            totalIncome: payments.reduce((sum, p) => sum + p.amount, 0),
            pendingMaintenance: maintenance.filter(m => m.status === 'pending').length,
            monthlyIncome: this.getCurrentMonthIncome(payments)
        };
    },

    /**
     * Get current month income
     */
    getCurrentMonthIncome(payments) {
        const monthlyData = {};
        payments.forEach(p => {
            monthlyData[p.month] = (monthlyData[p.month] || 0) + p.amount;
        });
        const months = Object.keys(monthlyData);
        return monthlyData[months[months.length - 1]] || 0;
    },

    /**
     * Prepare chart data
     */
    prepareChartData(payments) {
        const monthlyData = {};
        payments.forEach(p => {
            monthlyData[p.month] = (monthlyData[p.month] || 0) + p.amount;
        });
        
        const labels = Object.keys(monthlyData).slice(-6);
        const data = labels.map(l => monthlyData[l]);
        
        return { labels, data };
    },

    /**
     * Render statistics cards
     */
    renderStatsCards(stats) {
        return `
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div class="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
                    <div class="flex justify-between items-start">
                        <div>
                            <p class="text-sm text-slate-500 dark:text-slate-400">Total Properties</p>
                            <h3 class="text-2xl font-bold text-slate-800 dark:text-white mt-1">${stats.totalProperties}</h3>
                        </div>
                        <div class="w-10 h-10 bg-primary-100 dark:bg-primary-900/50 rounded-lg flex items-center justify-center text-primary-600">
                            <i class="fa-solid fa-building"></i>
                        </div>
                    </div>
                    <div class="mt-4 flex gap-2 text-xs">
                        <span class="text-emerald-600 font-medium">${stats.occupied} Occupied</span>
                        <span class="text-slate-300">|</span>
                        <span class="text-amber-600 font-medium">${stats.vacant} Vacant</span>
                    </div>
                </div>

                <div class="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
                    <div class="flex justify-between items-start">
                        <div>
                            <p class="text-sm text-slate-500 dark:text-slate-400">Total Tenants</p>
                            <h3 class="text-2xl font-bold text-slate-800 dark:text-white mt-1">${stats.totalTenants}</h3>
                        </div>
                        <div class="w-10 h-10 bg-emerald-100 dark:bg-emerald-900/50 rounded-lg flex items-center justify-center text-emerald-600">
                            <i class="fa-solid fa-users"></i>
                        </div>
                    </div>
                    <p class="mt-4 text-xs text-slate-500">Active leases</p>
                </div>

                <div class="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
                    <div class="flex justify-between items-start">
                        <div>
                            <p class="text-sm text-slate-500 dark:text-slate-400">Monthly Income</p>
                            <h3 class="text-2xl font-bold text-slate-800 dark:text-white mt-1">$${stats.monthlyIncome}</h3>
                        </div>
                        <div class="w-10 h-10 bg-blue-100 dark:bg-blue-900/50 rounded-lg flex items-center justify-center text-blue-600">
                            <i class="fa-solid fa-dollar-sign"></i>
                        </div>
                    </div>
                    <p class="mt-4 text-xs text-emerald-600 font-medium">
                        <i class="fa-solid fa-arrow-up mr-1"></i>From last month
                    </p>
                </div>

                <div class="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
                    <div class="flex justify-between items-start">
                        <div>
                            <p class="text-sm text-slate-500 dark:text-slate-400">Pending Maintenance</p>
                            <h3 class="text-2xl font-bold text-slate-800 dark:text-white mt-1">${stats.pendingMaintenance}</h3>
                        </div>
                        <div class="w-10 h-10 bg-amber-100 dark:bg-amber-900/50 rounded-lg flex items-center justify-center text-amber-600">
                            <i class="fa-solid fa-wrench"></i>
                        </div>
                    </div>
                    <p class="mt-4 text-xs text-amber-600 font-medium">Requires attention</p>
                </div>
            </div>
        `;
    },

    /**
     * Render charts section
     */
    renderChartsSection(chartData) {
        return `
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div class="lg:col-span-2 bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
                    <h3 class="font-semibold text-slate-800 dark:text-white mb-4">Rental Income Trend</h3>
                    <div class="chart-container">
                        <canvas id="incomeChart"></canvas>
                    </div>
                </div>

                <div class="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
                    <h3 class="font-semibold text-slate-800 dark:text-white mb-4">Quick Actions</h3>
                    <div class="space-y-3">
                        <button onclick="PropertyController.showAddModal()" class="w-full p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg text-left hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                            <i class="fa-solid fa-plus text-primary-600 mr-3"></i>
                            <span class="text-sm font-medium text-slate-700 dark:text-slate-300">Add New Property</span>
                        </button>
                        <button onclick="TenantController.showAddModal()" class="w-full p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg text-left hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                            <i class="fa-solid fa-user-plus text-emerald-600 mr-3"></i>
                            <span class="text-sm font-medium text-slate-700 dark:text-slate-300">Add New Tenant</span>
                        </button>
                        <button onclick="MaintenanceController.showAddModal()" class="w-full p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg text-left hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                            <i class="fa-solid fa-wrench text-amber-600 mr-3"></i>
                            <span class="text-sm font-medium text-slate-700 dark:text-slate-300">Create Maintenance Request</span>
                        </button>
                    </div>
                </div>
            </div>
        `;
    },

    /**
     * Initialize Chart.js chart
     */
    initChart(chartData) {
        const ctx = document.getElementById('incomeChart');
        if (!ctx) return;

        new Chart(ctx, {
            type: 'line',
            data: {
                labels: chartData.labels,
                datasets: [{
                    label: 'Income ($)',
                    data: chartData.data,
                    borderColor: '#3b82f6',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { 
                    legend: { display: false } 
                },
                scales: {
                    y: { 
                        beginAtZero: true, 
                        grid: { color: 'rgba(0,0,0,0.05)' } 
                    },
                    x: { 
                        grid: { display: false } 
                    }
                }
            }
        });
    },

    /**
     * Render recent activity section
     */
    renderRecentActivity(payments, tenants) {
        const recentPayments = payments.slice(-5).reverse();

        return `
            <div class="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
                <div class="p-6 border-b border-slate-100 dark:border-slate-700">
                    <h3 class="font-semibold text-slate-800 dark:text-white">Recent Payments</h3>
                </div>
                <div class="divide-y divide-slate-100 dark:divide-slate-700">
                    ${recentPayments.map(p => {
                        const t = tenants.find(tenant => tenant.id === p.tenantId);
                        return `
                            <div class="p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                                <div class="flex items-center gap-3">
                                    <div class="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center text-emerald-600">
                                        <i class="fa-solid fa-check"></i>
                                    </div>
                                    <div>
                                        <p class="font-medium text-slate-800 dark:text-white">${t ? t.name : 'Unknown'}</p>
                                        <p class="text-xs text-slate-500 dark:text-slate-400">${p.month}</p>
                                    </div>
                                </div>
                                <span class="font-semibold text-emerald-600">+$${p.amount}</span>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
    },

    /**
     * Render My Rentals view (for tenants)
     */
    renderMyRentals(container) {
        const tenant = Store.find('TENANTS', AuthController.getCurrentUser().tenantId);
        
        if (!tenant) {
            container.innerHTML = '<div class="text-center py-12 text-slate-500">No rental information found.</div>';
            return;
        }

        const property = Store.find('PROPERTIES', tenant.propertyId);
        const leaseProgress = this.calculateLeaseProgress(tenant.leaseStart, tenant.leaseEnd);

        container.innerHTML = `
            <div class="space-y-6 fade-in">
                <h3 class="text-lg font-semibold text-slate-800 dark:text-white">My Rental</h3>
                
                <div class="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
                    <div class="h-64 relative">
                        <img src="${property.image}" class="w-full h-full object-cover">
                        <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                            <h2 class="text-2xl font-bold text-white">${property.address}</h2>
                            <p class="text-white/80">${property.type} • ${property.bedrooms} bd • ${property.bathrooms} ba</p>
                        </div>
                    </div>
                    
                    <div class="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div class="bg-slate-50 dark:bg-slate-700/30 p-4 rounded-lg">
                            <p class="text-sm text-slate-500 dark:text-slate-400 mb-1">Monthly Rent</p>
                            <p class="text-2xl font-bold text-slate-800 dark:text-white">$${tenant.rentAmount}</p>
                        </div>
                        <div class="bg-slate-50 dark:bg-slate-700/30 p-4 rounded-lg">
                            <p class="text-sm text-slate-500 dark:text-slate-400 mb-1">Lease Start</p>
                            <p class="text-lg font-semibold text-slate-800 dark:text-white">${tenant.leaseStart}</p>
                        </div>
                        <div class="bg-slate-50 dark:bg-slate-700/30 p-4 rounded-lg">
                            <p class="text-sm text-slate-500 dark:text-slate-400 mb-1">Lease End</p>
                            <p class="text-lg font-semibold text-slate-800 dark:text-white">${tenant.leaseEnd}</p>
                        </div>
                    </div>

                    <div class="px-6 pb-6">
                        <div class="flex justify-between text-sm mb-2">
                            <span class="text-slate-600 dark:text-slate-400">Lease Progress</span>
                            <span class="text-slate-800 dark:text-white font-medium">${Math.round(leaseProgress.percentage)}%</span>
                        </div>
                        <div class="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                            <div class="bg-primary-600 h-2 rounded-full transition-all duration-1000" style="width: ${leaseProgress.percentage}%"></div>
                        </div>
                        <p class="text-xs text-slate-500 dark:text-slate-400 mt-2">
                            ${leaseProgress.daysRemaining} days remaining
                        </p>
                    </div>
                </div>
            </div>
        `;
    },

    /**
     * Calculate lease progress
     */
    calculateLeaseProgress(start, end) {
        const startDate = new Date(start);
        const endDate = new Date(end);
        const today = new Date();
        
        const totalDays = (endDate - startDate) / (1000 * 60 * 60 * 24);
        const daysPassed = (today - startDate) / (1000 * 60 * 60 * 24);
        const daysRemaining = Math.ceil((endDate - today) / (1000 * 60 * 60 * 24));
        
        return {
            percentage: Math.min(100, Math.max(0, (daysPassed / totalDays) * 100)),
            daysRemaining: Math.max(0, daysRemaining)
        };
    }
};