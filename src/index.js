import readline from "readline";
import {
  addProduct,
  listProducts,
  updateProduct,
  deleteProduct,
  searchProduct
} from "./products.js";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function menu() {
  console.log(`
=== AgilStore ===
1. Adicionar produto
2. Listar produtos
3. Atualizar produto
4. Excluir produto
5. Buscar produto
0. Sair
`);
  rl.question("Escolha uma opção: ", option => {
    switch (option) {
      case "1":
        rl.question("Nome: ", name => {
          rl.question("Categoria: ", category => {
            rl.question("Quantidade: ", quantity => {
              rl.question("Preço: ", price => {
                addProduct({ name, category, quantity, price });
                menu();
              });
            });
          });
        });
        break;

      case "2":
        listProducts();
        menu();
        break;

      case "3":
        rl.question("ID do produto: ", id => {
          rl.question("Novo nome (enter p/ manter): ", name => {
            const updates = {};
            if (name) updates.name = name;
            updateProduct(Number(id), updates);
            menu();
          });
        });
        break;

      case "4":
        rl.question("ID do produto: ", id => {
          deleteProduct(Number(id));
          menu();
        });
        break;

      case "5":
        rl.question("Buscar por ID ou nome: ", term => {
          searchProduct(term);
          menu();
        });
        break;

      case "0":
        rl.close();
        break;

      default:
        console.log("❌ Opção inválida");
        menu();
    }
  });
}

menu();
