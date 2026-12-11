/* ==========================================================
   cabos-dados.js — Tabela local de cabos de cobre (consulta de fiação)
   Não existe API pública para isso, então a tabela fica aqui.

   FONTE (referência): ABNT NBR 5410, Tabela 36 — condutores de cobre,
   isolação PVC 70 °C, método de instalação B1 (eletroduto em parede),
   2 condutores carregados (monofásico/bifásico) e 3 condutores carregados
   (trifásico), temperatura ambiente 30 °C.
   Fatores de agrupamento: NBR 5410, Tabela 42 (arredondados).
   ⚠ CONFIRA com a norma/catálogo do fabricante antes de usar em obra.
   Esta tabela é apoio de estudo/estimativa, não substitui projeto.
   ========================================================== */
const CABOS = {
  fonte: 'NBR 5410 Tab. 36 (B1, PVC 70°C, Cu, 2 ou 3 condutores carregados) — conferir com a norma',
  resistividade: 0.0225,                 // ohm·mm²/m do cobre a 70 °C
  limiteQuedaPct: 4,                     // % máx. usada no dimensionamento (NBR 5410: 4% em circuitos terminais)
  secoes: [                              // [seção mm², corrente máx. com 2 condutores, com 3 condutores]
    [1.5, 17.5, 15.5], [2.5, 24, 21], [4, 32, 28], [6, 41, 36],
    [10, 57, 50], [16, 76, 68], [25, 101, 89], [35, 125, 110]
  ],
  disjuntores: [10, 16, 20, 25, 32, 40, 50, 63, 70, 80, 100],
  agrupamento: { 1: 1.0, 2: 0.80, 3: 0.70, 4: 0.65, 5: 0.60, 6: 0.57 },
  minimos: { iluminacao: 1.5, tomadas: 2.5, ac: 2.5, tue: 2.5, outro: 1.5 }   // seção mínima por tipo de circuito
};

/* Equipamentos comuns, com potência e tensão TÍPICAS (valores de referência).
   Ao escolher um, a tela de Cabos preenche potência, tensão e tipo de circuito.
   ⚠ Sempre confira a potência na etiqueta ou no manual do aparelho.
   btu: ar-condicionado, a potência é estimada pelo BTU (correnteAC).
   nota: cuidado extra que aparece junto do resultado. */
const NOTA_AGUA = 'Circuito exclusivo, com DR (obrigatório em área molhada) e fio terra.';
const NOTA_MOTOR = 'Tem motor: prefira disjuntor curva C e circuito exclusivo.';
const EQUIPAMENTOS = [
  { id: 'chuv55',  nome: 'Chuveiro 5.500 W (220 V)',          w: 5500, v: 220, tipo: 'tue', nota: NOTA_AGUA },
  { id: 'chuv75',  nome: 'Chuveiro 7.500 W (220 V)',          w: 7500, v: 220, tipo: 'tue', nota: NOTA_AGUA },
  { id: 'chuv127', nome: 'Chuveiro 5.400 W (127 V)',          w: 5400, v: 127, tipo: 'tue', nota: NOTA_AGUA + ' Em 127 V a corrente é alta: se der, ligue em 220 V.' },
  { id: 'torn',    nome: 'Torneira elétrica 5.500 W (220 V)', w: 5500, v: 220, tipo: 'tue', nota: NOTA_AGUA },
  { id: 'gelad',   nome: 'Geladeira (127 V)',                 w: 300,  v: 127, tipo: 'tue', nota: NOTA_MOTOR },
  { id: 'freez',   nome: 'Freezer (127 V)',                   w: 350,  v: 127, tipo: 'tue', nota: NOTA_MOTOR },
  { id: 'micro',   nome: 'Micro-ondas (127 V)',               w: 1500, v: 127, tipo: 'tue', nota: 'Tomada exclusiva de 20 A, com fio terra.' },
  { id: 'forno',   nome: 'Forno elétrico de embutir (220 V)', w: 3500, v: 220, tipo: 'tue', nota: 'Circuito exclusivo, com fio terra.' },
  { id: 'cooktop', nome: 'Cooktop de indução 4 bocas (220 V)', w: 7200, v: 220, tipo: 'tue', nota: 'Circuito exclusivo, com fio terra. Confira a potência no manual: varia muito entre modelos.' },
  { id: 'lavalou', nome: 'Lava-louças (220 V)',               w: 1800, v: 220, tipo: 'tue', nota: 'Circuito exclusivo, com DR e fio terra.' },
  { id: 'lavar',   nome: 'Máquina de lavar (127 V)',          w: 1000, v: 127, tipo: 'tue', nota: 'Circuito com DR e fio terra (área molhada). ' + NOTA_MOTOR },
  { id: 'secad',   nome: 'Secadora de roupas (220 V)',        w: 2500, v: 220, tipo: 'tue', nota: 'Circuito exclusivo, com fio terra.' },
  { id: 'aquec',   nome: 'Aquecedor elétrico (220 V)',        w: 2000, v: 220, tipo: 'tue', nota: 'Circuito exclusivo.' },
  { id: 'bomba',   nome: 'Bomba d\'água / piscina 1/2 CV (220 V)', w: 600, v: 220, tipo: 'tue', nota: NOTA_MOTOR + ' Use DR se for perto de piscina.' },
  { id: 'portao',  nome: 'Motor de portão 1/3 CV (127 V)',    w: 450,  v: 127, tipo: 'tue', nota: NOTA_MOTOR },
  { id: 'ac9',     nome: 'Ar-condicionado 9.000 BTU (220 V)',  btu: 9000,  v: 220, tipo: 'ac', nota: 'Potência estimada pelo BTU. Confira na etiqueta do aparelho.' },
  { id: 'ac12',    nome: 'Ar-condicionado 12.000 BTU (220 V)', btu: 12000, v: 220, tipo: 'ac', nota: 'Potência estimada pelo BTU. Confira na etiqueta do aparelho.' },
  { id: 'ac18',    nome: 'Ar-condicionado 18.000 BTU (220 V)', btu: 18000, v: 220, tipo: 'ac', nota: 'Potência estimada pelo BTU. Confira na etiqueta do aparelho.' },
  { id: 'ac24',    nome: 'Ar-condicionado 24.000 BTU (220 V)', btu: 24000, v: 220, tipo: 'ac', nota: 'Potência estimada pelo BTU. Confira na etiqueta do aparelho.' }
];
