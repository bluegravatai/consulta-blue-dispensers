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
      { codigo: "
