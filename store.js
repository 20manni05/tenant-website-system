/**
 * Store Module - Data Persistence Layer
 * Handles all localStorage operations with seed data
 */

const Store = {
    // Keys for localStorage
    KEYS: {
        CURRENT_USER: 'rf_user',
        PROPERTIES: 'rf_properties',
        TENANTS: 'rf_tenants',
        PAYMENTS: 'rf_payments',
        MAINTENANCE: 'rf_maintenance',
        DOCUMENTS: 'rf_documents',
        LEASES: 'rf_leases',
        DARK_MODE: 'rf_dark_mode'
    },

    /**
     * Initialize with dummy data if empty
     */
    init() {
        if (!localStorage.getItem(this.KEYS.PROPERTIES)) {
            this.seedData();
        }
        this.loadTheme();
    },

    /**
     * Seed initial data for demo purposes
     */
    seedData() {
        const properties = [
            { 
                id: 'prop-1', 
                address: '123 Main Street, Apt 4B', 
                type: 'Apartment', 
                bedrooms: 2, 
                bathrooms: 1, 
                rent: 1200, 
                deposit: 2400, 
                status: 'occupied', 
                image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400', 
                createdAt: '2024-01-15' 
            },
            { 
                id: 'prop-2', 
                address: '456 Oak Avenue, Unit 12', 
                type: 'Condo', 
                bedrooms: 3, 
                bathrooms: 2, 
                rent: 1800, 
                deposit: 3600, 
                status: 'vacant', 
                image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400', 
                createdAt: '2024-02-01' 
            },
            { 
                id: 'prop-3', 
                address: '789 Pine Road, Suite 5', 
                type: 'Studio', 
                bedrooms: 1, 
                bathrooms: 1, 
                rent: 800, 
                deposit: 1600, 
                status: 'occupied', 
                image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400', 
                createdAt: '2024-01-20' 
            },
            { 
                id: 'prop-4', 
                address: '321 Elm Blvd, House 7', 
                type: 'House', 
                bedrooms: 4, 
                bathrooms: 3, 
                rent: 2500, 
                deposit: 5000, 
                status: 'maintenance', 
                image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400', 
                createdAt: '2024-03-01' 
            }
        ];

        const tenants = [
            { 
                id: 't-1', 
                name: 'John Smith', 
                email: 'john@email.com', 
                phone: '555-0101', 
                propertyId: 'prop-1', 
                leaseStart: '2024-01-15', 
                leaseEnd: '2025-01-14', 
                rentAmount: 1200, 
                status: 'active' 
            },
            { 
                id: 't-2', 
                name: 'Sarah Johnson', 
                email: 'sarah@email.com', 
                phone: '555-0102', 
                propertyId: 'prop-3', 
                leaseStart: '2024-02-01', 
                leaseEnd: '2025-01-31', 
                rentAmount: 800, 
                status: 'active' 
            }
        ];

        const payments = [
            { 
                id: 'pay-1', 
                tenantId: 't-1', 
                propertyId: 'prop-1', 
                amount: 1200, 
                date: '2024-03-01', 
                status: 'paid', 
                method: 'Bank Transfer', 
                month: 'March 2024' 
            },
            { 
                id: 'pay-2', 
                tenantId: 't-2', 
                propertyId: 'prop-3', 
                amount: 800, 
                date: '2024-03-02', 
                status: 'paid', 
                method: 'Credit Card', 
                month: 'March 2024' 
            },
            { 
                id: 'pay-3', 
                tenantId: 't-1', 
                propertyId: 'prop-1', 
                amount: 1200, 
                date: '2024-02-01', 
                status: 'paid', 
                method: 'Bank Transfer', 
                month: 'February 2024' 
            },
            { 
                id: 'pay-4', 
                tenantId: 't-2', 
                propertyId: 'prop-3', 
                amount: 800, 
                date: '2024-02-01', 
                status: 'paid', 
                method: 'Cash', 
                month: 'February 2024' 
            }
        ];

        const maintenance = [
            { 
                id: 'm-1', 
                propertyId: 'prop-1', 
                tenantId: 't-1', 
                title: 'Leaky Faucet', 
                description: 'Kitchen sink faucet is dripping constantly', 
                urgency: 'low', 
                status: 'pending', 
                createdAt: '2024-03-10', 
                assignedTo: '', 
                comments: [] 
            },
            { 
                id: 'm-2', 
                propertyId: 'prop-3', 
                tenantId: 't-2', 
                title: 'Heating Not Working', 
                description: 'Radiator is cold even when thermostat is high', 
                urgency: 'high', 
                status: 'in-progress', 
                createdAt: '2024-03-08', 
                assignedTo: 'HVAC Pros', 
                comments: [
                    { user: 'Landlord', text: 'Technician scheduled for tomorrow', date: '2024-03-09' }
                ] 
            }
        ];

        const documents = [
            { 
                id: 'doc-1', 
                name: 'Lease Agreement - 123 Main St', 
                type: 'lease', 
                propertyId: 'prop-1', 
                tenantId: 't-1', 
                url: '#', 
                uploadedAt: '2024-01-15' 
            },
            { 
                id: 'doc-2', 
                name: 'Move-in Inspection', 
                type: 'inspection', 
                propertyId: 'prop-1', 
                tenantId: 't-1', 
                url: '#', 
                uploadedAt: '2024-01-15' 
            }
        ];

        localStorage.setItem(this.KEYS.PROPERTIES, JSON.stringify(properties));
        localStorage.setItem(this.KEYS.TENANTS, JSON.stringify(tenants));
        localStorage.setItem(this.KEYS.PAYMENTS, JSON.stringify(payments));
        localStorage.setItem(this.KEYS.MAINTENANCE, JSON.stringify(maintenance));
        localStorage.setItem(this.KEYS.DOCUMENTS, JSON.stringify(documents));
        localStorage.setItem(this.KEYS.LEASES, JSON.stringify([]));
    },

    // ==================== CRUD OPERATIONS ====================

    /**
     * Get all items from a store
     */
    get(key) {
        return JSON.parse(localStorage.getItem(this.KEYS[key]) || '[]');
    },

    /**
     * Set all items in a store
     */
    set(key, data) {
        localStorage.setItem(this.KEYS[key], JSON.stringify(data));
    },

    /**
     * Add new item to store
     */
    add(key, item) {
        const data = this.get(key);
        item.id = item.id || `${key.slice(0, 2)}-${Date.now()}`;
        item.createdAt = new Date().toISOString().split('T')[0];
        data.push(item);
        this.set(key, data);
        return item;
    },

    /**
     * Update item by ID
     */
    update(key, id, updates) {
        const data = this.get(key);
        const index = data.findIndex(i => i.id === id);
        if (index !== -1) {
            data[index] = { ...data[index], ...updates };
            this.set(key, data);
            return data[index];
        }
        return null;
    },

    /**
     * Delete item by ID
     */
    delete(key, id) {
        const data = this.get(key).filter(i => i.id !== id);
        this.set(key, data);
    },

    /**
     * Find item by ID
     */
    find(key, id) {
        return this.get(key).find(i => i.id === id);
    },

    /**
     * Query items by filter function
     */
    query(key, filterFn) {
        return this.get(key).filter(filterFn);
    },

    // ==================== THEME MANAGEMENT ====================

    /**
     * Load saved theme preference
     */
    loadTheme() {
        if (localStorage.getItem(this.KEYS.DARK_MODE) === 'true') {
            document.documentElement.classList.add('dark');
        }
    },

    /**
     * Toggle dark mode
     */
    toggleTheme() {
        const isDark = document.documentElement.classList.toggle('dark');
        localStorage.setItem(this.KEYS.DARK_MODE, isDark);
        return isDark;
    }
};