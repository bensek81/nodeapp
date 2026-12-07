4370

Tue Oct 12 2021 11:01:00 GMT+0100 (GMT+01:00)

 sqlalchemy return id after insert

f = Foo(bar = 'x') session.add(f) session.flush() print(f.id) # will return the obj id session.flush() print(f.id)

