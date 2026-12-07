2034

Tue Oct 12 2021 10:57:02 GMT+0100 (GMT+01:00)

 mysql create table if not exists

CREATE TABLE IF NOT EXISTS checklists (
  todo_id INT AUTO_INCREMENT,
  task_id INT,
  todo VARCHAR(255) NOT NULL,
  is_completed BOOLEAN NOT NULL DEFAULT FALSE,
  PRIMARY KEY (todo_id, task_id),
  FOREIGN KEY (task_id) REFERENCES tasks (task_id) ON
  UPDATE
    RESTRICT ON DELETE CASCADE
);
Code language: SQL (Structured Query Language) (sql) CREATE TABLE [ IF NOT EXISTS ] tbl_name (create_definition,...) [ table_options ] [ partition_options ] CREATE TABLE [ IF NOT EXISTS ] table_name(
  column_1_definition,
  column_2_definition,
...,
  table_constraints
) ENGINE = storage_engine;
CREATE TABLE nom_de_la_table (
  colonne1 type_donnees,
  colonne2 type_donnees,
  colonne3 type_donnees,
  colonne4 type_donnees
)

