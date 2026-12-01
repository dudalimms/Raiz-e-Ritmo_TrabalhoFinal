# Raiz & Ritmo — Nutrição com Presença

Projeto desenvolvido para a atividade de recuperação da disciplina **Criação de Sites**.

A proposta é uma plataforma demonstrativa de atendimento e agendamento para um consultório fictício de nutrição. A identidade visual combina verde profundo, creme, verde-lima e terracota, com linguagem editorial e elementos botânicos. O conceito central é apresentar uma nutrição acolhedora, baseada em ciência e sem rigidez.

> **Aviso:** Marina Duarte, o CRN, a formação, os serviços, os valores e os horários são fictícios e foram criados exclusivamente para fins acadêmicos. O site não realiza consultas nem pagamentos reais.

## Funcionalidades

- Navegação por seções e menu adaptado para dispositivos móveis.
- Apresentação da profissional, abordagem e diferenciais.
- Cards de atendimentos com modalidade, descrição e valor.
- Modal com detalhes de cada serviço.
- Filtro de atendimentos por modalidade: online e presencial.
- Agenda com seleção de data e horário e horários demonstrativos bloqueados.
- Resumo de agendamento com quantidade, remoção e cálculo automático.
- Formulário de paciente com validação e máscaras de CPF e WhatsApp.
- Simulação de PIX, débito e crédito com parcelamento sem juros.
- Comprovante visual e opção de impressão.
- Layout responsivo para desktop, tablet e celular.

## Tecnologias

HTML5, CSS3, JavaScript puro e Git.

## Como executar

1. Baixe ou clone este repositório.
2. Abra a pasta do projeto.
3. Abra `index.html` no navegador. Para uma experiência melhor, use a extensão **Live Server** no Visual Studio Code.
4. Não é necessário instalar dependências.

## Estrutura

```text
raiz-e-ritmo-nutricao/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── img/
    ├── ramo.svg
    └── retrato-nutri.svg
```

## Como testar

1. Abra a seção **Atendimentos** e teste os filtros Online e Presencial.
2. Clique em **Ver detalhes** em um card e confira o modal.
3. Na seção **Agenda**, selecione um serviço e uma data futura.
4. Escolha um horário disponível. Os horários ocupados aparecem desabilitados.
5. Adicione ao resumo e teste aumentar, diminuir e remover a quantidade.
6. Preencha os dados do paciente e escolha PIX, débito ou crédito.
7. No crédito, altere o número de parcelas e confira o cálculo.
8. Confirme para visualizar o comprovante demonstrativo.

## Regras da agenda

A agenda usa uma lista de horários fictícios. Alguns horários são bloqueados conforme o dia da semana para demonstrar indisponibilidade. Não há conexão com calendário externo ou banco de dados.

## Publicação no GitHub Pages

Depois de enviar o projeto ao GitHub:
1. Acesse **Settings** do repositório.
2. Abra **Pages**.
3. Em **Build and deployment**, escolha **Deploy from a branch**.
4. Selecione a branch `main` e a pasta `/ (root)`.
5. Salve e aguarde o endereço público aparecer na área do GitHub Pages.

## Observações

Os dados inseridos no formulário são utilizados somente durante a simulação no navegador. Não existe servidor, gateway de pagamento ou armazenamento de dados pessoais.