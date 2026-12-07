319

Tue Oct 12 2021 10:54:06 GMT+0100 (GMT+01:00)

 ajouter une contrainte de clé étrangère sql

ALTER TABLE
  Commande
ADD
  CONSTRAINT fk_client_numero FOREIGN KEY (client) REFERENCES Client(numero);

