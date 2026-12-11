# Minha Oficina

Sistema de gestão para eletricista e instalador de ar-condicionado. Reúne clientes, serviços, orçamentos em PDF, materiais, cálculos técnicos (BTU, cabo e disjuntor) e ficha de inspeção técnica num só app que roda no navegador, sem instalar nada e sem servidor.

Projeto da disciplina **Desenvolvimento Web I** do curso de **Tecnologia em Análise e Desenvolvimento de Sistemas (TADS)**.

- **Autor:** Felipe dos Santos Moraes
- **Empresa usada como caso real:** F.Moraes Instalações e Climatização, Corbélia/PR
- **Site publicado:** https://moraesx3.github.io/Minha-Oficina/

<p>
  <img src="docs/prints/painel.png" width="220" alt="Painel do app">
  <img src="docs/prints/servicos.png" width="220" alt="Lista de serviços">
  <img src="docs/prints/cabos.png" width="220" alt="Dimensionamento de cabo e disjuntor">
</p>

> Os prints usam os dados de exemplo do app (`js/seed.js`). Nenhum cliente real aparece no repositório.

---

## Sumário

1. [O problema e a solução](#o-problema-e-a-solução)
2. [Funcionalidades](#funcionalidades)
3. [Tecnologias](#tecnologias)
4. [Como abrir e usar](#como-abrir-e-usar)
5. [Estrutura do projeto](#estrutura-do-projeto)
6. [Como o código funciona](#como-o-código-funciona)
7. [APIs externas](#apis-externas)
8. [Requisitos da atividade](#requisitos-da-atividade)
9. [Segurança e privacidade](#segurança-e-privacidade)
10. [Limitações e pontos de atenção](#limitações-e-pontos-de-atenção)
11. [Próximos passos](#próximos-passos)

---

## O problema e a solução

No dia a dia de um eletricista autônomo, os contatos dos clientes ficam espalhados no WhatsApp, os orçamentos são feitos à mão e o cálculo de cabo e disjuntor é feito de cabeça, na obra.

O **Minha Oficina** junta tudo isso num app só:

- o orçamento sai em PDF com a logo da empresa, pronto para mandar ao cliente;
- quando o cliente aprova, o serviço é agendado sozinho;
- as calculadoras técnicas ajudam a escolher o ar-condicionado e o cabo certo;
- tudo funciona no celular, mesmo sem internet.

---

## Funcionalidades

### Gestão

| Tela | O que faz |
|---|---|
| **Painel** | Faturamento do mês, serviços concluídos e agendados, orçamentos pendentes, gráfico de faturamento por mês, preço do cobre e clima da cidade |
| **Clientes** | Cadastro com busca por nome. Ao digitar o CEP, o endereço é preenchido sozinho (ViaCEP) |
| **Serviços** | Agenda com filtro por status (agendado, concluído, cancelado) e alerta de chuva ou vento no dia do serviço |
| **Orçamentos** | Orçamento com lista de materiais, PDF com a logo e botão **Aprovar** |
| **Materiais** | Estoque de materiais com preço pago e valor total em estoque |
| **Arquivos** | PDFs gerados, para abrir, compartilhar pelo WhatsApp ou baixar |
| **Empresa** | Dados da empresa e logo do PDF, configurações de BTU e cidade, chave da API do cobre, backup e restauração |

### Automação: orçamento aprovado vira serviço

Ao tocar em **Aprovar** num orçamento, o app pede só a data e cria o serviço agendado, com o cliente, o título, a descrição e o valor. Depois do trabalho feito, basta tocar em **Concluir**.

<p>
  <img src="docs/prints/orcamentos.png" width="220" alt="Orçamentos com o botão Aprovar">
  <img src="docs/prints/aprovar.png" width="220" alt="Janela de aprovação pedindo a data do serviço">
  <img src="docs/prints/servicos.png" width="220" alt="Serviço agendado gerado do orçamento nº 4">
</p>

- O serviço guarda o número do orçamento no campo `budgetId`.
- Editar e salvar de novo um orçamento já aprovado **não duplica** o serviço.
- O cartão do orçamento mostra "Serviço agendado" ou "Serviço concluído", e o cartão do serviço mostra "Orçamento nº X".

### Área técnica

| Ferramenta | O que faz |
|---|---|
| **Calculadora de BTU** | Estima a carga térmica pela área, pessoas, equipamentos e sol da tarde, e indica o aparelho comercial |
| **Cabo e disjuntor** | Lista de equipamentos (chuveiro, torneira elétrica, geladeira, freezer, micro-ondas, forno, cooktop, lava-louças, máquina de lavar, secadora, aquecedor, bomba d'água, motor de portão e ar-condicionado) que preenche potência, tensão e tipo de circuito. Calcula corrente, disjuntor, bitola e queda de tensão, com aviso de segurança (DR, fio terra, curva C) |
| **Levantamentos** | Visita técnica que encadeia BTU → aparelho → corrente → cabo e disjuntor → lista de materiais → orçamento pronto |
| **Ficha de Inspeção Técnica** | Manutenção preventiva de ar-condicionado: aparelhos por local, checklist por periodicidade, situação em dia ou vencida e PDF para assinatura |

Exemplos do dimensionamento (15 m até o quadro, eletroduto embutido):

| Equipamento | Corrente | Cabo | Disjuntor |
|---|---|---|---|
| Chuveiro 7.500 W (220 V) | 34,1 A | 6 mm² | 40 A |
| Chuveiro 5.500 W (220 V) | 25,0 A | 4 mm² | 25 A |
| Chuveiro 5.400 W (127 V) | 42,5 A | 10 mm² | 50 A |
| Geladeira (127 V) | 2,4 A | 2,5 mm² | 10 A |

---

## Tecnologias

| Tecnologia | Uso no projeto |
|---|---|
| **HTML5 semântico** | `header`, `main`, `section`, `nav`, `footer` e `form` |
| **CSS3** | Variáveis de cor, Grid, Flexbox, `:hover` e `@media` (380 px, 700 px e 1100 px) |
| **JavaScript ES6+** | Toda a lógica, sem framework: arrow functions, template strings, desestruturação, `async/await` |
| **localStorage + JSON** | Banco de dados dentro do navegador |
| **Fetch API** | ViaCEP, Open-Meteo, AwesomeAPI e MetalCharts |
| **[jsPDF](https://github.com/parallax/jsPDF)** | Geração dos PDFs (arquivo local em `libs/`, funciona sem internet) |
| **Web Share API** | Compartilhar o PDF pelo WhatsApp no celular |
| **GitHub Pages** | Hospedagem gratuita |

---

## Como abrir e usar

**Online:** abra https://moraesx3.github.io/Minha-Oficina/ no celular ou no computador.

**No computador, sem internet:** baixe o repositório (Code → Download ZIP), descompacte e dê dois cliques em `index.html`. Não precisa instalar nada.

Na primeira abertura, o app carrega **dados de exemplo** para mostrar como funciona. A partir daí, tudo o que você cadastra fica salvo no próprio navegador.

**Passar os dados para outro aparelho:** Empresa → **Baixar backup** gera um arquivo `.json`. No outro aparelho, Empresa → **Restaurar backup**.

---

## Estrutura do projeto

```
Minha-Oficina/
├── index.html            estrutura da página (único HTML, uma section por tela)
├── css/style.css         todo o visual: cores, Grid, Flexbox, :hover e @media
├── libs/jspdf.umd.min.js biblioteca que gera os PDFs
├── js/
│   ├── seed.js           dados de exemplo da primeira abertura
│   ├── logo.js           logo padrão da empresa (base64)
│   ├── cabos-dados.js    tabela de cabos (NBR 5410) e lista de equipamentos
│   ├── utils.js          formatação, esc(), toast e openForm()
│   ├── storage.js        salvar e ler os dados (localStorage + JSON)
│   ├── calculos.js       funções puras: BTU, cabo/disjuntor e cobre
│   ├── api.js            fetch das APIs, com tempo limite e cache
│   ├── pdf.js            PDF do orçamento e tela Arquivos
│   ├── telas-base.js     Painel, Clientes, Serviços, Orçamentos, Empresa e automação
│   ├── telas-tecnico.js  Materiais, BTU, Cabos e Levantamentos
│   ├── inspecao.js       Ficha de Inspeção Técnica e seu PDF
│   └── script.js         menu, navegação e inicialização (carrega por último)
├── docs/prints/          prints usados neste README
├── .gitignore            impede backups e arquivos sensíveis no repositório
└── .nojekyll             desliga o Jekyll no GitHub Pages
```

Os arquivos não usam `import`/`export`: todos dividem o mesmo escopo global. Por isso a **ordem dos `<script>` no `index.html` importa**: dados e utilitários vêm primeiro, e o `script.js`, que inicia o app, vem por último.

---

## Como o código funciona

### 1. SPA: um só HTML, várias telas

O `index.html` tem uma `<section class="view">` vazia para cada tela. A função `switchTab` (`js/script.js`) troca a classe `active`, e o CSS mostra só a tela ativa. A página nunca recarrega.

```js
function switchTab(id){
  currentTab = id;
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById('view-' + id).classList.add('active');
  renderCurrent();   // desenha o conteúdo da tela
}
```

```css
.view{ display:none; }
.view.active{ display:block; }
```

### 2. Dados: localStorage + JSON

Todos os dados ficam num único objeto `DB`, salvo no `localStorage` (`js/storage.js`). Como o localStorage só guarda texto, o objeto é convertido com `JSON.stringify` ao salvar e com `JSON.parse` ao ler.

```js
function saveDB(){
  localStorage.setItem(STORE_KEY, JSON.stringify(DB));
}
function loadDB(){
  const raw = localStorage.getItem(STORE_KEY);
  if(raw) return normalizeDB(JSON.parse(raw));
  return normalizeDB(buildSeedDB());   // primeira vez: dados de exemplo
}
```

| Chave no localStorage | Conteúdo |
|---|---|
| `fmoraes-painel-db` | Clientes, serviços, orçamentos, materiais, levantamentos, fichas e configurações |
| `fmoraes-painel-docs` | PDFs salvos |
| `fmoraes-painel-cache` | Últimas respostas das APIs |

A `normalizeDB` completa campos que faltam em dados antigos (por exemplo, `db.fichas = db.fichas || []`), para quem vinha de uma versão anterior não perder nada.

### 3. CRUD: o mesmo padrão em todas as telas

| Operação | Código (exemplo de Clientes) |
|---|---|
| **C**riar | `DB.clients.push({ id: DB.nextId.client++, ...data })` |
| **L**er | `DB.clients.filter(...).map(clientCard).join('')` |
| **A**tualizar | `Object.assign(cliente, data)` |
| **D**eletar | `DB.clients = DB.clients.filter(c => c.id !== id)` |

Depois de qualquer mudança: `saveDB()` grava, a janela fecha, a tela é redesenhada e um aviso (`toast`) aparece.

**ID único:** cada lista tem um contador em `DB.nextId`. `DB.nextId.client++` usa o número atual e já soma 1 para o próximo. Ao carregar, a `normalizeDB` confere com `Math.max` se o contador é maior que o maior ID existente.

### 4. Formulários: `openForm` + `preventDefault`

Todo formulário do app passa pela função `openForm` (`js/utils.js`):

```js
form.addEventListener('submit', (event) => {
  event.preventDefault();               // não recarrega a página
  onSubmit(new FormData(form), form);   // entrega os dados para a tela
});
```

O evento `submit` só dispara se a **validação nativa do HTML5** passar (`required`, `type="email"`, `minlength`, `min`/`max`, `pattern` no telefone e no CEP).

### 5. Métodos de array

| Método | Exemplo no app |
|---|---|
| `filter` | Serviços concluídos do mês; busca de clientes; excluir um item |
| `map` | Transformar cada item num cartão HTML |
| `reduce` | Faturamento do mês; total de materiais; BTU total de uma ficha |
| `find` | Achar um cliente, equipamento ou o serviço ligado a um orçamento |
| `some` | Avisar ao excluir um cliente que tem serviços ligados |
| `sort` | Ordenar serviços por data e materiais por nome |
| `forEach` | Ligar os eventos de clique nos botões dos cartões |

### 6. Automação do orçamento (`js/telas-base.js`)

```js
function servicoDoOrcamento(budgetId){
  return DB.services.find(s => s.budgetId === budgetId);
}
function gerarServicoDoOrcamento(b, data){
  if(b.status !== 'completed') return null;     // só orçamento aprovado
  const existente = servicoDoOrcamento(b.id);
  if(existente) return existente;               // não duplica
  const servico = { id: DB.nextId.service++, budgetId: b.id, clientId: b.clientId,
                    title: b.title, amount: b.amount, scheduledDate: data, status: 'scheduled' };
  DB.services.push(servico);
  return servico;
}
```

### 7. Dimensionamento de cabo (`js/calculos.js`)

1. **Corrente:** I = P ÷ V (no trifásico, I = P ÷ (V × √3)).
2. **Disjuntor:** o primeiro tamanho comercial maior ou igual à corrente.
3. **Fator de agrupamento:** mais circuitos no mesmo eletroduto reduzem a capacidade do cabo.
4. **Bitolas, da menor para a maior:** o laço usa `continue` para pular a bitola que está abaixo do mínimo do circuito, que não aguenta o disjuntor ou que dá queda de tensão acima de 4%.

Queda de tensão (%) = (k × ρ × L × I) ÷ (S × V) × 100, com k = 2 no monofásico ou √3 no trifásico, ρ = 0,0225 Ω·mm²/m (cobre), L = distância, I = corrente, S = bitola e V = tensão.

A capacidade de cada bitola usa a NBR 5410, Tabela 36 (método B1, PVC 70 °C, cobre): coluna de **2 condutores carregados** para circuitos monofásicos e bifásicos, e de **3 condutores** para trifásicos.

### 8. PDF com jsPDF

O PDF é desenhado por código numa folha A4 com coordenadas em milímetros. Uma variável `y` marca a altura da próxima linha, e `pageBreak()` cria uma página nova quando o conteúdo chega ao fim da folha. A logo fica em base64 e é reduzida num `canvas` antes de salvar, para economizar espaço.

---

## APIs externas

Todas as chamadas passam pela função `buscarJSON` (`js/api.js`), que usa `fetch` com `async/await`, cancela a busca depois de **8 segundos** (`AbortController`) e trata erros com `try/catch`.

| API | Uso | Chave |
|---|---|---|
| [ViaCEP](https://viacep.com.br) | CEP → endereço do cliente (evento `blur` do campo CEP) | Não |
| [Open-Meteo](https://open-meteo.com) | Clima e previsão de 7 dias; alerta de chuva ou vento no dia do serviço | Não |
| [AwesomeAPI](https://docs.awesomeapi.com.br) | Cotação do dólar (USD-BRL) | Não |
| [MetalCharts](https://metalcharts.org) | Preço do cobre na bolsa, em US$/lb | Sim |

**Plano B de cada busca:**

1. Se o dado salvo tem menos de **1 hora**, usa ele e não chama a internet.
2. Senão, chama a API e salva a resposta no cache.
3. Se a API falhar, o `catch` usa o último valor salvo, mesmo antigo.
4. Se não houver nada salvo, a tela mostra "indisponível". O app nunca quebra.

**Cobre em R$/kg:** `R$/kg = US$/lb × 2,20462 × dólar`. O Painel avisa quando o cobre sobe mais que a porcentagem configurada desde a última revisão de preços.

---

## Requisitos da atividade

| Requisito | Onde está |
|---|---|
| Tags semânticas | `index.html`: `header`, `main`, `section`, `nav`, `footer`, `form` |
| `form` + `submit` + `preventDefault()` | `openForm` em `js/utils.js` e calculadoras em `js/telas-tecnico.js` |
| Validação nativa do HTML5 | `required`, `type="email"`, `minlength`, `min`/`max`, `pattern` (telefone, CEP) |
| CRUD completo | Clientes, Serviços, Orçamentos, Materiais, Levantamentos e Fichas de inspeção (fichas, aparelhos e inspeções) |
| Métodos de array | `filter`, `map`, `reduce`, `find`, `some`, `sort`, `forEach` |
| ID único | `DB.nextId` em `js/storage.js` |
| localStorage + JSON | `saveDB` e `loadDB` em `js/storage.js` |
| API externa | ViaCEP, Open-Meteo, AwesomeAPI e MetalCharts em `js/api.js` |
| `:hover` com cores diferentes | Editar (azul), Excluir (vermelho) e Concluir (verde) em `css/style.css` |
| Responsivo | Grid, Flexbox e `@media` em 380 px, 700 px e 1100 px |

---

## Segurança e privacidade

- **Proteção contra XSS:** o app monta as telas com `innerHTML`, então todo texto digitado passa pela função `esc()` (`js/utils.js`), que troca `& < > " '` por códigos seguros. Um texto digitado nunca vira código na página.
- **Chave da API fora do código:** a chave do cobre é colada em *Empresa*, num campo de senha, e fica só no navegador de quem usa.
- **`.gitignore`:** impede que arquivos de backup (`backup_*.json`, que têm clientes e a chave) e arquivos `.env` entrem no repositório.
- **Dados de exemplo:** os clientes do repositório (`js/seed.js`) são fictícios.

---

## Limitações e pontos de atenção

1. **Dados só no navegador:** se o navegador for limpo, os dados se perdem. Use o backup em *Empresa* com frequência.
2. **Cálculos são estimativas:** a tabela de cabos segue a NBR 5410 (Tabela 36, método B1), mas deve ser conferida na norma ou no catálogo do fabricante. O resultado não substitui projeto de responsável técnico. As potências da lista de equipamentos são valores típicos: confira na etiqueta do aparelho.
3. **BTU:** 700 BTU/m² + 700 a cada 2 pessoas + 600 por equipamento + 100/m² com sol da tarde. Tudo editável em *Empresa*.
4. **Ficha de Inspeção não é PMOC:** o PMOC da Lei 13.589/2018 exige responsável técnico habilitado com ART/TRT. A ficha registra o serviço feito pelo técnico, e esse aviso aparece no próprio PDF.
5. **API do cobre:** o formato da resposta não foi confirmado na documentação oficial. Se o preço não aparecer com a sua chave, ajuste `extrairPrecoCobre` em `js/api.js`. O preço é o de bolsa (COMEX), não o de balcão.
6. **Open-Meteo:** o uso gratuito é para fins não comerciais. Para uso comercial, confira os termos em open-meteo.com.

---

## Próximos passos

- Banco de dados na nuvem com login, para acessar de qualquer aparelho sem depender de backup.
- Organizar o código em módulos ES6 com `import`/`export`.
- Testes automáticos para as funções de cálculo (`js/calculos.js`), que já são funções puras.

---

## Créditos

- Dados de clima e cotações: [Open-Meteo](https://open-meteo.com), [AwesomeAPI](https://docs.awesomeapi.com.br) e [MetalCharts](https://metalcharts.org).
- Geração de PDF: [jsPDF](https://github.com/parallax/jsPDF).
- Endereços: [ViaCEP](https://viacep.com.br).

Desenvolvido por **Felipe dos Santos Moraes** · TADS · 2026
