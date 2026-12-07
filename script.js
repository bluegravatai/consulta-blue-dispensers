// Arquivo script.js - Catálogo de Produtos e Dispensers Compatíveis (Imagens na raiz)

const catalogoProdutos = [
  {
    codigo: "85326",
    nome: "PAPEL TOALHA BOBINA BLUE CONFORT 6X200MT",
    imagem: "85326.png",
    dispensersCompativeis: [
      { codigo: "82928", nome: "TOALHEIRO ALAVANCA BRANCO", imagem: "82928.png" },
      { codigo: "82936", nome: "TOALHEIRO AUTO CORTE COMPACTO BRANCO", imagem: "82936.png" },
      { codigo: "85338", nome: "TOALHEIRO AUTO CORTE FUME C/BRANCO", imagem: "85338.png" },
      { codigo: "92920", nome: "TOALHEIRO ALAVANCA BRANCO CENTURY", imagem: "92920.jpg" },
      { codigo: "88798", nome: "TOALHEIRO ALAVANCA FUME/BRANCO", imagem: "88798.png" },
      { codigo: "88732", nome: "TOALHEIRO AUTO CORTE BLACK", imagem: "88732.png" },
      { codigo: "89344", nome: "TOALHEIRO BLUE AUTO CORTE BRAVE BRANCO", imagem: "89344.png" },
      { codigo: "89345", nome: "TOALHEIRO BLUE AUTO CORTE BRAVE PRETO", imagem: "89345.png" },
      { codigo: "93543", nome: "DISPENSER P/ PAPEL TOALHA BOBINA ELETRÔNICO C/ SENSOR BRAVE - NOBRE", imagem: "93543.png" }
    ]
  },
  {
    codigo: "91427",
    nome: "PAPEL TOALHA BOBINA BLUE ECONOMIC 6X260 MTS",
    imagem: "91427.png",
    dispensersCompativeis: [
      { codigo: "82928", nome: "TOALHEIRO ALAVANCA BRANCO", imagem: "82928_2.png" },
      { codigo: "82936", nome: "TOALHEIRO AUTO CORTE COMPACTO BRANCO", imagem: "82936_2.png" },
      { codigo: "85338", nome: "TOALHEIRO AUTO CORTE FUME C/BRANCO", imagem: "85338_2.png" },
      { codigo: "88798", nome: "TOALHEIRO ALAVANCA FUME/BRANCO", imagem: "88798_2.png" },
      { codigo: "92920", nome: "TOALHEIRO ALAVANCA BRANCO CENTURY", imagem: "92920_2.jpg" },
      { codigo: "89344", nome: "TOALHEIRO BLUE AUTO CORTE BRAVE BRANCO", imagem: "89344_2.png" },
      { codigo: "89345", nome: "TOALHEIRO BLUE AUTO CORTE BRAVE PRETO", imagem: "89345_2.png" }
    ]
  },
  {
    codigo: "90921",
    nome: "PAPEL TOALHA BOBINA BLUE PREMIUM MAX 6X300X19",
    imagem: "90921.png",
    dispensersCompativeis: [
      { codigo: "89344", nome: "TOALHEIRO BLUE AUTO CORTE BRAVE BRANCO", imagem: "89344_2.png" },
      { codigo: "89345", nome: "TOALHEIRO BLUE AUTO CORTE BRAVE PRETO", imagem: "89345_2.png" }
    ]
  },
  {
    codigo: "89975",
    nome: "PAPEL TOALHA BOBINA BLUE EXCELLENCE",
    imagem: "89975.png",
    dispensersCompativeis: [
      { codigo: "82936", nome: "TOALHEIRO AUTO CORTE COMPACTO BRANCO", imagem: "82936.png" },
      { codigo: "85338", nome: "TOALHEIRO AUTO CORTE FUME C/BRANCO", imagem: "85338.png" },
      { codigo: "89344", nome: "TOALHEIRO BLUE AUTO CORTE BRAVE BRANCO", imagem: "89344.png" },
      { codigo: "89345", nome: "TOALHEIRO BLUE AUTO CORTE BRAVE PRETO", imagem: "89345.png" }
    ]
  },
  {
    codigo: "85314",
    nome: "PAPEL TOALHA BOBINA BLUE CLASSIC",
    imagem: "85314.png",
    dispensersCompativeis: [
      { codigo: "82928", nome: "TOALHEIRO ALAVANCA BRANCO", imagem: "82928.png" },
      { codigo: "88798", nome: "TOALHEIRO ALAVANCA FUME/BRANCO", imagem: "88798.png" },
      { codigo: "92920", nome: "TOALHEIRO ALAVANCA BRANCO CENTURY", imagem: "92920.jpg" }
    ]
  }
];

// Função chamada pelo botão "Consultar" e pelos botões de exemplo
function testarCodigo(codigo) {
    document.getElementById('campoCodigo').value = codigo;
    buscarEquipamento();
}

function buscarEquipamento() {
    const codigoInput = document.getElementById('campoCodigo').value.trim();
    const divResultado = document.getElementById('resultado');

    if (!codigoInput) {
        divResultado.innerHTML = '<p style="color: red; text-align: center;">Por favor, digite um código de produto.</p>';
        divResultado.className = 'resultado-visivel';
        return;
    }

    // Procura o produto no array
    const produtoEncontrado = catalogoProdutos.find(p => p.codigo === codigoInput);

    if (!produtoEncontrado) {
        divResultado.innerHTML = `<p style="color: red; text-align: center;">Produto com o código "${codigoInput}" não encontrado.</p>`;
        divResultado.className = 'resultado-visivel';
        return;
    }

    // Monta o HTML com a imagem do produto e a lista dos dispensers
    let htmlDispensers = '';
    produtoEncontrado.dispensersCompativeis.forEach(dispenser => {
        htmlDispensers += `
            <div class="dispenser-card" style="display: inline-block; margin: 10px; text-align: center; border: 1px solid #ddd; padding: 10px; border-radius: 8px;">
                <img src="${dispenser.imagem}" alt="${dispenser.nome}" style="width: 120px; height: 120px; object-fit: contain;"><br>
                <strong>${dispenser.codigo}</strong><br>
                <span>${dispenser.nome}</span>
            </div>
        `;
    });

    divResultado.innerHTML = `
        <div style="text-align: center; margin-bottom: 20px;">
            <h2>${produtoEncontrado.nome} (Cód: ${produtoEncontrado.codigo})</h2>
            <img src="${produtoEncontrado.imagem}" alt="${produtoEncontrado.nome}" style="max-width: 200px; height: auto; border-radius: 8px;"><br>
        </div>
        <h3>Dispensers Compatíveis:</h3>
        <div class="lista-dispensers" style="text-align: center;">
            ${htmlDispensers}
        </div>
    `;
    divResultado.className = 'resultado-visivel';
}
