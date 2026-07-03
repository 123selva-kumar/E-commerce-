export async function loadProducts() {
  const response = await fetch('./data/products.json');
  if (!response.ok) {
    throw new Error('Unable to load products.');
  }
  return response.json();
}
