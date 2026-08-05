# Documentação de Desenvolvimento – EcoFactory

## Data: 31/07/2026

# Correções Finais, Organização do Projeto e Versionamento

---

# Encontro relacionado

## Encontro 9 – Testes, qualidade e segurança

### Foco:

Correção dos problemas encontrados durante os testes e melhoria da qualidade do sistema.

Também relacionado ao:

## Encontro 10 – Finalização e apresentação

### Foco:

Organização do projeto, documentação e preparação para apresentação técnica.

---

# Unidades curriculares em evidência

* Testes de Software;
* Qualidade;
* Desenvolvimento de Projetos;
* Versionamento e Colaboração;
* Front-End;
* Back-End.

---

# Objetivo do dia

Realizar uma revisão geral do EcoFactory após os testes, corrigindo erros encontrados, organizando a estrutura do projeto e garantindo que o código estivesse preparado para a etapa final de documentação e apresentação.

Também foi realizada a verificação do versionamento no GitHub.

---

# Atividades realizadas

# 1. Revisão geral do funcionamento do sistema

Foi realizada uma revisão dos principais módulos:

* Dashboard;
* Máquinas;
* Produção;
* Ocorrências.

Foram verificadas:

* Comunicação Front-End e Back-End;
* Funcionamento das rotas;
* Persistência no banco;
* Atualização dos dados.

Resultado:

✅ Sistema funcionando corretamente.

---

# 2. Correções no Front-End

Foram revisados componentes React para garantir melhor organização.

Arquivos analisados:

```text id="4vmlwm"
frontend/src

├── components
├── context
├── pages
└── services
```

---

# Ajustes realizados

## Context API

Arquivo:

```text id="o8q6w8"
EcoFactoryContext.jsx
```

Correções:

* Organização das funções;
* Ajuste das chamadas da API;
* Atualização dos estados após operações.

Resultado:

✅ Dados sincronizados corretamente.

---

# Componentes

Foram revisados:

* Forms;
* Tables;
* Cards;
* Dashboard.

Melhorias:

* Padronização dos componentes;
* Organização dos imports;
* Correção de caminhos.

Resultado:

✅ Componentes funcionando sem erros.

---

# 3. Correções no Back-End

Foi revisada a estrutura:

```text id="6vhxpx"
backend/src

├── config
├── controllers
├── models
├── routes
└── server.js
```

Foram verificadas:

* Conexão com banco;
* Registro das rotas;
* Controllers;
* Models.

Resultado:

✅ API funcionando corretamente.

---

# 4. Revisão das rotas da API

Rotas verificadas:

## Máquinas

```http id="r3h7tq"
GET /api/maquinas
POST /api/maquinas
PUT /api/maquinas/:id
DELETE /api/maquinas/:id
```

Resultado:

✅ Funcionando.

---

## Produção

```http id="o5g9i6"
GET /api/productions
POST /api/productions
PUT /api/productions/:id
DELETE /api/productions/:id
```

Resultado:

✅ Funcionando.

---

## Ocorrências

```http id="7kz8tw"
GET /api/occurrences
POST /api/occurrences
PUT /api/occurrences/:id
DELETE /api/occurrences/:id
```

Resultado:

✅ Funcionando.

---

# 5. Organização da documentação

Foi iniciada a organização da pasta:

```text id="m1g7iw"
docs
│
├── desenvolvimento
│
├── banco-de-dados
│
└── modelo-relacional
```

Objetivo:

Centralizar documentos técnicos do projeto.

---

# 6. Versionamento Git/GitHub

Foi realizada a verificação do repositório.

Comando utilizado:

```bash id="0vpk77"
git status
```

Resultado:

```text id="rx1ys6"
On branch main

Your branch is up to date with 'origin/main'
```

---

# Operações realizadas

Foram verificadas:

* Commits existentes;
* Arquivos atualizados;
* Sincronização com GitHub.

Comandos utilizados:

```bash id="b8z3t9"
git add .
```

```bash id="i4q5ym"
git commit -m "Atualizações EcoFactory"
```

```bash id="m3h1cv"
git push
```

Resultado:

✅ Alterações enviadas para o repositório.

---

# Testes realizados

# Teste 1 – Inicialização Backend

Comando:

```bash id="qv84z7"
npm run dev
```

Resultado:

✅ Servidor iniciado.

---

# Teste 2 – Inicialização Frontend

Comando:

```bash id="1vh7ay"
npm run dev
```

Resultado:

✅ Interface carregada.

---

# Teste 3 – Rotas da API

Ferramenta:

Apidog.

Testes:

* GET;
* POST;
* PUT;
* DELETE.

Resultado:

✅ Rotas respondendo corretamente.

---

# Teste 4 – Banco de Dados

Ferramenta:

MySQL Workbench.

Verificado:

* Registros cadastrados;
* Relacionamentos;
* Persistência.

Resultado:

✅ Dados armazenados corretamente.

---

# Problemas encontrados

## Problema 1 – Organização dos arquivos

Alguns arquivos estavam distribuídos sem padronização.

---

# Correção aplicada

Foi realizada organização das pastas:

* Components;
* Context;
* Services;
* Routes;
* Controllers;
* Models.

Resultado:

✅ Estrutura mais organizada.

---

## Problema 2 – Pequenos erros de importação

Foram encontrados ajustes necessários em alguns imports do React.

---

# Correção aplicada

Foram revisados:

* Caminhos relativos;
* Exportações;
* Nomes dos arquivos.

Resultado:

✅ Projeto compilando corretamente.

---

# Checklist de qualidade

| Item                  | Status |
| --------------------- | ------ |
| Código organizado     | ✅      |
| Git atualizado        | ✅      |
| API funcionando       | ✅      |
| Front-End funcionando | ✅      |
| Banco conectado       | ✅      |
| CRUDs funcionando     | ✅      |
| Documentação iniciada | ✅      |

---

# Resultado do dia

Ao final das atividades:

✅ Sistema revisado;
✅ Erros corrigidos;
✅ Código organizado;
✅ GitHub atualizado;
✅ Projeto preparado para finalização.

---

# Entrega parcial atendida

## Encontro 9 – Testes, qualidade e segurança

✅ Correções realizadas após testes.
✅ Melhorias de qualidade aplicadas.

## Encontro 10 – Finalização e apresentação

✅ Organização do projeto iniciada.
✅ Versionamento atualizado.

---

# Próximas etapas

* Finalizar documentação completa;
* Revisar apresentação técnica;
* Adicionar melhorias visuais;
* Preparar entrega final.
