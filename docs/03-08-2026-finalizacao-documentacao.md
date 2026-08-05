# Documentação de Desenvolvimento – EcoFactory

## Data: 03/08/2026

# Finalização da Documentação, Melhorias do Dashboard e Preparação da Entrega

---

# Encontro relacionado

## Encontro 10 – Finalização e apresentação

### Foco:

Organização final do sistema, documentação atualizada e preparação da apresentação técnica.

Também relacionado ao:

## Encontro 9 – Testes, qualidade e segurança

### Foco:

Revisão final das funcionalidades e validação do sistema.

---

# Unidades curriculares em evidência

* Projetos de Front-End e Back-End;
* Desenvolvimento de Projetos;
* Colaboração;
* Produtividade;
* Qualidade de Software;
* Documentação Técnica.

---

# Objetivo do dia

Realizar a etapa de finalização do desenvolvimento do EcoFactory, organizando a documentação do projeto, revisando as funcionalidades implementadas e preparando o sistema para apresentação técnica.

Também foram revisadas as integrações realizadas entre Front-End, Back-End e Banco de Dados.

---

# Atividades realizadas

# 1. Organização da documentação do projeto

Foi iniciada a estruturação dos documentos técnicos dentro da pasta:

```text id="h8t4kd"
docs/
│
├── desenvolvimento/
│
├── banco-de-dados/
│
├── modelo-relacional/
│
└── README.md
```

Objetivo:

Centralizar informações importantes sobre o desenvolvimento.

---

# 2. Documentação das etapas de desenvolvimento

Foram organizadas as documentações relacionadas aos encontros do projeto:

* Análise do problema;
* Organização do projeto;
* Prototipação;
* Desenvolvimento Front-End;
* Desenvolvimento Back-End;
* Integração da API;
* Testes;
* Finalização.

Cada etapa foi relacionada com:

* Objetivos;
* Tecnologias utilizadas;
* Implementações realizadas;
* Testes executados;
* Resultados obtidos.

---

# 3. Revisão geral da arquitetura do sistema

Foi realizada uma revisão da arquitetura utilizada.

Estrutura final:

```text id="pmq1xc"
EcoFactory

├── frontend
│
│   ├── components
│   ├── context
│   ├── pages
│   └── services
│
├── backend
│
│   ├── config
│   ├── controllers
│   ├── models
│   ├── routes
│   └── server.js
│
└── docs
```

---

# 4. Revisão da comunicação do sistema

Foi validado o fluxo completo:

```text id="n6s3j4"
Usuário
   ↓
React
   ↓
EcoFactoryContext
   ↓
API Express
   ↓
Controllers
   ↓
Models
   ↓
MySQL
```

Resultado:

✅ Todas as camadas comunicando corretamente.

---

# 5. Revisão dos módulos implementados

Foram revisados os principais módulos:

---

# Dashboard

Funcionalidades:

* Indicadores gerais;
* Quantidade de máquinas;
* Produção total;
* Situação das ocorrências.

Resultado:

✅ Dados carregados através da API.

---

# Máquinas

Funcionalidades:

* Cadastro;
* Consulta;
* Atualização;
* Exclusão.

Resultado:

✅ CRUD funcionando.

---

# Produção

Funcionalidades:

* Cadastro de produção;
* Consulta dos registros;
* Controle de quantidade produzida.

Resultado:

✅ Dados persistindo no banco.

---

# Ocorrências

Funcionalidades:

* Cadastro de problemas;
* Controle de status;
* Consulta de ocorrências.

Resultado:

✅ Módulo integrado ao sistema.

---

# Testes realizados

# Teste 1 – Execução do Backend

Comando:

```bash id="q3jz0h"
npm run dev
```

Resultado:

```text id="v9aq7g"
Servidor rodando na porta 3000
```

Status:

✅ Aprovado.

---

# Teste 2 – Execução do Frontend

Comando:

```bash id="9l8zkm"
npm run dev
```

Resultado:

```text id="i4rj1v"
VITE funcionando corretamente
```

Status:

✅ Aprovado.

---

# Teste 3 – Comunicação API

Rotas verificadas:

## Máquinas

```http id="qlf6yk"
GET /api/maquinas
```

## Dashboard

```http id="u3dxmw"
GET /api/dashboard
```

## Produções

```http id="h2w2as"
GET /api/productions
```

## Ocorrências

```http id="4u2g0n"
GET /api/occurrences
```

Resultado:

✅ Todas retornando dados corretamente.

---

# Teste 4 – Persistência no Banco

Ferramenta:

MySQL Workbench.

Foram verificadas:

* Inserções;
* Atualizações;
* Exclusões;
* Relacionamentos.

Resultado:

✅ Banco funcionando corretamente.

---

# Teste 5 – Versionamento

Comandos verificados:

```bash id="n6bhx1"
git status
```

Resultado:

```text id="9jv7xi"
working tree clean
```

Status:

✅ Projeto sincronizado com GitHub.

---

# Melhorias realizadas

Durante a revisão final foram realizados ajustes:

## Organização do código

* Padronização de pastas;
* Revisão dos imports;
* Separação das responsabilidades.

---

## Documentação

Foram registrados:

* Processos realizados;
* Testes executados;
* Erros corrigidos;
* Tecnologias utilizadas.

---

# Checklist final do sistema

| Item                  | Status |
| --------------------- | ------ |
| Front-End funcionando | ✅      |
| Back-End funcionando  | ✅      |
| API integrada         | ✅      |
| Banco conectado       | ✅      |
| CRUD Máquinas         | ✅      |
| CRUD Produção         | ✅      |
| CRUD Ocorrências      | ✅      |
| Dashboard             | ✅      |
| Testes realizados     | ✅      |
| Documentação criada   | ✅      |
| GitHub atualizado     | ✅      |

---

# Resultado do dia

Ao final das atividades:

✅ Projeto organizado;
✅ Documentação estruturada;
✅ Sistema revisado;
✅ Integração validada;
✅ Preparação para apresentação técnica concluída.

---

# Entrega parcial atendida

## Encontro 10 – Finalização e apresentação

✅ Sistema finalizado.
✅ Documentação atualizada.
✅ Projeto preparado para apresentação técnica.

---

# Próximas etapas

* Preparar apresentação do EcoFactory;
* Revisar demonstração do sistema;
* Apresentar arquitetura e funcionalidades desenvolvidas.
