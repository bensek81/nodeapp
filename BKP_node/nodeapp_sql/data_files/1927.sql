1927

Tue Oct 12 2021 10:56:51 GMT+0100 (GMT+01:00)

 mysql alter add foreign key

CREATE TABLE products(
  productId INT AUTO_INCREMENT PRIMARY KEY,
  productName varchar(100) not null,
  categoryId INT NOT NULL,
  CONSTRAINT fk_category FOREIGN KEY (categoryId) REFERENCES categories(categoryId) ON
  UPDATE
    CASCADE ON DELETE CASCADE
) ENGINE = INNODB;
ALTER TABLE
  tryholpz_demo07.core_modules
ADD
  COLUMN belongs_to_role INT,
ADD
  FOREIGN KEY core_modules(belongs_to_role) REFERENCES role_specific_modules_info(id) ON DELETE CASCADE
ALTER TABLE
  ordenes
ADD
  ticket VARCHAR(50) NOT NULL;
ALTER TABLE
  ordenes
ADD
  CONSTRAINT fk_ticket FOREIGN KEY (ticket) REFERENCES tickets(ticket);
/ / I 'm Horrible Hyena
ALTER TABLE ordenes ADD ticket VARCHAR(50) NOT NULL; ALTER TABLE ordenes ADD CONSTRAINT fk_ticket FOREIGN KEY (ticket) REFERENCES tickets(ticket);

