class No {
    constructor() {
        this.chaves = [];
        this.filhos = [];
    }

    get folha() {
        return this.filhos.length === 0;
    }
}

let raiz = new No();

function buscarValor(no, valor) {
    let i = 0;

    while (i < no.chaves.length && valor > no.chaves[i]) i++;

    if (no.chaves[i] === valor) return true;

    return no.folha ? false : buscarValor(no.filhos[i], valor);
}

function dividir(pai, i) {
    let filho = pai.filhos[i];
    let novo = new No();

    novo.chaves = filho.chaves.splice(2);
    let meio = filho.chaves.pop();

    if (!filho.folha) novo.filhos = filho.filhos.splice(2);

    pai.chaves.splice(i, 0, meio);
    pai.filhos.splice(i + 1, 0, novo);
}

function inserirNo(no, valor) {
    let i = no.chaves.length - 1;

    if (no.folha) {
        no.chaves.push(valor);
        no.chaves.sort((a, b) => a - b);
        return;
    }

    while (i >= 0 && valor < no.chaves[i]) i--;
    i++;

    if (no.filhos[i].chaves.length === 3) {
        dividir(no, i);
        if (valor > no.chaves[i]) i++;
    }

    inserirNo(no.filhos[i], valor);
}

function inserir() {
    let valor = Number(document.getElementById("valor").value);

    if (!Number.isSafeInteger(valor) || document.getElementById("valor").value === "") {
        return mensagem("Digite um número inteiro!");
    }

    if (buscarValor(raiz, valor)) return mensagem("Número já existe!");

    if (raiz.chaves.length === 3) {
        let nova = new No();
        nova.filhos.push(raiz);
        dividir(nova, 0);
        raiz = nova;
    }

    inserirNo(raiz, valor);
    mensagem("Número inserido!");
    desenhar();
}

function buscar() {
    let valor = Number(document.getElementById("valor").value);

    mensagem(buscarValor(raiz, valor) ? "Número encontrado!" : "Número não encontrado!");
}

function remover() {
    let valor = Number(document.getElementById("valor").value);

    if (!Number.isSafeInteger(valor) || document.getElementById("valor").value === "") {
        return mensagem("Digite um número inteiro!");
    }

    if (!buscarValor(raiz, valor)) return mensagem("Número não encontrado!");

    // Reinsere os demais valores para reconstruir a árvore.
    let valores = [];

    function coletar(no) {
        if (no.folha) {
            valores.push(...no.chaves);
        } else {
            no.chaves.forEach((chave, i) => {
                coletar(no.filhos[i]);
                valores.push(chave);
            });
            coletar(no.filhos[no.chaves.length]);
        }
    }

    coletar(raiz);
    raiz = new No();

    valores.filter(v => v !== valor).forEach(v => {
        if (raiz.chaves.length === 3) {
            let nova = new No();
            nova.filhos.push(raiz);
            dividir(nova, 0);
            raiz = nova;
        }
        inserirNo(raiz, v);
    });

    mensagem("Número removido!");
    desenhar();
}

function desenharNo(no) {
    let grupo = document.createElement("div");
    grupo.className = "grupo";

    let elemento = document.createElement("div");
    elemento.className = "no";
    elemento.textContent = no.chaves.join(" | ");
    grupo.appendChild(elemento);

    if (!no.folha) {
        let filhos = document.createElement("div");
        filhos.className = "filhos";

        no.filhos.forEach(filho => filhos.appendChild(desenharNo(filho)));

        grupo.appendChild(filhos);
    }

    return grupo;
}

function desenhar() {
    let area = document.getElementById("arvore");
    area.innerHTML = "";

    if (raiz.chaves.length === 0) {
        area.textContent = "Árvore vazia";
        return;
    }

    area.appendChild(desenharNo(raiz));
}

function mensagem(texto) {
    document.getElementById("mensagem").textContent = texto;
}

desenhar();

function limpar() {
    raiz = new No();
    mensagem("Árvore limpa!");
    desenhar();
}

function exemplo() {
    raiz = new No();

    [10, 20, 30, 40, 50, 60, 70].forEach(valor => {
        if (raiz.chaves.length === 3) {
            let nova = new No();
            nova.filhos.push(raiz);
            dividir(nova, 0);
            raiz = nova;
        }

        inserirNo(raiz, valor);
    });

    mensagem("Exemplo carregado!");
    desenhar();
}