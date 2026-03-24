/**
 * Notification Controller Module
 * Handles all notification logic and UI
 */

const NotificationController = {
    notifications: [],
    panelOpen: false,

    /**
     * Toggle notifications panel
     */
    toggle() {
        const panel = document.getElementById('notifications-panel');
        this.panelOpen = !this.panelOpen;
        
        if (this.panelOpen) {
            panel.classList.remove('hidden');
        } else {
            panel.classList.add('hidden');
        }
    },

    /**
     * Check and generate notifications
     */
    check() {
        this.notifications = [];
        const today = new Date();
        const currentUser = AuthController.getCurrentUser();
        
        if (!currentUser) return;

        if (currentUser.role === 'landlord') {
            this.checkLandlordNotifications(today);
        } else {
            this.checkTenantNotifications(currentUser.tenantId);
        }

        this.updateBadge();
        this.render();
    },

    /**
     * Check notifications for landlord role
     */
    checkLandlordNotifications(today) {
        const tenants = Store.get('TENANTS');
        const payments = Store.get('PAYMENTS');
        const maintenance = Store.get('MAINTENANCE');
        const currentMonth = 'March 2024'; // Demo date

        // Check overdue payments
        tenants.forEach(t => {
            const lastPayment = payments.filter(p => p.tenantId === t.id && p.month === currentMonth);
            if (lastPayment.length === 0) {
                this.notifications.push({
                    id: `notif-${Date.now()}-${t.id}`,
                    type: 'warning',
                    message: `Rent overdue for ${t.name}`,
                    time: '2 days ago',
                    read: false
                });
            }
        });

        // Check lease expirations
        tenants.forEach(t => {
            const endDate = new Date(t.leaseEnd);
            const diffDays = Math.ceil((endDate - today) / (1000 * 60 * 60 * 24));
            if (diffDays <= 30 && diffDays > 0) {
                this.notifications.push({
                    id: `notif-lease-${t.id}`,
                    type: 'info',
                    message: `Lease expiring soon for ${t.name} (${diffDays} days)`,
                    time: 'Just now',
                    read: false
                });
            }
        });

        // New maintenance requests
        maintenance.filter(m => m.status === 'pending').forEach(m => {
            this.notifications.push({
                id: `notif-maint-${m.id}`,
                type: 'error',
                message: `New maintenance request: ${m.title}`,
                time: 'Today',
                read: false
            });
        });
    },

    /**
     * Check notifications for tenant role
     */
    checkTenantNotifications(tenantId) {
        const maintenance = Store.get('MAINTENANCE')
            .filter(m => m.tenantId === tenantId && m.status === 'completed');

        maintenance.forEach(m => {
            this.notifications.push({
                id: `notif-complete-${m.id}`,
                type: 'success',
                message: `Maintenance completed: ${m.title}`,
                time: 'Yesterday',
                read: false
            });
        });
    },

    /**
     * Update notification badge
     */
    updateBadge() {
        const unread = this.notifications.filter(n => !n.read).length;
        const badge = document.getElementById('notif-badge');
        
        if (unread > 0) {
            badge.textContent = unread;
            badge.classList.remove('hidden');
        } else {
            badge.classList.add('hidden');
        }
    },

    /**
     * Render notifications list
     */
    render() {
        const list = document.getElementById('notifications-list');
        
        if (this.notifications.length === 0) {
            list.innerHTML = '<div class="p-4 text-center text-sm text-slate-500">No notifications</div>';
            return;
        }

        list.innerHTML = this.notifications.map(n => {
            const iconClass = this.getIconClass(n.type);
            
            return `
                <div class="p-3 border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer ${n.read ? 'opacity-60' : ''}" 
                     onclick="NotificationController.markRead('${n.id}')">
                    <div class="flex gap-3">
                        <div class="mt-0.5">
                            <i class="${iconClass}"></i>
                        </div>
                        <div class="flex-1">
                            <p class="text-sm font-medium text-slate-800 dark:text-slate-200">${n.message}</p>
                            <p class="text-xs text-slate-500 mt-1">${n.time}</p>
                        </div>
                        ${!n.read ? '<div class="w-2 h-2 bg-primary-500 rounded-full mt-2"></div>' : ''}
                    </div>
                </div>
            `;
        }).join('');
    },

    /**
     * Get icon class based on notification type
     */
    getIconClass(type) {
        const icons = {
            'warning': 'fa-solid fa-exclamation-circle text-warning-500',
            'error': 'fa-solid fa-circle-xmark text-danger-500',
            'success': 'fa-solid fa-check-circle text-success-500',
            'info': 'fa-solid fa-info-circle text-primary-500'
        };
        return icons[type] || icons['info'];
    },

    /**
     * Mark single notification as read
     */
    markRead(id) {
        const notif = this.notifications.find(n => n.id === id);
        if (notif) {
            notif.read = true;
            this.updateBadge();
            this.render();
        }
    },

    /**
     * Mark all notifications as read
     */
    markAllRead() {
        this.notifications.forEach(n => n.read = true);
        this.updateBadge();
        this.render();
    }
};