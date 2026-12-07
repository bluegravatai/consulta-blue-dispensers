// Arquivo script.js - Catálogo completo de Produtos e Dispensers Compatíveis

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

// Exemplo de função de busca para o seu projeto
function buscarProduto(codigoDigitado) {
  const produto = catalogoProdutos.find(p => p.codigo === codigoDigitado);
  if (produto) {
    console.log("Produto encontrado:", produto);
    return produto;
  } else {
    console.log("Nenhum produto encontrado para o código:", codigoDigitado);
    return null;
  }
}
