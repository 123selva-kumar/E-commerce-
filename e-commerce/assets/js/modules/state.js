const state = {
  products: [],
  cart: [],
  route: '/',
  searchQuery: '',
  selectedCategory: 'all',
  sortBy: 'featured',
};

export function getState() {
  return state;
}

export function setProducts(products) {
  state.products = products;
}

export function setCart(cart) {
  state.cart = cart;
}

export function setRoute(route) {
  state.route = route;
}

export function setSearchQuery(query) {
  state.searchQuery = query;
}

export function setSelectedCategory(category) {
  state.selectedCategory = category;
}

export function setSortBy(sort) {
  state.sortBy = sort;
}
