# Documentação de Desenvolvimento – EcoFactory

## Data: 28/07/2026

# Desenvolvimento do Dashboard e Integração dos Indicadores

---

# Encontro relacionado

## Encontro 8 – Integração da API

### Foco:

Utilização dos dados da API no Front-End e apresentação das informações do sistema.

Também relacionado ao:

## Encontro 5 – Lógica e funcionalidades do Front-End

### Foco:

Manipulação de dados, cálculos e indicadores utilizando informações do sistema.

---

# Unidades curriculares em evidência

* React;
* JavaScript;
* Desenvolvimento de APIs;
* Integração Front-End e Back-End;
* Lógica de Programação;
* Qualidade de Software.

---

# Objetivo do dia

Desenvolver e integrar o Dashboard do EcoFactory utilizando dados reais retornados pelo Back-End.

O objetivo foi substituir informações estáticas por indicadores calculados automaticamente a partir dos dados armazenados no banco MySQL.

---

# Atividades realizadas

# 1. Integração do Dashboard com a API

Foi realizada a conexão da tela Dashboard com o endpoint:

```http
GET /api/dashboard
```

O Dashboard passou a receber informações reais do sistema.

Fluxo implementado:

```text
Banco MySQL
      ↓
Model Dashboard
      ↓
Controller Dashboard
      ↓
API Express
      ↓
EcoFactoryContext
      ↓
Dashboard React
```

---

# 2. Atualização do DashboardController

Foi revisado o controller responsável pelos indicadores.

Arquivo:

```text
backend/src/machine/controllers/dashboardController.js
```

Responsável por realizar consultas:

* Total de máquinas;
* Máquinas ativas;
* Máquinas em manutenção;
* Total de produções;
* Quantidade produzida;
* Situação das ocorrências.

---

# 3. Dados apresentados no Dashboard

Foram configurados os cards de indicadores:

## Total de máquinas

Quantidade total de máquinas cadastradas.

---

## Máquinas ativas

Quantidade de equipamentos em funcionamento.

---

## Máquinas em manutenção

Quantidade de equipamentos parados para manutenção.

---

## Total de produções

Quantidade de registros cadastrados.

---

## Produção total

Soma das quantidades produzidas.

---

## Ocorrências

Separação entre:

* Ocorrências abertas;
* Ocorrências resolvidas.

---

# 4. Teste do endpoint Dashboard

Foi realizado teste utilizando Apidog.

Requisição:

```http
GET /api/dashboard
```

Resultado retornado:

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

✅ API retornando os indicadores corretamente.

---

# 5. Integração dos dados no React

Foi atualizado o:

```text
frontend/src/context/EcoFactoryContext.jsx
```

Foram adicionadas funções para:

* Buscar dados do Dashboard;
* Atualizar indicadores;
* Disponibilizar informações para os componentes.

---

# 6. Atualização dos Cards

Componentes revisados:

```text
components/card
components/dashboard
```

Os cards passaram a receber valores vindos da API.

Antes:

* Dados fixos para demonstração.

Depois:

* Dados reais do banco.

---

# Testes realizados

## Teste 1 – Backend funcionando

Comando:

```bash
npm run dev
```

Resultado:

✅ Servidor Express iniciado.

---

## Teste 2 – Dashboard API

Método:

```http
GET
```

Rota:

```http
/api/dashboard
```

Resultado:

✅ Retorno correto dos indicadores.

---

## Teste 3 – Visualização no Front-End

Ação:

Abrir página Dashboard.

Resultado esperado:

Exibir cards com dados reais.

Resultado obtido:

✅ Indicadores carregados corretamente.

---

## Teste 4 – Atualização após cadastro

Fluxo:

Cadastrar máquina → Atualizar dados → Dashboard.

Resultado:

✅ Dados refletidos no sistema.

---

# Erros encontrados

## Erro 1 – Dashboard não atualizava após alterações

Problema:

Após inserir novos dados, os cards permaneciam com valores antigos.

---

# Correção aplicada

Foi ajustada a atualização dos estados no:

```text
EcoFactoryContext.jsx
```

Foram revisadas:

* Chamadas da API;
* Estados globais;
* Atualização dos componentes.

Resultado:

✅ Dashboard atualizado corretamente.

---

## Erro 2 – Dados retornando como texto

Problema:

Alguns valores numéricos retornavam como string.

Exemplo:

```json
"producaoTotal": "1030"
```

---

# Correção aplicada

Foi revisado o tratamento dos dados antes da exibição no Front-End.

Resultado:

✅ Valores apresentados corretamente.

---

# Arquivos envolvidos

Backend:

```text
src/machine/controllers/dashboardController.js

src/machine/models/dashboardModel.js

src/machine/routes/dashboard.js
```

Frontend:

```text
src/context/EcoFactoryContext.jsx

src/components/card/

src/pages/dashboard/
```

---

# Tecnologias utilizadas

* React;
* JavaScript;
* Node.js;
* Express;
* MySQL;
* Apidog;
* Vite.

---

# Resultado do dia

Ao final das atividades:

✅ Dashboard integrado com dados reais;
✅ Indicadores funcionando;
✅ API de dashboard validada;
✅ Cards atualizados automaticamente;
✅ Sistema mostrando informações do banco.

---

# Entrega parcial atendida

## Encontro 5 – Lógica e funcionalidades do Front-End

✅ Indicadores e cálculos funcionando.

## Encontro 8 – Integração da API

✅ Front-End consumindo dados reais da API.

---

# Próximas etapas

* Melhorar visualização dos indicadores;
* Criar gráficos para análise de produção;
* Finalizar CRUDs no Front-End;
* Realizar testes gerais do sistema.
