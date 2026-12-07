3722

Tue Oct 12 2021 10:59:54 GMT+0100 (GMT+01:00)

 sql  table

CREATE TABLE utilisateur (
  id INT PRIMARY KEY NOT NULL,
  nom VARCHAR(100),
  prenom VARCHAR(100),
  email VARCHAR(255),
  date_naissance DATE,
  pays VARCHAR(255),
  ville VARCHAR(255),
  code_postal VARCHAR(5),
  nombre_achat INT
)

