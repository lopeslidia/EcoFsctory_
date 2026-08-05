-- ==========================================
-- EcoFactory
-- Banco de Dados
-- ==========================================

-- Remove o banco caso exista
DROP DATABASE IF EXISTS ecofactory;

-- Cria o banco
CREATE DATABASE ecofactory;

-- Seleciona o banco
USE ecofactory;

-- ==========================================
-- TABELA MAQUINAS
-- ==========================================

CREATE TABLE maquinas (

    id_maquina INT AUTO_INCREMENT PRIMARY KEY,

    nome VARCHAR(100) NOT NULL,

    modelo VARCHAR(100) NOT NULL,

    status ENUM(
        'Ativa',
        'Manutenção',
        'Inativa'
    ) NOT NULL,

    setor VARCHAR(100) NOT NULL

);

-- ==========================================
-- TABELA PRODUCOES
-- ==========================================

CREATE TABLE producoes (

    id_producao INT AUTO_INCREMENT PRIMARY KEY,

    id_maquina INT NOT NULL,

    quantidade DECIMAL(10,2) NOT NULL,

    turno VARCHAR(20) NOT NULL,

    data_producao DATE NOT NULL,

    CONSTRAINT fk_producao_maquina

        FOREIGN KEY (id_maquina)

        REFERENCES maquinas(id_maquina)

        ON DELETE CASCADE

);

-- ==========================================
-- TABELA OCORRENCIAS
-- ==========================================

CREATE TABLE ocorrencias (

    id_ocorrencia INT AUTO_INCREMENT PRIMARY KEY,

    id_maquina INT NOT NULL,

    titulo VARCHAR(150) NOT NULL,

    setor VARCHAR(100) NOT NULL,

    prioridade VARCHAR(30) NOT NULL,

    descricao TEXT NOT NULL,

    status VARCHAR(30) NOT NULL,

    data_ocorrencia DATE NOT NULL,

    CONSTRAINT fk_ocorrencia_maquina

        FOREIGN KEY (id_maquina)

        REFERENCES maquinas(id_maquina)

        ON DELETE CASCADE

);

-- ==========================================
-- DADOS DE TESTE
-- ==========================================

INSERT INTO maquinas
(nome, modelo, status, setor)

VALUES

('Máquina CNC','CNC-1000','Ativa','Usinagem'),
('Prensa Hidráulica','PH-450','Ativa','Produção'),
('Esteira Transportadora','ET-200','Manutenção','Logística'),
('Injetora Plástica','IP-700','Ativa','Produção'),
('Empacotadora','EMP-350','Inativa','Expedição');



INSERT INTO producoes
(
id_maquina,
quantidade,
turno,
data_producao
)

VALUES

(1,250,'Manhã','2026-08-01'),
(2,430,'Tarde','2026-08-01'),
(1,180,'Noite','2026-08-02'),
(4,620,'Manhã','2026-08-02'),
(2,510,'Tarde','2026-08-03'),
(1,340,'Noite','2026-08-03');



INSERT INTO ocorrencias
(
id_maquina,
titulo,
setor,
prioridade,
descricao,
status,
data_ocorrencia
)

VALUES

(
3,
'Falha no motor',
'Logística',
'Alta',
'Motor da esteira apresentou superaquecimento.',
'Aberta',
'2026-08-02'
),

(
2,
'Vazamento hidráulico',
'Produção',
'Média',
'Pequeno vazamento identificado durante a inspeção.',
'Resolvida',
'2026-08-01'
),

(
1,
'Troca de ferramenta',
'Usinagem',
'Baixa',
'Ferramenta substituída por desgaste.',
'Resolvida',
'2026-08-03'
);

-- ==========================================
-- CONSULTAS PARA TESTE
-- ==========================================

SELECT * FROM maquinas;

SELECT * FROM producoes;

SELECT * FROM ocorrencias;

SELECT
COUNT(*) AS total_maquinas
FROM maquinas;

SELECT
COUNT(*) AS total_producoes
FROM producoes;

SELECT
SUM(quantidade) AS producao_total
FROM producoes;

SELECT
COUNT(*) AS ocorrencias_abertas
FROM ocorrencias
WHERE status='Aberta';

SELECT
COUNT(*) AS ocorrencias_resolvidas
FROM ocorrencias
WHERE status='Resolvida';