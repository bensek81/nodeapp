4629

Tue Oct 12 2021 11:01:27 GMT+0100 (GMT+01:00)

 uuid sqlalcomany

def generate_uuid(): return str(uuid.uuid4()) class MyTable(Base): __tablename__ = 'my_table' uuid = Column(
  String,
  name = "uuid",
  primary_key = True,
  default = generate_uuid
)

