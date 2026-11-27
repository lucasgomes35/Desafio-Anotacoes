
function obterAnotacoes() {
    const dados = localStorage.getItem("anotacoes");

    return dados ? JSON.parse(dados) : [];
}


function adicionar() {
    const titulo = document.querySelector("#titulo");
    const descricao = document.querySelector("#descricao");

    if (titulo.value.trim() === "" || descricao.value.trim() === "") {
        alert("Preencha todos os campos!");
        return;
    }

    const anotacoes = obterAnotacoes();

    const anotacao = {
        id: Date.now(),
        titulo: titulo.value,
        descricao: descricao.value
    };

    anotacoes.push(anotacao);

    localStorage.setItem("anotacoes", JSON.stringify(anotacoes));

    titulo.value = "";
    descricao.value = "";

    listar();
}


function listar() {
    const lista = document.querySelector("#lista");

    lista.innerHTML = "";

    const anotacoes = obterAnotacoes();

    if (anotacoes.length === 0) {
        lista.textContent = "Nenhuma anotação cadastrada.";
        return;
    }

    anotacoes.forEach(anotacao => {
        const item = document.createElement("div");

        item.className = "anotacao";

        const titulo = document.createElement("h3");
        titulo.textContent = anotacao.titulo;

        const descricao = document.createElement("p");
        descricao.textContent = anotacao.descricao;

        const botao = document.createElement("button");
        botao.textContent = "Excluir";
        botao.className = "excluir";

        botao.onclick = function() {
            excluir(anotacao.id);
        };

        item.appendChild(titulo);
        item.appendChild(descricao);
        item.appendChild(botao);

        lista.appendChild(item);
    });
}


function excluir(id) {
    const anotacoes = obterAnotacoes();

    const restantes = anotacoes.filter(
        anotacao => anotacao.id !== id
    );

    localStorage.setItem("anotacoes", JSON.stringify(restantes));

    listar();
}


listar();
