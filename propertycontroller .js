/**
 * Property Controller Module
 * Handles property management operations
 */

const PropertyController = {
    /**
     * Render properties view
     */
    render(container) {
        const properties = Store.get('PROPERTIES');
        
        container.innerHTML = `
            <div class="space-y-6 fade-in">
                <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div class="flex gap-2">
                        <button onclick="PropertyController.filter('all')" class="filter-btn px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium">All</button>
                        <button onclick="PropertyController.filter('occupied')" class="filter-btn px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-lg text-sm font-medium hover:bg-slate-50">Occupied</button>
                        <button onclick="PropertyController.filter('vacant')" class="filter-btn px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-lg text-sm font-medium hover:bg-slate-50">Vacant</button>
                    </div>
                    <button onclick="PropertyController.showAddModal()" class="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg text-sm font-medium shadow-lg shadow-primary-500/30 flex items-center gap-2">
                        <i class="fa-solid fa-plus"></i> Add Property
                    </button>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6" id="properties-grid">
                    ${properties.map(p => this.createCard(p)).join('')}
                </div>
            </div>
        `;
    },

    /**
     * Create property card HTML
     */
    createCard(property) {
        const statusColors = {
            'occupied': 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
            'vacant': 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
            'maintenance': 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
        };
        
        const tenant = Store.get('TENANTS').find(t => t.propertyId === property.id);

        return `
            <div class="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden group hover:shadow-lg transition-all">
                <div class="relative h-48 overflow-hidden">
                    <img src="${property.image}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                    <div class="absolute top-3 right-3">
                        <span class="px-3 py-1 rounded-full text-xs font-semibold ${statusColors[property.status]} capitalize">${property.status}</span>
                    </div>
                    <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                        <p class="text-white font-semibold">$${property.rent}/month</p>
                    </div>
                </div>
                <div class="p-5">
                    <div class="flex justify-between items-start mb-2">
                        <div>
                            <h3 class="font-semibold text-slate-800 dark:text-white text-lg">${property.type}</h3>
                            <p class="text-sm text-slate-500 dark:text-slate-400 truncate">
                                <i class="fa-solid fa-location-dot mr-1"></i>${property.address}
                            </p>
                        </div>
                    </div>
                    
                    <div class="flex gap-4 my-4 text-sm text-slate-600 dark:text-slate-400">
                        <span><i class="fa-solid fa-bed mr-1"></i>${property.bedrooms} bd</span>
                        <span><i class="fa-solid fa-bath mr-1"></i>${property.bathrooms} ba</span>
                        <span><i class="fa-solid fa-dollar-sign mr-1"></i>Deposit: $${property.deposit}</span>
                    </div>

                    <div class="border-t border-slate-100 dark:border-slate-700 pt-4 flex justify-between items-center">
                        <div class="flex items-center gap-2">
                            ${tenant ? `
                                <img src="https://i.pravatar.cc/150?u=${tenant.id}" class="w-8 h-8 rounded-full">
                                <span class="text-sm text-slate-600 dark:text-slate-400">${tenant.name}</span>
                            ` : '<span class="text-sm text-amber-600 dark:text-amber-400">No tenant</span>'}
                        </div>
                        <div class="flex gap-2">
                            <button onclick="PropertyController.edit('${property.id}')" class="p-2 text-slate-400 hover:text-primary-600 transition-colors">
                                <i class="fa-solid fa-pen"></i>
                            </button>
                            <button onclick="PropertyController.delete('${property.id}')" class="p-2 text-slate-400 hover:text-red-600 transition-colors">
                                <i class="fa-solid fa-trash"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    /**
     * Filter properties by status
     */
    filter(status) {
        // Update active button state
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('bg-primary-600', 'text-white');
            btn.classList.add('bg-white', 'dark:bg-slate-800', 'text-slate-700', 'dark:text-slate-300');
        });
        event.target.classList.remove('bg-white', 'dark:bg-slate-800', 'text-slate-700', 'dark:text-slate-300');
        event.target.classList.add('bg-primary-600', 'text-white');

        const properties = Store.get('PROPERTIES');
        const filtered = status === 'all' ? properties : properties.filter(p => p.status === status);
        document.getElementById('properties-grid').innerHTML = filtered.map(p => this.createCard(p)).join('');
    },

    /**
     * Show add property modal
     */
    showAddModal() {
        Modal.open('Add Property', `
            <form onsubmit="PropertyController.save(event)" class="space-y-4">
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="form-label">Type</label>
                        <select name="type" class="form-input">
                            <option>Apartment</option>
                            <option>House</option>
                            <option>Condo</option>
                            <option>Studio</option>
                        </select>
                    </div>
                    <div>
                        <label class="form-label">Status</label>
                        <select name="status" class="form-input">
                            <option value="vacant">Vacant</option>
                            <option value="occupied">Occupied</option>
                            <option value="maintenance">Maintenance</option>
                        </select>
                    </div>
                </div>
                <div>
                    <label class="form-label">Address</label>
                    <input type="text" name="address" required class="form-input">
                </div>
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="form-label">Bedrooms</label>
                        <input type="number" name="bedrooms" required class="form-input">
                    </div>
                    <div>
                        <label class="form-label">Bathrooms</label>
                        <input type="number" name="bathrooms" required class="form-input">
                    </div>
                </div>
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="form-label">Monthly Rent ($)</label>
                        <input type="number" name="rent" required class="form-input">
                    </div>
                    <div>
                        <label class="form-label">Deposit ($)</label>
                        <input type="number" name="deposit" required class="form-input">
                    </div>
                </div>
                <div>
                    <label class="form-label">Image URL</label>
                    <input type="url" name="image" placeholder="https://..." class="form-input">
                </div>
                <div class="flex justify-end gap-3 pt-4">
                    <button type="button" onclick="Modal.close()" class="btn-secondary">Cancel</button>
                    <button type="submit" class="btn-primary">Save Property</button>
                </div>
            </form>
        `);
    },

    /**
     * Save new property
     */
    save(e) {
        e.preventDefault();
        const form = e.target;
        
        const data = {
            type: form.type.value,
            status: form.status.value,
            address: form.address.value,
            bedrooms: parseInt(form.bedrooms.value),
            bathrooms: parseInt(form.bathrooms.value),
            rent: parseInt(form.rent.value),
            deposit: parseInt(form.deposit.value),
            image: form.image.value || 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400'
        };
        
        Store.add('PROPERTIES', data);
        Modal.close();
        Router.navigate('properties');
    },

    /**
     * Edit property
     */
    edit(id) {
        const property = Store.find('PROPERTIES', id);
        const newRent = prompt('New monthly rent:', property.rent);
        
        if (newRent && !isNaN(newRent)) {
            Store.update('PROPERTIES', id, { rent: parseInt(newRent) });
            Router.navigate('properties');
        }
    },

    /**
     * Delete property
     */
    delete(id) {
        if (confirm('Are you sure you want to delete this property?')) {
            Store.delete('PROPERTIES', id);
            Router.navigate('properties');
        }
    }
};