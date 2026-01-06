import { loadProducts, saveProducts } from "./storage.js";
import { generateId, isValidNumber } from "./utils.js";

export function addProduct({ name, category, quantity, price }) {
  const products = loadProducts();

  if (!name || !category || !isValidNumber(quantity) || !isValidNumber(price)) {
    console.log("❌ Dados inválidos.");
    return;
  }

  const product = {
    id: generateId(products),
    name,
    category,
    quantity: Number(quantity),
    price: Number(price)
  };

  products.push(product);
  saveProducts(products);
  console.log("✅ Produto adicionado com sucesso!");
}

export function listProducts() {
  const products = loadProducts();
  if (products.length === 0) {
    console.log("⚠️ Nenhum produto cadastrado.");
    return;
  }
  console.table(products);
}

export function updateProduct(id, updates) {
  const products = loadProducts();
  const product = products.find(p => p.id === id);

  if (!product) {
    console.log("❌ Produto não encontrado.");
    return;
  }

  Object.assign(product, updates);
  saveProducts(products);
  console.log("✅ Produto atualizado com sucesso!");
}

export function deleteProduct(id) {
  let products = loadProducts();
  const exists = products.some(p => p.id === id);

  if (!exists) {
    console.log("❌ Produto não encontrado.");
    return;
  }

  products = products.filter(p => p.id !== id);
  saveProducts(products);
  console.log("🗑️ Produto removido com sucesso!");
}

export function searchProduct(term) {
  const products = loadProducts();
  const result = products.filter(
    p =>
      p.id === Number(term) ||
      p.name.toLowerCase().includes(term.toLowerCase())
  );

  if (result.length === 0) {
    console.log("❌ Nenhum produto encontrado.");
    return;
  }

  console.table(result);
}
