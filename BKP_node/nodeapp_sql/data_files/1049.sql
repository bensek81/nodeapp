1049

Tue Oct 12 2021 10:55:21 GMT+0100 (GMT+01:00)

 foreign key plsql

CREATE TABLE supplier (
  supplier_id numeric(10) not null,
  supplier_name varchar2(50) not null,
  contact_name varchar2(50),
  CONSTRAINT supplier_pk PRIMARY KEY (supplier_id)
);
CREATE TABLE products (
  product_id numeric(10) not null,
  supplier_id numeric(10) not null,
  CONSTRAINT fk_supplier FOREIGN KEY (supplier_id) REFERENCES supplier(supplier_id)
);

