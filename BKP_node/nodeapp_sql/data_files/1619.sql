1619

Tue Oct 12 2021 10:56:20 GMT+0100 (GMT+01:00)

 insensitive case match sqlalchemy

from
  sqlalchemy import func user = models.User.query.filter(func.lower(User.username) = = func.lower("GaNyE")).first()

