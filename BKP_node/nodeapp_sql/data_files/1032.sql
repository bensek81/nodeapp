1032

Tue Oct 12 2021 10:55:19 GMT+0100 (GMT+01:00)

 flask-sqlalchemy filter by contains

games = Game.query.filter(Game.players.contains(p)).order_by(Game.some_field).all()

