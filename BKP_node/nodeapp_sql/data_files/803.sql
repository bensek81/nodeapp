803

Tue Oct 12 2021 10:54:55 GMT+0100 (GMT+01:00)

 declarative base sqlalchemy

from
  sqlalchemy import Column,
  Integer,
  String
from
  sqlalchemy.ext.declarative import declarative_base Base = declarative_base() class SomeClass(Base): __tablename__ = 'some_table' id = Column(Integer, primary_key = True) name = Column(String(50))

