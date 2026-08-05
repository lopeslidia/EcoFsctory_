# Documentação de Desenvolvimento – EcoFactory

## Data: 24/07/2026

# Integração Backend, Frontend e Validação da API

---

# Encontro relacionado

## Encontro 8 – Integração da API

### Foco:

Integração do Front-End com o Back-End e persistência dos dados.

---

# Unidades curriculares em evidência

* Desenvolvimento de APIs;
* Integração com APIs;
* React;
* Node.js;
* Express;
* Banco de Dados.

---

# Objetivo do dia

Realizar a comunicação entre o Front-End desenvolvido em React e o Back-End desenvolvido em Node.js/Express, garantindo que os dados cadastrados pelo sistema fossem enviados para a API e armazenados corretamente no banco de dados MySQL.

Também foram realizados testes das rotas existentes e correções de problemas encontrados durante a integração.

---

# Atividades realizadas

## 1. Inicialização dos ambientes

Foram iniciados os dois ambientes do projeto:

### Backend

Comando utilizado:

```bash
npm run dev
```

Resultado:

```
Servidor rodando na porta 3000
```

O servidor Express iniciou corretamente e ficou disponível para receber requisições.

---

### Frontend

Comando utilizado:

```bash
npm run dev
```

Resultado:

```
VITE ready
Local: http://localhost:5173/
```

A aplicação React foi executada utilizando Vite.

---

# 2. Integração do React com a API

Foi realizada a conexão do Front-End com o Backend através do arquivo:

```
src/services/api.js
```

Responsável pelas requisições:

* GET;
* POST;
* PUT;
* DELETE.

Também foi atualizado o:

```
EcoFactoryContext.jsx
```

Responsável por controlar os dados globais da aplicação.

Foram adicionadas funções para:

* Buscar máquinas;
* Cadastrar máquinas;
* Atualizar informações;
* Excluir registros;
* Buscar dados do dashboard.

---

# 3. Teste da API de máquinas

Foi realizado teste da rota:

```
GET /api/maquinas
```

Ferramenta utilizada:

* Apidog.

Resultado esperado:

Retornar todas as máquinas cadastradas no banco.

Resultado obtido:

✅ API retornando os dados corretamente.

---

# 4. Erro encontrado durante o desenvolvimento

Durante os testes foi identificado o erro:

```
Cannot GET /api/maquinas
```

---

## Análise do problema

Foi verificado que o problema estava relacionado ao carregamento das rotas no servidor Express.

Foram revisados:

* Importação das rotas;
* Caminho dos arquivos;
* Configuração do server.js;
* Prefixos utilizados na API.

---

## Correção aplicada

Foi ajustado o arquivo:

```
src/server.js
```

Garantindo que as rotas fossem registradas corretamente:

* máquinas;
* dashboard;
* produção;
* ocorrências.

Após a correção, a API voltou a responder normalmente.

---

# 5. Testes realizados

## Teste 1 – Inicialização Backend

Comando:

```bash
npm run dev
```

Resultado:

✅ Servidor iniciado corretamente.

---

## Teste 2 – Inicialização Frontend

Comando:

```bash
npm run dev
```

Resultado:

✅ Interface React carregada.

---

## Teste 3 – Consulta de máquinas

Método:

```
GET
```

Rota:

```
/api/maquinas
```

Resultado:

✅ Dados retornados do MySQL.

---

## Teste 4 – Comunicação completa

Fluxo testado:

```
React
 ↓
API Express
 ↓
Controller
 ↓
Model
 ↓
MySQL
```

Resultado:

✅ Comunicação funcionando.

---

# Arquivos envolvidos

Frontend:

```
frontend/src/services/api.js
frontend/src/context/EcoFactoryContext.jsx
```

Backend:

```
backend/src/server.js
backend/src/routes/
backend/src/controllers/
backend/src/models/
```

---

# Tecnologias utilizadas

* React;
* Vite;
* Node.js;
* Express;
* MySQL;
* Apidog;
* Git/GitHub.

---

# Resultado do dia

Ao final das atividades:

✅ Front-End conectado ao Back-End;
✅ API respondendo corretamente;
✅ Rotas corrigidas;
✅ Dados sendo buscados do banco;
✅ Estrutura preparada para integração dos demais módulos.

---

# Entrega parcial atendida

## Encontro 8 – Integração da API

✅ Front-End integrado à API.
✅ Comunicação entre sistemas funcionando.
✅ Dados preparados para persistência.

---

# Próximas etapas

* Finalizar CRUD de Produção;
* Finalizar CRUD de Ocorrências;
* Integrar formulários React;
* Melhorar Dashboard com dados reais.
