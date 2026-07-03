import { getState, setRoute } from './state.js';
import { getCartCount } from './cart.js';
import { renderHero, renderCatalogControls, renderProductGrid, renderCartItem, renderEmptyState } from './components.js';

const appRoot = document.getElementById('app');
const cartCountNode = document.getElementById('cart-count');

function updateCartBadge() {
  if (cartCountNode) {
    cartCountNode.textContent = String(getCartCount());
  }
}

function renderHome() {
  const state = getState();

  appRoot.innerHTML = `
    ${renderHero()}
    <section class="catalog-shell">
      ${renderCatalogControls(state)}
      <div class="product-grid" data-product-grid></div>
    </section>
  `;

  renderCatalogProducts();
}

function renderAbout() {
  appRoot.innerHTML = `
    <section class="details-card">
      <h2>About EliteCart</h2>
      <p>EliteCart is a modular storefront built with semantic HTML, modern CSS, and JavaScript modules. It highlights performance, accessibility, and a thoughtful user experience for modern online retail.</p>
      <div class="tag-list">
        <span class="tag">Responsive</span>
        <span class="tag">Accessible</span>
        <span class="tag">Fast</span>
        <span class="tag">Persistent Cart</span>
      </div>
    </section>
  `;
}

function renderCart() {
  const cart = getState().cart;
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  appRoot.innerHTML = `
    <section class="cart-grid">
      <div class="cart-card">
        <h2>Your Cart</h2>
        ${cart.length ? `
          <div class="cart-list">
            ${cart.map((item) => renderCartItem(item)).join('')}
          </div>
        ` : renderEmptyState('Your cart is empty. Add something beautiful.')}
      </div>
      <aside class="cart-card summary-card">
        <h3>Order Summary</h3>
        <div class="summary-row"><span>Subtotal</span><span>$${subtotal.toFixed(2)}</span></div>
        <div class="summary-row"><span>Shipping</span><span>Free</span></div>
        <div class="summary-row total"><span>Total</span><span>$${subtotal.toFixed(2)}</span></div>
        <button class="btn btn-primary">Checkout</button>
      </aside>
    </section>
  `;
}

function renderProductDetails() {
  const productId = getState().route.split('/').pop();
  const product = getState().products.find((item) => item.id === Number(productId));

  if (!product) {
    appRoot.innerHTML = '<div class="empty-state">Product not found.</div>';
    return;
  }

  appRoot.innerHTML = `
    <section class="details-card">
      <div class="details-grid">
        <img loading="lazy" src="${product.image}" alt="${product.name}" />
        <div>
          <p class="product-meta"><span>${product.category}</span><span>${product.badge}</span></p>
          <h2>${product.name}</h2>
          <p>${product.description}</p>
          <div class="tag-list">
            ${product.features.map((feature) => `<span class="tag">${feature}</span>`).join('')}
          </div>
          <div class="price-row" style="margin-top: 1rem;">
            <span class="price">$${product.price}</span>
            <button class="btn btn-primary" data-add-to-cart="${product.id}">Add to cart</button>
          </div>
        </div>
      </div>
    </section>
  `;
}

function filterProducts() {
  const state = getState();
  const search = state.searchQuery.toLowerCase();
  let list = state.products.filter((product) => {
    const categoryMatch = state.selectedCategory === 'all' || product.category === state.selectedCategory;
    const searchMatch = !search || product.name.toLowerCase().includes(search) || product.description.toLowerCase().includes(search);
    return categoryMatch && searchMatch;
  });

  switch (state.sortBy) {
    case 'price-asc':
      list = list.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      list = list.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      list = list.sort((a, b) => b.rating - a.rating);
      break;
    default:
      list = list.sort((a, b) => Number(b.id) - Number(a.id));
  }

  return list;
}

function normalizeRoute(path) {
  if (!path) {
    return '/';
  }

  const cleaned = path.replace(/\/+$|^\/index\.html$/g, '');
  if (cleaned === '') {
    return '/';
  }

  return cleaned;
}

export function renderCatalogProducts() {
  const container = document.querySelector('[data-product-grid]');
  if (!container) {
    return;
  }

  container.innerHTML = renderProductGrid(filterProducts());
}

export function renderRoute() {
  const state = getState();
  const path = normalizeRoute(state.route || '/');
  if (path !== state.route) {
    setRoute(path);
  }

  updateCartBadge();

  if (path === '/' || path === '/catalog') {
    renderHome();
    return;
  }

  if (path === '/about') {
    renderAbout();
    return;
  }

  if (path === '/cart') {
    renderCart();
    return;
  }

  if (path.startsWith('/product/')) {
    renderProductDetails();
    return;
  }

  renderHome();
}

export function initRouter() {
  const handleRoute = () => {
    const rawPath = window.location.pathname;
    const path = normalizeRoute(rawPath);

    if (path !== rawPath) {
      history.replaceState({}, '', path);
    }

    setRoute(path);
    renderRoute();
  };

  window.addEventListener('popstate', handleRoute);
  document.addEventListener('click', (event) => {
    const anchor = event.target.closest('a[data-route]');
    if (!anchor) {
      return;
    }
    const route = anchor.getAttribute('href');
    event.preventDefault();
    history.pushState({}, '', route);
    setRoute(route);
    renderRoute();
  });

  handleRoute();
}

export function navigate(path) {
  history.pushState({}, '', path);
  setRoute(path);
  renderRoute();
}
