import { getState, setCart } from './state.js';

const STORAGE_KEY = 'elitecart-cart';

function persistCart(cart) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}

export function initializeCart() {
  const savedCart = localStorage.getItem(STORAGE_KEY);
  if (savedCart) {
    setCart(JSON.parse(savedCart));
  }
}

export function getCartItems() {
  return getState().cart;
}

export function getCartCount() {
  return getCartItems().reduce((count, item) => count + item.quantity, 0);
}

export function getCartTotal() {
  return getCartItems().reduce((total, item) => total + item.price * item.quantity, 0);
}

export function addToCart(productId) {
  const cart = getCartItems();
  const product = getState().products.find((item) => item.id === Number(productId));
  if (!product) {
    return;
  }

  const existing = cart.find((item) => item.id === product.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  persistCart(cart);
  setCart(cart);
}

export function removeFromCart(productId) {
  const cart = getCartItems().filter((item) => item.id !== Number(productId));
  persistCart(cart);
  setCart(cart);
}

export function updateQuantity(productId, delta) {
  const cart = getCartItems();
  const existing = cart.find((item) => item.id === Number(productId));
  if (!existing) {
    return;
  }

  existing.quantity += delta;
  if (existing.quantity <= 0) {
    removeFromCart(productId);
    return;
  }

  persistCart(cart);
  setCart(cart);
}
