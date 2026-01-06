import fs from "fs";
import path from "path";

const filePath = path.resolve("data/products.json");

export function loadProducts() {
  try {
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, "[]");
      return [];
    }

    const data = fs.readFileSync(filePath, "utf-8").trim();

    if (!data) {
      fs.writeFileSync(filePath, "[]");
      return [];
    }

    return JSON.parse(data);
  } catch (error) {
    console.error("⚠️ Erro ao carregar dados. Resetando arquivo.");
    fs.writeFileSync(filePath, "[]");
    return [];
  }
}

export function saveProducts(products) {
  fs.writeFileSync(filePath, JSON.stringify(products, null, 2));
}
