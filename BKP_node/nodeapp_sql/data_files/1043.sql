1043

Tue Oct 12 2021 10:55:20 GMT+0100 (GMT+01:00)

 foreign key constraint in ms sql

/*Creating Foreign Key Constraint*/
ALTER TABLE
  ForeignKeyTable
ADD
  CONSTRAINT ForeignKeyTable_foreignKeyColumn_FK FOREIGN KEY (foreignKeyColumn) REFERENCES PrimaryKeyTable (PrimaryKeyColumn)

