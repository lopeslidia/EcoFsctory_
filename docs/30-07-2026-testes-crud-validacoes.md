# Documentação de Desenvolvimento – EcoFactory

## Data: 30/07/2026

# Testes Gerais, Validação dos CRUDs e Qualidade do Sistema

---

# Encontro relacionado

## Encontro 9 – Testes, qualidade e segurança

### Foco:

Realização de testes no Front-End e Back-End, validação das funcionalidades e melhoria da qualidade do sistema.

Também relacionado ao:

## Encontro 8 – Integração da API

### Foco:

Garantir a comunicação entre aplicação React, API Express e banco de dados.

---

# Unidades curriculares em evidência

* Testes de Front-End;
* Testes de Back-End;
* Qualidade de Software;
* Desenvolvimento de APIs;
* Banco de Dados;
* React;
* Node.js.

---

# Objetivo do dia

Realizar uma etapa de validação geral do EcoFactory, testando os principais módulos do sistema e garantindo que o fluxo completo de informações estivesse funcionando corretamente.

Foram realizados testes nos CRUDs de:

* Máquinas;
* Produções;
* Ocorrências.

Também foram verificadas as integrações entre:

* Front-End;
* Back-End;
* Banco de dados.

---

# Atividades realizadas

# 1. Testes do CRUD de Máquinas

Foi validado o funcionamento completo do módulo de máquinas.

---

## Cadastro de máquina

Método:

```http
POST /api/maquinas
```

Teste realizado:

* Preenchimento do formulário;
* Envio dos dados;
* Persistência no banco.

Resultado:

✅ Máquina cadastrada corretamente.

---

## Consulta de máquinas

Método:

```http
GET /api/maquinas
```

Resultado:

✅ Lista retornada corretamente.

---

## Atualização de máquina

Método:

```http
PUT /api/maquinas/:id
```

Teste:

Alteração de informações do equipamento.

Resultado:

✅ Dados atualizados no banco.

---

## Exclusão de máquina

Método:

```http
DELETE /api/maquinas/:id
```

Resultado:

✅ Registro removido corretamente.

---

# 2. Testes do CRUD de Produção

Foi validado o módulo responsável pelo controle da produção.

---

## Cadastro de produção

Método:

```http
POST /api/productions
```

Dados testados:

* Máquina vinculada;
* Quantidade produzida;
* Turno;
* Data.

Resultado:

✅ Produção registrada.

---

## Consulta de produção

Método:

```http
GET /api/productions
```

Resultado:

✅ Dados retornados corretamente.

---

## Atualização de produção

Método:

```http
PUT /api/productions/:id
```

Resultado:

✅ Alterações salvas.

---

## Exclusão de produção

Método:

```http
DELETE /api/productions/:id
```

Resultado:

✅ Registro excluído.

---

# 3. Testes do CRUD de Ocorrências

Foi validado o módulo de gerenciamento de ocorrências.

---

## Cadastro

Método:

```http
POST /api/occurrences
```

Teste realizado:

Cadastro de uma nova ocorrência operacional.

Resultado:

✅ Ocorrência salva no banco.

---

## Consulta

Método:

```http
GET /api/occurrences
```

Resultado:

✅ Lista carregada corretamente.

---

## Atualização

Método:

```http
PUT /api/occurrences/:id
```

Teste:

Alteração do status da ocorrência.

Resultado:

✅ Atualização realizada.

---

## Exclusão

Método:

```http
DELETE /api/occurrences/:id
```

Resultado:

✅ Remoção funcionando.

---

# 4. Teste do Dashboard

Foi validado o funcionamento dos indicadores.

Endpoint:

```http
GET /api/dashboard
```

Retorno analisado:

```json
{
    "totalMaquinas": 3,
    "maquinasAtivas": 2,
    "maquinasManutencao": 1,
    "totalProducoes": 3,
    "producaoTotal": "1030",
    "ocorrenciasAbertas": 0,
    "ocorrenciasResolvidas": 0
}
```

Resultado:

✅ Indicadores calculados corretamente.

---

# 5. Testes de integração completa

Foi validado o fluxo:

```text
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

✅ Sistema comunicando corretamente entre todas as camadas.

---

# 6. Testes realizados no ambiente

## Backend

Comando:

```bash
npm run dev
```

Resultado:

✅ Servidor iniciado sem erros.

---

## Frontend

Comando:

```bash
npm run dev
```

Resultado:

✅ Aplicação React executando.

---

## Banco de dados

Ferramenta:

MySQL Workbench.

Verificações:

* Tabelas existentes;
* Dados inseridos;
* Relacionamentos;
* Persistência das informações.

Resultado:

✅ Banco funcionando corretamente.

---

# Erros encontrados

## Erro 1 – Atualização de informações após operações CRUD

Problema:

Algumas telas não refletiam imediatamente as alterações realizadas.

---

# Correção aplicada

Foi ajustado o carregamento dos dados após:

* Cadastro;
* Alteração;
* Exclusão.

Resultado:

✅ Dados atualizados automaticamente.

---

## Erro 2 – Validação de campos

Problema:

Alguns formulários permitiam envio sem informações completas.

---

# Correção aplicada

Foram adicionadas verificações antes do envio.

Resultado:

✅ Maior controle dos dados enviados.

---

# Checklist de qualidade realizado

| Item                         | Status |
| ---------------------------- | ------ |
| Backend inicia corretamente  | ✅      |
| Frontend inicia corretamente | ✅      |
| API responde as requisições  | ✅      |
| Banco recebe dados           | ✅      |
| CRUD Máquinas funcionando    | ✅      |
| CRUD Produção funcionando    | ✅      |
| CRUD Ocorrências funcionando | ✅      |
| Dashboard funcionando        | ✅      |
| Integração completa validada | ✅      |

---

# Arquivos envolvidos

Backend:

```text
src/controllers/

src/models/

src/routes/

src/server.js
```

Frontend:

```text
src/context/EcoFactoryContext.jsx

src/services/api.js

src/components/
```

---

# Tecnologias utilizadas

* React;
* Vite;
* Node.js;
* Express;
* MySQL;
* MySQL Workbench;
* Apidog;
* Git/GitHub.

---

# Resultado do dia

Ao final dos testes:

✅ CRUDs validados;
✅ API funcionando;
✅ Dados persistindo no banco;
✅ Dashboard validado;
✅ Fluxo completo testado;
✅ Sistema com maior estabilidade.

---

# Entrega parcial atendida

## Encontro 9 – Testes, qualidade e segurança

✅ Evidências de testes.
✅ Checklist de qualidade.
✅ Módulo de ocorrências validado.

---

# Próximas etapas

* Ajustar pequenos erros encontrados;
* Melhorar interface;
* Adicionar gráficos ao Dashboard;
* Continuar documentação do projeto.
