3632

Tue Oct 12 2021 10:59:45 GMT+0100 (GMT+01:00)

 set boolean flasksql

class User(db.Model): __tablename__ = 'users' id = db.Column(db.Integer, primary_key = True) can_view_records = db.Column(db.Boolean, default = False, nullable = False)

