import { loadProducts } from './modules/api.js';
import { initializeCart, addToCart, removeFromCart, updateQuantity, getCartCount } from './modules/cart.js';
import { renderRoute, initRouter, renderCatalogProducts } from './modules/router.js';
import { setProducts, setSearchQuery, setSelectedCategory, setSortBy, getState } from './modules/state.js';

const themeToggle = document.getElementById('theme-toggle');

function applyTheme(theme) {
  document.body.classList.toggle('dark-theme', theme === 'dark');
  if (themeToggle) {
    themeToggle.textContent = theme === 'dark' ? 'Dark' : 'Light';
  }
  localStorage.setItem('elitecart-theme', theme);
}

const app = {
  async init() {
    initializeCart();
    const savedTheme = localStorage.getItem('elitecart-theme') || 'light';
    applyTheme(savedTheme);
    const products = await loadProducts();
    setProducts(products);

    initRouter();
    this.attachGlobalEvents();
    renderRoute();
  },

  attachGlobalEvents() {
    document.addEventListener('click', (event) => {
      const addButton = event.target.closest('[data-add-to-cart]');
      if (addButton) {
        event.preventDefault();
        addToCart(addButton.dataset.addToCart);
        renderRoute();
        return;
      }

      const increaseButton = event.target.closest('[data-quantity-increase]');
      if (increaseButton) {
        event.preventDefault();
        updateQuantity(increaseButton.dataset.quantityIncrease, 1);
        renderRoute();
        return;
      }

      const decreaseButton = event.target.closest('[data-quantity-decrease]');
      if (decreaseButton) {
        event.preventDefault();
        updateQuantity(decreaseButton.dataset.quantityDecrease, -1);
        renderRoute();
        return;
      }

      const removeButton = event.target.closest('[data-remove-item]');
      if (removeButton) {
        event.preventDefault();
        removeFromCart(removeButton.dataset.removeItem);
        renderRoute();
      }
    });

    if (themeToggle) {
      themeToggle.addEventListener('click', () => {
        const nextTheme = document.body.classList.contains('dark-theme') ? 'light' : 'dark';
        applyTheme(nextTheme);
      });
    }

    document.addEventListener('change', (event) => {
      const categorySelect = event.target.closest('[data-category-filter]');
      if (categorySelect) {
        setSelectedCategory(categorySelect.value);
        renderCatalogProducts();
        return;
      }

      const sortSelect = event.target.closest('[data-sort-filter]');
      if (sortSelect) {
        setSortBy(sortSelect.value);
        renderCatalogProducts();
      }
    });

    document.addEventListener('input', (event) => {
      const searchInput = event.target.closest('[data-search]');
      if (searchInput) {
        setSearchQuery(searchInput.value);
        renderCatalogProducts();
      }
    });
  },
};

app.init();
