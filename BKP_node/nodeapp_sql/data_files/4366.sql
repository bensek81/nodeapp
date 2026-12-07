4366

Tue Oct 12 2021 11:01:00 GMT+0100 (GMT+01:00)

 sqlalchemy on delete set null

category_id = db.Column(
  db.Integer,
  db.ForeignKey('category.id', ondelete = 'SET NULL')
)

