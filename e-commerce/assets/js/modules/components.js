// Reusable UI component markup builders for the catalog experience.

export function renderHero() {
  return `
    <section class="hero">
      <article class="hero-card">
        <p class="eyebrow">Elevated essentials</p>
        <h1>Discover modern products designed to feel premium at EliteCart.</h1>
        <p>Browse a curated catalog of thoughtful products for work, travel, and everyday living.</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="/catalog" data-route="/catalog">Shop collection</a>
          <a class="btn btn-secondary" href="/about" data-route="/about">Learn more</a>
        </div>
        <div class="hero-metrics">
          <div class="metric"><strong>24h</strong><span>Fast dispatch</span></div>
          <div class="metric"><strong>4.8/5</strong><span>Average rating</span></div>
          <div class="metric"><strong>100%</strong><span>Secure checkout</span></div>
        </div>
      </article>
      <aside class="hero-panel panel">
        <h2 class="panel-title">Why shoppers love EliteCart</h2>
        <ul class="panel-list">
          <li>Curated products with premium finishes</li>
          <li>Accessible browsing with keyboard support</li>
          <li>Instant cart updates and persisted preferences</li>
        </ul>
      </aside>
    </section>
  `;
}

export function renderCatalogControls(state) {
  const categories = ['all', ...new Set(state.products.map((product) => product.category))];

  return `
    <div class="catalog-controls">
      <div class="input-group">
        <span aria-hidden="true">🔎</span>
        <input type="search" data-search placeholder="Search products" value="${state.searchQuery}" aria-label="Search products" />
      </div>
      <div class="select-group">
        <label for="category-filter">Category</label>
        <select id="category-filter" data-category-filter>
          ${categories.map((category) => `<option value="${category}" ${state.selectedCategory === category ? 'selected' : ''}>${category === 'all' ? 'All' : category}</option>`).join('')}
        </select>
      </div>
      <div class="select-group">
        <label for="sort-filter">Sort</label>
        <select id="sort-filter" data-sort-filter>
          <option value="featured" ${state.sortBy === 'featured' ? 'selected' : ''}>Featured</option>
          <option value="price-asc" ${state.sortBy === 'price-asc' ? 'selected' : ''}>Price: Low to High</option>
          <option value="price-desc" ${state.sortBy === 'price-desc' ? 'selected' : ''}>Price: High to Low</option>
          <option value="rating" ${state.sortBy === 'rating' ? 'selected' : ''}>Top Rated</option>
        </select>
      </div>
    </div>
  `;
}

export function renderProductCard(product) {
  return `
    <article class="product-card">
      <div class="product-image-panel">
        <img loading="lazy" src="${product.image}" alt="${product.name}" />
      </div>
      <div class="product-meta">
        <span>${product.category}</span>
        <span>${product.badge}</span>
      </div>
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <div class="price-row">
        <span class="price">$${product.price}</span>
        <div class="product-actions">
          <a class="link-btn" href="/product/${product.id}" data-route="/product/${product.id}">Details</a>
          <button class="btn btn-primary" data-add-to-cart="${product.id}">Add</button>
        </div>
      </div>
    </article>
  `;
}

export function renderProductGrid(products) {
  if (!products.length) {
    return '<div class="empty-state">No products match your filters.</div>';
  }

  return products.map((product) => renderProductCard(product)).join('');
}

export function renderCartItem(item) {
  return `
    <div class="cart-item">
      <div class="cart-item-main">
        <img loading="lazy" src="${item.image}" alt="${item.name}" />
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <p>$${item.price} each</p>
          <div class="quantity-controls">
            <button data-quantity-decrease="${item.id}">−</button>
            <span>${item.quantity}</span>
            <button data-quantity-increase="${item.id}">+</button>
          </div>
        </div>
      </div>
      <div class="product-actions">
        <span class="price">$${item.price * item.quantity}</span>
        <button class="link-btn" data-remove-item="${item.id}">Remove</button>
      </div>
    </div>
  `;
}

export function renderEmptyState(message) {
  return `<div class="empty-state">${message}</div>`;
}
