# Documentação de Desenvolvimento – EcoFactory

## Data: 27/07/2026

# Ajustes do Front-End e Integração dos Módulos com a API

---

# Encontro relacionado

## Encontro 8 – Integração da API

### Foco:

Conectar as telas desenvolvidas em React com os serviços do Back-End.

Também relacionado ao:

## Encontro 5 – Lógica e funcionalidades do Front-End

### Foco:

Implementação de estados, componentes e comunicação entre telas.

---

# Unidades curriculares em evidência

* React;
* JavaScript;
* Desenvolvimento de APIs;
* Integração Front-End e Back-End;
* Lógica de Programação.

---

# Objetivo do dia

Realizar ajustes no Front-End do EcoFactory, conectando os componentes React com a API desenvolvida no Back-End.

Foram atualizados os componentes responsáveis por máquinas, produção e ocorrências, substituindo dados simulados por dados reais vindos do banco de dados.

---

# Atividades realizadas

# 1. Atualização do EcoFactoryContext

Foi realizada a atualização do contexto global da aplicação:

Arquivo:

```text id="5fpg6w"
frontend/src/context/EcoFactoryContext.jsx
```

O Context passou a utilizar as funções da API:

* GET;
* POST;
* PUT;
* DELETE.

---

# Funcionalidades adicionadas

## Carregamento de máquinas

Foi criada a função:

```javascript id="3x7n0q"
loadMachines()
```

Responsável por buscar as máquinas cadastradas na API.

Fluxo:

```text id="h5o6nz"
React
 ↓
EcoFactoryContext
 ↓
API Express
 ↓
Banco MySQL
```

Resultado:

✅ Dados carregados dinamicamente.

---

## Cadastro de máquinas

Foi criada a função:

```javascript id="f7yq4h"
addMachine()
```

Responsável por enviar novos registros para:

```http id="x5r8zv"
POST /api/maquinas
```

Resultado:

✅ Nova máquina cadastrada no banco.

---

## Atualização de máquinas

Foi adicionada:

```javascript id="9xq4kd"
editMachine()
```

Utilizando:

```http id="9k2m4x"
PUT /api/maquinas/:id
```

Resultado:

✅ Alterações salvas.

---

## Exclusão de máquinas

Foi implementada:

```javascript id="v9ppx3"
deleteMachine()
```

Utilizando:

```http id="8h9x9r"
DELETE /api/maquinas/:id
```

Resultado:

✅ Registro removido.

---

# 2. Integração do módulo de Produção

Foram conectados os componentes:

```text id="76xk3m"
ProductionForm.jsx

ProductionTable.jsx
```

A tela passou a utilizar dados reais da API.

Funcionalidades:

* Cadastro de produção;
* Visualização dos registros;
* Envio de informações para o banco.

---

# 3. Integração do módulo de Ocorrências

Foram ajustados:

```text id="r9a7qh"
OccurrenceForm.jsx

OccurrenceTable.jsx
```

Objetivo:

Permitir que o usuário registre ocorrências diretamente pela interface.

---

# 4. Ajustes de componentes

Foram revisados componentes:

```text id="u5g8o2"
Dashboard

Sidebar

Header

Cards

Tables
```

Melhorias realizadas:

* Organização dos dados;
* Atualização automática das informações;
* Padronização das chamadas da API.

---

# Testes realizados

# Teste 1 – Carregamento do Front-End

Comando:

```bash id="2sk7n1"
npm run dev
```

Resultado:

✅ React executando corretamente.

---

# Teste 2 – Consulta das máquinas

Ação:

Abrir tela de máquinas.

Resultado esperado:

Exibir registros existentes no banco.

Resultado obtido:

✅ Máquinas carregadas pela API.

---

# Teste 3 – Cadastro de máquina pela interface

Fluxo:

```text id="8w2vha"
Preencher formulário
        ↓
Enviar dados
        ↓
API
        ↓
MySQL
```

Resultado:

✅ Cadastro realizado.

---

# Teste 4 – Persistência dos dados

Após cadastrar pelo Front-End:

Foi realizada consulta no MySQL.

Resultado:

✅ Registro encontrado no banco.

---

# Erros encontrados

## Erro 1 – Dados não atualizavam automaticamente no Dashboard

Problema:

Após cadastrar uma máquina, era necessário atualizar a página para visualizar os dados.

---

# Correção aplicada

Foi ajustado o gerenciamento de estado no:

```text id="7c1s1w"
EcoFactoryContext.jsx
```

Foi implementada atualização dos dados após operações CRUD.

Resultado:

✅ Interface passou a refletir alterações.

---

## Erro 2 – Importação do Context

Problema:

Erro relacionado ao carregamento do:

```text id="g5t2a4"
EcoFactoryContext.jsx
```

---

# Correção aplicada

Foram revisados:

* Exportação do Context;
* Importação nos componentes;
* Caminhos dos arquivos.

Resultado:

✅ Aplicação executando normalmente.

---

# Arquivos modificados

Frontend:

```text id="x4ojt7"
src/context/EcoFactoryContext.jsx

src/services/api.js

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

✅ Front-End conectado ao Backend;
✅ Context atualizado;
✅ CRUD de máquinas integrado;
✅ Produção integrada parcialmente;
✅ Ocorrências conectadas à API;
✅ Dados reais substituindo dados simulados.

---

# Entrega parcial atendida

## Encontro 5 – Lógica e funcionalidades do Front-End

✅ Manipulação de dados pelo React.
✅ Estados e componentes funcionando.

## Encontro 8 – Integração da API

✅ Front-End consumindo dados da API.
✅ Persistência dos dados no banco.

---

# Próximas etapas

* Finalizar integração dos módulos;
* Implementar indicadores do Dashboard;
* Realizar testes completos do sistema;
* Corrigir ajustes visuais.
