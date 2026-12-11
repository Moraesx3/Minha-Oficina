# Minha Oficina

App para eletricista e instalador de ar-condicionado organizar o trabalho: clientes, serviços, orçamentos em PDF e cálculos técnicos, tudo no celular e sem precisar instalar nada.

Projeto da disciplina **Desenvolvimento Web I** (TADS), feito por **Felipe dos Santos Moraes**, da F.Moraes Instalações e Climatização (Corbélia/PR).

**Acesse:** https://moraesx3.github.io/Minha-Oficina/

## O que o app faz

- **Painel:** faturamento do mês, serviços agendados e concluídos, preço do cobre e clima da cidade.
- **Clientes:** cadastro com o endereço preenchido sozinho pelo CEP.
- **Orçamentos:** orçamento em PDF com a logo da empresa. Ao tocar em **Aprovar**, o serviço é agendado sozinho.
- **Serviços:** agenda com os serviços agendados, concluídos e cancelados.
- **Técnico:** calculadora de BTU, dimensionamento de cabo e disjuntor (chuveiro, torneira, geladeira, ar-condicionado e outros) e ficha de inspeção de ar-condicionado em PDF.
- **Backup:** os dados ficam salvos no próprio aparelho e podem ser levados para outro celular.

  ## Como funciona por dentro

- **Uma página só (SPA):** existe um só HTML, com uma `section` para cada tela. A função `switchTab` (`js/script.js`) tira a classe `active` de todas as telas e coloca só na escolhida, e o CSS mostra apenas a tela ativa. A página nunca recarrega.
- **Dados no navegador:** tudo fica no `localStorage`. Como ele só guarda texto, o `JSON.stringify` transforma os dados em texto para salvar, e o `JSON.parse` faz o caminho de volta quando o app abre (`js/storage.js`).
- **CRUD:** todas as telas seguem o mesmo padrão. `push` cria com um ID único (`DB.nextId`), `map` desenha os cartões, `Object.assign` atualiza e `filter` exclui, criando uma lista nova sem aquele ID.
- **Formulários:** todos passam pela função `openForm` (`js/utils.js`), que usa a validação do HTML5 e o `preventDefault()` para a página não recarregar ao salvar.
- **Métodos de array:** `filter` separa itens (como os serviços concluídos do mês), `find` acha um item pelo ID, `map` transforma cada item num cartão e `reduce` soma os valores (como o faturamento do mês).
- **Orçamento aprovado vira serviço:** o serviço criado guarda o número do orçamento no campo `budgetId`. Antes de criar, o código procura com `find` se já existe um serviço com esse `budgetId`, e assim nunca duplica.
- **Cabo e disjuntor:** o app calcula a corrente (I = P ÷ V), escolhe o disjuntor e testa os cabos do menor para o maior. O `continue` pula os que não aguentam o disjuntor ou que dão queda de tensão acima de 4%. Os valores seguem a NBR 5410.
- **Busca na internet:** CEP, clima, dólar e cobre são buscados com `fetch` e `async/await`, com tempo limite de 8 segundos e cache de 1 hora. Se a internet cair, o `try/catch` usa o último valor salvo, e o app não quebra.
- **Segurança:** todo texto digitado passa pela função `esc()`, que impede que ele vire código na página. A chave da API do cobre fica só no navegador, e o `.gitignore` impede que os backups vão para o GitHub.


## Prints

<p>
  <img src="docs/prints/painel.png" width="230" alt="Painel com faturamento e serviços">
  <img src="docs/prints/clientes.png" width="230" alt="Lista de clientes">
  <img src="docs/prints/form_cep.png" width="230" alt="Cadastro de cliente com endereço preenchido pelo CEP">
</p>

<p>
  <img src="docs/prints/aprovar.png" width="230" alt="Aprovar orçamento e agendar o serviço">
  <img src="docs/prints/servicos.png" width="230" alt="Serviço agendado gerado do orçamento">
  <img src="docs/prints/cabos.png" width="230" alt="Resultado do dimensionamento de cabo do chuveiro">
</p>

*Os prints usam dados de exemplo.*

## Feito com

HTML, CSS e JavaScript puro, com os dados salvos no navegador (localStorage), PDFs gerados com a biblioteca jsPDF e publicação no GitHub Pages.
