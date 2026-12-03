// Catálogo de Equipamentos (Dispensers)
const dispensers = {
    "86680": { codigo: "86680", nome: "DISPENSER ROLAO BLACK WHITE", imagem: "img/86680.png" },
    "86892": { codigo: "86892", nome: "DISPENSER ROLAO BLACK - BLUE", imagem: "img/86892.png" },
    "87116": { codigo: "87116", nome: "DISPENSER ROLAO BLUE WHITE", imagem: "img/87116.png" },
    "82938": { codigo: "82938", nome: "DISPENSER ROLAO BRANCO PLESTIN", imagem: "img/82938.png" },
    "85340": { codigo: "85340", nome: "DISPENSER ROLAO FUME C/BRANCO", imagem: "img/85340.png" },
    "85641": { codigo: "85641", nome: "DISPENSER ROLAO BLUE TRANSP/BCO - CENTURY PLESTIN", imagem: "img/85641.png" }
};

// Base de Produtos e seus dispensers compatíveis
const produtos = {
    "89975": {
        codigo: "89975",
        nome: "PAPEL HIGIENICO ROLAO BRANCO LUXO 8X300X10CM",
        imagem: "img/89975.png",
        compativeis: ["86680", "86892", "87116", "82938", "85340", "85641"]
    },
    "85314": {
        codigo: "85314",
        nome: "PAPEL HIGIENICO BLUE SR PREMIUM 8X300X10CM",
        imagem: "img/85314.png",
        compativeis: ["86680", "86892", "87116", "82938", "85340", "85641"]
    }
};

document.getElementById("campoCodigo").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        buscarEquipamento();
    }
});

function testarCodigo(cod) {
    document.getElementById("campoCodigo").value = cod;
    buscarEquipamento();
}

function buscarEquipamento() {
    const codigoDigitado = document.getElementById("campoCodigo").value.trim().toUpperCase();
    const caixaResultado = document.getElementById("resultado");

    if (codigoDigitado === "") {
        caixaResultado.className = "erro";
        caixaResultado.innerHTML = "Por favor, digite o código do produto.";
        return;
    }

    const item = produtos[codigoDigitado];

    if (item) {
        const cardsDispensers = item.compativeis.map(codDisp => {
            const disp = dispensers[codDisp];
            return `
                <div class="dispenser-card">
                    <img src="${disp.imagem}" alt="${disp.nome}">
                    <span class="dispenser-codigo">Cód: ${disp.codigo}</span>
                    <div class="dispenser-nome">${disp.nome}</div>
                </div>
            `;
        }).join("");

        caixaResultado.className = "sucesso";
        caixaResultado.innerHTML = `
            <div class="produto-card">
                <img src="${item.imagem}" alt="${item.nome}">
                <div class="produto-info">
                    <span class="badge">CÓD. ${item.codigo}</span>
                    <h2>${item.nome}</h2>
                </div>
            </div>
            <h3 class="secao-titulo">Dispensers Compatíveis (${item.compativeis.length}):</h3>
            <div class="dispensers-grid">
                ${cardsDispensers}
            </div>
        `;
    } else {
        caixaResultado.className = "erro";
        caixaResultado.innerHTML = `O código <strong>"${codigoDigitado}"</strong> não foi encontrado no catálogo.`;
    }
}
