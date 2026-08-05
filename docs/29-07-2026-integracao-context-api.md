# Documentação de Desenvolvimento – EcoFactory

## Data: 29/07/2026

# Integração Completa do Context React e Ajustes dos Módulos do Sistema

---

# Encontro relacionado

## Encontro 8 – Integração da API

### Foco:

Integração completa entre Front-End React e Back-End Express.

Também relacionado ao:

## Encontro 5 – Lógica e funcionalidades do Front-End

### Foco:

Gerenciamento de estados, componentes e funcionalidades da aplicação.

---

# Unidades curriculares em evidência

* React;
* JavaScript;
* Desenvolvimento de APIs;
* Integração de Sistemas;
* Lógica de Programação;
* Projeto de Front-End.

---

# Objetivo do dia

Finalizar a comunicação entre os módulos do Front-End e a API do EcoFactory, centralizando o controle dos dados através do `EcoFactoryContext`.

O objetivo foi garantir que máquinas, produções, ocorrências e indicadores utilizassem informações reais vindas do banco de dados.

---

# Atividades realizadas

# 1. Revisão do EcoFactoryContext

Arquivo principal:

```text
frontend/src/context/EcoFactoryContext.jsx
```

Foi realizada uma revisão geral da estrutura do Context para centralizar as operações do sistema.

O Context passou a controlar:

* Máquinas;
* Produções;
* Ocorrências;
* Dashboard.

---

# 2. Implementação das chamadas da API

Foram utilizadas as funções do arquivo:

```text
frontend/src/services/api.js
```

Métodos utilizados:

```javascript
GET
POST
PUT
DELETE
```

Essas funções passaram a ser utilizadas pelos componentes React.

---

# 3. Funções adicionadas ao Context

## Máquinas

### Buscar máquinas

Função:

```javascript
loadMachines()
```

Responsável por carregar os dados cadastrados.

---

### Criar máquina

Função:

```javascript
addMachine()
```

Envia dados para a API:

```http
POST /api/maquinas
```

---

### Editar máquina

Função:

```javascript
editMachine()
```

Utiliza:

```http
PUT /api/maquinas/:id
```

---

### Remover máquina

Função:

```javascript
deleteMachine()
```

Utiliza:

```http
DELETE /api/maquinas/:id
```

---

## Produções

Foram adicionadas funções:

```javascript
loadProductions()

addProduction()
```

Responsáveis por:

* Buscar registros de produção;
* Enviar novos dados para o banco.

---

## Ocorrências

Foi preparada a estrutura para:

```javascript
loadOccurrences()

addOccurrence()

editOccurrence()

deleteOccurrence()
```

Permitindo o gerenciamento completo do módulo.

---

# 4. Ajustes nos componentes React

Foram revisados componentes:

```text
components/

├── MachineForm
├── MachineTable
├── ProductionForm
├── ProductionTable
├── OccurrenceForm
├── OccurrenceTable
├── Card
├── Header
└── Sidebar
```

Melhorias aplicadas:

* Uso correto do Context;
* Remoção de dados fixos;
* Integração com dados da API;
* Atualização automática após operações.

---

# 5. Organização dos estados

Antes:

```text
Componentes possuíam dados próprios.
```

Depois:

```text
Componentes
      ↓
EcoFactoryContext
      ↓
API
      ↓
Banco MySQL
```

Benefícios:

* Código mais organizado;
* Menos repetição;
* Facilidade de manutenção.

---

# Testes realizados

# Teste 1 – Carregamento do Context

Ação:

Abrir o sistema React.

Resultado esperado:

Buscar dados automaticamente.

Resultado:

✅ Dados carregados através da API.

---

# Teste 2 – Cadastro de máquina

Fluxo:

```text
Formulário
 ↓
Context
 ↓
POST API
 ↓
Banco MySQL
```

Resultado:

✅ Registro criado.

---

# Teste 3 – Consulta de máquinas

Endpoint:

```http
GET /api/maquinas
```

Resultado:

✅ Lista retornada corretamente.

---

# Teste 4 – Cadastro de produção

Endpoint:

```http
POST /api/productions
```

Resultado:

✅ Produção salva no banco.

---

# Teste 5 – Dashboard após alterações

Fluxo:

Cadastrar dados → Atualizar Dashboard.

Resultado:

✅ Indicadores atualizados.

---

# Erros encontrados

## Erro 1 – Componentes sem atualização automática

Problema:

Após inserir informações, algumas telas não atualizavam imediatamente.

---

# Correção aplicada

Foi ajustado o fluxo de atualização dentro do:

```text
EcoFactoryContext.jsx
```

Após operações:

* POST;
* PUT;
* DELETE;

foram realizadas novas buscas dos dados.

Resultado:

✅ Interface atualizada automaticamente.

---

## Erro 2 – Organização dos imports

Problema:

Alguns componentes apresentavam erro de importação.

---

# Correção aplicada

Foram revisados:

* Caminhos dos arquivos;
* Exportações;
* Importações dos componentes.

Resultado:

✅ Projeto compilando corretamente.

---

# Arquivos modificados

Frontend:

```text
src/context/EcoFactoryContext.jsx

src/services/api.js

src/components/MachineForm.jsx

src/components/MachineTable.jsx

src/components/ProductionForm.jsx

src/components/ProductionTable.jsx

src/components/OccurrenceForm.jsx

src/components/OccurrenceTable.jsx
```

---

# Tecnologias utilizadas

* React;
* Vite;
* JavaScript;
* Node.js;
* Express;
* MySQL;
* Apidog.

---

# Resultado do dia

Ao final das atividades:

✅ Context React integrado;
✅ Dados reais utilizados no sistema;
✅ CRUDs conectados ao Backend;
✅ Componentes organizados;
✅ Comunicação completa entre Front-End e API.

---

# Entrega parcial atendida

## Encontro 5 – Lógica e funcionalidades do Front-End

✅ Gerenciamento de estados.
✅ Componentes funcionando com dados dinâmicos.

## Encontro 8 – Integração da API

✅ Aplicação React integrada com a API.

---

# Próximas etapas

* Finalizar ajustes dos CRUDs;
* Melhorar Dashboard com gráficos;
* Executar testes completos;
* Preparar documentação final.
