// Fonctionnalités avancées pour le frontend
// ============================================

// Configuration avancée
const CONFIG = {
    API_BASE_URL: window.location.hostname === 'localhost' ? 'http://localhost:3000/api' : '/api',
    REFRESH_INTERVAL: 30000, // 30 secondes
    AUTO_REFRESH: true,
    NOTIFICATION_DURATION: 5000
};

// Gestion des notifications avancées
class NotificationManager {
    constructor() {
        this.container = document.getElementById('toastContainer');
        this.notifications = [];
    }

    show(message, type = 'success', duration = CONFIG.NOTIFICATION_DURATION) {
        const notification = this.createNotification(message, type);
        this.container.appendChild(notification);
        this.notifications.push(notification);

        setTimeout(() => {
            this.dismiss(notification);
        }, duration);
    }

    createNotification(message, type) {
        const icons = {
            success: 'check-circle',
            error: 'exclamation-circle',
            warning: 'exclamation-triangle',
            info: 'info-circle'
        };

        const colors = {
            success: 'bg-green-500',
            error: 'bg-red-500',
            warning: 'bg-yellow-500',
            info: 'bg-blue-500'
        };

        const notification = document.createElement('div');
        notification.className = `toast ${colors[type]} text-white px-6 py-4 rounded-lg shadow-lg mb-3 flex items-center justify-between`;
        notification.innerHTML = `
            <div class="flex items-center">
                <i class="fas fa-${icons[type]} mr-3"></i>
                <span>${message}</span>
            </div>
            <button onclick="this.parentElement.remove()" class="ml-4 text-white hover:text-gray-200">
                <i class="fas fa-times"></i>
            </button>
        `;

        return notification;
    }

    dismiss(notification) {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
        this.notifications = this.notifications.filter(n => n !== notification);
    }

    dismissAll() {
        this.notifications.forEach(n => this.dismiss(n));
    }
}

// Gestion du chargement
class LoadingManager {
    constructor() {
        this.loadingElements = new Map();
    }

    show(elementId, message = 'Chargement...') {
        const element = document.getElementById(elementId);
        if (!element) return;

        this.loadingElements.set(elementId, element.innerHTML);
        element.innerHTML = `
            <div class="flex items-center justify-center py-8">
                <div class="loading-spinner mr-3"></div>
                <span class="text-gray-600">${message}</span>
            </div>
        `;
    }

    hide(elementId) {
        const element = document.getElementById(elementId);
        if (!element) return;

        const originalContent = this.loadingElements.get(elementId);
        if (originalContent) {
            element.innerHTML = originalContent;
            this.loadingElements.delete(elementId);
        }
    }

    showGlobal(message = 'Chargement...') {
        const loader = document.getElementById('globalLoader');
        if (!loader) {
            const loaderDiv = document.createElement('div');
            loaderDiv.id = 'globalLoader';
            loaderDiv.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
            loaderDiv.innerHTML = `
                <div class="bg-white rounded-xl p-8 flex flex-col items-center">
                    <div class="loading-spinner mb-4"></div>
                    <span class="text-gray-700">${message}</span>
                </div>
            `;
            document.body.appendChild(loaderDiv);
        }
        loader.classList.remove('hidden');
    }

    hideGlobal() {
        const loader = document.getElementById('globalLoader');
        if (loader) {
            loader.classList.add('hidden');
        }
    }
}

// Gestion de la recherche avancée
class SearchManager {
    constructor(data, callback) {
        this.data = data;
        this.callback = callback;
        this.searchIndex = this.buildSearchIndex(data);
    }

    buildSearchIndex(data) {
        const index = new Map();
        data.forEach(item => {
            const searchText = this.extractSearchText(item).toLowerCase();
            index.set(item.id, searchText);
        });
        return index;
    }

    extractSearchText(item) {
        return [
            item.nom || '',
            item.code_produit || '',
            item.description || '',
            item.marque || '',
            item.modele || ''
        ].join(' ');
    }

    search(query) {
        if (!query || query.length < 2) {
            return this.data;
        }

        const searchTerms = query.toLowerCase().split(' ');
        return this.data.filter(item => {
            const searchText = this.searchIndex.get(item.id) || '';
            return searchTerms.every(term => searchText.includes(term));
        });
    }

    updateData(newData) {
        this.data = newData;
        this.searchIndex = this.buildSearchIndex(newData);
    }
}

// Gestion des filtres avancés
class FilterManager {
    constructor() {
        this.activeFilters = new Map();
    }

    setFilter(key, value) {
        this.activeFilters.set(key, value);
        this.applyFilters();
    }

    removeFilter(key) {
        this.activeFilters.delete(key);
        this.applyFilters();
    }

    clearAllFilters() {
        this.activeFilters.clear();
        this.applyFilters();
    }

    applyFilters() {
        const event = new CustomEvent('filtersChanged', {
            detail: Object.fromEntries(this.activeFilters)
        });
        document.dispatchEvent(event);
    }

    getActiveFilters() {
        return Object.fromEntries(this.activeFilters);
    }
}

// Gestion du tri
class SortManager {
    constructor(data, key = 'nom', direction = 'asc') {
        this.data = data;
        this.key = key;
        this.direction = direction;
    }

    sort(key, direction) {
        this.key = key;
        this.direction = direction;

        this.data.sort((a, b) => {
            let comparison = 0;
            
            if (typeof a[key] === 'string' && typeof b[key] === 'string') {
                comparison = a[key].localeCompare(b[key]);
            } else if (typeof a[key] === 'number' && typeof b[key] === 'number') {
                comparison = a[key] - b[key];
            } else {
                comparison = String(a[key]).localeCompare(String(b[key]));
            }

            return this.direction === 'asc' ? comparison : -comparison;
        });

        return this.data;
    }
}

// Gestion de la pagination
class PaginationManager {
    constructor(data, itemsPerPage = 10) {
        this.data = data;
        this.itemsPerPage = itemsPerPage;
        this.currentPage = 1;
    }

    setPage(page) {
        this.currentPage = page;
        return this.getPaginatedData();
    }

    nextPage() {
        if (this.currentPage < this.getTotalPages()) {
            this.currentPage++;
            return this.getPaginatedData();
        }
        return this.getPaginatedData();
    }

    previousPage() {
        if (this.currentPage > 1) {
            this.currentPage--;
            return this.getPaginatedData();
        }
        return this.getPaginatedData();
    }

    getPaginatedData() {
        const start = (this.currentPage - 1) * this.itemsPerPage;
        const end = start + this.itemsPerPage;
        return this.data.slice(start, end);
    }

    getTotalPages() {
        return Math.ceil(this.data.length / this.itemsPerPage);
    }

    getCurrentPage() {
        return this.currentPage;
    }

    getTotalItems() {
        return this.data.length;
    }

    updateData(newData) {
        this.data = newData;
        this.currentPage = 1;
    }
}

// Gestion de l'état local
class StateManager {
    constructor() {
        this.state = this.loadState();
    }

    setState(key, value) {
        this.state[key] = value;
        this.saveState();
        this.notifyListeners(key, value);
    }

    getState(key) {
        return this.state[key];
    }

    loadState() {
        try {
            const saved = localStorage.getItem('gestion_stock_state');
            return saved ? JSON.parse(saved) : {};
        } catch (e) {
            console.error('Erreur chargement état:', e);
            return {};
        }
    }

    saveState() {
        try {
            localStorage.setItem('gestion_stock_state', JSON.stringify(this.state));
        } catch (e) {
            console.error('Erreur sauvegarde état:', e);
        }
    }

    notifyListeners(key, value) {
        const event = new CustomEvent('stateChanged', {
            detail: { key, value }
        });
        document.dispatchEvent(event);
    }
}

// Gestion des raccourcis clavier
class KeyboardManager {
    constructor() {
        this.shortcuts = new Map();
        this.init();
    }

    init() {
        document.addEventListener('keydown', (e) => {
            this.handleKeyPress(e);
        });
    }

    register(key, callback, description) {
        this.shortcuts.set(key, { callback, description });
    }

    handleKeyPress(e) {
        const shortcut = this.shortcuts.get(e.key);
        if (shortcut && !e.ctrlKey && !e.altKey && !e.metaKey) {
            e.preventDefault();
            shortcut.callback();
        }
    }

    getAvailableShortcuts() {
        return Array.from(this.shortcuts.entries()).map(([key, value]) => ({
            key,
            description: value.description
        }));
    }
}

// Gestion de l'impression
class PrintManager {
    printElement(elementId, title = 'Document') {
        const element = document.getElementById(elementId);
        if (!element) return;

        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>${title}</title>
                <link rel="stylesheet" href="https://cdn.tailwindcss.com">
                <style>
                    body { font-family: Arial, sans-serif; padding: 20px; }
                    .no-print { display: none; }
                    @media print {
                        .no-print { display: none; }
                    body { -webkit-print-color-adjust: exact; }
                    table { width: 100%; border-collapse: collapse; }
                        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                        th { background-color: #f5f5f5; }
                    }
                </style>
            </head>
            <body>
                <h1>${title}</h1>
                ${element.innerHTML}
                <script>
                    window.onload = function() {
                        window.print();
                        window.close();
                    }
                </script>
            </body>
            </html>
        `);
    }

    printTable(tableData, title = 'Tableau') {
        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>${title}</title>
                <style>
                    body { font-family: Arial, sans-serif; padding: 20px; }
                    table { width: 100%; border-collapse: collapse; margin-top: 20px; }
                    th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
                    th { background-color: #f5f5f5; font-weight: bold; }
                    @media print {
                        body { -webkit-print-color-adjust: exact; }
                    }
                </style>
            </head>
            <body>
                <h1>${title}</h1>
                <p>Imprimé le ${new Date().toLocaleDateString('fr-FR')}</p>
                <table>
                    <thead>
                        <tr>
                            ${Object.keys(tableData[0]).map(key => `<th>${key}</th>`).join('')}
                        </tr>
                    </thead>
                    <tbody>
                        ${tableData.map(row => `
                            <tr>
                                ${Object.values(row).map(value => `<td>${value}</td>`).join('')}
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
                <script>
                    window.onload = function() {
                        window.print();
                        window.close();
                    }
                </script>
            </body>
            </html>
        `);
    }
}

// Gestion de l'export de données
class ExportManager {
    exportToCSV(data, filename = 'export.csv') {
        if (!data || data.length === 0) {
            notificationManager.show('Aucune donnée à exporter', 'warning');
            return;
        }

        const headers = Object.keys(data[0]);
        const csvContent = [
            headers.join(','),
            ...data.map(row => headers.map(header => {
                const value = row[header];
                return `"${String(value).replace(/"/g, '""')}"`;
            }).join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = filename;
        link.click();
        URL.revokeObjectURL(link.href);

        notificationManager.show('Export CSV réussi', 'success');
    }

    exportToJSON(data, filename = 'export.json') {
        if (!data || data.length === 0) {
            notificationManager.show('Aucune donnée à exporter', 'warning');
            return;
        }

        const jsonContent = JSON.stringify(data, null, 2);
        const blob = new Blob([jsonContent], { type: 'application/json' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = filename;
        link.click();
        URL.revokeObjectURL(link.href);

        notificationManager.show('Export JSON réussi', 'success');
    }

    exportToPDF(elementId, filename = 'document.pdf') {
        // Pour un vrai export PDF, vous pouvez utiliser jsPDF ou html2canvas
        notificationManager.show('Export PDF non implémenté - utiliser imprimer navigateur', 'info');
    }
}

// Initialisation des managers
const notificationManager = new NotificationManager();
const loadingManager = new LoadingManager();
const stateManager = new StateManager();
const printManager = new PrintManager();
const exportManager = new ExportManager();

// Export pour utilisation dans app.js
window.appUtils = {
    notificationManager,
    loadingManager,
    stateManager,
    printManager,
    exportManager,
    SearchManager,
    FilterManager,
    SortManager,
    PaginationManager,
    KeyboardManager
};