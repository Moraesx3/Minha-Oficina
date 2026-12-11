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
