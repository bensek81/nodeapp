621

Tue Oct 12 2021 10:54:37 GMT+0100 (GMT+01:00)

 could not assemble any primary key columns for mapped table sqlalchemy

1.Make sure all your tables have a primary key
and you
set
  the __table__ = 'name' 2.execute the following underneath declared table models with Session(engine) as session: Base.metadata.create_all(engine) session.commit()

