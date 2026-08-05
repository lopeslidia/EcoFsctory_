# Documentação de Desenvolvimento – EcoFactory

## Data: 25/07/2026

# Desenvolvimento dos CRUDs de Produção e Ocorrências

---

# Encontro relacionado

## Encontro 7 – Desenvolvimento do Back-End

### Foco:

Construção da API utilizando Node.js e Express com operações CRUD funcionando.

Também possui relação com:

## Encontro 9 – Testes, qualidade e segurança

### Foco:

Validação das funcionalidades e criação do módulo de ocorrências.

---

# Unidades curriculares em evidência

* Codificação para Back-End;
* Node.js;
* Express;
* Banco de Dados;
* Desenvolvimento de APIs;
* Testes de Back-End.

---

# Objetivo do dia

Continuar o desenvolvimento do Back-End do EcoFactory implementando os módulos de **Produção** e **Ocorrências**, criando as rotas, controllers e models necessários para realizar operações de cadastro, consulta, atualização e exclusão de dados.

Também foram realizados testes utilizando o Apidog para validar o funcionamento da API e a comunicação com o banco de dados MySQL.

---

# Atividades realizadas

# 1. Implementação do módulo de Produção

Foi criada a estrutura do módulo de produção seguindo o padrão utilizado anteriormente:

```text
backend/src
│
├── producao
│   ├── controllers
│   │   └── productionController.js
│   │
│   ├── models
│   │   └── productionModel.js
│   │
│   └── routes
│       └── productionRoutes.js
```

---

# 2. Estrutura da tabela Produções

Foi utilizada a tabela:

```sql
CREATE TABLE producoes (

    id_producao INT AUTO_INCREMENT PRIMARY KEY,

    id_maquina INT NOT NULL,

    quantidade INT NOT NULL,

    turno VARCHAR(20),

    data_producao DATE,

    CONSTRAINT fk_producao_maquina

    FOREIGN KEY (id_maquina)

    REFERENCES maquinas(id_maquina)

);
```

---

# Funcionalidades implementadas

## Criar produção

Método:

```http
POST /api/productions
```

Responsável por cadastrar:

* Máquina relacionada;
* Quantidade produzida;
* Turno;
* Data da produção.

Resultado:

✅ Cadastro realizado corretamente.

---

## Listar produções

Método:

```http
GET /api/productions
```

Responsável por retornar todos os registros.

Resultado:

✅ Dados retornados do banco.

---

## Buscar produção por ID

Método:

```http
GET /api/productions/:id
```

Permite consultar uma produção específica.

Resultado:

✅ Funcionando.

---

## Atualizar produção

Método:

```http
PUT /api/productions/:id
```

Permite alterar:

* Quantidade;
* Turno;
* Data;
* Máquina vinculada.

Resultado:

✅ Atualização realizada.

---

## Excluir produção

Método:

```http
DELETE /api/productions/:id
```

Remove um registro específico.

Resultado:

✅ Exclusão funcionando.

---

# 3. Implementação do módulo de Ocorrências

Foi criada a estrutura:

```text
backend/src

└── ocorrencias

    ├── controllers
    │   └── occurrenceController.js
    │
    ├── models
    │   └── occurrenceModel.js
    │
    └── routes
        └── occurrenceRoutes.js
```

---

# Objetivo do módulo

Permitir o registro de problemas e eventos relacionados à fábrica.

Exemplos:

* Falhas em máquinas;
* Paradas de produção;
* Necessidade de manutenção;
* Problemas operacionais.

---

# Funcionalidades desenvolvidas

## Cadastro de ocorrência

Método:

```http
POST /api/occurrences
```

Campos cadastrados:

* Descrição;
* Status;
* Máquina relacionada;
* Data.

Resultado:

✅ Registro enviado para o banco.

---

## Consulta de ocorrências

Método:

```http
GET /api/occurrences
```

Resultado:

✅ Lista retornada corretamente.

---

## Atualização

Método:

```http
PUT /api/occurrences/:id
```

Possibilita atualizar:

* Status da ocorrência;
* Informações registradas.

Resultado:

✅ Funcionando.

---

## Exclusão

Método:

```http
DELETE /api/occurrences/:id
```

Resultado:

✅ Registro removido.

---

# Testes realizados

## Teste 1 – Cadastro de produção

Ferramenta:

Apidog

Método:

```http
POST /api/productions
```

Dados enviados:

```json
{
 "id_maquina":1,
 "quantidade":500,
 "turno":"Manhã",
 "data_producao":"2026-07-25"
}
```

Resultado:

✅ Produção cadastrada no banco.

---

# Teste 2 – Consulta de produção

Método:

```http
GET /api/productions
```

Resultado:

✅ Produções retornadas corretamente.

---

# Teste 3 – Cadastro de ocorrência

Método:

```http
POST /api/occurrences
```

Resultado:

✅ Ocorrência salva no MySQL.

---

# Teste 4 – Consulta de ocorrências

Método:

```http
GET /api/occurrences
```

Resultado:

✅ Lista retornada corretamente.

---

# Validação no Banco de Dados

Foi realizada consulta no MySQL Workbench.

Tabelas verificadas:

```text
maquinas
producoes
ocorrencias
```

Resultado:

✅ Dados inseridos pela API estavam persistidos corretamente.

---

# Erros encontrados

Durante a implementação foram verificados problemas relacionados à estrutura das rotas e organização dos arquivos.

---

# Correções aplicadas

Foram revisados:

* Caminhos das rotas;
* Imports dos controllers;
* Conexão com banco;
* Estrutura dos models.

Após os ajustes:

✅ API funcionando corretamente.

---

# Arquivos criados/alterados

Backend:

```text
src/producao/controllers/productionController.js

src/producao/models/productionModel.js

src/producao/routes/productionRoutes.js


src/ocorrencias/controllers/occurrenceController.js

src/ocorrencias/models/occurrenceModel.js

src/ocorrencias/routes/occurrenceRoutes.js
```

---

# Resultado do dia

Ao final do desenvolvimento:

✅ CRUD de Produção implementado;
✅ CRUD de Ocorrências estruturado;
✅ Rotas funcionando;
✅ Banco recebendo dados;
✅ API validada com testes.

---

# Entrega parcial atendida

## Encontro 7 – Desenvolvimento do Back-End

✅ API com rotas CRUD funcionando.

## Encontro 9 – Testes, qualidade e segurança

✅ Módulo de ocorrências desenvolvido.
✅ Testes iniciais realizados.

---

# Próximas etapas

* Integrar Produção e Ocorrências ao Front-End;
* Criar formulários React;
* Atualizar Dashboard com dados reais;
* Continuar testes de integração.
