786

Tue Oct 12 2021 10:54:54 GMT+0100 (GMT+01:00)

 db.relationship sqlalchemy flask

class Person(db.Model): id = db.Column(db.Integer, primary_key = True) name = db.Column(db.String(50), nullable = False) addresses = db.relationship('Address', backref = 'person', lazy = True) class Address(db.Model): id = db.Column(db.Integer, primary_key = True) email = db.Column(db.String(120), nullable = False) person_id = db.Column(
  db.Integer,
  db.ForeignKey('person.id'),
  nullable = False
)

