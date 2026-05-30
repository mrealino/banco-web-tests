# Banco Web Tests
## Introdução

Este projeto foi desenvolvido como material de apoio para o aprendizado de automação de testes utilizando **Cypress** e **JavaScript**.

O objetivo é demonstrar uma estrutura organizada para testes automatizados End-to-End (E2E), utilizando boas práticas de manutenção, reutilização de código através de **Custom Commands**, geração de evidências e relatórios automatizados.

A aplicação utilizada nos testes faz parte do ecossistema "Banco", criado por Júlio de Lima para fins educacionais.

---

# Objetivo do Projeto

Este repositório tem como finalidade:

- Demonstrar conceitos de automação de testes com Cypress.
- Servir como laboratório prático para estudos de QA Automation.
- Implementar testes automatizados de fluxos críticos da aplicação.
- Demonstrar reutilização de código através de Custom Commands.
- Gerar relatórios automatizados para análise dos resultados.
- Aplicar boas práticas de organização e manutenção de testes.

---

# Tecnologias Utilizadas

## Linguagem

- JavaScript (ES6+)

## Framework de Automação

- Cypress

## Gerenciamento de Dependências

- Node.js
- npm

## Relatórios

- cypress-mochawesome-reporter
- Mochawesome

## Outras Dependências

Todas as dependências utilizadas podem ser consultadas diretamente no arquivo:

```text
package.json
```

---

# Aplicações Necessárias

Para execução dos testes, os seguintes projetos devem estar em execução:

## API

Repositório:

https://github.com/juliodelimas/banco-api

Responsável por disponibilizar os endpoints consumidos pela aplicação.

---

## Aplicação Web

Repositório:

https://github.com/juliodelimas/banco-web

Responsável pela interface utilizada pelos testes automatizados.

---

# Estrutura do Projeto

```text
banco-web-tests/
│
├── cypress/
│   ├── e2e/
│   ├── fixtures/
│   ├── support/
│   │   ├── commands.js
│   │   └── e2e.js
│   │
│   ├── screenshots/
│   ├── videos/
│   └── reports/
│
├── cypress.config.js
├── package.json
├── package-lock.json
└── README.md
```

---

# Objetivo de Cada Diretório

## cypress/e2e

Contém os cenários automatizados.

Exemplos:

- Login
- Cadastro
- Transferências
- Extratos
- Fluxos financeiros
- Validações funcionais

---

## cypress/fixtures

Armazena massas de dados utilizadas pelos testes.

Benefícios:

- Reutilização
- Facilidade de manutenção
- Centralização de dados

---

## cypress/support

Contém arquivos compartilhados por toda a suíte.

Exemplos:

- Configurações globais
- Imports
- Custom Commands

---

## cypress/screenshots

Armazena evidências geradas automaticamente quando ocorrem falhas.

---

## cypress/videos

Armazena gravações das execuções.

---

## cypress/reports

Armazena relatórios gerados pelo Mochawesome.

---

# Custom Commands

O projeto utiliza Custom Commands para evitar duplicação de código e aumentar a legibilidade dos testes.

Arquivo principal:

```text
cypress/support/commands.js
```

## Benefícios

- Maior reutilização
- Melhor manutenção
- Menor duplicação
- Cenários mais legíveis
- Facilidade de expansão

## Exemplos de uso

```javascript
cy.login()
```

```javascript
cy.criarUsuario()
```

```javascript
cy.realizarTransferencia()
```

Os exemplos acima representam o conceito utilizado no projeto. Consulte o arquivo `commands.js` para visualizar todos os comandos disponíveis.

---

# Estratégia de Automação

O framework foi estruturado utilizando:

- Separação entre dados e lógica
- Reutilização de componentes
- Encapsulamento de ações repetitivas
- Custom Commands
- Evidências automáticas
- Relatórios automáticos

---

# Relatórios

Este projeto utiliza:

```text
cypress-mochawesome-reporter
```

para geração automática de relatórios.

Os relatórios permitem visualizar:

- Quantidade de testes executados
- Quantidade de testes aprovados
- Quantidade de testes falhados
- Tempo de execução
- Evidências da execução

---

# Pré-requisitos

Antes de executar o projeto, instale:

## Node.js

https://nodejs.org/

Verificar instalação:

```bash
node -v
```

---

## npm

Verificar instalação:

```bash
npm -v
```

---

# Instalação

## Clonar o repositório

```bash
git clone https://github.com/mrealino/banco-web-tests.git
```

---

## Acessar diretório

```bash
cd banco-web-tests
```

---

## Instalar dependências

```bash
npm install
```

---

# Execução dos Testes

## Modo Interativo

Abre o Cypress Test Runner.

```bash
npx cypress open
```

---

## Modo Headless

Executa toda a suíte sem abrir interface gráfica.

```bash
npx cypress run
```

---

## Executar teste específico

```bash
npx cypress run --spec cypress/e2e/nome-do-arquivo.cy.js
```

---

# Relatórios de Execução

Após a execução:

```bash
npx cypress run
```

o Mochawesome gera automaticamente os relatórios.

Verifique a pasta:

```text
cypress/reports
```

---

# Evidências

Durante as execuções podem ser gerados:

## Screenshots

```text
cypress/screenshots
```

## Vídeos

```text
cypress/videos
```

Essas evidências auxiliam na investigação de falhas.

---

# Boas Práticas Aplicadas

- Reutilização através de Custom Commands
- Separação entre dados e lógica
- Organização por responsabilidades
- Estrutura escalável
- Evidências automáticas
- Relatórios automatizados
- Código legível e de fácil manutenção

---

# Fluxo de Execução

1. Iniciar Banco API
2. Iniciar Banco Web
3. Instalar dependências do projeto
4. Executar testes com Cypress
5. Consultar relatórios gerados
6. Analisar evidências em caso de falha

---

# Referências

## Cypress

https://www.cypress.io/

## Documentação Cypress

https://docs.cypress.io/

## Mochawesome Reporter

https://github.com/LironEr/cypress-mochawesome-reporter

## Banco API

https://github.com/juliodelimas/banco-api

## Banco Web

https://github.com/juliodelimas/banco-web

---

# Autor

Marco Realino

Projeto desenvolvido para estudos e demonstração de conhecimentos em QA Automation utilizando Cypress.
