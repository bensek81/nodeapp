1051

Tue Oct 12 2021 10:55:21 GMT+0100 (GMT+01:00)

 foreign key sqlalchemy

class Parent(Base): __tablename__ = 'parent' id = Column(Integer, primary_key = True) children = relationship("Child", back_populates = "parent") class Child(Base): __tablename__ = 'child' id = Column(Integer, primary_key = True) parent_id = Column(Integer, ForeignKey('parent.id')) parent = relationship("Parent", back_populates = "children") association_table = Table(
  'association',
  Base.metadata,
  Column('left_id', Integer, ForeignKey('left.id')),
  Column('right_id', Integer, ForeignKey('right.id'))
) class Parent(Base): __tablename__ = 'left' id = Column(Integer, primary_key = True) children = relationship(
  "Child",
  secondary = association_table,
  back_populates = "parents"
) class Child(Base): __tablename__ = 'right' id = Column(Integer, primary_key = True) parents = relationship(
  "Parent",
  secondary = association_table,
  back_populates = "children"
) t = Table(
  "remote_table",
  metadata,
  Column("remote_id", ForeignKey("main_table.id"))
)

