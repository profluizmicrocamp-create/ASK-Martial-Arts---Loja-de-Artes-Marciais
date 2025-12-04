// Aplicação principal
class App {
    constructor() {
        this.cart = this.loadFromStorage('cart') || [];
        this.favorites = this.loadFromStorage('favorites') || [];
        this.purchases = this.loadFromStorage('purchases') || [];
        this.currentView = 'home';
        this.currentProductId = null;
        this.filterCategory = 'all';
        this.searchQuery = '';
        
        this.init();
    }

    init() {
        this.renderHeader();
        this.renderFooter();
        this.setupEventListeners();
    }

    // LocalStorage helpers
    saveToStorage(key, data) {
        localStorage.setItem(key, JSON.stringify(data));
    }

    loadFromStorage(key) {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    }

    // Navegação
    navigateTo(view, hash) {
        this.currentView = view;
        const content = document.getElementById('main-content');
        
        switch(view) {
            case 'home':
                content.innerHTML = this.renderHome();
                break;
            case 'catalog':
                content.innerHTML = this.renderCatalog();
                break;
            case 'product':
                const params = new URLSearchParams(hash.split('?')[1]);
                this.currentProductId = parseInt(params.get('id')) || null;
                content.innerHTML = this.renderProduct();
                break;
            case 'favorites':
                content.innerHTML = this.renderFavorites();
                break;
            case 'cart':
                content.innerHTML = this.renderCart();
                break;
            case 'purchases':
                content.innerHTML = this.renderPurchases();
                break;
        }
        
        this.updateCartBadge();
        this.updateFavoritesBadge();
    }

    // Event Listeners
    setupEventListeners() {
        // Busca
        document.addEventListener('input', (e) => {
            if (e.target.id === 'search-input') {
                this.searchQuery = e.target.value.toLowerCase();
                if (this.currentView === 'catalog') {
                    document.getElementById('main-content').innerHTML = this.renderCatalog();
                }
            }
        });

        // Dark mode toggle
        document.addEventListener('click', (e) => {
            if (e.target.closest('.dark-mode-toggle')) {
                this.toggleDarkMode();
            }
        });

        // Delegation para eventos dinâmicos
        document.addEventListener('click', (e) => {
            const target = e.target.closest('[data-action]');
            if (!target) return;

            const action = target.getAttribute('data-action');
            const id = parseInt(target.getAttribute('data-id')) || null;

            switch(action) {
                case 'add-to-cart':
                    this.addToCart(id);
                    break;
                case 'remove-from-cart':
                    const removeIndex = parseInt(target.getAttribute('data-index'));
                    if (removeIndex !== null && !isNaN(removeIndex)) {
                        this.removeFromCartByIndex(removeIndex);
                    } else {
                        this.removeFromCart(id);
                    }
                    break;
                case 'toggle-favorite':
                    this.toggleFavorite(id);
                    break;
                case 'increase-quantity':
                    const incIndex = parseInt(target.getAttribute('data-index'));
                    if (incIndex !== null && !isNaN(incIndex)) {
                        this.updateQuantityByIndex(incIndex, 1);
                    } else {
                        this.updateQuantity(id, 1);
                    }
                    break;
                case 'decrease-quantity':
                    const decIndex = parseInt(target.getAttribute('data-index'));
                    if (decIndex !== null && !isNaN(decIndex)) {
                        this.updateQuantityByIndex(decIndex, -1);
                    } else {
                        this.updateQuantity(id, -1);
                    }
                    break;
                case 'clear-cart':
                    this.clearCart();
                    break;
                case 'checkout':
                    this.checkout();
                    break;
                case 'remove-favorite':
                    this.toggleFavorite(id);
                    break;
                case 'clear-favorites':
                    this.clearFavorites();
                    break;
                case 'view-product':
                    router.navigate(`#product?id=${id}`);
                    break;
                case 'filter-category':
                    this.filterCategory = target.getAttribute('data-category');
                    if (this.currentView === 'catalog') {
                        document.getElementById('main-content').innerHTML = this.renderCatalog();
                    }
                    break;
                case 'navigate':
                    // Handled by onclick in header
                    break;
            }
        });
    }

    // Carrinho
    addToCart(productId, selectedSize = null) {
        const product = products.find(p => p.id === productId);
        if (!product) return;

        // Se não tiver tamanho selecionado, pegar do formulário ou usar o primeiro disponível
        if (!selectedSize && product.sizes) {
            const sizeInput = document.querySelector(`input[name="size-${productId}"]:checked`);
            selectedSize = sizeInput ? sizeInput.value : (product.sizes.length > 0 ? product.sizes[0] : null);
        }

        // Verificar se já existe item com mesmo ID e tamanho
        const existingItem = this.cart.find(item => 
            item.id === productId && item.selectedSize === selectedSize
        );
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.cart.push({ ...product, quantity: 1, selectedSize: selectedSize });
        }

        this.saveToStorage('cart', this.cart);
        this.updateCartBadge();
        this.showToast('Produto adicionado ao carrinho!', 'success');
        
        if (this.currentView === 'cart') {
            document.getElementById('main-content').innerHTML = this.renderCart();
        }
    }

    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.id !== productId);
        this.saveToStorage('cart', this.cart);
        this.updateCartBadge();
        this.showToast('Produto removido do carrinho', 'info');
        
        if (this.currentView === 'cart') {
            document.getElementById('main-content').innerHTML = this.renderCart();
        }
    }

    removeFromCartByIndex(index) {
        if (index >= 0 && index < this.cart.length) {
            this.cart.splice(index, 1);
            this.saveToStorage('cart', this.cart);
            this.updateCartBadge();
            this.showToast('Produto removido do carrinho', 'info');
            
            if (this.currentView === 'cart') {
                document.getElementById('main-content').innerHTML = this.renderCart();
            }
        }
    }

    updateQuantity(productId, change) {
        const item = this.cart.find(item => item.id === productId);
        if (!item) return;

        item.quantity += change;
        
        if (item.quantity <= 0) {
            this.removeFromCart(productId);
            return;
        }

        this.saveToStorage('cart', this.cart);
        
        if (this.currentView === 'cart') {
            document.getElementById('main-content').innerHTML = this.renderCart();
        }
    }

    updateQuantityByIndex(index, change) {
        if (index >= 0 && index < this.cart.length) {
            const item = this.cart[index];
            item.quantity += change;
            
            if (item.quantity <= 0) {
                this.removeFromCartByIndex(index);
                return;
            }

            this.saveToStorage('cart', this.cart);
            
            if (this.currentView === 'cart') {
                document.getElementById('main-content').innerHTML = this.renderCart();
            }
        }
    }

    clearCart() {
        this.cart = [];
        this.saveToStorage('cart', this.cart);
        this.updateCartBadge();
        this.showToast('Carrinho limpo', 'info');
        
        if (this.currentView === 'cart') {
            document.getElementById('main-content').innerHTML = this.renderCart();
        }
    }

    getCartTotal() {
        return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    // Favoritos
    toggleFavorite(productId) {
        const index = this.favorites.indexOf(productId);
        
        if (index > -1) {
            this.favorites.splice(index, 1);
            this.showToast('Removido dos favoritos', 'info');
        } else {
            this.favorites.push(productId);
            this.showToast('Adicionado aos favoritos!', 'success');
        }

        this.saveToStorage('favorites', this.favorites);
        this.updateFavoritesBadge();
        
        // Re-renderizar se estiver na view de favoritos ou produto
        if (this.currentView === 'favorites') {
            document.getElementById('main-content').innerHTML = this.renderFavorites();
        } else if (this.currentView === 'product') {
            document.getElementById('main-content').innerHTML = this.renderProduct();
        }
    }

    isFavorite(productId) {
        return this.favorites.includes(productId);
    }

    clearFavorites() {
        this.favorites = [];
        this.saveToStorage('favorites', this.favorites);
        this.updateFavoritesBadge();
        this.showToast('Favoritos limpos', 'info');
        
        if (this.currentView === 'favorites') {
            document.getElementById('main-content').innerHTML = this.renderFavorites();
        }
    }

    // Checkout
    checkout() {
        if (this.cart.length === 0) {
            this.showToast('Carrinho vazio!', 'error');
            return;
        }

        const purchase = {
            id: Date.now(),
            date: new Date().toLocaleString('pt-BR'),
            items: [...this.cart],
            total: this.getCartTotal()
        };

        this.purchases.push(purchase);
        this.saveToStorage('purchases', this.purchases);
        
        this.cart = [];
        this.saveToStorage('cart', this.cart);
        this.updateCartBadge();
        
        this.showToast('Compra realizada com sucesso!', 'success');
        router.navigate('#purchases');
    }

    // Filtros e busca
    getFilteredProducts() {
        let filtered = [...products];

        // Filtro por categoria
        if (this.filterCategory !== 'all') {
            filtered = filtered.filter(p => p.category === this.filterCategory);
        }

        // Busca
        if (this.searchQuery) {
            filtered = filtered.filter(p => 
                p.name.toLowerCase().includes(this.searchQuery) ||
                p.description.toLowerCase().includes(this.searchQuery)
            );
        }

        return filtered;
    }

    // Toast notifications
    showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.textContent = message;
        document.body.appendChild(toast);

        setTimeout(() => {
            toast.classList.add('show');
        }, 10);

        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    // Dark Mode
    toggleDarkMode() {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        localStorage.setItem('darkMode', isDark);
    }

    loadDarkMode() {
        const isDark = localStorage.getItem('darkMode') === 'true';
        if (isDark) {
            document.body.classList.add('dark-mode');
        }
    }

    // Badges
    updateCartBadge() {
        const badge = document.querySelector('.cart-badge');
        if (badge) {
            const count = this.cart.reduce((sum, item) => sum + item.quantity, 0);
            badge.textContent = count;
            badge.style.display = count > 0 ? 'block' : 'none';
        }
    }

    updateFavoritesBadge() {
        const badge = document.querySelector('.favorites-badge');
        if (badge) {
            badge.textContent = this.favorites.length;
            badge.style.display = this.favorites.length > 0 ? 'block' : 'none';
        }
    }

    // Renderização de componentes
    renderProductCard(product) {
        const isFav = this.isFavorite(product.id);
        return `
            <div class="product-card" data-id="${product.id}">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                    <button class="favorite-btn ${isFav ? 'active' : ''}" 
                            data-action="toggle-favorite" 
                            data-id="${product.id}"
                            aria-label="Favoritar">
                        ❤️
                    </button>
                </div>
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p class="product-description">${product.description}</p>
                    <div class="product-footer">
                        <span class="price">R$ ${product.price.toFixed(2)}</span>
                        <button class="btn btn-primary" 
                                data-action="add-to-cart" 
                                data-id="${product.id}">
                            Adicionar
                        </button>
                    </div>
                    <button class="btn btn-link" 
                            data-action="view-product" 
                            data-id="${product.id}">
                        Ver detalhes
                    </button>
                </div>
            </div>
        `;
    }

    // Renderização de telas
    renderHeader() {
        const header = document.querySelector('header');
        if (!header) return;

        header.innerHTML = `
            <div class="container">
                <div class="logo" data-action="navigate" onclick="router.navigate('#home')">
                    <div class="logo-icon">🥋</div>
                    <span>ASK Martial Arts</span>
                </div>
                <div class="header-search">
                    <input type="text" 
                           id="search-input" 
                           placeholder="Buscar produtos..."
                           value="${this.searchQuery}"
                           onkeypress="if(event.key==='Enter') { window.app.searchQuery = this.value.toLowerCase(); router.navigate('#catalog'); }">
                    <button onclick="window.app.searchQuery = document.getElementById('search-input').value.toLowerCase(); router.navigate('#catalog')">🔍</button>
                </div>
                <nav class="header-nav">
                    <button class="nav-icon" onclick="router.navigate('#favorites')" aria-label="Favoritos">
                        ❤️
                        <span class="favorites-badge">${this.favorites.length}</span>
                    </button>
                    <button class="nav-icon" onclick="router.navigate('#cart')" aria-label="Carrinho">
                        🛒
                        <span class="cart-badge">${this.cart.reduce((sum, item) => sum + item.quantity, 0)}</span>
                    </button>
                    <button class="dark-mode-toggle" aria-label="Modo escuro">🌙</button>
                </nav>
            </div>
        `;
    }

    renderFooter() {
        const footer = document.querySelector('footer');
        if (!footer) return;

        footer.innerHTML = `
            <div class="container">
                <p>&copy; 2024 ASK Martial Arts. Todos os direitos reservados.</p>
                <div class="footer-links">
                    <a href="#home">Home</a>
                    <a href="#catalog">Catálogo</a>
                    <a href="#favorites">Favoritos</a>
                    <a href="#cart">Carrinho</a>
                    <a href="#purchases">Compras</a>
                </div>
            </div>
        `;
    }

    renderHome() {
        const featuredProducts = products.slice(0, 6);
        
        return `
            <section class="hero">
                <div class="hero-content">
                    <h1>Bem-vindo à ASK Martial Arts</h1>
                    <p class="slogan">Força, Disciplina e Excelência em Cada Movimento</p>
                    <p class="hero-intro">Somos especialistas em equipamentos de alta qualidade para todas as artes marciais. 
                    Na ASK Martial Arts, oferecemos produtos profissionais que combinam tecnologia, durabilidade e design, 
                    garantindo o melhor desempenho em seus treinos e competições. Seja você um iniciante ou um atleta experiente, 
                    temos tudo que você precisa para elevar seu jogo ao próximo nível.</p>
                    <button class="btn btn-large" onclick="router.navigate('#catalog')">
                        Ver Catálogo
                    </button>
                </div>
            </section>

            <section class="categories-section">
                <div class="container">
                    <h2>Categorias</h2>
                    <div class="categories-grid">
                        ${categories.filter(c => c.id !== 'all').map(cat => `
                            <div class="category-card" 
                                 data-action="filter-category" 
                                 data-category="${cat.id}"
                                 onclick="router.navigate('#catalog')">
                                <div class="category-icon">${cat.icon}</div>
                                <h3>${cat.name}</h3>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </section>

            <section class="featured-section">
                <div class="container">
                    <h2>Produtos em Destaque</h2>
                    <div class="products-grid">
                        ${featuredProducts.map(p => this.renderProductCard(p)).join('')}
                    </div>
                </div>
            </section>
        `;
    }

    renderCatalog() {
        const filteredProducts = this.getFilteredProducts();
        
        // Atualizar campo de busca se existir
        setTimeout(() => {
            const searchInput = document.getElementById('search-input');
            if (searchInput) {
                searchInput.value = this.searchQuery;
            }
        }, 0);
        
        return `
            <section class="catalog-section">
                <div class="container">
                    <h1>Catálogo de Produtos</h1>
                    
                    <div class="catalog-filters">
                        <div class="filter-buttons">
                            ${categories.map(cat => `
                                <button class="filter-btn ${this.filterCategory === cat.id ? 'active' : ''}"
                                        data-action="filter-category"
                                        data-category="${cat.id}">
                                    ${cat.icon} ${cat.name}
                                </button>
                            `).join('')}
                        </div>
                    </div>

                    <div class="results-info">
                        <p>${filteredProducts.length} produto(s) encontrado(s)</p>
                    </div>

                    ${filteredProducts.length > 0 ? `
                        <div class="products-grid">
                            ${filteredProducts.map(p => this.renderProductCard(p)).join('')}
                        </div>
                    ` : `
                        <div class="empty-state">
                            <p>Nenhum produto encontrado.</p>
                            <button class="btn btn-primary" onclick="router.navigate('#catalog')">
                                Ver todos os produtos
                            </button>
                        </div>
                    `}
                </div>
            </section>
        `;
    }

    renderProduct() {
        const product = products.find(p => p.id === this.currentProductId);
        if (!product) {
            return '<div class="container"><p>Produto não encontrado.</p></div>';
        }

        const isFav = this.isFavorite(product.id);
        const relatedProducts = products
            .filter(p => p.category === product.category && p.id !== product.id)
            .slice(0, 4);

        return `
            <section class="product-section">
                <div class="container">
                    <button class="btn btn-link" onclick="router.navigate('#catalog')">
                        ← Voltar ao catálogo
                    </button>

                    <div class="product-detail">
                        <div class="product-images">
                            <img src="${product.image}" alt="${product.name}" class="main-image">
                        </div>
                        <div class="product-details">
                            <h1>${product.name}</h1>
                            <p class="product-category">${categories.find(c => c.id === product.category)?.name || product.category}</p>
                            <p class="product-price">R$ ${product.price.toFixed(2)}</p>
                            <p class="product-long-description">${product.longDescription}</p>
                            
                            ${product.sizes && product.sizes.length > 0 ? `
                                <div class="product-sizes">
                                    <h3>Tamanho:</h3>
                                    <div class="size-selector">
                                        ${product.sizes.map(size => `
                                            <label class="size-option">
                                                <input type="radio" 
                                                       name="size-${product.id}" 
                                                       value="${size}"
                                                       ${product.sizes.indexOf(size) === 0 ? 'checked' : ''}>
                                                <span>${size}</span>
                                            </label>
                                        `).join('')}
                                    </div>
                                </div>
                            ` : ''}
                            
                            <div class="product-actions">
                                <button class="btn btn-primary btn-large" 
                                        data-action="add-to-cart" 
                                        data-id="${product.id}">
                                    Adicionar ao Carrinho
                                </button>
                                <button class="btn btn-secondary ${isFav ? 'active' : ''}" 
                                        data-action="toggle-favorite" 
                                        data-id="${product.id}">
                                    ${isFav ? '❤️ Favoritado' : '🤍 Favoritar'}
                                </button>
                            </div>
                        </div>
                    </div>

                    ${relatedProducts.length > 0 ? `
                        <div class="related-products">
                            <h2>Produtos Relacionados</h2>
                            <div class="products-grid">
                                ${relatedProducts.map(p => this.renderProductCard(p)).join('')}
                            </div>
                        </div>
                    ` : ''}
                </div>
            </section>
        `;
    }

    renderFavorites() {
        const favoriteProducts = products.filter(p => this.favorites.includes(p.id));

        return `
            <section class="favorites-section">
                <div class="container">
                    <h1>Meus Favoritos</h1>
                    
                    ${favoriteProducts.length > 0 ? `
                        <div class="favorites-header">
                            <p>${favoriteProducts.length} produto(s) favoritado(s)</p>
                            <button class="btn btn-secondary" data-action="clear-favorites">
                                Limpar Favoritos
                            </button>
                        </div>
                        <div class="products-grid">
                            ${favoriteProducts.map(p => this.renderProductCard(p)).join('')}
                        </div>
                    ` : `
                        <div class="empty-state">
                            <p>Você ainda não tem favoritos.</p>
                            <button class="btn btn-primary" onclick="router.navigate('#catalog')">
                                Explorar Produtos
                            </button>
                        </div>
                    `}
                </div>
            </section>
        `;
    }

    renderCart() {
        if (this.cart.length === 0) {
            return `
                <section class="cart-section">
                    <div class="container">
                        <h1>Carrinho de Compras</h1>
                        <div class="empty-state">
                            <p>Seu carrinho está vazio.</p>
                            <button class="btn btn-primary" onclick="router.navigate('#catalog')">
                                Continuar Comprando
                            </button>
                        </div>
                    </div>
                </section>
            `;
        }

        const total = this.getCartTotal();

        return `
            <section class="cart-section">
                <div class="container">
                    <h1>Carrinho de Compras</h1>
                    
                    <div class="cart-header">
                        <button class="btn btn-secondary" data-action="clear-cart">
                            Limpar Carrinho
                        </button>
                    </div>

                    <div class="cart-items">
                        ${this.cart.map((item, index) => `
                            <div class="cart-item">
                                <img src="${item.image}" alt="${item.name}">
                                <div class="cart-item-info">
                                    <h3>${item.name}</h3>
                                    ${item.selectedSize ? `<p class="cart-item-size">Tamanho: ${item.selectedSize}</p>` : ''}
                                    <p class="cart-item-price">R$ ${item.price.toFixed(2)}</p>
                                </div>
                                <div class="cart-item-quantity">
                                    <button class="quantity-btn" 
                                            data-action="decrease-quantity" 
                                            data-index="${index}">-</button>
                                    <span>${item.quantity}</span>
                                    <button class="quantity-btn" 
                                            data-action="increase-quantity" 
                                            data-index="${index}">+</button>
                                </div>
                                <div class="cart-item-total">
                                    <p>R$ ${(item.price * item.quantity).toFixed(2)}</p>
                                </div>
                                <button class="remove-btn" 
                                        data-action="remove-from-cart" 
                                        data-index="${index}"
                                        aria-label="Remover">×</button>
                            </div>
                        `).join('')}
                    </div>

                    <div class="cart-summary">
                        <div class="cart-total">
                            <h2>Total: R$ ${total.toFixed(2)}</h2>
                        </div>
                        <button class="btn btn-primary btn-large" data-action="checkout">
                            Finalizar Compra
                        </button>
                    </div>
                </div>
            </section>
        `;
    }

    renderPurchases() {
        if (this.purchases.length === 0) {
            return `
                <section class="purchases-section">
                    <div class="container">
                        <h1>Histórico de Compras</h1>
                        <div class="empty-state">
                            <p>Você ainda não realizou compras.</p>
                            <button class="btn btn-primary" onclick="router.navigate('#catalog')">
                                Explorar Produtos
                            </button>
                        </div>
                    </div>
                </section>
            `;
        }

        return `
            <section class="purchases-section">
                <div class="container">
                    <h1>Histórico de Compras</h1>
                    
                    <div class="purchases-list">
                        ${this.purchases.reverse().map(purchase => `
                            <div class="purchase-card">
                                <div class="purchase-header">
                                    <h3>Compra #${purchase.id}</h3>
                                    <p class="purchase-date">${purchase.date}</p>
                                </div>
                                <div class="purchase-items">
                                    ${purchase.items.map(item => `
                                        <div class="purchase-item">
                                            <img src="${item.image}" alt="${item.name}">
                                            <div>
                                                <p><strong>${item.name}</strong></p>
                                                <p>Quantidade: ${item.quantity} × R$ ${item.price.toFixed(2)}</p>
                                            </div>
                                        </div>
                                    `).join('')}
                                </div>
                                <div class="purchase-total">
                                    <strong>Total: R$ ${purchase.total.toFixed(2)}</strong>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </section>
        `;
    }
}

// Inicializar app quando DOM estiver pronto
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.app = new App();
        window.app.loadDarkMode();
    });
} else {
    window.app = new App();
    window.app.loadDarkMode();
}

