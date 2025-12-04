// Sistema de roteamento SPA simples
class Router {
    constructor() {
        this.routes = {};
        this.currentRoute = '';
        this.init();
    }

    init() {
        // Mapear rotas
        this.routes = {
            '': 'home',
            '#home': 'home',
            '#catalog': 'catalog',
            '#product': 'product',
            '#favorites': 'favorites',
            '#cart': 'cart',
            '#purchases': 'purchases'
        };

        // Escutar mudanças de hash
        window.addEventListener('hashchange', () => this.handleRoute());
        
        // Aguardar app estar pronto antes de processar rota inicial
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                setTimeout(() => this.handleRoute(), 100);
            });
        } else {
            setTimeout(() => this.handleRoute(), 100);
        }
    }

    handleRoute() {
        const hash = window.location.hash || '#home';
        const route = this.routes[hash.split('?')[0]] || 'home';
        
        this.currentRoute = route;
        
        // Chamar função correspondente no app.js
        if (typeof window.app !== 'undefined' && window.app.navigateTo) {
            window.app.navigateTo(route, hash);
        } else {
            // Se app ainda não estiver pronto, tentar novamente em breve
            setTimeout(() => this.handleRoute(), 50);
        }
    }

    navigate(path) {
        window.location.hash = path;
    }
}

// Inicializar router
const router = new Router();

