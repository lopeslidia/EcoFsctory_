# Modelo Relacional - EcoFactory

## 1. Descrição do Banco de Dados

O banco de dados do sistema EcoFactory foi desenvolvido para gerenciar informações relacionadas ao controle industrial, máquinas, produção e ocorrências.

O modelo relacional foi criado utilizando o MySQL, organizando os dados em tabelas relacionadas por chaves primárias (PK) e chaves estrangeiras (FK), garantindo integridade e organização das informações.

---

# 2. Estrutura das Tabelas

## Tabela: maquinas

Responsável pelo cadastro das máquinas utilizadas no processo produtivo.

### Campos:

| Campo | Tipo | Descrição |
|---|---|---|
| id_maquina | INT (PK) | Identificador único da máquina |
| nome | VARCHAR | Nome da máquina |
| modelo | VARCHAR | Modelo ou identificação |
| status | VARCHAR | Situação atual da máquina |

---

## Tabela: producoes

Armazena os registros de produção realizados pelas máquinas.

### Campos:

| Campo | Tipo | Descrição |
|---|---|---|
| id_producao | INT (PK) | Identificador da produção |
| id_maquina | INT (FK) | Máquina responsável pela produção |
| quantidade | INT | Quantidade produzida |
| turno | VARCHAR | Turno da produção |
| data_producao | DATE | Data do registro |

### Relacionamento:

Uma máquina pode possuir vários registros de produção.
