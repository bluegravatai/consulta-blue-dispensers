// Arquivo script.js - Catálogo de Produtos e Dispensers Compatíveis (Blue Distribuição Brasil)

const catalogoProdutos = [
  {
    codigo: "89975",
    nome: "PAPEL HIGIENICO ROLAO BRANCO LUXO 8X300X10CM",
    imagem: "89975.png",
    dispensersCompativeis: [
      { codigo: "82938", nome: "DISPENSER ROLAO BRANCO PLESTIN", imagem: "82938.png" },
      { codigo: "85340", nome: "DISPENSER ROLAO FUME C/BRANCO", imagem: "85340.png" },
      { codigo: "85641", nome: "DISPENSER ROLAO BLUE TRANSP/BCO - CENTURY PLESTIN", imagem: "85641.png" },
      { codigo: "86680", nome: "DISPENSER ROLAO BLACK WHITE", imagem: "86680.png" },
      { codigo: "86892", nome: "DISPENSER ROLAO BLACK - BLUE", imagem: "86892.png" },
      { codigo: "87116", nome: "DISPENSER ROLAO BLUE WHITE", imagem: "87116.png" }
    ]
  },
  {
    codigo: "85314",
    nome: "PAPEL HIGIENICO BLUE SR PREMIUM 8X300X10CM",
    imagem: "85314.png",
    dispensersCompativeis: [
      { codigo: "82938", nome: "DISPENSER ROLAO BRANCO PLESTIN", imagem: "82938.png" },
      { codigo: "85340", nome: "DISPENSER ROLAO FUME C/BRANCO", imagem: "85340.png" },
      { codigo: "85641", nome: "DISPENSER ROLAO BLUE TRANSP/BCO - CENTURY PLESTIN", imagem: "85641.png" },
      { codigo: "86680", nome: "DISPENSER ROLAO BLACK WHITE", imagem: "86680.png" },
      { codigo: "86892", nome: "DISPENSER ROLAO BLACK - BLUE", imagem: "86892.png" },
      { codigo: "87116", nome: "DISPENSER ROLAO BLUE WHITE", imagem: "87116.png" }
    ]
  },
  {
    codigo: "85326",
    nome: "PAPEL TOALHA BOBINA BLUE CONFORT 6X200MT",
    imagem: "85326.png",
    dispensersCompativeis: [
      { codigo: "82928", nome: "TOALHEIRO ALAVANCA BRANCO", imagem: "82928.png" },
      { codigo: "82936", nome: "TOALHEIRO AUTO CORTE COMPACTO BRANCO", imagem: "82936.png" },
      { codigo: "85338", nome: "TOALHEIRO AUTO CORTE FUME C/BRANCO", imagem: "85338.png" },
      { codigo: "85965", nome: "TOALHEIRO COMPACTO ELETRONICO BRANCO/FUME", imagem: "85965.png" },
      { codigo: "88798", nome: "TOALHEIRO ALAVANCA FUME/BRANCO", imagem: "88798.png" },
      { codigo: "89344", nome: "TOALHEIRO BLUE AUTO CORTE BRAVE BRANCO", imagem: "89344.png" },
      { codigo: "89345", nome: "TOALHEIRO BLUE AUTO CORTE BRAVE PRETO", imagem: "89345.png" },
      { codigo: "93543", nome: "DISPENSER P/ PAPEL TOALHA BOBINA ELETRÔNICO C/ SENSOR BRAVE - NOBRE", imagem: "93543.png" },
      { codigo: "88732", nome: "TOALHEIRO AUTO CORTE BLACK", imagem: "88732.png" },
      { codigo: "92920", nome: "TOALHEIRO ALAVANCA BRANCO CENTURY", imagem: "92920.jpg" }
    ]
  },
  {
    codigo: "91427",
    nome: "PAPEL TOALHA BOBINA BLUE ECONOMIC 6X260 MTS",
    imagem: "91427.png",
    dispensersCompativeis: [
      { codigo: "82928", nome: "TOALHEIRO ALAVANCA BRANCO", imagem: "82928.png" },
      { codigo: "82936", nome: "TOALHEIRO AUTO CORTE COMPACTO BRANCO", imagem: "82936.png" },
      { codigo: "85338", nome: "TOALHEIRO AUTO CORTE FUME C/BRANCO", imagem: "85338.png" },
      { codigo: "85965", nome: "TOALHEIRO COMPACTO ELETRONICO BRANCO/FUME", imagem: "85965.png" },
      { codigo: "88798", nome: "TOALHEIRO ALAVANCA FUME/BRANCO", imagem: "88798.png" },
      { codigo: "89344", nome: "TOALHEIRO BLUE AUTO CORTE BRAVE BRANCO", imagem: "89344.png" },
      { codigo: "89345", nome: "TOALHEIRO BLUE AUTO CORTE BRAVE PRETO", imagem: "89345.png" },
      { codigo: "93543", nome: "DISPENSER P/ PAPEL TOALHA BOBINA ELETRÔNICO C/ SENSOR BRAVE - NOBRE", imagem: "93543.png" }
    ]
  },
  {
    codigo: "90921",
    nome: "PAPEL TOALHA BOBINA BLUE PREMIUM MAX 6X300X19",
    imagem: "90921.png",
    dispensersCompativeis: [
      { codigo: "89344", nome: "TOALHEIRO BLUE AUTO CORTE BRAVE BRANCO", imagem: "89344.png" },
      { codigo: "89345", nome: "TOALHEIRO BLUE AUTO CORTE BRAVE PRETO", imagem: "89345.png" }
    ]
  },
  {
    codigo: "91105",
    nome: "PAPEL TOALHA INTERFOLHADA 20X20 FS OPTIPAPER C/ 1.000",
    imagem: "91105.jpg",
    dispensersCompativeis: [
      { codigo: "86145", nome: "TOALHEIRO INTERFOLHADO BRANCO C/BRANCO", imagem: "86145.png" },
      { codigo: "88800", nome: "TOALHEIRO INTERFOLHADO BRANCO/FUME", imagem: "88800.png" },
      { codigo: "92707", nome: "TOALHEIRO INTERFOLHAS NOBRE SELECT PRETO FRENTE INOX ESCOVADO", imagem: "92707.png" },
      { codigo: "88615", nome: "TOALHEIRO BLUE INTERFOLHAS MAX WHITE", imagem: "88615.png" },
      { codigo: "90149", nome: "TOALHEIRO BLUE INTERFOLHAS MAX BLACK WHITE", imagem: "90149.png" },
      { codigo: "92606", nome: "TOALHEIRO INTERFOLHAS 2 E 3 DOBRAS WHITE", imagem: "92606.png" }
    ]
  },
  {
    codigo: "90030",
    nome: "PAPEL TOALHA INTERFOLHAS FS OPTIPAPER 21.5X20CM 4.500FL",
    imagem: "90030.png",
    dispensersCompativeis: [
      { codigo: "86145", nome: "TOALHEIRO INTERFOLHADO BRANCO C/BRANCO", imagem: "86145.png" },
      { codigo: "88800", nome: "TOALHEIRO INTERFOLHADO BRANCO/FUME", imagem: "88800.png" },
      { codigo: "92707", nome: "TOALHEIRO INTERFOLHAS NOBRE SELECT PRETO FRENTE INOX ESCOVADO", imagem: "92707.png" },
      { codigo: "88615", nome: "TOALHEIRO BLUE INTERFOLHAS MAX WHITE", imagem: "88615.png" },
      { codigo: "90149", nome: "TOALHEIRO BLUE INTERFOLHAS MAX BLACK WHITE", imagem: "90149.png" },
      { codigo: "92606", nome: "TOALHEIRO INTERFOLHAS 2 E 3 DOBRAS WHITE", imagem: "92606.png" }
    ]
  },
  {
    codigo: "90029",
    nome: "PAPEL TOALHA INTERFOLHAS FS OPTIPAPER 18X250 PREMIUM 4.500FLS",
    imagem: "90029.png",
    dispensersCompativeis: [
      { codigo: "86145", nome: "TOALHEIRO INTERFOLHADO BRANCO C/BRANCO", imagem: "86145.png" },
      { codigo: "88800", nome: "TOALHEIRO INTERFOLHADO BRANCO/FUME", imagem: "88800.png" },
      { codigo: "92707", nome: "TOALHEIRO INTERFOLHAS NOBRE SELECT PRETO FRENTE INOX ESCOVADO", imagem: "92707.png" },
      { codigo: "88615", nome: "TOALHEIRO BLUE INTERFOLHAS MAX WHITE", imagem: "88615.png" },
      { codigo: "90149", nome: "TOALHEIRO BLUE INTERFOLHAS MAX BLACK WHITE", imagem: "90149.png" },
      { codigo: "92606", nome: "TOALHEIRO INTERFOLHAS 2 E 3 DOBRAS WHITE", imagem: "92606.png" }
    ]
  },
  {
    codigo: "90330",
    nome: "PAPEL TOALHA INTERFOLHAS FD OPTIPAPER 12X200",
    imagem: "90330.png",
    dispensersCompativeis: [
      { codigo: "86145", nome: "TOALHEIRO INTERFOLHADO BRANCO C/BRANCO", imagem: "86145.png" },
      { codigo: "88800", nome: "TOALHEIRO INTERFOLHADO BRANCO/FUME", imagem: "88800.png" },
      { codigo: "92707", nome: "TOALHEIRO INTERFOLHAS NOBRE SELECT PRETO FRENTE INOX ESCOVADO", imagem: "92707.png" },
      { codigo: "88615", nome: "TOALHEIRO BLUE INTERFOLHAS MAX WHITE", imagem: "88615.png" },
      { codigo: "90149", nome: "TOALHEIRO BLUE INTERFOLHAS MAX BLACK WHITE", imagem: "90149.png" },
      { codigo: "92606", nome: "TOALHEIRO INTERFOLHAS 2 E 3 DOBRAS WHITE", imagem: "92606.png" }
    ]
  },
  {
    codigo: "92830",
    nome: "PAPEL TOALHA BOBINA OPTIPAPER 6X200MTS SLIM",
    imagem: "92830.png",
    dispensersCompativeis: [
      { codigo: "82928", nome: "TOALHEIRO ALAVANCA BRANCO", imagem: "82928.png" },
      { codigo: "82936", nome: "TOALHEIRO AUTO CORTE COMPACTO BRANCO", imagem: "82936.png" },
      { codigo: "85338", nome: "TOALHEIRO AUTO CORTE FUME C/BRANCO", imagem: "85338.png" },
      { codigo: "85965", nome: "TOALHEIRO COMPACTO ELETRONICO BRANCO/FUME", imagem: "85965.png" },
      { codigo: "88798", nome: "TOALHEIRO ALAVANCA FUME/BRANCO", imagem: "88798.png" },
      { codigo: "89344", nome: "TOALHEIRO BLUE AUTO CORTE BRAVE BRANCO", imagem: "89344.png" },
      { codigo: "89345", nome: "TOALHEIRO BLUE AUTO CORTE BRAVE PRETO", imagem: "89345.png" },
      { codigo: "93543", nome: "DISPENSER P/ PAPEL TOALHA BOBINA ELETRÔNICO C/ SENSOR BRAVE - NOBRE", imagem: "93543.png" },
      { codigo: "88732", nome: "TOALHEIRO AUTO CORTE BLACK", imagem: "88732.png" },
      { codigo: "92920", nome: "TOALHEIRO ALAVANCA BRANCO CENTURY", imagem: "92920.jpg" }
    ]
  },
  {
    codigo: "89624",
    nome: "PAPEL TOALHA BOBINA OPTIPAPER 6X200MTS CONFORT",
    imagem: "89624.png",
    dispensersCompativeis: [
      { codigo: "82928", nome: "TOALHEIRO ALAVANCA BRANCO", imagem: "82928.png" },
      { codigo: "82936", nome: "TOALHEIRO AUTO CORTE COMPACTO BRANCO", imagem: "82936.png" },
      { codigo: "85338", nome: "TOALHEIRO AUTO CORTE FUME C/BRANCO", imagem: "85338.png" },
      { codigo: "85965", nome: "TOALHEIRO COMPACTO ELETRONICO BRANCO/FUME", imagem: "85965.png" },
      { codigo: "88798", nome: "TOALHEIRO ALAVANCA FUME/BRANCO", imagem: "88798.png" },
      { codigo: "89344", nome: "TOALHEIRO BLUE AUTO CORTE BRAVE BRANCO", imagem: "89344.png" },
      { codigo: "89345", nome: "TOALHEIRO BLUE AUTO CORTE BRAVE PRETO", imagem: "89345.png" },
      { codigo: "93543", nome: "DISPENSER P/ PAPEL TOALHA BOBINA ELETRÔNICO C/ SENSOR BRAVE - NOBRE", imagem: "93543.png" },
      { codigo: "88732", nome: "TOALHEIRO AUTO CORTE BLACK", imagem: "88732.png" },
      { codigo: "92920", nome: "TOALHEIRO ALAVANCA BRANCO CENTURY", imagem: "92920.jpg" }
    ]
  },
  {
    codigo: "89625",
    nome: "PAPEL TOALHA BOBINA OPTIPAPER 6X200MTS PREMIUM",
    imagem: "89625.png",
    dispensersCompativeis: [
      { codigo: "82928", nome: "TOALHEIRO ALAVANCA BRANCO", imagem: "82928.png" },
      { codigo: "82936", nome: "TOALHEIRO AUTO CORTE COMPACTO BRANCO", imagem: "82936.png" },
      { codigo: "85338", nome: "TOALHEIRO AUTO CORTE FUME C/BRANCO", imagem: "85338.png" },
      { codigo: "85965", nome: "TOALHEIRO COMPACTO ELETRONICO BRANCO/FUME", imagem: "85965.png" },
      { codigo: "88798", nome: "TOALHEIRO ALAVANCA FUME/BRANCO", imagem: "88798.png" },
      { codigo: "89344", nome: "TOALHEIRO BLUE AUTO CORTE BRAVE BRANCO", imagem: "89344.png" },
      { codigo: "89345", nome: "TOALHEIRO BLUE AUTO CORTE BRAVE PRETO", imagem: "89345.png" },
      { codigo: "93543", nome: "DISPENSER P/ PAPEL TOALHA BOBINA ELETRÔNICO C/ SENSOR BRAVE - NOBRE", imagem: "93543.png" },
      { codigo: "88732", nome: "TOALHEIRO AUTO CORTE BLACK", imagem: "88732.png" },
      { codigo: "92920", nome: "TOALHEIRO ALAVANCA BRANCO CENTURY", imagem: "92920.jpg" }
    ]
  },
  {
    codigo: "90164",
    nome: "PAPEL HIGIENICO ROLAO FS OPTIPAPER 8X300X10CM",
    imagem: "90164.png",
    dispensersCompativeis: [
      { codigo: "82938", nome: "DISPENSER ROLAO BRANCO PLESTIN", imagem: "82938.png" },
      { codigo: "85340", nome: "DISPENSER ROLAO FUME C/BRANCO", imagem: "85340.png" },
      { codigo: "85641", nome: "DISPENSER ROLAO BLUE TRANSP/BCO - CENTURY PLESTIN", imagem: "85641.png" },
      { codigo: "86680", nome: "DISPENSER ROLAO BLACK WHITE", imagem: "86680.png" },
      { codigo: "86892", nome: "DISPENSER ROLAO BLACK - BLUE", imagem: "86892.png" },
      { codigo: "87116", nome: "DISPENSER ROLAO BLUE WHITE", imagem: "87116.png" }
    ]
  },
  {
    codigo: "89626",
    nome: "PAPEL HIGIENICO ROLAO OPTIPAPER 8X400MTS PREMIUM",
    imagem: "89626.png",
    dispensersCompativeis: [
      { codigo: "82938", nome: "DISPENSER ROLAO BRANCO PLESTIN", imagem: "82938.png" },
      { codigo: "85340", nome: "DISPENSER ROLAO FUME C/BRANCO", imagem: "85340.png" },
      { codigo: "85641", nome: "DISPENSER ROLAO BLUE TRANSP/BCO - CENTURY PLESTIN", imagem: "85641.png" },
      { codigo: "86680", nome: "DISPENSER ROLAO BLACK WHITE", imagem: "86680.png" },
      { codigo: "86892", nome: "DISPENSER ROLAO BLACK - BLUE", imagem: "86892.png" },
      { codigo: "87116", nome: "DISPENSER ROLAO BLUE WHITE", imagem: "87116.png" }
    ]
  },
  {
    codigo: "89753",
    nome: "PAPEL HIGIENICO ROLAO OPTIPAPER FD 8X250MTS PREMIUM",
    imagem: "89753.png",
    dispensersCompativeis: [
      { codigo: "82938", nome: "DISPENSER ROLAO BRANCO PLESTIN", imagem: "82938.png" },
      { codigo: "85340", nome: "DISPENSER ROLAO FUME C/BRANCO", imagem: "85340.png" },
      { codigo: "85641", nome: "DISPENSER ROLAO BLUE TRANSP/BCO - CENTURY PLESTIN", imagem: "85641.png" },
      { codigo: "86680", nome: "DISPENSER ROLAO BLACK WHITE", imagem: "86680.png" },
      { codigo: "86892", nome: "DISPENSER ROLAO BLACK - BLUE", imagem: "86892.png" },
      { codigo: "87116", nome: "DISPENSER ROLAO BLUE WHITE", imagem: "87116.png" }
    ]
  },
  {
    codigo: "90152",
    nome: "PAPEL HIG INTERFOLHAS FD OPTIPAPER 10X20CM 9.000FL",
    imagem: "90152.png",
    dispensersCompativeis: [
      { codigo: "88796", nome: "SUPORTE PAPEL HIG CAI CAI BRANCO/FUME", imagem: "88796.png" },
      { codigo: "87826", nome: "DISPENSER PAPEL HIG INTERFOLHAS BLACK WHITE", imagem: "87826.png" },
      { codigo: "89664", nome: "DISPENSER PAPEL HIG INTERFOLHAS BLACK", imagem: "89664.png" }
    ]
  },
  {
    codigo: "90254",
    nome: "PAPEL HIGIENICO BRANCO 8X300M",
    imagem: "90254.png",
    dispensersCompativeis: [
      { codigo: "82938", nome: "DISPENSER ROLAO BRANCO PLESTIN", imagem: "82938.png" },
      { codigo: "85340", nome: "DISPENSER ROLAO FUME C/BRANCO", imagem: "85340.png" },
      { codigo: "85641", nome: "DISPENSER ROLAO BLUE TRANSP/BCO - CENTURY PLESTIN", imagem: "85641.png" },
      { codigo: "86680", nome: "DISPENSER ROLAO BLACK WHITE", imagem: "86680.png" },
      { codigo: "86892", nome: "DISPENSER ROLAO BLACK - BLUE", imagem: "86892.png" },
      { codigo: "87116", nome: "DISPENSER ROLAO BLUE WHITE", imagem: "87116.png" }
    ]
  },
  {
    codigo: "92768",
    nome: "PAPEL TOALHA INTERFOLHADO  20X20 PCT  C/1000",
    imagem: "92768.png",
    dispensersCompativeis: [
      { codigo: "86145", nome: "TOALHEIRO INTERFOLHADO BRANCO C/BRANCO", imagem: "86145.png" },
      { codigo: "88800", nome: "TOALHEIRO INTERFOLHADO BRANCO/FUME", imagem: "88800.png" },
      { codigo: "92707", nome: "TOALHEIRO INTERFOLHAS NOBRE SELECT PRETO FRENTE INOX ESCOVADO", imagem: "92707.png" },
      { codigo: "88615", nome: "TOALHEIRO BLUE INTERFOLHAS MAX WHITE", imagem: "88615.png" },
      { codigo: "90149", nome: "TOALHEIRO BLUE INTERFOLHAS MAX BLACK WHITE", imagem: "90149.png" },
      { codigo: "92606", nome: "TOALHEIRO INTERFOLHAS 2 E 3 DOBRAS WHITE", imagem: "92606.png" }
    ]
  },
  {
    codigo: "92485",
    nome: "GUARDANAPO LAMINADO LANCHE 15,5X20CM C/4000 FD BLUE",
    imagem: "92485.png",
    dispensersCompativeis: [
      { codigo: "92548", nome: "DISPENSER PLASTICO P/ GUARDANAPO INTERFOLHADO C/PORTA SACHE - BRANCO", imagem: "92548.png" },
      { codigo: "92611", nome: "DISPENSER GUARDANAPO INTERFOLHADO PRETO INOX", imagem: "92611.png" },
      { codigo: "92326", nome: "PORTA GUARDANAPO INTERFOLHADO PRETO", imagem: "92326.png" }
    ]
  },
  {
    codigo: "93421",
    nome: "GUARDANAPO LAMINADO LANCHE 9,5X20CM C/8000 FD BLUE",
    imagem: "93421.png",
    dispensersCompativeis: [
      { codigo: "92548", nome: "DISPENSER PLASTICO P/ GUARDANAPO INTERFOLHADO C/PORTA SACHE - BRANCO", imagem: "92548.png" },
      { codigo: "92611", nome: "DISPENSER GUARDANAPO INTERFOLHADO PRETO INOX", imagem: "92611.png" },
      { codigo: "92326", nome: "PORTA GUARDANAPO INTERFOLHADO PRETO", imagem: "92326.png" }
    ]
  },
  {
    codigo: "92548",
    nome: "DISPENSER PLASTICO P/ GUARDANAPO INTERFOLHADO C/PORTA SACHE - BRANCO",
    imagem: "92548.png",
    dispensersCompativeis: []
  },
  {
    codigo: "92611",
    nome: "DISPENSER GUARDANAPO INTERFOLHADO PRETO INOX",
    imagem: "92611.png",
    dispensersCompativeis: []
  },
  {
    codigo: "92326",
    nome: "PORTA GUARDANAPO INTERFOLHADO PRETO",
    imagem: "92326.png",
    dispensersCompativeis: []
  },
  {
    codigo: "91354",
    nome: "PAPEL HIGIENICO BLUE MAX 8X400",
    imagem: "91354.png",
    dispensersCompativeis: [
      { codigo: "82938", nome: "DISPENSER ROLAO BRANCO PLESTIN", imagem: "82938.png" },
      { codigo: "85340", nome: "DISPENSER ROLAO FUME C/BRANCO", imagem: "85340.png" },
      { codigo: "85641", nome: "DISPENSER ROLAO BLUE TRANSP/BCO - CENTURY PLESTIN", imagem: "85641.png" },
      { codigo: "86680", nome: "DISPENSER ROLAO BLACK WHITE", imagem: "86680.png" },
      { codigo: "86892", nome: "DISPENSER ROLAO BLACK - BLUE", imagem: "86892.png" },
      { codigo: "87116", nome: "DISPENSER ROLAO BLUE WHITE", imagem: "87116.png" }
    ]
  }
];

// Função chamada pelos botões de exemplo
function testarCodigo(codigo) {
    document.getElementById('campoCodigo').value = codigo;
    buscarEquipamento();
}

// Função principal de busca e exibição
function buscarEquipamento() {
    const codigoInput = document.getElementById('campoCodigo').value.trim();
    const divResultado = document.getElementById('resultado');

    if (!codigoInput) {
        divResultado.innerHTML = '<p style="color: red; text-align: center;">Por favor, digite um código de produto.</p>';
        divResultado.className = 'resultado-visivel';
        return;
    }

    // Procura o produto correspondente no array
    const produtoEncontrado = catalogoProdutos.find(p => p.codigo === codigoInput);

    if (!produtoEncontrado) {
        divResultado.innerHTML = `<p style="color: red; text-align: center;">Produto com o código "${codigoInput}" não encontrado.</p>`;
        divResultado.className = 'resultado-visivel';
        return;
    }

    // Monta os cards dos dispensers compatíveis
    let htmlDispensers = '';
    if (produtoEncontrado.dispensersCompativeis.length === 0) {
        htmlDispensers = '<p style="text-align: center; color: #666; width: 100%;">Nenhum dispenser cadastrado para este item.</p>';
    } else {
        produtoEncontrado.dispensersCompativeis.forEach(dispenser => {
            htmlDispensers += `
                <div class="dispenser-card" style="display: inline-block; margin: 10px; text-align: center; border: 1px solid #ddd; padding: 10px; border-radius: 8px; width: 180px; vertical-align: top;">
                    <img src="${dispenser.imagem}" alt="${dispenser.nome}" style="width: 120px; height: 120px; object-fit: contain; margin-bottom: 8px;"><br>
                    <strong>${dispenser.codigo}</strong><br>
                    <span style="font-size: 13px;">${dispenser.nome}</span>
                </div>
            `;
        });
    }

    // Renderiza o resultado completo na página
    divResultado.innerHTML = `
        <div style="text-align: center; margin-bottom: 20px;">
            <h2>${produtoEncontrado.nome} (Cód: ${produtoEncontrado.codigo})</h2>
            <img src="${produtoEncontrado.imagem}" alt="${produtoEncontrado.nome}" style="max-width: 200px; height: auto; border-radius: 8px; margin-top: 10px;"><br>
        </div>
        <h3 style="text-align: center; margin-top: 20px;">Dispensers Compatíveis:</h3>
        <div class="lista-dispensers" style="text-align: center;">
            ${htmlDispensers}
        </div>
    `;
    divResultado.className = 'resultado-visivel';
}
