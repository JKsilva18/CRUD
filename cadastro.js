document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");
  

 form.addEventListener("submit", function (event) {
    event.preventDefault();


    const nome = document.getElementById("nome").value.trim();
    const preco = document.getElementById("preco").value.trim();
    const categoria = document.getElementById("categoria").value.trim();
    const origem = document.getElementById("origem").value.trim();
    const lote = document.getElementById("lote").value.trim();
    const dtValidade = document.getElementById("dtValidade").value.trim();  

     if (nome === "" || preco === "" || categoria === "" || origem === "" || lote === "" || dtValidade === "") {
      alert("Por favor, preencha todos os campos!");
      return;
    }

    let produtos = JSON.parse(localStorage.getItem("produtos") ?? '[1]');
    produtos.push([nome, preco, categoria, origem, lote, dtValidade])

    localStorage.setItem('produtos', JSON.stringify(produtos))
   

    form.reset();

});








});









/*const adicionarNome = [];
const tabela = document.getElementById("tabela");
const form = document.getElementById("lista");
const novoitem = document.getElementById("novoitem");

//Adicionar Nome
//addEventListener escuta o que está sendo feito
form.addEventListener("submit", function (event) {
  event.preventDefault();
  const nome = document.getElementById("novoitem").value.trim(); //trim para tirar o espaço
  if (nome !== "") {
    adicionarNome.push(nome);
    adicionarNomeNaTabela();
    form.reset(); //resetar formulario
  }
  console.log(nome);
});

function adicionarNomeNaTabela() {
  tabela.innerHTML = ""; //limpa a tabela
  adicionarNome.forEach((item, index) => { //forEach percorre um array 
    const row = document.createElement("tr");
    const id = document.createElement("td"); // createElement cria um elemento como botão e etc
    const nome = document.createElement("td");
    const acoes = document.createElement("td");
     const atualizar = document.createElement('button');
     const limpar = document.createElement('button');
    id.textContent = index + 1
    nome.textContent = novoitem.value; //texto escrito dentro do elemento 
    atualizar.textContent = 'atualizar'
    limpar.textContent = 'limpar'

    acoes.appendChild(atualizar)
    acoes.appendChild(limpar)
     row.appendChild(id)
     row.appendChild(nome)
     row.appendChild(acoes)
    tabela.appendChild(row);

    atualizar.addEventListener("click", function(){
      let editar = prompt("Atualize aqui");
     
     
      
    })


  });

let produto = {nome, preco, categoria, origem, lote, dtValidade};
}*/

