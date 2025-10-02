let tbody = document.getElementById("body")
let produtos = JSON.parse(localStorage.getItem("produtos") || "[]");

function salvar() {
  localStorage.setItem("produtos", JSON.stringify(produtos));
}

function formatarPreco(raw) {

  const n = Number(String(raw ?? "").replace(',', '.'));
  return Number.isFinite(n) ? n.toFixed(2) : '0.00';
}

function redenizarTabela(){
tbody.innerHTML = "";


produtos.forEach((p, index) => {
    const tr = document.createElement("tr");

    tr.innerHTML += `
    <td>${p[0]}</td>
    <td>R$ ${formatarPreco(p[1])}</td>
    <td>${p[2]}</td>
    <td>${p[3]}</td>
    <td>${p[4]}</td>
    <td>${p[5]}</td>
    <td>
        <button class="editar bg-blue-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-blue-700 transition""(${index})">Editar</button>
        <button class="excluir bg-red-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-red-700 transition"(${index})">Excluir</button>
    `;

    tbody.appendChild(tr);


tr.querySelector(".excluir").addEventListener("click", () => {
    if(confirm("Deseja excluir item?")){
        produtos.splice(index, 1);
        localStorage.setItem("produtos", JSON.stringify(produtos));
        salvar();
        redenizarTabela();
    
   }
    });

    tr.querySelector(".editar").addEventListener("click", () => editar(index));
  
});
}
function editar(index) {
    const produto = produtos[index];

    let nome = prompt("Editar nome:", produto[0]); if (nome === null) return;

    let preco = prompt("Editar preço:", produto[1]); if (preco === null) return;
    
    let categoria = prompt("Editar categoria:", produto[2]); if (categoria === null) return;

    let origem = prompt("Editar origem:", produto[3]); if (origem === null) return;
    
    let lote = prompt("Editar lote:", produto[4]); if (lote === null) return;
    
    let dtValidade = prompt("Editar validade:", produto[5]); if (dtValidade === null) return; 
      
    produtos[index] = [
    nome.trim() || produto[0],
    preco.trim().replace(',', '.') || produto[1],
    categoria.trim() || produto[2],
    origem.trim() || produto[3],
    lote.trim() || produto[4],
    dtValidade.trim() || produto[5]
  ];
    

    salvar();
    redenizarTabela();


}
redenizarTabela();
