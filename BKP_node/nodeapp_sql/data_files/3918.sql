3918

Tue Oct 12 2021 11:00:14 GMT+0100 (GMT+01:00)

 sql foreign key

-- On Create CREATE TABLE tableName (     ID INT,     SomeEntityID INT,     PRIMARY KEY (ID),     FOREIGN KEY (SomeEntityID)         REFERENCES SomeEntityTable(ID)         ON DELETE CASCADE );  -- On Alter, if the column already exists but has no FK ALTER TABLE   tableName ADD   FOREIGN KEY (SomeEntityID) REFERENCES SomeEntityTable(ID) ON DELETE CASCADE;     -- Add FK with a specific name  -- On Alter, if the column already exists but has no FK ALTER TABLE   tableName ADD CONSTRAINT fk_name   FOREIGN KEY (SomeEntityID) REFERENCES SomeEntityTable(ID) ON DELETE CASCADE;
# A foreign key is essentially a reference to a primary # key in another table.# A Simple table of Users,
CREATE TABLE users(
  userId INT NOT NULL,
  username VARCHAR(64) NOT NULL,
  passwd VARCHAR(32) NOT NULL,
  PRIMARY KEY(userId);
);
# Lets
add
  a LEGIT user !
INSERT INTO
  users
VALUES
(1000, "Terry", "Teabagface$2");
# We will create an order table that holds a reference # to an order made by our Terry CREATE TABLE orders(
  orderId INT NOT NULL,
  orderDescription VARCHAR(255),
  ordererId INT NOT NULL,
  PRIMARY KEY(orderId),
  FOREIGN KEY (ordererId) REFERENCES users(userId)
);
# Now we can
add
  an order
from
  Terry
INSERT INTO
  orders
VALUES
(0001, "Goat p0rn Weekly", 1000);
# Want to know more about the plight of Goats ? # See the link below A FOREIGN KEY is a key used to link two tables together.A FOREIGN KEY is a field (
  or collection of fields
) in one table that refers to the PRIMARY KEY in another table.The table containing the foreign key is called the child table,
and the table containing the candidate key is called the referenced
or parent table.Example: # creating table users CREATE TABLE users(
  user_id INT NOT NULL,
  user_name VARCHAR(64) NOT NULL,
  user_pass VARCHAR(32) NOT NULL,
  PRIMARY KEY(user_id);
);
# adding user data
INSERT INTO
  users
VALUES
(1, "Raj", "raj@123");
# creating table orders CREATE TABLE orders(
  order_id INT NOT NULL,
  order_description VARCHAR(255),
  orderer_id INT NOT NULL,
  PRIMARY KEY(order_id),
  FOREIGN KEY (orderer_id) REFERENCES users(user_id)
);
# adding order data
INSERT INTO
  orders
VALUES
(1, "Daily groceries", 1);
ALTER TABLE
  tryholpz_demo07.core_modules
ADD
  COLUMN belongs_to_role INT,
ADD
  FOREIGN KEY core_modules(belongs_to_role) REFERENCES role_specific_modules_info(id) ON DELETE CASCADE CREATE TABLE orders (
    id int NOT NULL,
    user_id int,
    product_id int,
    PRIMARY KEY (id),
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (product_id) REFERENCES products(id)
  );
create table Jobs(
  job_id number not null,
  job_title varchar(30),
  min_salary number,
  max_salary number
);
create table job_history(
  employee_id number not null,
  start_date date,
  end_date date,
  job_id number not null,
  department_id number
);
alter table
  jobs
add
  constraint pk_jobs primary key(job_id);
alter table
  job_history
add
  constraint fk_job foreign key(job_id) references jobs(job_id);

